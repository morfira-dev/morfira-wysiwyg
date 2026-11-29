import { localize } from '@morfira-dev/wysiwyg-core';
import type { Editor, EditorSelectionHandle } from '@morfira-dev/wysiwyg-core';
import { attachmentCommands, attachmentUploadChange } from '../../attachments/index.js';
import type { AttachmentValue } from '../../attachments/types.js';
import { attachmentFormMessages } from './messages.js';
import type { AttachmentFormController, AttachmentFormOptions, AttachmentFormValues } from './types.js';
export type { AttachmentFormController, AttachmentFormOptions, AttachmentFormValues } from './types.js';

export const createAttachmentForm = (host: HTMLElement, editor: Editor, options: AttachmentFormOptions = {}): AttachmentFormController => {
  const owner = editor.surface.ownerDocument;
  if (!host || host.ownerDocument !== owner || !host.isConnected || host.childNodes.length
    || editor.surface.contains(host) || host.contains(editor.element) || host.namespaceURI !== 'http://www.w3.org/1999/xhtml') throw new TypeError('Attachment dialog needs an empty external HTML host.');
  if (!options || typeof options !== 'object' || Array.isArray(options)
    || Object.keys(options).some((key) => !['label', 'onError'].includes(key))
    || options.label !== undefined && (typeof options.label !== 'string' || options.label.length > 160)
    || options.onError !== undefined && typeof options.onError !== 'function') throw new TypeError('Invalid attachment form options.');
  const api = attachmentCommands(editor);
  const dialog = owner.createElement('dialog');
  dialog.className = 'mw-attachment-form';
  const title = owner.createElement('h2');
  const body = owner.createElement('div');
  const message = owner.createElement('p');
  message.setAttribute('role', 'status');
  const progress = owner.createElement('progress');
  progress.max = 100;
  progress.hidden = true;
  const fields = {} as Record<keyof AttachmentFormValues, HTMLInputElement>;
  const labels = {} as Record<keyof AttachmentFormValues, HTMLSpanElement>;
  for (const key of ['url', 'name', 'size', 'mime'] as const) {
    const label = owner.createElement('label');
    const text = owner.createElement('span');
    const input = owner.createElement('input');
    input.type = 'text';
    input.maxLength = key === 'name' ? 256 : key === 'mime' ? 128 : key === 'size' ? 13 : 20000;
    labels[key] = text;
    fields[key] = input;
    label.append(text, input);
    body.append(label);
  }
  const uploadLabel = owner.createElement('label');
  const uploadText = owner.createElement('span');
  const file = owner.createElement('input');
  file.type = 'file';
  uploadLabel.append(uploadText, file);
  const actions = owner.createElement('div');
  const buttons = {} as Record<'insert' | 'update' | 'remove' | 'cancel' | 'retry' | 'close', HTMLButtonElement>;
  for (const key of ['insert', 'update', 'remove', 'cancel', 'retry', 'close'] as const) {
    const button = owner.createElement('button');
    button.type = 'button';
    buttons[key] = button;
    actions.append(button);
  }
  dialog.append(title, body, uploadLabel, progress, message, actions);
  host.append(dialog);
  const originalParent = host.parentNode;
  let ownershipObserver: MutationObserver | undefined;
  const ownedHost = () => host.isConnected && host.ownerDocument === owner && dialog.ownerDocument === owner
    && host.parentNode === originalParent && dialog.parentElement === host && !host.closest('[contenteditable]')
    && !editor.surface.contains(host) && !host.contains(editor.element);
  let disposed = false;
  let opened = false;
  let composing = false;
  let acting = false;
  let ignoredClose = 0;
  let handle: EditorSelectionHandle | undefined;
  let remembered: EditorSelectionHandle | undefined;
  let selected: HTMLElement | undefined;
  let origin: HTMLElement | undefined;
  let ownUpload: AbortController | undefined;
  let failedFile: File | undefined;
  let startingUpload = false;
  let epoch = 0;
  const cleanups: (() => void)[] = [];
  const text = (key: keyof typeof attachmentFormMessages.en) => localize(editor.getLocale(), key, attachmentFormMessages);
  const values = (): AttachmentFormValues => ({ url: fields.url.value, name: fields.name.value, size: fields.size.value, mime: fields.mime.value });
  const setValues = (input: Partial<AttachmentFormValues>) => {
    if (disposed) return;
    if (!input || typeof input !== 'object' || Array.isArray(input)
      || Object.keys(input).some((key) => !['url', 'name', 'size', 'mime'].includes(key))) throw new TypeError('Expected attachment drafts.');
    for (const key of ['url', 'name', 'size', 'mime'] as const)
      if (input[key] !== undefined && typeof input[key] !== 'string') throw new TypeError('Attachment drafts must be strings.');
    for (const key of ['url', 'name', 'size', 'mime'] as const) if (input[key] !== undefined) fields[key].value = input[key]!;
  };
  const current = () => opened && !disposed && ownedHost() && !composing
    && !editor.isReadOnly() && !!handle && editor.selection.isCurrent(handle);
  const refresh = () => {
    if (disposed) return;
    title.textContent = options.label ?? text('title');
    dialog.setAttribute('aria-label', title.textContent);
    for (const key of ['url', 'name', 'size', 'mime'] as const) {
      labels[key].textContent = text(key);
      fields[key].setAttribute('aria-label', text(key));
      fields[key].disabled = !current() || !!ownUpload;
    }
    uploadText.textContent = text('file');
    file.setAttribute('aria-label', text('file'));
    file.disabled = !current() || !!ownUpload;
    for (const key of ['insert', 'update', 'remove', 'cancel', 'retry', 'close'] as const) buttons[key].textContent = text(key);
    buttons.insert.disabled = !current() || !!ownUpload;
    buttons.update.disabled = !current() || !selected || !!ownUpload;
    buttons.remove.disabled = !current() || !selected || !!ownUpload;
    buttons.cancel.hidden = !ownUpload;
    buttons.retry.hidden = !failedFile;
    buttons.retry.disabled = !current() || !!ownUpload;
  };
  const physicalClose = () => {
    if (!dialog.open) return;
    ignoredClose++;
    dialog.close();
  };
  const present = (modal: boolean) => {
    if (!opened || disposed || !ownedHost()) return;
    physicalClose();
    if (modal) dialog.showModal();
    else dialog.show();
  };
  const close = (restoreFocus = true) => {
    if (disposed || !opened) return;
    epoch++;
    opened = false;
    ownershipObserver?.disconnect();
    ownershipObserver = undefined;
    failedFile = undefined;
    ownUpload?.abort();
    ownUpload = undefined;
    if (handle) editor.selection.release(handle);
    if (remembered) editor.selection.release(remembered);
    remembered = undefined;
    handle = undefined;
    selected = undefined;
    physicalClose();
    const previous = origin;
    origin = undefined;
    if (restoreFocus && previous?.isConnected && !dialog.contains(previous)) previous.focus({ preventScroll: true });
    refresh();
  };
  const restore = () => {
    if (!current() || !handle || !editor.selection.restore(handle) || !current()) return false;
    // SDK insert/update/remove revalidate actual node/range after their own focus.
    return true;
  };
  const report = (error: unknown) => {
    message.textContent = text('error');
    try { options.onError?.(error); } catch { /* Diagnostics do not own dialog cleanup. */ }
  };
  const metadata = (): AttachmentValue => {
    const draft = values();
    if (draft.size && !/^(0|[1-9]\d*)$/.test(draft.size)) throw new TypeError('Expected an integer byte size.');
    return { url: draft.url, name: draft.name, ...(draft.size ? { size: Number(draft.size) } : {}), ...(draft.mime ? { mime: draft.mime } : {}) };
  };
  const perform = (kind: 'insert' | 'update' | 'remove') => {
    if (!current() || ownUpload) return;
    try {
      const value = kind === 'remove' ? undefined : metadata();
      acting = true;
      physicalClose();
      if (!restore()) return;
      const accepted = kind === 'insert' ? api.insert(value!) : selected && (kind === 'update' ? api.update(selected, { ...value!, size: value!.size, mime: value!.mime }) : api.remove(selected));
      if (accepted) close();
      else message.textContent = text('error');
    }
    catch (error) { report(error); }
    finally {
      if (opened && ownedHost()) present(true);
      acting = false;
      refresh();
    }
  };
  const startUpload = async (chosen: File) => {
    if (!current() || ownUpload) return;
    // Modal inertness blocks editor focus/selection in WebKit. Keep transport UI
    // visible without inertness until the SDK finishes its guarded insertion.
    acting = true;
    try {
      present(false);
      if (!restore()) {
        if (opened && ownedHost()) present(true);
        return;
      }
    }
    catch (error) {
      if (opened && ownedHost()) { report(error); present(true); }
      return;
    }
    finally { acting = false; }
    const controller = new AbortController();
    ownUpload = controller;
    failedFile = undefined;
    const revision = ++epoch;
    startingUpload = true;
    progress.hidden = false;
    progress.removeAttribute('value');
    message.textContent = text('uploading');
    refresh();
    try {
      const promise = api.upload(chosen, { signal: controller.signal, onProgress: ({ loaded, total }) => {
        if (disposed || ownUpload !== controller || revision !== epoch) return;
        if (!ownedHost()) { close(false); return; }
        if (total && total > 0) progress.value = Math.min(100, Math.round(loaded / total * 100));
        else progress.removeAttribute('value');
      } });
      startingUpload = false;
      const accepted = await promise;
      if (disposed || !opened || revision !== epoch || ownUpload !== controller) return;
      if (!ownedHost()) { close(false); return; }
      if (accepted) close();
    }
    catch (error) {
      if (disposed || !opened || revision !== epoch || ownUpload !== controller || controller.signal.aborted) return;
      if (!ownedHost()) { close(false); return; }
      if (handle && editor.selection.isCurrent(handle)) failedFile = chosen;
      message.textContent = text('failed');
      try { options.onError?.(error); } catch { /* Observer only. */ }
    }
    finally {
      startingUpload = false;
      if (ownUpload === controller) ownUpload = undefined;
      if (!disposed && opened && revision === epoch) {
        if (!ownedHost()) { close(false); return; }
        progress.hidden = true;
        refresh();
        present(true);
        fields.url.focus({ preventScroll: true });
      }
    }
  };
  const open = () => {
    if (disposed || opened || composing || editor.isReadOnly() || !ownedHost() || typeof dialog.showModal !== 'function') return;
    const native = owner.getSelection();
    const capture = editor.selection.capture() ?? (!native?.rangeCount && remembered && editor.selection.isCurrent(remembered) ? remembered : undefined);
    if (!capture) return;
    if (remembered && remembered !== capture) editor.selection.release(remembered);
    remembered = undefined;
    handle = capture;
    selected = api.getSelected()?.element;
    origin = owner.activeElement instanceof owner.defaultView!.HTMLElement ? owner.activeElement : undefined;
    const inspected = selected ? api.read(selected) : undefined;
    setValues({ url: inspected?.url ?? '', name: inspected?.name ?? '', size: inspected?.size === undefined ? '' : String(inspected.size), mime: inspected?.mime ?? '' });
    failedFile = undefined;
    message.textContent = '';
    opened = true;
    try {
      ownershipObserver = new owner.defaultView!.MutationObserver(() => { if (opened && !ownedHost()) close(false); });
      for (let ancestor: Node | null = host; ancestor; ancestor = ancestor.parentNode) {
        const observation = ancestor.nodeType === 1
          ? { childList: true, attributes: true, attributeFilter: ['contenteditable'] }
          : { childList: true };
        ownershipObserver.observe(ancestor, observation);
      }
      dialog.showModal();
    }
    catch (error) { close(false); throw error; }
    if (!ownedHost()) { close(false); return; }
    refresh();
    fields.url.focus();
  };
  const listen = (target: EventTarget, type: string, listener: EventListener) => {
    target.addEventListener(type, listener);
    cleanups.push(() => target.removeEventListener(type, listener));
  };
  for (const kind of ['insert', 'update', 'remove'] as const) listen(buttons[kind], 'click', () => perform(kind));
  listen(buttons.close, 'click', () => close());
  listen(buttons.cancel, 'click', () => {
    epoch++;
    ownUpload?.abort();
    ownUpload = undefined;
    failedFile = undefined;
    progress.hidden = true;
    message.textContent = '';
    refresh();
    if (opened && ownedHost()) {
      present(true);
      fields.url.focus({ preventScroll: true });
    }
  });
  listen(buttons.retry, 'click', () => { if (failedFile) void startUpload(failedFile); });
  listen(file, 'change', () => { const chosen = file.files?.[0]; file.value = ''; if (chosen) void startUpload(chosen); });
  listen(dialog, 'cancel', (event) => { event.preventDefault(); close(); });
  listen(dialog, 'close', () => { if (ignoredClose) ignoredClose--; else close(); });
  listen(dialog, 'keydown', ((event: KeyboardEvent) => {
    if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return;
    if (event.key === 'Escape') { event.preventDefault(); close(); }
    else if (event.key === 'Enter' && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey && event.target instanceof owner.defaultView!.HTMLInputElement && event.target !== file) {
      event.preventDefault();
      perform(selected ? 'update' : 'insert');
    }
  }) as EventListener);
  const clearRemembered = () => {
    if (remembered) editor.selection.release(remembered);
    remembered = undefined;
  };
  const remember = () => {
    if (disposed || opened || composing || editor.isReadOnly()
      || owner.activeElement !== editor.surface && !editor.surface.contains(owner.activeElement)) return;
    const next = editor.selection.capture();
    if (!next) return;
    clearRemembered();
    remembered = next;
  };
  const stopSelection = editor.onSelectionChange(() => {
    if (!opened) { remember(); return; }
    if (acting || !handle) return;
    const native = owner.getSelection();
    const range = native?.rangeCount === 1 ? native.getRangeAt(0) : undefined;
    const target = editor.selection.getRange(handle);
    if (range && target && editor.surface.contains(range.startContainer) && editor.surface.contains(range.endContainer)
      && (range.startContainer !== target.startContainer || range.startOffset !== target.startOffset
        || range.endContainer !== target.endContainer || range.endOffset !== target.endOffset)) close(false);
  });
  listen(editor.surface, 'focusin', remember);
  const stopChange = editor.subscribe((change) => {
    clearRemembered();
    if (change.source === 'api') composing = false;
    if (!acting) close(false);
  });
  const stopReadonly = editor.events.on('readonlychange', (value) => { if (value) { composing = false; clearRemembered(); close(false); } });
  const stopLocale = editor.events.on('localechange', refresh);
  const stopUpload = editor.events.on(attachmentUploadChange, (state) => {
    if (state.status === 'uploading' && !startingUpload && !ownUpload) failedFile = undefined;
  });
  listen(editor.surface, 'compositionstart', () => { composing = true; clearRemembered(); close(false); });
  listen(editor.surface, 'compositionend', () => { composing = false; refresh(); });
  const destroy = () => {
    if (disposed) return;
    close(false);
    clearRemembered();
    disposed = true;
    for (const cleanup of cleanups.splice(0).reverse()) cleanup();
    stopChange();
    stopSelection();
    stopReadonly();
    stopLocale();
    stopUpload();
    dialog.remove();
  };
  const stopDestroy = editor.events.on('destroy', destroy);
  cleanups.push(stopDestroy);
  refresh();
  return { element: dialog, open, close: () => close(), isOpen: () => opened && dialog.open && !disposed, refresh, getValues: values, setValues, destroy };
};
