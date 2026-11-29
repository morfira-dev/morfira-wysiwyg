import { expect, test } from '@playwright/test';
import type { TableColumnFormController } from '../packages/plugins/src/ui/table-columns/types.js';
import '../playground/table-columns/types.js';

declare global { interface Window { tableColumnUI: TableColumnFormController; } }

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/table-columns.html');
  await expect.poll(() => page.evaluate(() => !!window.tableColumnsFixture)).toBe(true);
  await page.evaluate(async () => {
    const path = '/packages/plugins/dist/ui/table-columns.js';
    const { createTableColumnForm } = await import(/* @vite-ignore */ path);
    const host = document.createElement('div');
    host.id = 'column-controls';
    document.body.append(host);
    window.tableColumnUI = createTableColumnForm(host, window.tableColumnsFixture.editor);
    window.tableColumnsFixture.editor.focus();
    window.tableColumnUI.refresh();
  });
});

test('column form retains a native caret through field focus and applies closed merged logical columns', async ({ page }) => {
  const form = page.locator('.mw-table-column-form');
  await expect(form.locator('.mw-table-column-summary')).toHaveText('Columns: 1–1');
  await form.getByLabel('Column width', { exact: true }).fill('120px');
  await form.getByRole('button', { name: 'Apply column width', exact: true }).click();
  expect(await page.evaluate(() => [...window.tableColumnsFixture.editor.surface.querySelectorAll<HTMLTableCellElement>('td')].map((cell) => cell.style.width))).toEqual(['120px', '', '', '']);
  await page.evaluate(() => {
    window.tableColumnsFixture.editor.undo();
    const { editor, tables } = window.tableColumnsFixture;
    const cell = editor.surface.querySelectorAll('td')[1]!;
    editor.focus();
    const range = document.createRange();
    range.selectNodeContents(cell);
    range.collapse(true);
    const native = document.getSelection()!;
    native.removeAllRanges();
    native.addRange(range);
    tables.select({ row: 0, column: 1 });
    window.tableColumnUI.refresh();
  });
  await expect(form.locator('.mw-table-column-summary')).toHaveText('Columns: 2–3');
  await form.getByLabel('Column width', { exact: true }).fill('90px');
  await form.getByRole('button', { name: 'Apply column width', exact: true }).click();
  expect(await page.evaluate(() => [...window.tableColumnsFixture.editor.surface.querySelectorAll<HTMLTableCellElement>('td')].map((cell) => cell.style.width))).toEqual(['', '90px', '90px', '180px']);
  await form.getByRole('button', { name: 'Reset column width', exact: true }).click();
  expect(await page.evaluate(() => [...window.tableColumnsFixture.editor.surface.querySelectorAll<HTMLTableCellElement>('td')].every((cell) => !cell.style.width))).toBe(true);
});

test('invalid widths stay correctable, localization follows locale and readonly or composition blocks edits', async ({ page }) => {
  const form = page.locator('.mw-table-column-form');
  const field = form.getByLabel('Column width', { exact: true });
  await field.fill('19px');
  await form.getByRole('button', { name: 'Apply column width', exact: true }).click();
  await expect(form.getByRole('status')).toContainText('20px');
  expect(await page.evaluate(() => window.tableColumnsFixture.editor.surface.querySelector('td')!.getAttribute('style'))).toBeNull();
  await field.fill('140px');
  await field.dispatchEvent('compositionstart');
  await expect(field).toBeEnabled();
  await expect(form.getByRole('button', { name: 'Apply column width', exact: true })).toBeDisabled();
  await expect(form.getByRole('button', { name: 'Reset column width', exact: true })).toBeDisabled();
  await field.dispatchEvent('compositionend');
  await expect(form.getByRole('button', { name: 'Apply column width', exact: true })).toBeEnabled();
  await page.evaluate(() => window.tableColumnsFixture.editor.setLocale('ru'));
  await expect(form.locator('.mw-table-column-summary')).toHaveText('Столбцы: 1–1');
  await expect(form.getByLabel('Ширина столбца', { exact: true })).toHaveValue('140px');
  await page.evaluate(() => window.tableColumnsFixture.editor.surface.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true })));
  await expect(form.getByRole('button', { name: 'Применить ширину столбцов', exact: true })).toBeDisabled();
  await page.evaluate(() => {
    const { editor } = window.tableColumnsFixture;
    editor.surface.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true }));
    editor.setReadOnly(true);
  });
  await expect(form.getByLabel('Ширина столбца', { exact: true })).toBeDisabled();
  expect(await page.evaluate(() => window.tableColumnsFixture.editor.surface.querySelector('td')!.getAttribute('style'))).toBeNull();
});

