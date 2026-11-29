import type { Editor, EditorPlugin } from '@morfira-dev/wysiwyg-core';
import { snapshotCatalogue } from './catalogue.js';
import type { DocumentTemplate, TemplateCommands, TemplatesOptions } from './types.js';

export type { DocumentTemplate, TemplateCommands, TemplateSummary, TemplatesOptions } from './types.js';

const sameRange = (a: Range, b: Range): boolean => a.startContainer === b.startContainer && a.startOffset === b.startOffset
  && a.endContainer === b.endContainer && a.endOffset === b.endOffset;

export const templates = (options: TemplatesOptions): EditorPlugin => {
  if (!options || typeof options !== 'object' || Array.isArray(options) || Object.keys(options).some((key) => key !== 'catalogue'))
    throw new TypeError('Expected template catalogue options.');
  const catalogue = snapshotCatalogue(options.catalogue);
  return {
    name: 'templates',
    setup: (editor) => {
      // Validate every entry before registration; one invalid item cannot leave a partial catalogue.
      const entries: readonly DocumentTemplate[] = catalogue.map((entry) => ({
        ...entry, document: editor.schema.parseHTML(editor.schema.documentHTML(editor.schema.validateDocument(entry.document))),
      }));
      let disposed = false;
      let composing = false;
      const root = editor.surface;
      const owner = root.ownerDocument;
      const assertActive = () => { if (disposed) throw new Error('Template plugin has been disposed.'); };
      const get = (id: string): DocumentTemplate => {
        assertActive();
        const entry = entries.find((candidate) => candidate.id === id);
        if (!entry) throw new RangeError('Unknown template ID.');
        return { id: entry.id, label: entry.label, document: editor.schema.validateDocument(entry.document) };
      };
      const nativeRange = (): Range | undefined => {
        const selection = owner.getSelection();
        const range = selection?.rangeCount === 1 ? selection.getRangeAt(0) : undefined;
        if (range && (range.startContainer === root || root.contains(range.startContainer))
          && (range.endContainer === root || root.contains(range.endContainer))) return range.cloneRange();
      };
      const mutable = (): boolean => !disposed && root.isConnected && !editor.isReadOnly() && !composing;
      const insert = (id: string): boolean => {
        const entry = get(id);
        if (!mutable()) return false;
        const handle = editor.selection.capture();
        if (!handle) return false;
        try {
          const expected = editor.selection.getRange(handle);
          if (!expected) return false;
          const html = editor.getHTML();
          const source = editor.schema.documentHTML(entry.document);
          let applied = false;
          editor.transact(() => {
            const actual = nativeRange();
            if (!mutable() || !editor.selection.isCurrent(handle) || editor.getHTML() !== html
              || !actual || !sameRange(expected, actual)) return;
            editor.insertHTML(source);
            applied = true;
          });
          return applied && !disposed && editor.getHTML() !== html;
        }
        finally { editor.selection.release(handle); }
      };
      const replace = (id: string): boolean => {
        const entry = get(id);
        if (!mutable()) return false;
        const before = editor.getHTML();
        if (editor.schema.documentHTML(entry.document) === before) return false;
        let changed = false;
        editor.transact((surface) => {
          if (!mutable() || editor.getHTML() !== before) return;
          const value = editor.schema.validateDocument(entry.document);
          if (!value.children.length) value.children.push({ type: 'element', tag: 'p', attributes: {}, children: [{ type: 'element', tag: 'br', attributes: {}, children: [] }] });
          const fragment = editor.schema.renderDocument(value);
          if (!mutable() || editor.getHTML() !== before) return;
          const intended = editor.schema.documentHTML(value);
          surface.replaceChildren(fragment);
          const first = surface.firstElementChild;
          const caret = owner.createRange();
          const ordinary = first && /^(p|h[1-6])$/.test(first.localName) && !first.hasAttribute('data-mw-node');
          if (ordinary && first) caret.setStart(first, 0);
          else if (surface.firstChild?.nodeType === 3) caret.setStart(surface.firstChild, 0);
          else caret.setStart(surface, 0);
          caret.collapse(true);
          const selection = owner.getSelection();
          selection?.removeAllRanges();
          selection?.addRange(caret);
          const actual = selection?.rangeCount === 1 ? selection.getRangeAt(0) : undefined;
          if (!mutable() || !actual || !sameRange(actual, caret) || editor.getHTML() !== intended)
            throw new Error('The replacement target changed during selection placement.');
          changed = true;
        }, { resetTyping: true });
        return changed && !disposed && editor.getHTML() !== before;
      };
      const start = () => { composing = true; };
      const end = () => { composing = false; };
      root.addEventListener('compositionstart', start);
      root.addEventListener('compositionend', end);
      const stopChange = editor.subscribe((change) => { if (change.source === 'api') composing = false; });
      const stopReadonly = editor.events.on('readonlychange', (value) => { if (value) composing = false; });
      const unregister = editor.providePlugin<TemplateCommands>('templates', {
        list: () => { assertActive(); return entries.map(({ id, label }) => ({ id, label })); }, get, insert, replace,
      });
      return () => {
        disposed = true;
        root.removeEventListener('compositionstart', start);
        root.removeEventListener('compositionend', end);
        stopChange();
        stopReadonly();
        unregister();
      };
    },
  };
};

export const templateCommands = (editor: Editor): TemplateCommands => {
  const api = editor.getPlugin<TemplateCommands>('templates');
  if (!api) throw new Error('Install templates() first.');
  return api;
};
