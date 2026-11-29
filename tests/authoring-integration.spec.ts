import { expect, test } from '@playwright/test';
import type { EditorDocument } from '@morfira-dev/wysiwyg';
import '../playground/document-templates/types.js';

test('application templates retain attachment and heading semantics through insertion, history and reader projection', async ({ page }) => {
  await page.goto('/playground/document-templates.html');
  await expect.poll(() => page.evaluate(() => !!window.templateCreateEditor)).toBe(true);
  const result = await page.evaluate(async () => {
    const attachmentPath = '/packages/plugins/dist/attachments.js';
    const anchorPath = '/packages/plugins/dist/document-anchors.js';
    const readerPath = '/packages/plugins/dist/content-view.js';
    const { attachments, attachmentSchema } = await import(/* @vite-ignore */ attachmentPath) as typeof import('../packages/plugins/src/attachments/index.js');
    const { documentAnchors, documentAnchorSchema } = await import(/* @vite-ignore */ anchorPath) as typeof import('../packages/plugins/src/document-anchors/index.js');
    const { createContentView } = await import(/* @vite-ignore */ readerPath) as typeof import('../packages/plugins/src/content-view/index.js');
    const documentValue: EditorDocument = { version: 1, children: [
      { type: 'element', tag: 'h2', attributes: { 'data-heading-id': 'introduction' }, children: [{ type: 'text', text: 'Introduction' }] },
      { type: 'element', tag: 'p', attributes: {}, children: [
        { type: 'element', tag: 'a', attributes: { href: '#introduction' }, children: [{ type: 'text', text: 'Read introduction' }] },
        { type: 'text', text: ' ' },
        { type: 'element', tag: 'span', attributes: { 'data-mw-node': 'mw:attachment', 'data-url': '/files/guide.pdf', 'data-size': '42', 'data-mime': 'application/pdf' }, children: [{ type: 'text', text: 'Guide.pdf' }] },
      ] },
    ] };
    const host = document.createElement('section');
    const readerHost = document.createElement('section');
    document.body.append(host, readerHost);
    const editor = window.templateCreateEditor(host, { value: '<p>Before text</p>', plugins: [
      attachments(), documentAnchors(), window.templateFactory({ catalogue: [{ id: 'article', label: 'Article', document: documentValue }] }),
    ] });
    const commands = editor.getPlugin<import('@morfira-dev/wysiwyg/plugins/templates').TemplateCommands>('templates')!;
    let reader: ReturnType<typeof createContentView> | undefined;
    try {
      editor.focus();
      editor.setSelection(7, 4);
      const before = editor.getHTML();
      const selection = editor.getSelection();
      const inserted = commands.insert('article');
      const insertSemantics = !!editor.surface.querySelector('h2[data-heading-id="introduction"]')
        && editor.surface.querySelector('[data-mw-node="mw:attachment"]')?.textContent === 'Guide.pdf';
      editor.undo();
      const undoInsert = editor.getHTML() === before && JSON.stringify(editor.getSelection()) === JSON.stringify(selection);
      const replaced = commands.replace('article');
      const replacement = editor.getHTML();
      editor.undo();
      const undoReplace = editor.getHTML() === before;
      editor.redo();
      const redo = editor.getHTML() === replacement;
      const canonical = editor.getJSON();
      reader = createContentView(readerHost, { value: canonical, schema: [...attachmentSchema, ...documentAnchorSchema], attachments: 'navigate', internalLinks: 'navigate' });
      const heading = reader.element.querySelector('h2')!;
      const internal = [...reader.element.querySelectorAll('a')].find((link) => link.textContent === 'Read introduction');
      const attachment = [...reader.element.querySelectorAll('a')].find((link) => link.textContent === 'Guide.pdf');
      return {
        inserted, insertSemantics, undoInsert, replaced, undoReplace, redo,
        canonicalPreserved: JSON.stringify(reader.getJSON()) === JSON.stringify(canonical),
        attachmentNavigable: attachment?.getAttribute('href') === new URL('/files/guide.pdf', document.baseURI).href,
        scopedInternalLink: !!heading.id && heading.id !== 'introduction' && internal?.hash === '#introduction' && internal.getAttribute('aria-controls') === heading.id,
        navigated: reader.navigateToHeading('introduction'),
        editorUntouched: editor.getHTML() === replacement,
      };
    }
    finally {
      reader?.destroy();
      editor.destroy();
      host.remove();
      readerHost.remove();
    }
  });
  expect(result).toEqual({ inserted: true, insertSemantics: true, undoInsert: true, replaced: true, undoReplace: true, redo: true, canonicalPreserved: true, attachmentNavigable: true, scopedInternalLink: true, navigated: true, editorUntouched: true });
});
