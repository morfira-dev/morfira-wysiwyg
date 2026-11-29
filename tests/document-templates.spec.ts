import { expect, test } from '@playwright/test';
import '../playground/document-templates/types.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/document-templates.html');
  await expect.poll(() => page.evaluate(() => !!window.templateAPI)).toBe(true);
});

test('template fragments and explicit whole replacement preserve one-step history, exact selection and typing reset', async ({ page }) => {
  const result = await page.evaluate(() => {
    const editor = window.templateEditor;
    const api = window.templateAPI;
    editor.focus();
    editor.setSelection(7, 4);
    const before = editor.getHTML();
    const selection = editor.getSelection();
    const inserted = api.insert('inline');
    const fragment = editor.getText();
    editor.undo();
    const undoInsert = editor.getHTML() === before && JSON.stringify(editor.getSelection()) === JSON.stringify(selection);
    editor.setSelection(0);
    editor.format('bold', true);
    const replaced = api.replace('article');
    const newHTML = editor.getHTML();
    editor.insertTextAtCaret('Typed ');
    const plain = !editor.surface.querySelector('strong,b');
    editor.undo();
    const undoType = editor.getHTML() === newHTML;
    editor.undo();
    const undoReplace = editor.getHTML() === before;
    editor.redo();
    return { inserted, fragment, undoInsert, replaced, plain, undoType, undoReplace, redo: editor.getHTML() === newHTML };
  });
  expect(result).toEqual({ inserted: true, fragment: 'Before NOTE', undoInsert: true, replaced: true, plain: true, undoType: true, undoReplace: true, redo: true });
});

test('catalogues snapshot detached bounded JSON and reject invalid schema before partial setup', async ({ page }) => {
  const result = await page.evaluate(() => {
    const documentValue = { version: 1 as const, children: [{ type: 'element' as const, tag: 'p' as const, attributes: {}, children: [{ type: 'text' as const, text: 'Snapshot' }] }] };
    const plugin = window.templateFactory({ catalogue: [{ id: 'copy', label: 'Copy', document: documentValue }] });
    documentValue.children[0].children[0].text = 'Mutated';
    const host = document.createElement('div');
    document.body.append(host);
    const editor = window.templateCreateEditor(host, { plugins: [plugin] });
    const api = editor.getPlugin<import('@morfira-dev/wysiwyg/plugins/templates').TemplateCommands>('templates')!;
    const copied = api.get('copy');
    copied.document.children.length = 0;
    const snapshot = api.get('copy').document.children.length === 1 && editor.schema.documentHTML(api.get('copy').document).includes('Snapshot');
    let duplicate = false, limits = false, missingSchema = false;
    try { window.templateFactory({ catalogue: [{ id: 'x', label: 'A', document: documentValue }, { id: 'x', label: 'B', document: documentValue }] }); } catch { duplicate = true; }
    try { window.templateFactory({ catalogue: [{ id: 'x', label: 'A', document: { version: 1, children: [{ type: 'text', text: 'x'.repeat(1000001) }] } }] }); } catch { limits = true; }
    const invalidHost = document.createElement('div');
    document.body.append(invalidHost);
    try { window.templateCreateEditor(invalidHost, { plugins: [window.templateFactory({ catalogue: [{ id: 'semantic', label: 'Semantic', document: { version: 1, children: [{ type: 'element', tag: 'span', attributes: { 'data-mw-node': 'app:missing' }, children: [] }] } }] })] }); } catch { missingSchema = true; }
    const clean = !invalidHost.hasChildNodes();
    editor.destroy();
    host.remove(); invalidHost.remove();
    return { snapshot, duplicate, limits, missingSchema, clean };
  });
  expect(result).toEqual({ snapshot: true, duplicate: true, limits: true, missingSchema: true, clean: true });
});

