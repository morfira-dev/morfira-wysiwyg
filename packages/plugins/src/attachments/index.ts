import { createDocumentSchema, createPluginEvent } from '@morfira-dev/wysiwyg-core';
import type { Editor, EditorPlugin } from '@morfira-dev/wysiwyg-core';
import { nodeCommands, nodeExtension } from '../sdk/node-extension/index.js';
import { attachmentSchema } from './schema.js';
import type { AttachmentCommands, AttachmentOptions, AttachmentPatch, AttachmentRegistration, AttachmentUploadOptions, AttachmentUploadProgress, AttachmentUploadState, AttachmentValue } from './types.js';
import type { AttachmentRequest } from './internal-types.js';

export { attachmentSchema } from './schema.js';
export type { AttachmentValue, AttachmentPatch, AttachmentSelection, AttachmentOptions, AttachmentCommands, AttachmentUploadOptions, AttachmentUploadProgress, AttachmentUploadContext, AttachmentUploadState } from './types.js';
export const attachmentUploadChange = createPluginEvent<AttachmentUploadState>('attachments:upload');
const name = 'mw:attachment';
const key = 'attachments:commands';

export const attachments = (options: AttachmentOptions = {}): EditorPlugin => {
  if (!options || typeof options !== 'object' || Array.isArray(options)
    || Object.keys(options).some((key) => !['upload', 'maxFileSize'].includes(key))
    || options.upload !== undefined && typeof options.upload !== 'function') throw new TypeError('Expected attachment options.');
  const maxFileSize = options.maxFileSize ?? 20 * 1024 * 1024;
  if (!Number.isSafeInteger(maxFileSize) || maxFileSize <= 0 || maxFileSize > 1000000000000) throw new RangeError('Invalid attachment file limit.');
  const provider = options.upload;
  const definition = nodeExtension(attachmentSchema[0]!, { atomic: true });
  return {
    name: 'attachments', schema: attachmentSchema,
    setup: (editor) => {
      const stopNode = definition.setup(editor);
      const root = editor.surface;
      const codec = createDocumentSchema(attachmentSchema);
      let disposed = false;
      let composing = false;
      let generation = 0;
      let request: AttachmentRequest | undefined;
      let state: AttachmentUploadState = { status: 'idle', loaded: 0 };
      const active = () => { if (disposed) throw new Error('Attachment plugin has been disposed.'); };
      const snapshot = (): AttachmentUploadState => ({ ...state });
      const publish = () => {
        try { editor.events.emit(attachmentUploadChange, snapshot()); }
        catch { /* Observer failures cannot retain request/capture authority. */ }
      };
      const owns = (element: HTMLElement): boolean => {
        if (disposed || !root.contains(element) || element.namespaceURI !== 'http://www.w3.org/1999/xhtml'
          || element.tagName !== 'SPAN' || element.getAttribute('data-mw-node') !== name) return false;
        for (let parent = element.parentElement; parent && parent !== root; parent = parent.parentElement)
          if (parent.namespaceURI !== 'http://www.w3.org/1999/xhtml' || parent.hasAttribute('data-mw-node') || parent.getAttribute('contenteditable') === 'false') return false;
        return true;
      };
      const checked = (input: AttachmentValue): AttachmentValue => {
        if (!input || typeof input !== 'object' || Array.isArray(input)
          || Object.keys(input).some((key) => !['url', 'name', 'size', 'mime'].includes(key))
          || typeof input.url !== 'string' || typeof input.name !== 'string'
          || !input.name.trim() || /[\u0000-\u001f\u007f-\u009f]/.test(input.name)
          || input.size !== undefined && (!Number.isSafeInteger(input.size) || input.size < 0 || input.size > 1000000000000)
          || input.mime !== undefined && (typeof input.mime !== 'string' || /[\u0000-\u001f\u007f-\u009f]/.test(input.mime)))
          throw new TypeError('Invalid attachment metadata.');
        const attrs = { 'data-url': input.url, ...(input.size === undefined ? {} : { 'data-size': String(input.size) }), ...(input.mime === undefined ? {} : { 'data-mime': input.mime }) };
        const document = codec.validateDocument({ version: 1, children: [{ type: 'element', tag: 'span', attributes: { ...attrs, 'data-mw-node': name }, children: [{ type: 'text', text: input.name }] }] });
        const node = document.children[0]!;
        if (node.type !== 'element') throw new TypeError('Invalid attachment.');
        const url = node.attributes['data-url']!;
        let parsed: URL;
        try { parsed = new URL(url, root.ownerDocument.baseURI); }
        catch { throw new TypeError('Attachment URL cannot be resolved.'); }
        if (!['http:', 'https:'].includes(parsed.protocol)) throw new TypeError('Attachment destinations require HTTP(S).');
        return { url, name: input.name, ...(input.size === undefined ? {} : { size: input.size }), ...(input.mime === undefined ? {} : { mime: input.mime }) };
      };
      const attributes = (value: AttachmentValue): Readonly<Record<string, string>> => ({
        'data-url': value.url, ...(value.size === undefined ? {} : { 'data-size': String(value.size) }), ...(value.mime === undefined ? {} : { 'data-mime': value.mime }),
      });
      const read = (element: HTMLElement): AttachmentValue => {
        active();
        if (!owns(element)) throw new TypeError('Select an attachment in this editor.');
        if ([...element.childNodes].some((child) => child.nodeType !== 3)) throw new TypeError('Attachment labels must contain text only.');
        const size = element.getAttribute('data-size');
        if (size !== null && !/^(0|[1-9]\d*)$/.test(size)) throw new TypeError('Invalid attachment size metadata.');
        const mime = element.getAttribute('data-mime');
        return checked({ url: element.getAttribute('data-url') ?? '', name: element.textContent ?? '', ...(size === null ? {} : { size: Number(size) }), ...(mime === null ? {} : { mime }) });
      };
      const cancel = () => {
        const previous = request;
        const changed = !!previous || state.status !== 'idle';
        request = undefined;
        const cancellationGeneration = ++generation;
        state = { status: 'idle', loaded: 0 };
        if (previous) {
          previous.detachSignal();
          editor.selection.release(previous.handle);
          previous.controller.abort();
        }
        // Abort listeners may synchronously start a newer application request.
        if (changed && generation === cancellationGeneration && !request) publish();
      };
      const insert = (input: AttachmentValue): boolean => {
        active();
        const value = checked(input);
        if (composing || editor.isReadOnly()) return false;
        return nodeCommands(editor, name).insert(value.name, attributes(value));
      };
      const commands: AttachmentCommands = {
        insert,
        select: (element) => {
          active();
          if (composing || !owns(element)) return false;
          const range = root.ownerDocument.createRange();
          range.selectNode(element);
          const native = root.ownerDocument.getSelection();
          if (!native) return false;
          native.removeAllRanges();
          native.addRange(range);
          return owns(element);
        },
        read,
        getSelected: () => {
          active();
          const native = root.ownerDocument.getSelection();
          if (!native || native.rangeCount !== 1) return;
          const range = native.getRangeAt(0);
          if (range.startContainer !== range.endContainer || range.startContainer.nodeType !== 1 || range.endOffset !== range.startOffset + 1) return;
          const element = range.startContainer.childNodes[range.startOffset];
          if (!(element instanceof root.ownerDocument.defaultView!.HTMLElement) || !owns(element)) return;
          try { return { element, value: read(element) }; } catch { return; }
        },
        update: (element, patch: AttachmentPatch) => {
          active();
          if (!patch || typeof patch !== 'object' || Array.isArray(patch)
            || Object.keys(patch).some((key) => !['url', 'name', 'size', 'mime'].includes(key))) throw new TypeError('Invalid attachment patch.');
          const value = checked({ ...read(element), ...patch });
          if (composing || editor.isReadOnly()) return false;
          return nodeCommands(editor, name).update(element, attributes(value), value.name);
        },
        remove: (element) => {
          active();
          if (composing || editor.isReadOnly() || !owns(element)) return false;
          return nodeCommands(editor, name).remove(element);
        },
        upload: async (file, uploadOptions: AttachmentUploadOptions = {}) => {
          active();
          if (!provider) throw new Error('Configure an application attachment upload callback.');
          if (!(file instanceof root.ownerDocument.defaultView!.File) || !Number.isSafeInteger(file.size) || file.size > maxFileSize
            || !file.name.trim() || file.name.length > 256 || /[\u0000-\u001f\u007f-\u009f]/.test(file.name)) throw new RangeError('Unsupported attachment file.');
          if (!uploadOptions || typeof uploadOptions !== 'object' || Array.isArray(uploadOptions)
            || Object.keys(uploadOptions).some((key) => !['signal', 'onProgress'].includes(key))
            || uploadOptions.onProgress !== undefined && typeof uploadOptions.onProgress !== 'function'
            || uploadOptions.signal !== undefined && !(uploadOptions.signal instanceof AbortSignal)) throw new TypeError('Invalid upload options.');
          if (composing || editor.isReadOnly() || uploadOptions.signal?.aborted) return false;
          const handle = editor.selection.capture();
          if (!handle) return false;
          const before = editor.getHTML();
          const previousGeneration = generation;
          cancel();
          if (disposed || generation !== previousGeneration + 1 || request || composing || editor.isReadOnly()
            || !editor.selection.isCurrent(handle) || editor.getHTML() !== before || uploadOptions.signal?.aborted) {
            editor.selection.release(handle);
            return false;
          }
          const controller = new AbortController();
          const abort = () => { if (request?.controller === controller) cancel(); };
          uploadOptions.signal?.addEventListener('abort', abort, { once: true });
          const current: AttachmentRequest = { controller, handle, before, generation,
            detachSignal: () => uploadOptions.signal?.removeEventListener('abort', abort) };
          request = current;
          state = { status: 'uploading', name: file.name, loaded: 0, total: file.size };
          publish();
          const valid = () => !disposed && request === current && !controller.signal.aborted && !composing && !editor.isReadOnly()
            && generation === current.generation && editor.selection.isCurrent(handle) && editor.getHTML() === current.before;
          try {
            if (!valid()) return false;
            const value = checked(await provider(file, { signal: controller.signal, reportProgress: (progress: AttachmentUploadProgress) => {
              if (!valid()) return;
              if (!progress || typeof progress !== 'object' || !Number.isSafeInteger(progress.loaded) || progress.loaded < 0 || progress.loaded > maxFileSize
                || progress.total !== undefined && (!Number.isSafeInteger(progress.total) || progress.total < progress.loaded || progress.total > maxFileSize)) return;
              state = { status: 'uploading', name: file.name, loaded: progress.loaded, ...(progress.total === undefined ? {} : { total: progress.total }) };
              publish();
              uploadOptions.onProgress?.({ loaded: progress.loaded, ...(progress.total === undefined ? {} : { total: progress.total }) });
            } }));
            if (!valid() || !editor.selection.restore(handle) || !valid()) return false;
            // No observer callbacks between retiring transport and SDK's guarded insert.
            request = undefined;
            current.detachSignal();
            editor.selection.release(handle);
            const accepted = insert(value);
            if (!disposed && generation === current.generation && !request) { state = { status: 'idle', loaded: 0 }; publish(); }
            return accepted;
          }
          catch (error) {
            // SDK insertion runs after transport retirement. Its failure still
            // belongs to this generation, unless a newer request took ownership.
            if (!valid()) {
              if (!disposed && !request && generation === current.generation && !controller.signal.aborted) {
                state = { status: 'error', name: file.name, loaded: 0 };
                publish();
                throw error;
              }
              return false;
            }
            request = undefined;
            current.detachSignal();
            editor.selection.release(handle);
            state = { status: 'error', name: file.name, loaded: 0 };
            publish();
            throw error;
          }
          finally {
            if (request === current) cancel();
          }
        },
        cancelUpload: () => { active(); cancel(); },
        isUploading: () => { active(); return !!request; },
        getUploadState: () => { active(); return snapshot(); },
      };
      let unregister: () => void;
      try { unregister = editor.providePlugin<AttachmentRegistration>(key, { commands, owns, editor }); }
      catch (error) {
        if (typeof stopNode === 'function') stopNode();
        throw error;
      }
      const stopChange = editor.subscribe(cancel);
      const stopReadonly = editor.events.on('readonlychange', (value) => { if (value) { composing = false; cancel(); } });
      const startComposition = () => { composing = true; cancel(); };
      const endComposition = () => { composing = false; };
      root.addEventListener('compositionstart', startComposition);
      root.addEventListener('compositionend', endComposition);
      const stopApi = editor.events.on('change', (change) => { if (change.source === 'api') composing = false; });
      return () => {
        if (disposed) return;
        disposed = true;
        cancel();
        stopChange();
        stopReadonly();
        stopApi();
        root.removeEventListener('compositionstart', startComposition);
        root.removeEventListener('compositionend', endComposition);
        unregister();
        if (typeof stopNode === 'function') stopNode();
      };
    },
  };
};
export const attachmentCommands = (editor: Editor): AttachmentCommands => {
  const registration = editor.getPlugin<AttachmentRegistration>(key);
  if (!registration) throw new Error('Install attachments() on an active editor.');
  return registration.commands;
};
