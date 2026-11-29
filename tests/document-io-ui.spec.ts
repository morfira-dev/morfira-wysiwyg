import { expect, test } from '@playwright/test';
import type { DocumentIOController } from '../packages/plugins/src/ui/document-io/types.js';
import '../playground/document-io/types.js';

declare global {
  interface Window {
    documentIOUI: DocumentIOController;
    finishDocumentRead?: (value: string) => void;
    fileReadCalls: number;
    documentDownloads: { created: string[]; revoked: string[]; names: string[] };
  }
}

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/document-io.html');
  await expect.poll(() => page.evaluate(() => !!window.documentIOFixture)).toBe(true);
  await page.evaluate(async () => {
    const path = '/packages/plugins/dist/ui/document-io.js';
    const { createDocumentIO } = await import(/* @vite-ignore */ path);
    const host = document.createElement('div');
    host.id = 'io-controls';
    document.body.append(host);
    window.documentIOFixture.editor.focus();
    window.documentIOFixture.editor.setSelection(7, 4);
    window.documentIOUI = createDocumentIO(host, window.documentIOFixture.editor);
    const button = document.createElement('button');
    button.id = 'io-open';
    button.textContent = 'Open import and export';
    button.addEventListener('click', () => window.documentIOUI.open());
    document.body.append(button);
  });
  await page.locator('#io-open').click();
});

test('literal checked preview requires replacement confirmation and imports with one undo restoring selection', async ({ page }) => {
  const dialog = page.locator('.mw-document-io');
  const source = dialog.getByLabel('Document source', { exact: true });
  await source.fill('<h2>Imported</h2><img src="/never-fetch-ui.png" onerror="alert(1)">');
  await expect(dialog.getByRole('button', { name: 'Apply document', exact: true })).toBeDisabled();
  await dialog.getByRole('button', { name: 'Check document', exact: true }).click();
  await expect(dialog.getByLabel('Literal normalized preview', { exact: true })).toHaveValue(/<h2>Imported<\/h2>/);
  await expect(dialog.locator('img')).toHaveCount(0);
  await expect(dialog.getByRole('button', { name: 'Apply document', exact: true })).toBeDisabled();
  await dialog.getByLabel('Replace the entire document', { exact: true }).check();
  await dialog.getByLabel('Read a local document', { exact: true }).setInputFiles({ name: 'final.html', mimeType: 'text/html', buffer: Buffer.from('<h2>Final</h2>') });
  await expect(source).toHaveValue('<h2>Final</h2>');
  await expect(dialog.getByRole('button', { name: 'Apply document', exact: true })).toBeDisabled();
  await dialog.getByRole('button', { name: 'Check document', exact: true }).click();
  await dialog.getByLabel('Replace the entire document', { exact: true }).check();
  await dialog.getByRole('button', { name: 'Apply document', exact: true }).click();
  await expect(dialog).toBeHidden();
  expect(await page.evaluate(() => {
    const { editor } = window.documentIOFixture;
    const imported = editor.getHTML();
    editor.undo();
    return { imported, html: editor.getHTML(), selection: editor.getSelection() };
  })).toEqual({ imported: '<h2>Final</h2>', html: '<p>Before text</p>', selection: { index: 7, length: 4 } });
});

test('manual drafts, renewed sessions and detached hosts retire pending local file reads', async ({ page }) => {
  const dialog = page.locator('.mw-document-io');
  await page.evaluate(() => {
    window.fileReadCalls = 0;
    File.prototype.text = () => {
      window.fileReadCalls++;
      return new Promise<string>((resolve) => { window.finishDocumentRead = resolve; });
    };
  });
  const picker = dialog.getByLabel('Read a local document', { exact: true });
  await picker.setInputFiles({ name: 'draft.html', mimeType: 'text/html', buffer: Buffer.from('<p>Old file</p>') });
  await expect.poll(() => page.evaluate(() => window.fileReadCalls)).toBe(1);
  await dialog.getByLabel('Document source', { exact: true }).fill('<p>Manual draft</p>');
  await page.evaluate(() => window.finishDocumentRead?.('<p>Late file</p>'));
  await expect(dialog.getByLabel('Document source', { exact: true })).toHaveValue('<p>Manual draft</p>');
  await picker.setInputFiles({ name: 'next.html', mimeType: 'text/html', buffer: Buffer.from('next') });
  await expect.poll(() => page.evaluate(() => window.fileReadCalls)).toBe(2);
  await page.evaluate(() => {
    const finish = window.finishDocumentRead;
    window.documentIOUI.close();
    window.documentIOFixture.editor.focus();
    window.documentIOFixture.editor.setSelection(0);
    window.documentIOUI.open();
    finish?.('<p>Old session</p>');
  });
  await expect(dialog.getByLabel('Document source', { exact: true })).toHaveValue('<p>Before text</p>');
  await picker.setInputFiles({ name: 'detached.html', mimeType: 'text/html', buffer: Buffer.from('next') });
  await expect.poll(() => page.evaluate(() => window.fileReadCalls)).toBe(3);
  await page.evaluate(() => {
    document.querySelector('#io-controls')!.remove();
    window.finishDocumentRead?.('<p>Lost host</p>');
  });
  expect(await page.evaluate(() => ({ opened: window.documentIOUI.isOpen(), html: window.documentIOFixture.editor.getHTML() })))
    .toEqual({ opened: false, html: '<p>Before text</p>' });
});

