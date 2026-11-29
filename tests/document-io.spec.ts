import { expect, test } from '@playwright/test';
import '../playground/document-io/types.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/document-io.html');
  await expect.poll(() => page.evaluate(() => !!window.documentIOFixture)).toBe(true);
});

test('explicit import preserves one-step content and selection history and resets pending formats', async ({ page }) => {
  const result = await page.evaluate(() => {
    const { editor, api } = window.documentIOFixture;
    const before = editor.getHTML();
    const selection = editor.getSelection();
    const imported = api.import({ format: 'html', content: '<h2>Imported</h2><p>Body</p>' });
    const accepted = editor.getHTML();
    editor.undo();
    const undo = editor.getHTML() === before && JSON.stringify(selection) === JSON.stringify(editor.getSelection());
    editor.redo();
    const redo = editor.getHTML() === accepted;
    const noop = !api.import({ format: 'html', content: accepted });
    editor.undo();
    const noExtraHistory = editor.getHTML() === before;
    editor.setSelection(0);
    editor.format('bold', true);
    api.import({ format: 'json', content: JSON.stringify({ version: 1, children: [] }) });
    const emptyEditable = editor.getHTML() === '<p><br></p>';
    editor.insertTextAtCaret('Plain');
    const plain = editor.getText() === 'Plain' && !editor.surface.querySelector('b,strong');
    editor.setHTML('<p><br></p>');
    editor.focus();
    editor.setSelection(0);
    editor.format('bold', true);
    const emptyNoop = !api.import({ format: 'json', content: '{"version":1,"children":[]}' });
    const noopFormat = editor.getFormats().bold === true;
    editor.insertTextAtCaret('Bold');
    const noopTyping = editor.surface.querySelector('strong')?.textContent === 'Bold';
    editor.undo();
    const noopHistory = editor.getHTML() === '<p><br></p>';
    return { imported, undo, redo, noop, noExtraHistory, emptyEditable, plain, emptyNoop, noopFormat, noopTyping, noopHistory };
  });
  expect(result).toEqual({ imported: true, undo: true, redo: true, noop: true, noExtraHistory: true, emptyEditable: true, plain: true, emptyNoop: true, noopFormat: true, noopTyping: true, noopHistory: true });
});

test('previews remain inert and bounded; malformed inputs cannot mutate history or document', async ({ page }) => {
  const requests: string[] = [];
  await page.route('https://document-io.example/**', async (route) => { requests.push(route.request().url()); await route.abort(); });
  const result = await page.evaluate(() => {
    const { editor, api } = window.documentIOFixture;
    const before = editor.getHTML();
    const preview = api.preview({ format: 'html', content: '<p onclick="alert(1)">Safe<script>alert(1)</script><a href="javascript:alert(1)">link</a></p><img src="https://document-io.example/image.png" onerror="alert(1)">' });
    let rejected = 0;
    for (const input of [
      { format: 'json', content: '{' },
      { format: 'json', content: '{"version":2,"children":[]}' },
      { format: 'html', content: 'x'.repeat(5000001) },
      { format: 'json', content: JSON.stringify({ version: 1, children: [{ type: 'element', tag: 'span', attributes: { 'data-mw-node': 'app:missing' }, children: [] }] }) },
    ] as const) {
      try { api.import(input); } catch { rejected++; }
    }
    preview.document.children.length = 0;
    return { rejected, unchanged: editor.getHTML() === before, safe: !/onclick|onerror|javascript:|<script/.test(preview.html), resourceRetained: preview.html.includes('https://document-io.example/image.png'), detached: api.preview({ format: 'html', content: '<p>Detached</p>' }).document.children.length === 1 };
  });
  expect(result).toEqual({ rejected: 4, unchanged: true, safe: true, resourceRetained: true, detached: true });
  expect(requests).toEqual([]);
});

