import { expect, test } from '@playwright/test';
import '../playground/table-columns/types.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/table-columns.html');
  await expect.poll(() => page.evaluate(() => !!window.tableColumnsFixture)).toBe(true);
  await page.evaluate(() => {
    const { editor } = window.tableColumnsFixture;
    editor.focus();
    const range = document.createRange();
    range.selectNodeContents(editor.surface.querySelectorAll('td p')[1]!);
    range.collapse(true);
    document.getSelection()!.removeAllRanges();
    document.getSelection()!.addRange(range);
  });
});

test('logical column closure crosses unselected rows and updates each colspan/rowspan origin once with exact history', async ({ page }) => {
  const result = await page.evaluate(() => {
    const { editor, api, tables } = window.tableColumnsFixture;
    tables.select({ row: 0, column: 1 });
    const initial = api.getState();
    const before = editor.getHTML();
    const cells = [...editor.surface.querySelectorAll('td')];
    const descendants = [...editor.surface.querySelectorAll('*')];
    const text = cells.map((cell) => cell.textContent);
    const changed = api.setWidth('100px');
    const identity = descendants.every((node) => editor.surface.contains(node)) && cells.every((cell, index) => cell.textContent === text[index]);
    const widths = cells.map((cell) => cell.style.width);
    const common = api.getState().width;
    const accepted = editor.getHTML();
    const htmlPersistent = editor.schema.documentHTML(editor.schema.parseHTML(accepted)) === accepted;
    const jsonPersistent = editor.schema.documentHTML(editor.schema.validateDocument(editor.getJSON())) === accepted;
    editor.undo();
    const undo = editor.getHTML() === before;
    editor.redo();
    const redo = editor.getHTML() === accepted;
    tables.select({ row: 0, column: 1 });
    const reset = api.setWidth(false);
    const cleared = [...editor.surface.querySelectorAll('td')].every((cell) => !cell.style.width && !cell.hasAttribute('width'));
    editor.undo();
    tables.select({ row: 0, column: 1 });
    const noop = !api.setWidth('100px');
    editor.redo();
    const redoSurvivedNoop = [...editor.surface.querySelectorAll('td')].every((cell) => !cell.style.width);
    return { initial, changed, identity, widths, common, htmlPersistent, jsonPersistent, undo, redo, reset, cleared, noop, redoSurvivedNoop };
  });
  expect(result).toEqual({ initial: { disabled: false, width: false, startColumn: 1, endColumn: 2 }, changed: true, identity: true, widths: ['', '100px', '100px', '200px'], common: '100px', htmlPersistent: true, jsonPersistent: true, undo: true, redo: true, reset: true, cleared: true, noop: true, redoSurvivedNoop: true });
});

test('argument and aggregate limits reject before mutation; noncanonical and nonuniform widths report mixed', async ({ page }) => {
  const result = await page.evaluate(() => {
    const { editor, api, tables } = window.tableColumnsFixture;
    const cell = editor.surface.querySelectorAll('td')[1]!;
    editor.transact(() => { cell.style.width = '101px'; });
    tables.select({ row: 0, column: 1 });
    const mixed = api.getState().width === 'mixed';
    editor.setHTML('<table><tbody><tr><td colspan="5"><p>Wide</p></td></tr></tbody></table><p>After</p>');
    editor.focus();
    const range = document.createRange();
    range.selectNodeContents(editor.surface.querySelector('td p')!);
    range.collapse(true);
    const native = document.getSelection()!;
    native.removeAllRanges(); native.addRange(range);
    const before = editor.getHTML();
    let aggregate = false;
    try { api.setWidth('1000px'); } catch { aggregate = true; }
    const unchanged = editor.getHTML() === before;
    range.selectNodeContents(editor.surface.lastElementChild!);
    range.collapse(true);
    native.removeAllRanges(); native.addRange(range);
    let invalid = 0;
    for (const width of ['19px', '1001px', '01px', '20.5px', '25%', '20px; color:red', 20, null]) {
      try { api.setWidth(width as string); } catch { invalid++; }
    }
    return { mixed, aggregate, unchanged, invalid, disabled: api.getState(), noTarget: !api.setWidth('100px') };
  });
  expect(result).toEqual({ mixed: true, aggregate: true, unchanged: true, invalid: 8, disabled: { disabled: true, width: false, startColumn: -1, endColumn: -1 }, noTarget: true });
});

