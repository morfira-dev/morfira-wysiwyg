import { localize } from '@morfira-dev/wysiwyg-core';
import type { Editor, EditorSelectionHandle } from '@morfira-dev/wysiwyg-core';
import { documentIOCommands } from '../../document-io/index.js';
import type { DocumentFormat } from '../../document-io/types.js';
import { documentIOMessages } from './messages.js';
import type { DocumentIOController, DocumentIOMessageKey, DocumentIOOptions } from './types.js';
export type { DocumentIOController, DocumentIOOptions } from './types.js';

const formats: readonly DocumentFormat[] = ['html', 'json', 'markdown'];
const maximumCharacters = 5000000;
const maximumFileBytes = 5 * 1024 * 1024;

export const createDocumentIO = (host: HTMLElement, editor: Editor, options: DocumentIOOptions = {}): DocumentIOController => {
  const root = editor.surface;
  const document = root.ownerDocument;
  const view = document.defaultView!;
  if (!host || host.ownerDocument !== document || !host.isConnected || host.childNodes.length
    || host.namespaceURI !== 'http://www.w3.org/1999/xhtml' || host.closest('[contenteditable]')
    || root.contains(host) || host.contains(editor.element)) throw new TypeError('Document IO requires an empty external HTML host.');
  if (!options || typeof options !== 'object' || Array.isArray(options)
    || Object.keys(options).some((key) => !['label', 'onError'].includes(key))
    || options.label !== undefined && (typeof options.label !== 'string' || options.label.length > 160)
    || options.onError !== undefined && typeof options.onError !== 'function') throw new TypeError('Invalid document IO options.');
  const api = documentIOCommands(editor);
  const element = document.createElement('dialog');
  element.className = 'mw-document-io';
  const title = document.createElement('h2');
  const format = document.createElement('select');
  for (const value of formats) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value === 'markdown' ? 'Markdown' : value.toUpperCase();
    format.append(option);
  }
  const source = document.createElement('textarea');
  source.maxLength = maximumCharacters;
  source.rows = 10;
  source.spellcheck = false;
  const file = document.createElement('input');
  file.type = 'file';
  const preview = document.createElement('textarea');
  preview.readOnly = true;
  preview.rows = 7;
  preview.spellcheck = false;
  const confirmation = document.createElement('input');
  confirmation.type = 'checkbox';
  const captions = new Map<DocumentIOMessageKey, HTMLSpanElement>();
  const field = (key: DocumentIOMessageKey, input: HTMLElement) => {
    const label = document.createElement('label');
    const caption = document.createElement('span');
    captions.set(key, caption);
    label.append(caption, input);
    return label;
  };
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  const warnings = document.createElement('p');
  const actions = document.createElement('div');
  const buttons = {} as Record<'check' | 'apply' | 'cancel' | 'download', HTMLButtonElement>;
  for (const key of ['check', 'apply', 'cancel', 'download'] as const) {
    const button = document.createElement('button');
    button.type = 'button';
    buttons[key] = button;
    actions.append(button);
  }
  element.append(title, field('format', format), field('source', source), field('file', file),
    field('preview', preview), warnings, field('confirm', confirmation), status, actions);
  host.append(element);
  const originalParent = host.parentNode;
  const cleanups: (() => void)[] = [];
  const downloads = new Map<string, number>();
  let observer: MutationObserver | undefined;
  let disposed = false;
  let opened = false;
  let applying = false;
  let composing = false;
  let draftComposing = false;
  let reading = false;
  let epoch = 0;
  let ignoredClose = 0;
  let checkedDraft: string | undefined;
  let checkedFormat: DocumentFormat | undefined;
  let hasWarnings = false;
  let handle: EditorSelectionHandle | undefined;
  let baseline = '';
  let origin: HTMLElement | undefined;
  let statusKey: DocumentIOMessageKey = 'pending';
  const text = (key: DocumentIOMessageKey) => localize(editor.getLocale(), key, documentIOMessages);
  const owns = () => host.isConnected && host.ownerDocument === document && host.parentNode === originalParent
    && element.ownerDocument === document && element.parentElement === host && !host.closest('[contenteditable]')
    && !root.contains(host) && !host.contains(editor.element);
  const current = () => !disposed && opened && owns() && !composing && !draftComposing;
  const canApply = () => current() && !reading && !editor.isReadOnly() && !!handle
    && editor.selection.isCurrent(handle) && editor.getHTML() === baseline;
  const selectedFormat = (): DocumentFormat => {
    if (!formats.includes(format.value as DocumentFormat)) throw new TypeError('Unknown document format.');
    return format.value as DocumentFormat;
  };
  const report = (error: unknown) => {
    try { options.onError?.(error); }
    catch { /* Diagnostics do not own document/session cleanup. */ }
  };
  const refresh = () => {
    if (disposed) return;
    title.textContent = options.label ?? text('title');
    element.setAttribute('aria-label', title.textContent);
    for (const [key, caption] of captions) caption.textContent = text(key);
    for (const [key, input] of [['format', format], ['source', source], ['file', file], ['preview', preview], ['confirm', confirmation]] as const)
      input.setAttribute('aria-label', text(key));
    for (const key of ['check', 'apply', 'cancel', 'download'] as const) buttons[key].textContent = text(key);
    source.disabled = file.disabled = confirmation.disabled = editor.isReadOnly() || composing;
    buttons.check.disabled = !current() || reading;
    buttons.apply.disabled = !canApply() || !confirmation.checked || checkedDraft !== source.value || checkedFormat !== format.value;
    buttons.download.disabled = !current() || reading;
    status.textContent = text(editor.isReadOnly() ? 'readonly' : statusKey);
    warnings.textContent = hasWarnings ? text('markdownWarning') : '';
  };
  const physicalClose = () => {
    if (!element.open) return;
    ignoredClose++;
    element.close();
  };
  const close = (restoreFocus = true) => {
    if (!opened) return;
    opened = false;
    epoch++;
    reading = false;
    draftComposing = false;
    checkedDraft = undefined;
    checkedFormat = undefined;
    observer?.disconnect();
    observer = undefined;
    if (handle) editor.selection.release(handle);
    handle = undefined;
    const previous = origin;
    origin = undefined;
    physicalClose();
    if (restoreFocus && owns() && previous?.isConnected && !element.contains(previous)) previous.focus({ preventScroll: true });
  };
  const invalidateDraft = () => {
    epoch++;
    reading = false;
    checkedDraft = undefined;
    checkedFormat = undefined;
    confirmation.checked = false;
    preview.value = '';
    hasWarnings = false;
    statusKey = 'pending';
    refresh();
  };
  const check = () => {
    if (!current() || reading) return;
    invalidateDraft();
    try {
      if (source.value.length > maximumCharacters) throw new RangeError('Document source is too large.');
      const result = api.preview({ format: selectedFormat(), content: source.value });
      if (!current()) return;
      checkedDraft = source.value;
      checkedFormat = selectedFormat();
      preview.value = result.normalized;
      hasWarnings = result.warnings.length > 0;
      warnings.textContent = hasWarnings ? text('markdownWarning') : '';
      statusKey = 'checked';
    }
    catch (error) { statusKey = 'invalid'; report(error); }
    refresh();
  };
  const readFile = async () => {
    const chosen = file.files?.[0];
    file.value = '';
    if (!current() || editor.isReadOnly() || !chosen) return;
    invalidateDraft();
    const revision = epoch;
    try {
      if (!Number.isSafeInteger(chosen.size) || chosen.size > maximumFileBytes) throw new RangeError('Local document exceeds 5 MiB.');
      reading = true;
      statusKey = 'reading';
      refresh();
      const content = await chosen.text();
      if (disposed || !opened || revision !== epoch) return;
      if (!owns()) { close(false); return; }
      if (!canApplyRead()) return;
      if (typeof content !== 'string' || content.length > maximumCharacters) throw new RangeError('Local document exceeds 5000000 characters.');
      source.value = content;
      statusKey = 'pending';
    }
    catch (error) {
      if (disposed || !opened || revision !== epoch) return;
      if (!owns()) { close(false); return; }
      statusKey = 'invalid';
      report(error);
    }
    finally {
      if (!disposed && opened && revision === epoch) {
        if (!owns()) { close(false); return; }
        reading = false;
        refresh();
      }
    }
  };
  const canApplyRead = () => current() && !editor.isReadOnly() && !!handle && editor.selection.isCurrent(handle) && editor.getHTML() === baseline;
  const apply = () => {
    if (!canApply() || !confirmation.checked || checkedDraft !== source.value || checkedFormat !== format.value) return;
    const input = { format: selectedFormat(), content: source.value };
    const expected = handle && editor.selection.getRange(handle);
    if (!expected) return;
    applying = true;
    try {
      physicalClose();
      const native = document.getSelection();
      const actual = native?.rangeCount === 1 ? native.getRangeAt(0) : undefined;
      if (actual && root.contains(actual.startContainer) && root.contains(actual.endContainer)
        && (actual.startContainer !== expected.startContainer || actual.startOffset !== expected.startOffset
          || actual.endContainer !== expected.endContainer || actual.endOffset !== expected.endOffset)) {
        close(false);
        return;
      }
      if (!canApply() || !handle || !editor.selection.restore(handle) || !canApply()) return;
      if (api.import(input)) close();
    }
    catch (error) { statusKey = 'invalid'; report(error); }
    finally {
      if (opened) {
        if (!canApply()) close(false);
        else {
          refresh();
          element.showModal();
          source.focus({ preventScroll: true });
        }
      }
      applying = false;
    }
  };
  const revoke = (url: string) => {
    if (!downloads.has(url)) return;
    const timer = downloads.get(url);
    if (timer !== undefined) view.clearTimeout(timer);
    downloads.delete(url);
    view.URL.revokeObjectURL(url);
  };
  const download = () => {
    if (!current() || reading) return;
    try {
      const chosen = selectedFormat();
      const result = api.export(chosen);
      if (!current()) return;
      const metadata = chosen === 'html' ? ['html', 'text/html;charset=utf-8'] : chosen === 'json' ? ['json', 'application/json;charset=utf-8'] : ['md', 'text/markdown;charset=utf-8'];
      const blob = new view.Blob([result.content], { type: metadata[1] });
      const url = view.URL.createObjectURL(blob);
      if (!current()) { view.URL.revokeObjectURL(url); return; }
      downloads.set(url, view.setTimeout(() => revoke(url), 1000));
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `morfira-document.${metadata[0]}`;
      anchor.hidden = true;
      element.append(anchor);
      try { anchor.click(); }
      finally {
        anchor.remove();
        if (disposed) revoke(url);
      }
      if (!current()) return;
      hasWarnings = result.warnings.length > 0;
      warnings.textContent = hasWarnings ? text('markdownWarning') : '';
    }
    catch (error) { report(error); }
  };
  const open = () => {
    if (disposed || opened || composing || !owns() || typeof element.showModal !== 'function') return false;
    const beforeFocus = editor.getHTML();
    origin = document.activeElement instanceof view.HTMLElement ? document.activeElement : undefined;
    handle = editor.selection.capture();
    if (!handle && !editor.isReadOnly()) {
      editor.focus();
      if (disposed || !owns() || composing || editor.isReadOnly() || editor.getHTML() !== beforeFocus) return false;
      const native = document.getSelection();
      const range = native?.rangeCount === 1 ? native.getRangeAt(0) : undefined;
      if (!range || !root.contains(range.startContainer) || !root.contains(range.endContainer)) {
        const gap = document.createRange();
        gap.setStart(root, 0);
        gap.collapse(true);
        native?.removeAllRanges();
        native?.addRange(gap);
      }
      handle = editor.selection.capture();
    }
    if (disposed || !owns() || composing || editor.getHTML() !== beforeFocus) {
      if (handle) editor.selection.release(handle);
      handle = undefined;
      return false;
    }
    baseline = beforeFocus;
    format.value = 'html';
    opened = true;
    invalidateDraft();
    try {
      source.value = api.export(selectedFormat()).content;
      observer = new view.MutationObserver(() => { if (opened && !owns()) close(false); });
      for (let ancestor: Node | null = host; ancestor; ancestor = ancestor.parentNode) {
        observer.observe(ancestor, ancestor.nodeType === 1
          ? { childList: true, attributes: true, attributeFilter: ['contenteditable'] } : { childList: true });
      }
      element.showModal();
      if (!owns()) { close(false); return false; }
      refresh();
      source.focus({ preventScroll: true });
      return true;
    }
    catch (error) { close(false); report(error); return false; }
  };
  const listen = (target: EventTarget, name: string, listener: EventListener) => {
    target.addEventListener(name, listener);
    cleanups.push(() => target.removeEventListener(name, listener));
  };
  listen(source, 'input', invalidateDraft);
  listen(format, 'change', invalidateDraft);
  listen(confirmation, 'change', refresh);
  listen(file, 'change', () => { void readFile(); });
  listen(source, 'compositionstart', () => { draftComposing = true; invalidateDraft(); });
  listen(source, 'compositionend', () => { draftComposing = false; invalidateDraft(); });
  listen(buttons.check, 'click', check);
  listen(buttons.apply, 'click', apply);
  listen(buttons.cancel, 'click', () => close());
  listen(buttons.download, 'click', download);
  listen(element, 'cancel', (event) => { event.preventDefault(); close(); });
  listen(element, 'close', () => { if (ignoredClose) ignoredClose--; else close(); });
  listen(root, 'compositionstart', () => { composing = true; close(false); });
  listen(root, 'compositionend', () => { composing = false; refresh(); });
  const stopChange = editor.subscribe((change) => {
    if (change.source === 'api') composing = false;
    if (change.source === 'api' || !applying) close(false);
  });
  const stopSelection = editor.onSelectionChange(() => {
    if (!opened || applying || !handle) return;
    const native = document.getSelection();
    const actual = native?.rangeCount === 1 ? native.getRangeAt(0) : undefined;
    const original = editor.selection.getRange(handle);
    if (actual && original && root.contains(actual.startContainer) && root.contains(actual.endContainer)
      && (actual.startContainer !== original.startContainer || actual.startOffset !== original.startOffset
        || actual.endContainer !== original.endContainer || actual.endOffset !== original.endOffset)) close(false);
  });
  const stopReadonly = editor.events.on('readonlychange', () => { composing = false; close(false); });
  const stopLocale = editor.events.on('localechange', refresh);
  const destroy = () => {
    if (disposed) return;
    close(false);
    disposed = true;
    for (const cleanup of cleanups.splice(0).reverse()) cleanup();
    stopChange();
    stopSelection();
    stopReadonly();
    stopLocale();
    for (const url of [...downloads.keys()]) revoke(url);
    element.remove();
  };
  const stopDestroy = editor.events.on('destroy', destroy);
  cleanups.push(stopDestroy);
  refresh();
  return { element, open, close: () => close(), isOpen: () => opened && element.open && !disposed && owns(), destroy };
};