test('registered semantics survive HTML and JSON; unsupported Markdown semantics reject while export stays observational in readonly', async ({ page }) => {
  const result = await page.evaluate(() => {
    const { editor, api } = window.documentIOFixture;
    const plainMarkdown = api.export('markdown');
    api.import({ format: 'html', content: '<h2 data-heading-id="intro">Intro</h2><p><a href="#intro">Go</a> <span data-mw-node="mw:attachment" data-url="/guide.pdf" data-size="42">Guide</span></p>' });
    const canonical = editor.getHTML();
    const selection = editor.getSelection();
    editor.setReadOnly(true);
    const html = api.export('html');
    const json = api.export('json');
    let semanticMarkdownRefused = false;
    try { api.export('markdown'); } catch { semanticMarkdownRefused = true; }
    const markdownPreview = api.preview({ format: 'markdown', content: '# Heading\n\n**Body**' });
    const observational = editor.getHTML() === canonical && JSON.stringify(selection) === JSON.stringify(editor.getSelection());
    const readonlyRefused = !api.import({ format: 'html', content: '<p>Refused</p>' });
    editor.setReadOnly(false);
    editor.focus();
    editor.setSelection(0);
    api.import({ format: 'html', content: '<p>Interim</p>' });
    const jsonImported = api.import({ format: 'json', content: json.content }) && editor.getHTML() === canonical;
    editor.undo();
    const jsonUndo = editor.getHTML() === '<p>Interim</p>';
    editor.redo();
    return {
      htmlPreserves: html.content === canonical,
      jsonPreserves: api.preview({ format: 'json', content: json.content }).html === canonical,
      semanticMarkdownRefused,
      markdownPreview: markdownPreview.html.includes('<h1>Heading</h1>') && markdownPreview.warnings.length > 0,
      fixedFiles: [html.extension, json.extension, plainMarkdown.extension].join(',') === '.html,.json,.md' && plainMarkdown.warnings.length > 0,
      observational, readonlyRefused, jsonImported, jsonUndo, jsonRedo: editor.getHTML() === canonical,
    };
  });
  expect(result).toEqual({ htmlPreserves: true, jsonPreserves: true, semanticMarkdownRefused: true, markdownPreview: true, fixedFiles: true, observational: true, readonlyRefused: true, jsonImported: true, jsonUndo: true, jsonRedo: true });
});

test('focus-time intent and revision changes refuse imports; IME cancellation and disposal expire authority', async ({ page }) => {
  const result = await page.evaluate(() => {
    const { editor, api } = window.documentIOFixture;
    const input = { format: 'html' as const, content: '<p>Imported</p>' };
    const focus = editor.surface.focus;
    let calls = 0;
    editor.surface.focus = (...args) => {
      focus.apply(editor.surface, args);
      if (++calls === 1) {
        editor.setSelection(0);
        const wrapped = editor.surface.focus;
        editor.surface.focus = focus;
        try { editor.format('bold', true); }
        finally { editor.surface.focus = wrapped; }
      }
    };
    let refused: boolean;
    try { refused = !api.import(input); }
    finally { editor.surface.focus = focus; }
    const focusFormatPreserved = editor.getFormats().bold === true;
    const focusSelectionPreserved = editor.getSelection()?.index === 0 && editor.getSelection()?.length === 0;
    const original = editor.surface.querySelector('p')!.firstChild as Text;
    let edited = false;
    editor.surface.focus = (...args) => {
      focus.apply(editor.surface, args);
      if (edited) return;
      edited = true;
      editor.transact(() => original.appendData('x'));
      editor.transact(() => original.deleteData(original.length - 1, 1));
    };
    let revisionRefused: boolean;
    try { revisionRefused = !api.import(input); }
    finally { editor.surface.focus = focus; }
    editor.surface.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }));
    const imeRefused = !api.import(input);
    editor.setHTML('<p>Fresh</p>');
    editor.focus();
    editor.setSelection(0);
    const recovered = api.import(input);
    editor.destroy();
    let disposed = false;
    try { api.export('html'); } catch { disposed = true; }
    return { refused, focusFormatPreserved, focusSelectionPreserved, revisionRefused, edited, imeRefused, recovered, disposed };
  });
  expect(result).toEqual({ refused: true, focusFormatPreserved: true, focusSelectionPreserved: true, revisionRefused: true, edited: true, imeRefused: true, recovered: true, disposed: true });
});
