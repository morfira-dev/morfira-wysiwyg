import { expect, test } from '@playwright/test';
import '../playground/attachments/types.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/attachments.html');
  await expect(page.locator('.mw-content')).toBeVisible();
});

test('attachment commands preserve literal metadata, atomic history and schema boundaries', async ({ page }) => {
  const result = await page.evaluate(() => {
    const { editor, api } = window.attachmentFixture;
    const before = editor.getHTML();
    const inserted = api.insert({ url: '/report.pdf', name: '<Report>.pdf', size: 42, mime: 'application/pdf' });
    let node = editor.surface.querySelector<HTMLElement>('[data-mw-node="mw:attachment"]')!;
    const original = api.read(node);
    const selected = api.select(node) && api.getSelected()?.value.name === '<Report>.pdf';
    const changed = api.update(node, { name: 'Updated.pdf', size: 43 });
    editor.undo();
    node = editor.surface.querySelector<HTMLElement>('[data-mw-node="mw:attachment"]')!;
    const undoUpdate = api.read(node).name === original.name;
    api.remove(node);
    const removed = !editor.surface.querySelector('[data-mw-node="mw:attachment"]');
    editor.undo();
    const undoRemove = editor.getHTML().includes('data-size="42"');
    const html = editor.getHTML();
    let rejected = 0;
    for (const url of ['javascript:alert(1)', 'data:text/plain,x', '//evil.test/file', 'mailto:a@example.test']) {
      try { api.insert({ url, name: 'Unsafe' }); } catch { rejected++; }
    }
    return { inserted, selected, changed, undoUpdate, removed, undoRemove, original, noRuntime: !html.includes('contenteditable'), rejected, unchanged: editor.getHTML() === html, before };
  });
  expect(result).toMatchObject({ inserted: true, selected: true, changed: true, undoUpdate: true, removed: true, undoRemove: true, noRuntime: true, rejected: 4, unchanged: true });
  expect(result.original).toEqual({ url: '/report.pdf', name: '<Report>.pdf', size: 42, mime: 'application/pdf' });
  await expect(page.locator('.mw-content script,a')).toHaveCount(0);
});

test('upload snapshots original target, reports bounded progress and ignores stale transport completion', async ({ page }) => {
  const result = await page.evaluate(async () => {
    const { editor, api, pending } = window.attachmentFixture;
    const progress: number[] = [];
    const first = api.upload(new File(['bytes'], 'one.pdf'), { onProgress: (value) => progress.push(value.loaded) });
    pending[0]!.context.reportProgress({ loaded: 2, total: 5 });
    pending[0]!.context.reportProgress({ loaded: -1, total: 5 });
    editor.setHTML('<p>Replacement</p>');
    pending[0]!.resolve({ url: '/one.pdf', name: 'one.pdf' });
    const stale = await first;
    editor.focus(); editor.setSelection(11);
    const second = api.upload(new File(['bytes'], 'two.pdf'));
    pending[1]!.resolve({ url: '/two.pdf', name: 'two.pdf', size: 5 });
    const accepted = await second;
    const present = editor.getHTML().includes('two.pdf');
    editor.undo();
    const undo = editor.getHTML() === '<p>Replacement</p>';
    const originalInsert = editor.insertHTML;
    let failed = false;
    try {
      // A trusted application integration can fail at the final insertion boundary.
      editor.insertHTML = () => { throw new Error('Insertion integration failed'); };
      const third = api.upload(new File(['x'], 'failure.pdf'));
      pending[2]!.resolve({ url: '/failure.pdf', name: 'failure.pdf' });
      try { await third; } catch { failed = true; }
    }
    finally { editor.insertHTML = originalInsert; }
    return { progress, stale, aborted: pending[0]!.context.signal.aborted, accepted, present, undo,
      failed, retired: !api.isUploading(), state: api.getUploadState().status };
  });
  expect(result).toEqual({ progress: [2], stale: false, aborted: true, accepted: true, present: true, undo: true, failed: true, retired: true, state: 'error' });
});

test('dialog retains failed file for exact-target retry and scoped cancel does not mutate the document', async ({ page }) => {
  await page.locator('#open').click();
  const dialog = page.locator('.mw-attachment-form');
  await expect(dialog).toBeVisible();
  await dialog.getByLabel('Choose a file to upload', { exact: true }).setInputFiles({ name: 'retry.pdf', mimeType: 'application/pdf', buffer: Buffer.from('sample') });
  await expect.poll(() => page.evaluate(() => window.attachmentFixture.pending.length)).toBe(1);
  expect(await dialog.evaluate((element) => element.matches(':modal'))).toBe(false);
  await page.evaluate(() => window.attachmentFixture.pending[0]!.reject(new Error('Failed')));
  await expect(dialog.getByRole('button', { name: 'Retry upload', exact: true })).toBeVisible();
  expect(await dialog.evaluate((element) => element.matches(':modal'))).toBe(true);
  await dialog.getByRole('button', { name: 'Retry upload', exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.attachmentFixture.pending.length)).toBe(2);
  await page.evaluate(() => window.attachmentFixture.pending[1]!.resolve({ url: '/retry.pdf', name: 'retry.pdf', size: 6 }));
  await expect(dialog).toBeHidden();
  await expect(page.locator('.mw-content [data-mw-node="mw:attachment"]')).toHaveText('retry.pdf');
  expect(await page.evaluate(() => window.attachmentFixture.editor.surface.textContent)).toBe('Before retry.pdfafter');
  await page.evaluate(() => { window.attachmentFixture.editor.undo(); window.attachmentFixture.editor.focus(); window.attachmentFixture.editor.setSelection(7); });
  await page.locator('#open').click();
  await dialog.getByLabel('Choose a file to upload', { exact: true }).setInputFiles({ name: 'cancel.pdf', mimeType: 'application/pdf', buffer: Buffer.from('sample') });
  await expect.poll(() => page.evaluate(() => window.attachmentFixture.pending.length)).toBe(3);
  await dialog.getByRole('button', { name: 'Cancel upload', exact: true }).click();
  expect(await page.evaluate(() => window.attachmentFixture.pending[2]!.context.signal.aborted)).toBe(true);
  expect(await dialog.evaluate((element) => element.matches(':modal'))).toBe(true);
  await page.evaluate(() => window.attachmentFixture.pending[2]!.resolve({ url: '/cancel.pdf', name: 'cancel.pdf' }));
  await expect(page.locator('.mw-content [data-mw-node="mw:attachment"]')).toHaveCount(0);
});