test('modal preview remains inert, replacement requires confirmation, and stale/read-only/IME sessions refuse', async ({ page }) => {
  const requests: string[] = [];
  await page.route('https://templates.example/**', async (route) => { requests.push(route.request().url()); await route.abort(); });
  await page.evaluate(() => { window.templateEditor.focus(); window.templateEditor.setSelection(7, 4); });
  await page.getByRole('button', { name: 'Choose template', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('combobox', { name: 'Template', exact: true }).selectOption('unsafe');
  await expect(dialog.getByRole('textbox', { name: 'Template HTML preview', exact: true })).toHaveValue(/&lt;img/);
  await expect(dialog.locator('img,iframe,script')).toHaveCount(0);
  expect(requests).toEqual([]);
  await expect(dialog.getByRole('button', { name: 'Replace document', exact: true })).toBeDisabled();
  await dialog.getByRole('combobox', { name: 'Template', exact: true }).selectOption('article');
  await dialog.getByRole('checkbox').check();
  await dialog.getByRole('button', { name: 'Replace document', exact: true }).click();
  await expect(dialog).not.toBeVisible();
  await expect(page.locator('.mw-content h2')).toHaveText('New heading');
  await page.evaluate(() => window.templateEditor.undo());
  await expect(page.locator('.mw-content')).toHaveText('Before text');
  await page.getByRole('button', { name: 'Choose template', exact: true }).click();
  await page.evaluate(() => window.templateEditor.setHTML('<p>Authoritative replacement</p>'));
  await expect(dialog).not.toBeVisible();
  await page.evaluate(() => { window.templateEditor.setReadOnly(true); });
  expect(await page.evaluate(() => window.templateUI.open())).toBe(false);
  await page.evaluate(() => {
    window.templateEditor.setReadOnly(false);
    window.templateEditor.surface.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }));
  });
  expect(await page.evaluate(() => window.templateAPI.replace('article'))).toBe(false);
  await page.evaluate(() => window.templateEditor.setHTML('<p>After IME cancellation</p>'));
  expect(await page.evaluate(() => window.templateUI.open())).toBe(true);
  await page.evaluate(() => window.templateUI.destroy());
  await expect(page.locator('.mw-template-picker')).toHaveCount(0);
});

test('modal actions refuse newer selection intent and focus-time authoritative replacement', async ({ page }) => {
  await page.evaluate(() => { window.templateEditor.focus(); window.templateEditor.setSelection(7, 4); });
  await page.getByRole('button', { name: 'Choose template', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('checkbox').check();
  await page.evaluate(() => window.templateEditor.setSelection(0));
  await dialog.getByRole('button', { name: 'Replace document', exact: true }).click();
  await expect(page.locator('.mw-content')).toHaveText('Before text');
  await expect(dialog.getByRole('status')).toContainText('Action refused');
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  await page.getByRole('button', { name: 'Choose template', exact: true }).click();
  await dialog.getByRole('checkbox').check();
  await page.evaluate(() => {
    window.templateEditor.surface.dataset.focusHook = 'pending';
    window.templateEditor.surface.addEventListener('focusin', () => {
      window.templateEditor.surface.dataset.focusHook = 'fired';
      window.templateEditor.setHTML('<p>New authoritative document</p>');
    }, { once: true });
  });
  await dialog.getByRole('button', { name: 'Replace document', exact: true }).click();
  await expect(page.locator('.mw-content')).toHaveAttribute('data-focus-hook', 'fired');
  await expect(page.locator('.mw-content')).toHaveText('New authoritative document');
  await expect(dialog).not.toBeVisible();
});

test('direct fragment API expires a focus-time edit-away/back revision even when HTML and actual text node survive', async ({ page }) => {
  const result = await page.evaluate(() => {
    const editor = window.templateEditor;
    editor.focus();
    editor.setSelection(7);
    const original = editor.surface.querySelector('p')!.firstChild as Text;
    const before = editor.getHTML();
    let fired = false;
    const focus = editor.surface.focus;
    editor.surface.focus = (...args) => {
      focus.apply(editor.surface, args);
      if (fired) return;
      fired = true;
      editor.transact(() => original.appendData('x'));
      editor.transact(() => original.deleteData(original.length - 1, 1));
    };
    let inserted: boolean;
    try { inserted = window.templateAPI.insert('inline'); }
    finally { editor.surface.focus = focus; }
    return { fired, inserted, sameHTML: editor.getHTML() === before, sameNode: editor.surface.querySelector('p')!.firstChild === original };
  });
  expect(result).toEqual({ fired: true, inserted: false, sameHTML: true, sameNode: true });
});

test('fragment insertion has one focus boundary and picker hosts cannot enter another editable region', async ({ page }) => {
  const result = await page.evaluate(() => {
    const editor = window.templateEditor;
    editor.focus();
    editor.setSelection(7, 4);
    const focus = editor.surface.focus;
    let focuses = 0;
    editor.surface.focus = (...args) => {
      focus.apply(editor.surface, args);
      if (++focuses === 2) editor.setSelection(0);
    };
    let inserted: boolean;
    try { inserted = window.templateAPI.insert('inline'); }
    finally { editor.surface.focus = focus; }
    const content = editor.getText();
    editor.focus();
    editor.setSelection(0);
    const opened = window.templateUI.open();
    const host = window.templateUI.element.parentElement!;
    const editable = document.createElement('section');
    editable.contentEditable = 'true';
    document.body.append(editable);
    editable.append(host);
    const revoked = !window.templateUI.isOpen() && !host.hasChildNodes();
    editable.remove();
    return { focuses, inserted, content, opened, revoked };
  });
  expect(result).toEqual({ focuses: 1, inserted: true, content: 'Before NOTE', opened: true, revoked: true });
});
