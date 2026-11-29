import type { Editor, EditorPlugin } from '@morfira-dev/wysiwyg-core';
import { documentAnchorSchema } from './schema.js';
import { documentAnchorFragment, documentAnchorToken, validDocumentAnchorId } from './identity.js';
import type { DocumentAnchorCommands, DocumentAnchorEntry } from './types.js';

export { documentAnchorSchema } from './schema.js';
export type { DocumentAnchorCommands, DocumentAnchorEntry } from './types.js';

const headingSelector = 'h1,h2,h3,h4,h5,h6';
const protectedSelector = '[data-mw-node],pre,code,figure,figcaption,[hidden],[aria-hidden="true"]';

export const documentAnchors = (): EditorPlugin => ({
  name: 'document-anchors',
  schema: documentAnchorSchema,
  setup: (editor) => {
    const root = editor.surface;
    const document = root.ownerDocument;
    const view = document.defaultView!;
    let disposed = false;
    let composing = false;
    let revision = 0;
    const assertActive = (): void => { if (disposed) throw new Error('Document anchors have been disposed.'); };
    const owned = (): boolean => !disposed && root.isConnected && editor.element.contains(root)
      && root.ownerDocument === document && editor.element.ownerDocument === document;
    const eligible = (heading: unknown): heading is HTMLHeadingElement => heading instanceof view.HTMLElement
      && heading.ownerDocument === document && root.contains(heading) && heading.matches(headingSelector)
      && !heading.closest(protectedSelector)
      && [...heading.querySelectorAll('*')].every((node) => node.namespaceURI === 'http://www.w3.org/1999/xhtml');
    const mutable = (): boolean => owned() && !composing && !editor.isReadOnly();
    const list = (): readonly DocumentAnchorEntry[] => {
      assertActive();
      if (!owned()) return [];
      const headings = [...root.querySelectorAll(headingSelector)].filter(eligible);
      if (headings.length > 500) throw new RangeError('Document anchors support at most 500 ordinary headings.');
      const counts = new Map<string, number>();
      for (const heading of headings) {
        const id = heading.getAttribute('data-heading-id');
        if (validDocumentAnchorId(id)) counts.set(id, (counts.get(id) ?? 0) + 1);
      }
      return headings.map((heading) => {
        const raw = heading.getAttribute('data-heading-id');
        const id = validDocumentAnchorId(raw) ? raw : undefined;
        const title = (heading.textContent?.trim() ?? '').slice(0, 300).replace(/[\ud800-\udbff]$/, '');
        return { heading, title, level: Number(heading.localName.slice(1)), id, duplicate: !!id && counts.get(id)! > 1 };
      });
    };
    const resolve = (id: string): HTMLHeadingElement | undefined => {
      const entry = list().find((item) => item.id === id && !item.duplicate);
      return entry?.heading;
    };
    const mutate = (heading: HTMLHeadingElement, id?: string): boolean => {
      assertActive();
      if (id !== undefined && !validDocumentAnchorId(id)) throw new TypeError('Expected an opaque 1–64 character anchor ID without whitespace or controls.');
      if (!mutable() || !eligible(heading)) return false;
      const entries = list();
      if (id !== undefined && entries.some((entry) => entry.heading !== heading && entry.id === id))
        throw new RangeError('Another heading already has this anchor ID.');
      if (heading.getAttribute('data-heading-id') === (id ?? null)) return false;
      const epoch = revision;
      const html = editor.getHTML();
      let changed = false;
      editor.transact(() => {
        if (!mutable() || epoch !== revision || !eligible(heading) || editor.getHTML() !== html) return;
        if (id === undefined) heading.removeAttribute('data-heading-id');
        else heading.setAttribute('data-heading-id', id);
        changed = true;
      });
      return changed;
    };
    const currentRange = (): Range | undefined => {
      const native = document.getSelection();
      const range = native?.rangeCount === 1 ? native.getRangeAt(0) : undefined;
      return range && root.contains(range.startContainer) && root.contains(range.endContainer) ? range : undefined;
    };
    const ordinaryFlow = (range: Range): HTMLElement | undefined => {
      const elementAt = (node: Node): Element | null => node.nodeType === 1 ? node as Element : node.parentElement;
      const start = elementAt(range.startContainer);
      const end = elementAt(range.endContainer);
      const flow = start?.closest<HTMLElement>('p,h1,h2,h3,h4,h5,h6,li,blockquote,td,th');
      if (!flow || flow !== end?.closest('p,h1,h2,h3,h4,h5,h6,li,blockquote,td,th') || !root.contains(flow)) return;
      for (const endpoint of [start, end]) {
        for (let node = endpoint; node && node !== root; node = node.parentElement)
          if (node.namespaceURI !== 'http://www.w3.org/1999/xhtml' || node.matches(protectedSelector)) return;
      }
      for (const node of flow.querySelectorAll('*')) {
        if (range.intersectsNode(node) && (node.namespaceURI !== 'http://www.w3.org/1999/xhtml'
          || node.matches(protectedSelector) || node.localName === 'img' || node.localName === 'a')) return;
      }
      return flow;
    };
    const insertLink = (id: string, label?: string): boolean => {
      assertActive();
      if (!validDocumentAnchorId(id)) throw new TypeError('Invalid document anchor ID.');
      if (label !== undefined && (typeof label !== 'string' || !label.length || label.length > 20000 || /[\u0000-\u001f\u007f-\u009f]/.test(label)))
        throw new TypeError('Link labels must be bounded nonempty literal text.');
      if (!mutable()) return false;
      const target = resolve(id);
      const range = currentRange();
      const flow = range && ordinaryFlow(range);
      const offsets = editor.getSelection();
      const collapsed = range?.collapsed;
      if (!target || !range || !flow || !offsets || collapsed && label === undefined || !collapsed && label !== undefined) return false;
      const handle = editor.selection.capture();
      if (!handle) return false;
      const epoch = revision;
      const html = editor.getHTML();
      const expected = range.cloneRange();
      const native = document.getSelection()!;
      const backward = !collapsed && native.anchorNode === range.endContainer && native.anchorOffset === range.endOffset;
      const accepts = (): boolean => {
        const actual = currentRange();
        return mutable() && epoch === revision && editor.getHTML() === html && editor.selection.isCurrent(handle)
          && resolve(id) === target && !!actual && actual.startContainer === expected.startContainer && actual.startOffset === expected.startOffset
          && actual.endContainer === expected.endContainer && actual.endOffset === expected.endOffset;
      };
      try {
        editor.focus();
        if (!accepts()) return false;
        let applied = false;
        editor.transact(() => {
          if (!accepts()) return;
          editor.format('link', { href: documentAnchorFragment(id)!, target: '_self', ...(collapsed ? { text: label } : {}) });
          const after = editor.getSelection();
          const actual = currentRange();
          const expectedIndex = offsets.index + (collapsed ? label!.length : 0);
          if (!mutable() || epoch !== revision || !after || after.index !== expectedIndex || after.length !== offsets.length
            || !actual || collapsed && (!flow.contains(actual.startContainer) || !flow.contains(actual.endContainer)))
            throw new Error('The document link target changed during focus.');
          if (backward) native.setBaseAndExtent(actual.endContainer, actual.endOffset, actual.startContainer, actual.startOffset);
          applied = true;
        });
        return applied;
      }
      finally { editor.selection.release(handle); }
    };
    const navigate = (id: string): boolean => {
      assertActive();
      if (!validDocumentAnchorId(id) || !owned() || composing) return false;
      const target = resolve(id);
      if (!target || !target.getClientRects().length) return false;
      const epoch = revision;
      const readonly = editor.isReadOnly();
      const html = editor.getHTML();
      const accepts = (): boolean => owned() && !composing && epoch === revision && editor.isReadOnly() === readonly
        && editor.getHTML() === html && resolve(id) === target && eligible(target);
      if (!readonly) {
        editor.focus();
        if (!accepts()) return false;
        const range = document.createRange();
        range.selectNodeContents(target);
        range.collapse(true);
        const native = document.getSelection();
        if (!native || !accepts()) return false;
        native.removeAllRanges();
        native.addRange(range);
        if (!accepts()) return false;
      }
      if (!accepts()) return false;
      target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
      return accepts();
    };
    const click = (event: MouseEvent): void => {
      if (disposed || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey
        || !(event.target instanceof view.Element)) return;
      const anchor = event.target.closest('a');
      if (!anchor || !root.contains(anchor) || anchor.closest(protectedSelector)) return;
      const href = anchor.getAttribute('href') ?? '';
      if (!href.startsWith('#')) return;
      event.preventDefault();
      const id = documentAnchorToken(href);
      if (id) {
        try { navigate(id); }
        catch { /* Unsupported/over-limit documents retain an inert internal link. */ }
      }
    };
    const start = (): void => {
      composing = true;
      revision++;
    };
    const end = (): void => { composing = false; };
    root.addEventListener('click', click);
    root.addEventListener('compositionstart', start, true);
    root.addEventListener('compositionend', end, true);
    const unsubscribe = editor.subscribe((change) => {
      revision++;
      if (change.source === 'api') composing = false;
    });
    const unreadonly = editor.events.on('readonlychange', (readOnly) => {
      revision++;
      if (readOnly) composing = false;
    });
    const commands: DocumentAnchorCommands = {
      list,
      set: (heading, id) => mutate(heading, id),
      remove: (heading) => mutate(heading),
      getLink: (heading) => {
        assertActive();
        const entry = list().find((item) => item.heading === heading);
        return entry?.id && !entry.duplicate ? documentAnchorFragment(entry.id) : undefined;
      },
      insertLink,
      navigate,
    };
    const unprovide = editor.providePlugin('document-anchors', commands);
    return () => {
      if (disposed) return;
      disposed = true;
      revision++;
      root.removeEventListener('click', click);
      root.removeEventListener('compositionstart', start, true);
      root.removeEventListener('compositionend', end, true);
      unsubscribe();
      unreadonly();
      unprovide();
    };
  },
});

export const documentAnchorCommands = (editor: Editor): DocumentAnchorCommands => {
  const commands = editor.getPlugin<DocumentAnchorCommands>('document-anchors');
  if (!commands) throw new Error('Document anchors are not installed.');
  return commands;
};