test('readonly and composition invalidate sessions and destroyed commands cannot restart uploads', async ({ page }) => {
  await page.locator('#open').click();
  await page.evaluate(() => {
    window.attachmentFixture.editor.setSelection(0);
    document.dispatchEvent(new Event('selectionchange'));
  });
  await expect(page.locator('.mw-attachment-form')).toBeHidden();
  await page.evaluate(() => { window.attachmentFixture.editor.focus(); window.attachmentFixture.editor.setSelection(7); });
  await page.locator('#open').click();
  await page.evaluate(() => window.attachmentFixture.editor.setReadOnly(true));
  await expect(page.locator('.mw-attachment-form')).toBeHidden();
  const result = await page.evaluate(async () => {
    const { editor, api, form, pending } = window.attachmentFixture;
    form.open();
    const refusedReadonly = !form.isOpen() && await api.upload(new File(['x'], 'a.pdf')) === false;
    editor.setReadOnly(false);
    editor.focus(); editor.setSelection(7);
    editor.surface.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }));
    const composing = await api.upload(new File(['x'], 'a.pdf')) === false;
    editor.setHTML('<p>Fresh</p>');
    editor.focus(); editor.setSelection(5);
    const promise = api.upload(new File(['x'], 'last.pdf'));
    editor.destroy();
    pending[0]!.resolve({ url: '/last.pdf', name: 'last.pdf' });
    const ignored = await promise;
    let disposed = false;
    try { api.insert({ url: '/a.pdf', name: 'a.pdf' }); } catch { disposed = true; }
    return { refusedReadonly, composing, ignored, disposed };
  });
  expect(result).toEqual({ refusedReadonly: true, composing: true, ignored: false, disposed: true });
});

test('closing an unrelated dialog preserves application transport and cancellation callbacks cannot retarget a new upload', async ({ page }) => {
  const result = await page.evaluate(async () => {
    const { editor, api, form, pending } = window.attachmentFixture;
    const first = api.upload(new File(['x'], 'application.pdf'));
    form.open();
    form.close();
    const untouched = !pending[0]!.context.signal.aborted;
    pending[0]!.resolve({ url: '/application.pdf', name: 'application.pdf' });
    const accepted = await first;
    editor.setHTML('<p>Original</p>');
    editor.focus(); editor.setSelection(8);
    const old = api.upload(new File(['x'], 'old.pdf'));
    pending[1]!.context.signal.addEventListener('abort', () => editor.setHTML('<p>Changed during cancellation</p>'), { once: true });
    const replacement = await api.upload(new File(['x'], 'new.pdf'));
    pending[1]!.resolve({ url: '/old.pdf', name: 'old.pdf' });
    const ignored = await old;
    const html = editor.getHTML();
    editor.focus(); editor.setSelection(editor.getText().length);
    const retiring = api.upload(new File(['x'], 'retiring.pdf'));
    let nested: Promise<boolean> | undefined;
    pending[2]!.context.signal.addEventListener('abort', () => { nested = api.upload(new File(['x'], 'new-owner.pdf')); }, { once: true });
    api.cancelUpload();
    const newerState = api.isUploading() && api.getUploadState().status === 'uploading' && api.getUploadState().name === 'new-owner.pdf';
    pending[2]!.resolve({ url: '/retiring.pdf', name: 'retiring.pdf' });
    pending[3]!.resolve({ url: '/new-owner.pdf', name: 'new-owner.pdf' });
    const retired = await retiring;
    const newOwner = await nested;
    return { untouched, accepted, replacement, ignored, calls: pending.length, html, newerState, retired, newOwner };
  });
  expect(result).toEqual({ untouched: true, accepted: true, replacement: false, ignored: false, calls: 4, html: '<p>Changed during cancellation</p>', newerState: true, retired: false, newOwner: true });
});


test('detached dialog ownership aborts its pending transport before a same-task completion can insert', async ({ page }) => {
  await page.locator('#open').click();
  await page.locator('.mw-attachment-form').getByLabel('Choose a file to upload', { exact: true }).setInputFiles({ name: 'detached.pdf', mimeType: 'application/pdf', buffer: Buffer.from('x') });
  await expect.poll(() => page.evaluate(() => window.attachmentFixture.pending.length)).toBe(1);
  const result = await page.evaluate(async () => {
    const { editor, pending, api } = window.attachmentFixture;
    const before = editor.getHTML();
    document.querySelector('#controls')!.remove();
    pending[0]!.resolve({ url: '/detached.pdf', name: 'detached.pdf' });
    await Promise.resolve();
    await Promise.resolve();
    return { aborted: pending[0]!.context.signal.aborted, uploading: api.isUploading(), unchanged: editor.getHTML() === before };
  });
  expect(result).toEqual({ aborted: true, uploading: false, unchanged: true });
});
