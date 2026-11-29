import type { Editor, EditorDocument, EditorPlugin } from '@morfira-dev/wysiwyg-core';
import { parseMarkdown, serializeMarkdown } from '../codecs/markdown/index.js';
import type { DocumentFormatMetadata } from './internal-types.js';
import type { DocumentFormat, DocumentIOCommands, DocumentIOExport, DocumentIOInput, DocumentIOPreview } from './types.js';

export type { DocumentFormat, DocumentIOCommands, DocumentIOExport, DocumentIOInput, DocumentIOPreview } from './types.js';

const key = 'document-io';
const markdownWarning = 'Markdown preserves only the supported codec profile; formatting and heading metadata may be lost. Unsupported semantic nodes are rejected.';
const bounded = (content: string): string => {
  if (content.length > 5000000) throw new RangeError('Document content exceeds 5000000 UTF-16 units.');
  return content;
};
const formatMetadata = (format: DocumentFormat): DocumentFormatMetadata => {
  if (format === 'html') return { format, mimeType: 'text/html;charset=utf-8', extension: '.html' };
  if (format === 'json') return { format, mimeType: 'application/json;charset=utf-8', extension: '.json' };
  if (format === 'markdown') return { format, mimeType: 'text/markdown;charset=utf-8', extension: '.md' };
  throw new TypeError('Unsupported document format.');
};
const sameRange = (first: Range, second: Range): boolean => first.startContainer === second.startContainer
  && first.startOffset === second.startOffset && first.endContainer === second.endContainer && first.endOffset === second.endOffset;

export const documentIO = (): EditorPlugin => ({
  name: key,
  setup: (editor) => {
    const root = editor.surface;
    const owner = root.ownerDocument;
    let disposed = false;
    let composing = false;
    const active = () => { if (disposed) throw new Error('Document IO has been disposed.'); };
    const mutable = () => !disposed && root.isConnected && !composing && !editor.isReadOnly();
    const serialize = (document: EditorDocument, format: DocumentFormat): string => {
      if (format === 'json') return bounded(JSON.stringify(document, null, 2));
      const html = editor.schema.documentHTML(document);
      if (format === 'html') return bounded(html);
      return bounded(serializeMarkdown(document));
    };
    const preview = (input: DocumentIOInput): DocumentIOPreview => {
      active();
      if (!input || typeof input !== 'object' || Array.isArray(input)
        || Object.keys(input).some((name) => name !== 'format' && name !== 'content')
        || typeof input.content !== 'string') throw new TypeError('Expected a literal document input.');
      const { format } = formatMetadata(input.format);
      const content = input.content;
      bounded(content);
      const parsed = format === 'json' ? editor.schema.validateDocument(JSON.parse(content))
        : format === 'html' ? editor.schema.parseHTML(content) : editor.schema.validateDocument(parseMarkdown(content));
      // HTML parser normalization makes later render/history placeholders deterministic.
      const document = editor.schema.parseHTML(editor.schema.documentHTML(parsed));
      const html = bounded(editor.schema.documentHTML(document));
      return { document, html, normalized: serialize(document, format), warnings: format === 'markdown' ? [markdownWarning] : [] };
    };
    const commands: DocumentIOCommands = {
      preview,
      export: (format): DocumentIOExport => {
        active();
        const metadata = formatMetadata(format);
        const document = editor.schema.validateDocument(editor.getJSON());
        return { ...metadata, content: serialize(document, format), warnings: format === 'markdown' ? [markdownWarning] : [] };
      },
      import: (input) => {
        const checked = preview(input);
        if (!mutable()) return false;
        const value = editor.schema.validateDocument(checked.document);
        if (!value.children.length) value.children.push({ type: 'element', tag: 'p', attributes: {}, children: [{ type: 'element', tag: 'br', attributes: {}, children: [] }] });
        const intended = editor.schema.documentHTML(value);
        const before = editor.getHTML();
        if (intended === before) return false;
        const handle = editor.selection.capture();
        if (!handle) return false;
        let changed = false;
        const refused = new Error('The import target is no longer current.');
        try {
          const expected = editor.selection.getRange(handle);
          if (!expected) return false;
          editor.transact((surface) => {
            const selection = owner.getSelection();
            const actual = selection?.rangeCount === 1 ? selection.getRangeAt(0) : undefined;
            if (!mutable() || !editor.selection.isCurrent(handle) || editor.getHTML() !== before
              || !actual || !sameRange(actual, expected)) throw refused;
            const fragment = editor.schema.renderDocument(value);
            surface.replaceChildren(fragment);
            const caret = owner.createRange();
            const first = surface.firstElementChild;
            if (first && /^(p|h[1-6])$/.test(first.localName) && !first.hasAttribute('data-mw-node')) caret.setStart(first, 0);
            else if (surface.firstChild?.nodeType === 3) caret.setStart(surface.firstChild, 0);
            else caret.setStart(surface, 0);
            caret.collapse(true);
            selection?.removeAllRanges();
            selection?.addRange(caret);
            const final = selection?.rangeCount === 1 ? selection.getRangeAt(0) : undefined;
            if (!mutable() || !final || !sameRange(final, caret) || editor.getHTML() !== intended)
              throw refused;
            changed = true;
          }, { resetTyping: true });
          return changed && !disposed && editor.getHTML() !== before;
        }
        catch (error) {
          if (error !== refused) throw error;
          return false;
        }
        finally { editor.selection.release(handle); }
      },
    };
    const unregister = editor.providePlugin<DocumentIOCommands>(key, commands);
    const start = () => { composing = true; };
    const end = () => { composing = false; };
    root.addEventListener('compositionstart', start);
    root.addEventListener('compositionend', end);
    const stopChange = editor.subscribe((change) => { if (change.source === 'api') composing = false; });
    const stopReadonly = editor.events.on('readonlychange', (value) => { if (value) composing = false; });
    return () => {
      if (disposed) return;
      disposed = true;
      stopChange();
      stopReadonly();
      root.removeEventListener('compositionstart', start);
      root.removeEventListener('compositionend', end);
      unregister();
    };
  },
});

export const documentIOCommands = (editor: Editor): DocumentIOCommands => {
  const commands = editor.getPlugin<DocumentIOCommands>(key);
  if (!commands) throw new Error('Install documentIO() first.');
  return commands;
};
