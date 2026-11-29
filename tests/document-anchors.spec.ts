import { expect, test } from '@playwright/test';
import '../playground/document-anchors/types.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/document-anchors.html');
  await expect.poll(() => page.evaluate(() => typeof window.anchorFixture?.commands)).toBe('object');
});

test('explicit heading identities survive renames and codec roundtrip with isolated history and duplicate refusal', async ({ page }) => {
  const result = await page.evaluate(() => {
    const { editor, commands, schema } = window.anchorFixture;
    const heading = commands.list()[0]!.heading;
    const initial = editor.getHTML();
    const set = commands.set(heading, 'Обзор');
    const link = commands.getLink(heading);
    const json = editor.getJSON();
    const roundtrip = schema.documentHTML(schema.validateDocument(json)) === editor.getHTML();
    editor.undo();
    const undo = editor.getHTML() === initial;
    editor.redo();
    const restored = commands.list()[0]!.heading;
    editor.transact(() => { restored.textContent = 'Renamed'; });
    const stable = commands.getLink(restored) === link;
    const beforeDuplicate = editor.getHTML();
    let duplicate = false;
    try { commands.set(commands.list()[1]!.heading, 'Обзор'); } catch { duplicate = true; }
    const unchanged = editor.getHTML() === beforeDuplicate;
    const removed = commands.remove(restored);
    editor.undo();
    const undoRemove = commands.getLink(commands.list()[0]!.heading) === link;
    return { set, link, roundtrip, undo, stable, duplicate, unchanged, removed, undoRemove,
      noNativeId: editor.surface.querySelector('[id],[name]') === null };
  });
  expect(result).toEqual({ set: true, link: '#%D0%9E%D0%B1%D0%B7%D0%BE%D1%80', roundtrip: true, undo: true, stable: true,
    duplicate: true, unchanged: true, removed: true, undoRemove: true, noNativeId: true });
});

test('internal links use literal labels, selection formatting and local navigation without hash or history effects', async ({ page }) => {
  const result = await page.evaluate(() => {
    const { editor, commands, reset } = window.anchorFixture;
    reset('<h2 data-heading-id="section">Heading</h2><p>Go here</p>');
    editor.focus();
    const paragraph = editor.surface.querySelector('p')!;
    const range = document.createRange();
    range.selectNodeContents(paragraph);
    range.collapse(false);
    document.getSelection()!.removeAllRanges();
    document.getSelection()!.addRange(range);
    const before = editor.getHTML();
    const inserted = commands.insertLink('section', '<b>Literal</b>');
    const anchor = editor.surface.querySelector('a')!;
    const literal = anchor.textContent === '<b>Literal</b>' && !anchor.querySelector('b') && anchor.getAttribute('href') === '#section';
    const withLink = editor.getHTML();
    const hash = location.hash;
    anchor.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 }));
    const local = location.hash === hash && editor.getHTML() === withLink;
    const jumped = editor.surface.querySelector('h2')!.contains(document.getSelection()!.anchorNode);
    editor.undo();
    const undo = editor.getHTML() === before;
    const restoredParagraph = editor.surface.querySelector('p')!;
    const selected = document.createRange();
    selected.selectNodeContents(restoredParagraph);
    document.getSelection()!.removeAllRanges();
    document.getSelection()!.addRange(selected);
    const selectedLink = commands.insertLink('section');
    const selectedText = editor.surface.querySelector('a')?.textContent;
    editor.setReadOnly(true);
    const retained = document.createRange();
    retained.selectNodeContents(editor.surface.querySelector('p')!);
    document.getSelection()!.removeAllRanges();
    document.getSelection()!.addRange(retained);
    const native = document.getSelection()!.getRangeAt(0).cloneRange();
    const readonly = commands.navigate('section') && !commands.set(commands.list()[0]!.heading, 'other');
    const after = document.getSelection()!.getRangeAt(0);
    return { inserted, literal: Boolean(literal), local, jumped, undo, selectedLink, selectedText, readonly,
      retainedRange: native.startContainer === after.startContainer && native.startOffset === after.startOffset
        && native.endContainer === after.endContainer && native.endOffset === after.endOffset };
  });
  expect(result).toEqual({ inserted: true, literal: true, local: true, jumped: true, undo: true, selectedLink: true,
    selectedText: 'Go here', readonly: true, retainedRange: true });
});

test('focus-time replacement and composition cannot redirect anchor commands and API replacement restores fresh use', async ({ page }) => {
  const result = await page.evaluate(() => {
    const { editor, commands, reset } = window.anchorFixture;
    reset('<h2 data-heading-id="first">First</h2><p>Draft</p>');
    editor.setSelection(5, 0);
    const focus = editor.surface.focus;
    let invoked = false;
    editor.surface.focus = (...args) => {
      focus.apply(editor.surface, args);
      if (!invoked) { invoked = true; editor.setHTML('<h2 data-heading-id="new">Replacement</h2><p>Retained</p>'); }
    };
    let applied: boolean;
    try { applied = commands.insertLink('first', 'Old draft'); }
    finally { editor.surface.focus = focus; }
    const replacement = editor.getText().includes('Replacement') && !editor.surface.querySelector('a');
    editor.surface.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }));
    const composing = !commands.set(commands.list()[0]!.heading, 'blocked') && !commands.navigate('new');
    editor.setHTML('<h2>Fresh</h2><p>Body</p>');
    const recovered = commands.set(commands.list()[0]!.heading, 'fresh');
    return { invoked, applied: applied!, replacement: Boolean(replacement), composing, recovered };
  });
  expect(result).toEqual({ invoked: true, applied: false, replacement: true, composing: true, recovered: true });
});

test('ambiguous imports, unsupported IDs and bounded profiles stay inert; cleanup removes per-editor authority', async ({ page }) => {
  const result = await page.evaluate(() => {
    const { editor, commands, reset, dispose } = window.anchorFixture;
    reset('<h2 data-heading-id="same">A</h2><h3 data-heading-id="same">B</h3><p><a href="#same">Ambiguous</a></p>');
    const duplicates = commands.list().every((entry) => entry.duplicate);
    const refused = commands.getLink(commands.list()[0]!.heading) === undefined && !commands.navigate('same') && !commands.insertLink('same', 'No');
    const hash = location.hash;
    editor.surface.querySelector('a')!.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    const noHash = location.hash === hash;
    let rejected = 0;
    for (const id of ['', 'has space', '\u0085', '\ud800', 'x'.repeat(65)]) {
      try { commands.set(commands.list()[0]!.heading, id); } catch { rejected++; }
    }
    reset('<h2 data-heading-id="allowed">Safe</h2><h3 data-heading-id="has space">Unsupported</h3>');
    const unsupported = commands.getLink(commands.list()[1]!.heading) === undefined;
    reset('<h2>Many</h2>'.repeat(501));
    const before = editor.getHTML();
    let bounded = false;
    try { commands.set(editor.surface.querySelector('h2')!, 'id'); } catch { bounded = true; }
    const unchanged = editor.getHTML() === before && !editor.canUndo();
    dispose();
    let disposed = false;
    try { commands.list(); } catch { disposed = true; }
    return { duplicates, refused, noHash, rejected, unsupported, bounded, unchanged, disposed };
  });
  expect(result).toEqual({ duplicates: true, refused: true, noHash: true, rejected: 5, unsupported: true,
    bounded: true, unchanged: true, disposed: true });
});
