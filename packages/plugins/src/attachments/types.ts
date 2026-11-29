import type { Editor } from '@morfira-dev/wysiwyg-core';
export interface AttachmentValue { readonly url: string; readonly name: string; readonly size?: number; readonly mime?: string; }
export type AttachmentPatch = Partial<AttachmentValue>;
export interface AttachmentSelection { readonly element: HTMLElement; readonly value: AttachmentValue; }
export interface AttachmentUploadProgress { readonly loaded: number; readonly total?: number; }
export interface AttachmentUploadContext { readonly signal: AbortSignal; readonly reportProgress: (progress: AttachmentUploadProgress) => void; }
export interface AttachmentOptions { readonly upload?: (file: File, context: AttachmentUploadContext) => Promise<AttachmentValue>; readonly maxFileSize?: number; }
export interface AttachmentUploadOptions { readonly signal?: AbortSignal; readonly onProgress?: (progress: AttachmentUploadProgress) => void; }
export interface AttachmentUploadState { readonly status: 'idle' | 'uploading' | 'error'; readonly name?: string; readonly loaded: number; readonly total?: number; }
export interface AttachmentCommands {
  insert(value: AttachmentValue): boolean;
  select(element: HTMLElement): boolean;
  getSelected(): AttachmentSelection | undefined;
  read(element: HTMLElement): AttachmentValue;
  update(element: HTMLElement, patch: AttachmentPatch): boolean;
  remove(element: HTMLElement): boolean;
  upload(file: File, options?: AttachmentUploadOptions): Promise<boolean>;
  cancelUpload(): void;
  isUploading(): boolean;
  getUploadState(): AttachmentUploadState;
}
export interface AttachmentRegistration { readonly commands: AttachmentCommands; readonly owns: (element: HTMLElement) => boolean; readonly editor: Editor; }