test('focus callbacks cannot retarget a draft, API replacement revokes it and detached hosts release the UI', async ({ page }) => {
  const form = page.locator('.mw-table-column-form');
  for (const target of ['other-cell', 'same-cell'] as const) {
    await page.evaluate(() => {
      const { editor } = window.tableColumnsFixture;
      editor.focus();
      const range = document.createRange();
      range.setStart(editor.surface.querySelector('td')!.firstChild!, 0);
      range.collapse(true);
      const native = document.getSelection()!;
      native.removeAllRanges();
      native.addRange(range);
      window.tableColumnUI.refresh();
    });
    await form.getByLabel('Column width', { exact: true }).fill('150px');
    await page.evaluate((kind) => {
      const { editor } = window.tableColumnsFixture;
      editor.surface.addEventListener('focus', () => {
        const cell = editor.surface.querySelectorAll('td')[kind === 'same-cell' ? 0 : 1]!;
        const range = document.createRange();
        range.setStart(cell.firstChild!, kind === 'same-cell' ? 1 : 0);
        range.collapse(true);
        const native = document.getSelection()!;
        native.removeAllRanges();
        native.addRange(range);
        document.dispatchEvent(new Event('selectionchange'));
      }, { once: true });
    }, target);
    await form.getByRole('button', { name: 'Apply column width', exact: true }).click();
    expect(await page.evaluate(() => [...window.tableColumnsFixture.editor.surface.querySelectorAll<HTMLTableCellElement>('td')].every((cell) => !cell.style.width))).toBe(true);
    if (target === 'same-cell') expect(await page.evaluate(() => document.getSelection()!.anchorOffset)).toBe(1);
  }
  await page.evaluate(() => {
    window.tableColumnsFixture.editor.setHTML('<p>Authoritative replacement</p>');
    window.tableColumnUI.refresh();
  });
  await expect(form.getByRole('button', { name: 'Apply column width', exact: true })).toBeDisabled();
  await page.evaluate(() => document.querySelector('#column-controls')!.remove());
  await expect(form).toHaveCount(0);
  expect(await page.evaluate(() => window.tableColumnsFixture.editor.getHTML())).toBe('<p>Authoritative replacement</p>');
});

test('keyboard width stepping edits only valid drafts, respects input guards and applies one undoable change', async ({ page }) => {
  const form = page.locator('.mw-table-column-form');
  const field = form.getByLabel('Column width', { exact: true });
  const before = await page.evaluate(() => window.tableColumnsFixture.editor.getHTML());
  await field.focus();
  await field.evaluate((input: HTMLInputElement) => { input.value = '20px'; });
  await field.press('ArrowDown');
  await expect(field).toHaveValue('20px');
  await expect(form.getByRole('button', { name: 'Apply column width', exact: true })).toBeDisabled();
  await field.fill('120px');
  await field.press('ArrowUp');
  await expect(field).toHaveValue('130px');
  await field.press('Shift+ArrowDown');
  await expect(field).toHaveValue('80px');
  await field.fill('25px');
  await field.press('Shift+ArrowDown');
  await expect(field).toHaveValue('20px');
  await field.press('ArrowDown');
  await expect(field).toHaveValue('20px');
  await field.fill('990px');
  await field.press('Shift+ArrowUp');
  await expect(field).toHaveValue('1000px');
  await field.press('ArrowUp');
  await expect(field).toHaveValue('1000px');
  for (const draft of ['', '19px', '25%', 'mixed']) {
    await field.fill(draft);
    const ignored = await field.evaluate((input: HTMLInputElement) => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true, cancelable: true });
      input.dispatchEvent(event);
      return !event.defaultPrevented;
    });
    expect(ignored).toBe(true);
    await expect(field).toHaveValue(draft);
  }
  await field.fill('120px');
  const guards = await field.evaluate((input: HTMLInputElement) => {
    const outcomes: boolean[] = [];
    for (const options of [{ metaKey: true }, { ctrlKey: true }, { altKey: true }, { isComposing: true }, { keyCode: 229 }]) {
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true, cancelable: true, ...options });
      input.dispatchEvent(event);
      outcomes.push(input.value === '120px' && !event.defaultPrevented);
    }
    const handled = new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true, cancelable: true });
    handled.preventDefault();
    input.dispatchEvent(handled);
    outcomes.push(input.value === '120px');
    input.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }));
    const composing = new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true });
    input.dispatchEvent(composing);
    outcomes.push(input.value === '120px' && !composing.defaultPrevented);
    input.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true }));
    return outcomes;
  });
  expect(guards).toEqual(Array(7).fill(true));
  await expect(field).toBeFocused();
  expect(await page.evaluate(() => window.tableColumnsFixture.editor.getHTML())).toBe(before);
  const readonly = await field.evaluate((input: HTMLInputElement) => {
    window.tableColumnsFixture.editor.setReadOnly(true);
    const draft = input.value;
    const event = new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true, cancelable: true });
    input.dispatchEvent(event);
    return input.matches(':disabled') && input.value === draft && !event.defaultPrevented;
  });
  expect(readonly).toBe(true);
  await page.evaluate(() => {
    const { editor } = window.tableColumnsFixture;
    editor.setReadOnly(false);
    editor.focus();
    const range = document.createRange();
    range.selectNodeContents(editor.surface.querySelector('td p')!);
    range.collapse(true);
    const native = document.getSelection()!;
    native.removeAllRanges();
    native.addRange(range);
    window.tableColumnUI.refresh();
  });
  await field.fill('120px');
  await field.press('ArrowUp');
  await expect(field).toHaveValue('130px');
  await expect(field).toBeFocused();
  expect(await page.evaluate(() => window.tableColumnsFixture.editor.getHTML())).toBe(before);
  await form.getByRole('button', { name: 'Apply column width', exact: true }).click();
  expect(await page.evaluate(() => window.tableColumnsFixture.editor.surface.querySelector('td')!.style.width)).toBe('130px');
  expect(await page.evaluate(() => document.activeElement === window.tableColumnsFixture.editor.surface)).toBe(true);
  await page.evaluate(() => window.tableColumnsFixture.editor.undo());
  expect(await page.evaluate(() => window.tableColumnsFixture.editor.getHTML())).toBe(before);
});
