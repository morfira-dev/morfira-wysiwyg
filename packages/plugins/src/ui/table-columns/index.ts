import { localize } from '@morfira-dev/wysiwyg-core';
import type { Editor } from '@morfira-dev/wysiwyg-core';
import { tableColumnCommands } from '../../table-columns/index.js';
import { tableCommands, tableSelectionChange } from '../../tables/index.js';
import { getTableSelection } from '../../tables/selection.js';
import { createFormSelection } from '../shared/selection.js';
import { ordinaryTableRange, sameTableRegion } from '../shared/table-selection.js';
import { tableColumnFormMessages } from './messages.js';
import type { TableColumnFormController, TableColumnFormMessageKey, TableColumnFormOptions, TableColumnFormTarget } from './types.js';
export type { TableColumnFormController, TableColumnFormOptions } from './types.js';

const sameRange = (left: Range, right: Range) => left.startContainer === right.startContainer
  && left.startOffset === right.startOffset && left.endContainer === right.endContainer && left.endOffset === right.endOffset;

export const createTableColumnForm = (host: HTMLElement, editor: Editor, options: TableColumnFormOptions = {}): TableColumnFormController => {
  const api = tableColumnCommands(editor);
  const tables = tableCommands(editor);
  const root = editor.surface;
  const document = root.ownerDocument;
  if (!host || !host.isConnected || host.ownerDocument !== document || host.childNodes.length
    || host.namespaceURI !== 'http://www.w3.org/1999/xhtml' || host.closest('[contenteditable]')
    || root.contains(host) || host.contains(editor.element)) throw new TypeError('Column widths require an empty external HTML host.');
  if (!options || typeof options !== 'object' || Array.isArray(options)
    || Object.keys(options).some((key) => !['label', 'onError'].includes(key))
    || options.label !== undefined && (typeof options.label !== 'string' || options.label.length > 160)
    || options.onError !== undefined && typeof options.onError !== 'function') throw new TypeError('Invalid column width form options.');
  const form = document.createElement('section');
  form.className = 'mw-table-column-form';
  form.setAttribute('role', 'form');
  const fieldset = document.createElement('fieldset');
  const label = document.createElement('label');
  const caption = document.createElement('span');
  const width = document.createElement('input');
  width.type = 'text';
  width.maxLength = 6;
  width.inputMode = 'text';
  label.append(caption, width);
  const summary = document.createElement('p');
  summary.className = 'mw-table-column-summary';
  const apply = document.createElement('button');
  const reset = document.createElement('button');
  apply.type = reset.type = 'button';
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  fieldset.append(label, summary, apply, reset);
  form.append(fieldset, status);
  host.append(form);
  const originalParent = host.parentNode;
  const selection = createFormSelection(editor);
  const cleanups: (() => void)[] = [];
  let observer: MutationObserver | undefined;
  let disposed = false;
  let composing = false;
  let fieldComposing = false;
  let restoring = false;
  let focusing = false;
  let focusChanged = false;
  let dirty = false;
  let revision = 0;
  let current: TableColumnFormTarget | undefined;
  let statusKey: TableColumnFormMessageKey = 'ready';
  let firstColumn = -1;
  let lastColumn = -1;
  const text = (key: TableColumnFormMessageKey) => localize(editor.getLocale(), key, tableColumnFormMessages);
  const owns = () => host.isConnected && host.ownerDocument === document && host.parentNode === originalParent
    && form.parentElement === host && !host.closest('[contenteditable]') && !root.contains(host) && !host.contains(editor.element);
  const focusedEditor = () => document.activeElement === root || root.contains(document.activeElement);
  const nativeRange = () => {
    const native = document.getSelection();
    return native?.rangeCount === 1 ? native.getRangeAt(0).cloneRange() : undefined;
  };
  const same = (expected: TableColumnFormTarget, actual: NonNullable<ReturnType<typeof getTableSelection>>) => sameTableRegion(expected.state, actual)
    && expected.state.explicit === actual.explicit && expected.state.revision === actual.revision
    && expected.state.rows === actual.rows && expected.state.columns === actual.columns;
  const eligible = (target: TableColumnFormTarget) => {
    if (disposed || !owns() || composing || editor.isReadOnly() || target.revision !== revision || !ordinaryTableRange(editor, target.range)) return false;
    const state = getTableSelection(editor, target.range);
    return !!state && same(target, state);
  };
  const clear = () => {
    current = undefined;
    dirty = false;
    width.value = '';
  };
  const render = () => {
    if (disposed) return;
    form.setAttribute('aria-label', options.label ?? text('label'));
    caption.textContent = text('width');
    width.setAttribute('aria-label', caption.textContent);
    width.title = text('keyboardHint');
    apply.textContent = text('apply');
    reset.textContent = text('reset');
    fieldset.disabled = !current || composing || editor.isReadOnly() || !owns();
    apply.disabled = fieldset.disabled || fieldComposing || !dirty;
    reset.disabled = fieldset.disabled || fieldComposing;
    status.textContent = text(statusKey);
    summary.textContent = current ? `${text('columns')}: ${firstColumn + 1}–${lastColumn + 1}` : '';
  };
  const refresh = () => {
    if (disposed || restoring) return;
    if (!owns()) { destroy(); return; }
    if (focusedEditor() && !composing && !editor.isReadOnly()) {
      const range = nativeRange();
      const state = range && ordinaryTableRange(editor, range) ? getTableSelection(editor, range) : undefined;
      const value = state ? api.getState() : undefined;
      if (range && state && value && !value.disabled) {
        if (!current || current.revision !== revision || !same(current, state)) dirty = false;
        current = { range, state, revision };
        selection.capture();
        if (!dirty) width.value = typeof value.width === 'string' && value.width !== 'mixed' ? value.width : '';
        width.placeholder = value.width === 'mixed' ? text('mixed') : text('unset');
        firstColumn = value.startColumn;
        lastColumn = value.endColumn;
      }
      else clear();
    }
    else if (!current || !eligible(current) || !form.contains(document.activeElement)) clear();
    if (!current) summary.textContent = '';
    render();
  };
  const report = (error: unknown) => {
    statusKey = 'error';
    try { options.onError?.(error); }
    catch { /* Diagnostics cannot own the selection or command. */ }
    render();
  };
  const submit = (value: string | false) => {
    if (disposed || restoring || composing || fieldComposing || editor.isReadOnly() || !current || !owns()) return;
    const previous = current;
    if (!eligible(previous)) { clear(); statusKey = 'stale'; render(); return; }
    restoring = true;
    focusing = true;
    focusChanged = false;
    try {
      const restored = selection.restore(() => {
        if (!eligible(previous) || !focusedEditor()) return false;
        const range = nativeRange();
        if (!range || !ordinaryTableRange(editor, range)) return false;
        const target = getTableSelection(editor, range);
        return !!target && same(previous, target) && sameRange(previous.range, range);
      }, true);
      focusing = false;
      if (!restored || focusChanged || !eligible(previous)) { clear(); statusKey = 'stale'; return; }
      const target = getTableSelection(editor);
      if (!target || !same(previous, target)) { clear(); statusKey = 'stale'; return; }
      if (api.setWidth(value)) { dirty = false; statusKey = 'applied'; }
    }
    catch (error) { report(error); }
    finally {
      focusing = false;
      restoring = false;
      refresh();
    }
  };
  const listen = (target: EventTarget, name: string, listener: EventListener, capture = false) => {
    target.addEventListener(name, listener, capture);
    cleanups.push(() => target.removeEventListener(name, listener, capture));
  };
  const destroy = () => {
    if (disposed) return;
    disposed = true;
    current = undefined;
    observer?.disconnect();
    observer = undefined;
    for (const cleanup of cleanups.splice(0).reverse()) cleanup();
    selection.destroy();
    form.remove();
  };
  try {
    cleanups.push(tables.registerSelectionHost(host));
    listen(form, 'pointerdown', () => selection.capture(), true);
    for (const button of [apply, reset]) listen(button, 'pointerdown', (event) => { if (current && !composing && !editor.isReadOnly()) event.preventDefault(); });
    listen(width, 'input', () => { dirty = true; render(); });
    listen(width, 'compositionstart', () => { fieldComposing = true; render(); });
    listen(width, 'compositionend', () => { fieldComposing = false; render(); });
    listen(apply, 'click', () => submit(width.value));
    listen(reset, 'click', () => submit(false));
    listen(width, 'keydown', ((event: KeyboardEvent) => {
      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.ctrlKey || event.metaKey || event.altKey
          || disposed || restoring || composing || fieldComposing || editor.isReadOnly() || !current || !eligible(current)) return;
        if (!/^[1-9]\d{1,3}px$/.test(width.value)) return;
        const pixels = Number(width.value.slice(0, -2));
        if (pixels < 20 || pixels > 1000) return;
        const step = event.shiftKey ? 50 : 10;
        const next = Math.max(20, Math.min(1000, pixels + (event.key === 'ArrowUp' ? step : -step)));
        event.preventDefault();
        if (next !== pixels) {
          width.value = `${next}px`;
          dirty = true;
          render();
        }
        return;
      }
      if (event.key !== 'Enter' || event.defaultPrevented || event.isComposing || event.keyCode === 229
        || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      submit(width.value);
    }) as EventListener);
    cleanups.push(editor.onSelectionChange(() => {
      if (focusing && current) {
        const range = nativeRange();
        const target = range && getTableSelection(editor, range);
        if (!target || !range || !same(current, target) || !sameRange(current.range, range)) focusChanged = true;
      }
      refresh();
    }));
    cleanups.push(editor.events.on(tableSelectionChange, refresh));
    listen(root, 'click', refresh);
    listen(document, 'focusin', refresh);
    cleanups.push(editor.subscribe((change) => {
      revision++;
      if (change.source === 'api') composing = false;
      if (!restoring || change.source === 'api') clear();
      refresh();
    }));
    cleanups.push(editor.events.on('localechange', refresh));
    cleanups.push(editor.events.on('readonlychange', () => { revision++; composing = false; clear(); refresh(); }));
    listen(root, 'compositionstart', () => { composing = true; revision++; render(); });
    listen(root, 'compositionend', () => { composing = false; clear(); refresh(); });
    cleanups.push(editor.events.on('destroy', destroy));
    observer = new document.defaultView!.MutationObserver(() => { if (!owns()) destroy(); });
    for (let ancestor: Node | null = host; ancestor; ancestor = ancestor.parentNode)
      observer.observe(ancestor, ancestor.nodeType === 1 ? { childList: true, attributes: true, attributeFilter: ['contenteditable'] } : { childList: true });
    refresh();
  }
  catch (error) { destroy(); throw error; }
  return { element: form, refresh, destroy };
};