test('oversized files are refused before reading and oversize decoded text never reaches parsing', async ({ page }) => {
  await page.evaluate(() => {
    window.fileReadCalls = 0;
    File.prototype.text = async () => { window.fileReadCalls++; return 'x'.repeat(5000001); };
  });
  const dialog = page.locator('.mw-document-io');
  const picker = dialog.getByLabel('Read a local document', { exact: true });
  await picker.setInputFiles({ name: 'large.html', mimeType: 'text/html', buffer: Buffer.alloc(5 * 1024 * 1024 + 1) });
  await expect(dialog.getByRole('status')).toContainText('could not be accepted');
  expect(await page.evaluate(() => window.fileReadCalls)).toBe(0);
  await picker.setInputFiles({ name: 'decoded.html', mimeType: 'text/html', buffer: Buffer.from('x') });
  await expect.poll(() => page.evaluate(() => window.fileReadCalls)).toBe(1);
  await expect(dialog.getByRole('status')).toContainText('could not be accepted');
  await expect(dialog.getByLabel('Document source', { exact: true })).toHaveValue('<p>Before text</p>');
});

test('new editor selection, readonly, composition and disposal revoke mutation while readonly export cleans URLs', async ({ page }) => {
  const dialog = page.locator('.mw-document-io');
  await page.evaluate(() => {
    window.documentIOFixture.editor.setSelection(0);
    document.dispatchEvent(new Event('selectionchange'));
  });
  await expect(dialog).toBeHidden();
  await page.evaluate(() => {
    const { editor } = window.documentIOFixture;
    editor.focus();
    window.documentIOUI.open();
    editor.surface.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }));
  });
  await expect(dialog).toBeHidden();
  await page.evaluate(() => {
    const { editor } = window.documentIOFixture;
    editor.surface.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true }));
    editor.setReadOnly(true);
    window.documentIOUI.open();
    window.documentDownloads = { created: [], revoked: [], names: [] };
    URL.createObjectURL = () => {
      const url = `blob:document-test-${window.documentDownloads.created.length}`;
      window.documentDownloads.created.push(url);
      return url;
    };
    URL.revokeObjectURL = (url) => { window.documentDownloads.revoked.push(url); };
    HTMLAnchorElement.prototype.click = () => {
      const anchor = document.querySelector<HTMLAnchorElement>('.mw-document-io a[download]');
      window.documentDownloads.names.push(anchor!.download);
      if (window.documentDownloads.names.length === 4) window.documentIOUI.destroy();
    };
  });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Apply document', exact: true })).toBeDisabled();
  for (const format of ['html', 'json', 'markdown']) {
    await dialog.getByLabel('Document format', { exact: true }).selectOption(format);
    await dialog.getByRole('button', { name: 'Download document', exact: true }).click();
  }
  // The explicit fourth click synchronously disposes the UI from application code.
  await dialog.getByRole('button', { name: 'Download document', exact: true }).click();
  expect(await page.evaluate(() => window.documentDownloads)).toEqual({
    created: ['blob:document-test-0', 'blob:document-test-1', 'blob:document-test-2', 'blob:document-test-3'],
    revoked: ['blob:document-test-0', 'blob:document-test-1', 'blob:document-test-2', 'blob:document-test-3'],
    names: ['morfira-document.html', 'morfira-document.json', 'morfira-document.md', 'morfira-document.md'],
  });
});


test('closing modal inertness cannot overwrite a newer selection or reopen after authoritative replacement', async ({ page }) => {
  for (const change of ['selection', 'replacement'] as const) {
    await page.evaluate(() => {
      const { editor } = window.documentIOFixture;
      window.documentIOUI.close();
      editor.setHTML('<p>Before text</p>');
      editor.focus();
      editor.setSelection(7, 4);
      window.documentIOUI.open();
    });
    const dialog = page.locator('.mw-document-io');
    await dialog.getByLabel('Document source', { exact: true }).fill('<p>Old draft</p>');
    await dialog.getByRole('button', { name: 'Check document', exact: true }).click();
    await dialog.getByLabel('Replace the entire document', { exact: true }).check();
    await page.evaluate((kind) => {
      const element = window.documentIOUI.element;
      const original = element.close.bind(element);
      element.close = () => {
        element.close = original;
        original();
        const { editor } = window.documentIOFixture;
        if (kind === 'selection') editor.setSelection(0);
        else editor.setHTML('<p>Authoritative replacement</p>');
      };
    }, change);
    await dialog.getByRole('button', { name: 'Apply document', exact: true }).click();
    await expect(dialog).toBeHidden();
    const result = await page.evaluate(() => ({ html: window.documentIOFixture.editor.getHTML(), opened: window.documentIOUI.isOpen() }));
    expect(result).toEqual({ html: change === 'selection' ? '<p>Before text</p>' : '<p>Authoritative replacement</p>', opened: false });
    if (change === 'selection') expect(await page.evaluate(() => window.documentIOFixture.editor.getSelection())).toEqual({ index: 0, length: 0 });
  }
});
