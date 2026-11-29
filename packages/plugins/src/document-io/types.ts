import type { EditorDocument } from '@morfira-dev/wysiwyg-core';

export type DocumentFormat = 'html' | 'json' | 'markdown';
export interface DocumentIOInput {
  readonly format: DocumentFormat;
  readonly content: string;
}
export interface DocumentIOPreview {
  readonly document: EditorDocument;
  readonly html: string;
  readonly normalized: string;
  readonly warnings: readonly string[];
}
export interface DocumentIOExport {
  readonly format: DocumentFormat;
  readonly content: string;
  readonly mimeType: string;
  readonly extension: string;
  readonly warnings: readonly string[];
}
export interface DocumentIOCommands {
  preview(input: DocumentIOInput): DocumentIOPreview;
  export(format: DocumentFormat): DocumentIOExport;
  import(input: DocumentIOInput): boolean;
}
