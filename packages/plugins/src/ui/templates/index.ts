import { localize } from '@morfira-dev/wysiwyg-core';
import type { Editor, EditorSelectionHandle } from '@morfira-dev/wysiwyg-core';
import { templateCommands } from '../../templates/index.js';
import { templatePickerMessages } from './messages.js';
import type { TemplatePickerController, TemplatePickerOptions } from './types.js';

export type { TemplatePickerController, TemplatePickerOptions } from './types.js';
export { templatePickerMessages } from './messages.js';
const sameRange = (a: Range, b: Range): boolean => a.startContainer === b.startContainer && a.startOffset === b.startOffset
  && a.endContainer === b.endContainer && a.endOffset === b.endOffset;

export const createTemplatePicker = (host: HTMLElement, editor: Editor, options: TemplatePickerOptions = {}): TemplatePickerController => {
  const root = editor.surface;
  const document = root.ownerDocument;
  if (!host || !host.isConnected || host.ownerDocument !== document || host.hasChildNodes() || root.contains(host)
    || host.contains(editor.element) || host.closest('[contenteditable]') || host.namespaceURI !== 'http://www.w3.org/1999/xhtml') throw new TypeError('Templates require an empty connected external host.');
  if (!options || typeof options !== 'object' || Array.isArray(options)
    || Object.keys(options).some((key) => key !== 'label' && key !== 'onError')
    || options.label !== undefined && (typeof options.label !== 'string' || options.label.length > 160)
    || options.onError !== undefined && typeof options.onError !== 'function') throw new TypeError('Invalid template picker options.');
  const label = options.label;
  const onError = options.onError;
  const api = templateCommands(editor);
  const items = api.list();
  const element = document.createElement('dialog');
  element.className = 'mw-template-picker';
  const caption = document.createElement('label');
  const captionText = document.createElement('span');
  const choose = document.createElement('select');
  for (const item of items) {
    const option = document.createElement('option');
    option.value = item.id;
    option.textContent = item.label;
    choose.append(option);
  }
  caption.append(captionText, choose);
  const previewLabel = document.createElement('label');
  const previewCaption = document.createElement('span');
  const preview = document.createElement('textarea');
  preview.readOnly = true;
  preview.rows = 9;
  previewLabel.append(previewCaption, preview);
  const confirmation = document.createElement('label');
  confirmation.className = 'mw-template-picker-confirm';
  const confirm = document.createElement('input');
  confirm.type = 'checkbox';
  const confirmText = document.createElement('span');
  confirmation.append(confirm, confirmText);
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  const actions = document.createElement('div');
  actions.className = 'mw-template-picker-actions';
  const insert = document.createElement('button');
  const replace = document.createElement('button');
  const cancel = document.createElement('button');
  for (const button of [insert, replace, cancel]) button.type = 'button';
  actions.append(insert, replace, cancel);
  element.append(caption, previewLabel, confirmation, actions, status);
  host.append(element);
  const parent = host.parentNode;
  const cleanups: (() => void)[] = [];
  let disposed = false;
  let opened = false;
  let applying = false;
  let newerIntent = false;
  let composing = false;
  let ignoredClose = 0;
  let handle: EditorSelectionHandle | undefined;
  let before = '';
  let origin: HTMLElement | undefined;
  const text = (key: keyof typeof templatePickerMessages.en): string => localize(editor.getLocale(), key, templatePickerMessages);
  const ownsHost = (): boolean => host.isConnected && host.parentNode === parent && host.ownerDocument === document
    && element.parentNode === host && !root.contains(host) && !host.contains(editor.element) && !host.closest('[contenteditable]');
  const release = () => {
    if (handle) editor.selection.release(handle);
    handle = undefined;
  };
  const physicalClose = () => { if (element.open) { ignoredClose++; element.close(); } };
  const close = (restoreFocus = true) => {
    if (!opened) return;
    opened = false;
    newerIntent = false;
    physicalClose();
    release();
    confirm.checked = false;
    const previous = origin;
    origin = undefined;
    if (restoreFocus && ownsHost() && previous?.isConnected && !element.contains(previous)) previous.focus({ preventScroll: true });
  };
  const destroy = () => {
    if (disposed) return;
    close(false);
    disposed = true;
    release();
    for (const cleanup of cleanups.splice(0).reverse()) cleanup();
    element.remove();
  };
  const refresh = () => {
    if (disposed) return;
    if (!ownsHost()) { destroy(); return; }
    element.setAttribute('aria-label', label ?? text('title'));
    captionText.textContent = text('template');
    choose.setAttribute('aria-label', text('template'));
    previewCaption.textContent = text('preview');
    preview.setAttribute('aria-label', text('preview'));
    confirmText.textContent = text('confirm');
    insert.textContent = text('insert');
    replace.textContent = text('replace');
    cancel.textContent = text('cancel');
    const blocked = composing || editor.isReadOnly();
    choose.disabled = confirm.disabled = insert.disabled = blocked;
    replace.disabled = blocked || !confirm.checked;
  };
  const updatePreview = () => {
    confirm.checked = false;
    preview.value = editor.schema.documentHTML(api.get(choose.value).document);
    status.textContent = '';
    refresh();
  };
  const valid = (): boolean => !disposed && opened && ownsHost() && !composing && !editor.isReadOnly()
    && !!handle && editor.selection.isCurrent(handle) && editor.getHTML() === before;
  const newerSelection = (expected: Range): boolean => {
    const selection = document.getSelection();
    const range = selection?.rangeCount === 1 ? selection.getRangeAt(0) : undefined;
    return !!range && (range.startContainer === root || root.contains(range.startContainer))
      && (range.endContainer === root || root.contains(range.endContainer)) && !sameRange(range, expected);
  };
  const open = (): boolean => {
    if (!disposed && !ownsHost()) destroy();
    if (disposed || opened || composing || editor.isReadOnly()) return false;
    if (typeof element.showModal !== 'function') throw new Error('Native dialogs are unavailable.');
    const initial = editor.getHTML();
    const openingControl = document.activeElement instanceof document.defaultView!.HTMLElement ? document.activeElement as HTMLElement : undefined;
    let captured = editor.selection.capture();
    if (!captured) {
      editor.focus();
      if (disposed || composing || editor.isReadOnly() || !ownsHost() || editor.getHTML() !== initial) return false;
      captured = editor.selection.capture();
      if (!captured) {
        const range = document.createRange();
        range.setStart(root, 0);
        range.collapse(true);
        const native = document.getSelection();
        native?.removeAllRanges();
        native?.addRange(range);
        captured = editor.selection.capture();
      }
    }
    if (!captured) return false;
    handle = captured;
    newerIntent = false;
    before = initial;
    origin = openingControl;
    opened = true;
    try {
      updatePreview();
      element.showModal();
      if (!valid()) { close(false); return false; }
      choose.focus({ preventScroll: true });
      if (!valid()) { close(false); return false; }
      return true;
    }
    catch (error) { close(false); throw error; }
  };
  const perform = (whole: boolean) => {
    if (!ownsHost()) { destroy(); return; }
    const expected = handle ? editor.selection.getRange(handle) : undefined;
    if (!valid() || !expected || newerIntent || newerSelection(expected) || whole && !confirm.checked) {
      status.textContent = text('invalid');
      return;
    }
    const id = choose.value;
    let changed = false;
    applying = true;
    try {
      physicalClose();
      if (!valid() || newerIntent || newerSelection(expected) || !editor.selection.restore(handle!)) return;
      editor.focus();
      const actual = handle ? editor.selection.getRange(handle) : undefined;
      const native = document.getSelection();
      const current = native?.rangeCount === 1 ? native.getRangeAt(0) : undefined;
      if (!valid() || !actual || !current || !sameRange(actual, current)) return;
      changed = whole ? api.replace(id) : api.insert(id);
    }
    catch (error) {
      try { onError?.(error); } catch { /* Application diagnostics cannot execute a stale action. */ }
    }
    finally {
      applying = false;
      if (!disposed) {
        if (changed) close();
        else if (!valid()) close(false);
        else {
          status.textContent = text('invalid');
          element.showModal();
          choose.focus({ preventScroll: true });
          refresh();
        }
      }
    }
  };
  const listen = <K extends keyof HTMLElementEventMap>(target: HTMLElement, key: K, listener: (event: HTMLElementEventMap[K]) => void) => {
    target.addEventListener(key, listener);
    cleanups.push(() => target.removeEventListener(key, listener));
  };
  listen(choose, 'change', updatePreview);
  listen(confirm, 'change', refresh);
  listen(insert, 'click', () => perform(false));
  listen(replace, 'click', () => perform(true));
  listen(cancel, 'click', () => close());
  listen(element, 'cancel', (event) => { if (event.defaultPrevented) return; event.preventDefault(); close(); });
  listen(element, 'close', () => { if (ignoredClose) ignoredClose--; else close(); });
  listen(root, 'compositionstart', () => { composing = true; close(false); });
  listen(root, 'compositionend', () => { composing = false; refresh(); });
  cleanups.push(editor.onSelectionChange(() => {
    if (!opened || applying || !handle) return;
    const expected = editor.selection.getRange(handle);
    // Modal control focus may erase a newer owned range before Apply is clicked.
    // Retain the observed intent for the complete session instead of reviving it.
    if (expected && newerSelection(expected)) newerIntent = true;
  }), editor.subscribe((change) => {
    if (change.source === 'api') composing = false;
    if (!applying) close(false);
  }), editor.events.on('readonlychange', (value) => {
    if (value) { composing = false; close(false); }
    refresh();
  }), editor.events.on('localechange', refresh), editor.events.on('destroy', destroy));
  updatePreview();
  return { element, open, close: () => close(), isOpen: () => {
    if (!disposed && !ownsHost()) destroy();
    return !disposed && opened && element.open;
  }, destroy };
};