test('focus retargeting preserves newer pending formatting; readonly, IME and disposal refuse authority', async ({ page }) => {
  const result = await page.evaluate(() => {
    const { editor, api, tables } = window.tableColumnsFixture;
    tables.select({ row: 0, column: 1 });
    const before = editor.getHTML();
    const focus = editor.surface.focus;
    let invoked = false;
    editor.surface.focus = (...args) => {
      focus.apply(editor.surface, args);
      if (invoked) return;
      invoked = true;
      const range = document.createRange();
      range.selectNodeContents(editor.surface.querySelector('td p')!);
      range.collapse(true);
      document.getSelection()!.removeAllRanges();
      document.getSelection()!.addRange(range);
      editor.format('bold', true);
    };
    let refused: boolean;
    try { refused = !api.setWidth('120px'); }
    finally { editor.surface.focus = focus; }
    const preserved = editor.getHTML() === before && editor.getFormats().bold === true;
    const selectB = () => {
      const range = document.createRange();
      range.selectNodeContents(editor.surface.querySelectorAll('td p')[1]!);
      range.collapse(true);
      document.getSelection()!.removeAllRanges();
      document.getSelection()!.addRange(range);
      tables.select({ row: 0, column: 1 });
    };
    selectB();
    editor.setReadOnly(true);
    const readonly = !api.setWidth('120px') && api.getState().disabled;
    editor.setReadOnly(false);
    editor.surface.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }));
    const ime = !api.setWidth('120px') && api.getState().disabled;
    editor.setHTML(`${before}<p>Fresh API replacement</p>`);
    editor.focus();
    selectB();
    const recovered = api.setWidth('120px');
    editor.destroy();
    let disposed = false;
    try { api.setWidth(false); } catch { disposed = true; }
    return { invoked, refused, preserved, readonly, ime, recovered, disposed };
  });
  expect(result).toEqual({ invoked: true, refused: true, preserved: true, readonly: true, ime: true, recovered: true, disposed: true });
});

test('existing simple COLGROUP widths stay compatible without rebuilding and spanned groups refuse atomically', async ({ page }) => {
  const result = await page.evaluate(() => {
    const { editor, api, tables } = window.tableColumnsFixture;
    editor.setHTML('<table style="width: 60%"><colgroup><col style="width: 50px"><col style="width: 60px"><col style="width: 70px"></colgroup><tbody><tr><td rowspan="2"><p>A</p></td><td><p>B</p></td><td><p>C</p></td></tr><tr><td colspan="2"><p>D</p></td></tr></tbody></table>');
    editor.focus();
    const range = document.createRange();
    range.selectNodeContents(editor.surface.querySelectorAll('td p')[1]!);
    range.collapse(true);
    document.getSelection()!.removeAllRanges();
    document.getSelection()!.addRange(range);
    tables.select({ row: 0, column: 1 });
    const group = editor.surface.querySelector('colgroup')!;
    const columns = [...group.querySelectorAll('col')];
    const mixed = api.getState().width === 'mixed';
    const before = editor.getHTML();
    const changed = api.setWidth('120px');
    const sameColumns = group === editor.surface.querySelector('colgroup') && columns.every((column) => column.parentElement === group);
    const widths = columns.map((column) => column.style.width);
    const state = api.getState().width;
    const tableWidth = editor.surface.querySelector('table')!.style.width;
    editor.undo();
    const undo = editor.getHTML() === before;
    editor.redo();
    tables.select({ row: 0, column: 1 });
    const reset = api.setWidth(false);
    const resetWidths = [...editor.surface.querySelectorAll('col')].map((column) => column.style.width);
    editor.transact(() => { editor.surface.querySelector('col')!.span = 2; });
    tables.select({ row: 0, column: 1 });
    const malformed = editor.getHTML();
    const refused = !api.setWidth('100px') && api.getState().disabled && editor.getHTML() === malformed;
    return { mixed, changed, sameColumns, widths, state, tableWidth, undo, reset, resetWidths, refused };
  });
  expect(result).toEqual({ mixed: true, changed: true, sameColumns: true, widths: ['50px', '120px', '120px'], state: '120px', tableWidth: '60%', undo: true, reset: true, resetWidths: ['50px', '', ''], refused: true });
});
