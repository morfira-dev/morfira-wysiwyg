import type { DocumentFormat } from './types.js';

export interface DocumentFormatMetadata {
  readonly format: DocumentFormat;
  readonly mimeType: string;
  readonly extension: string;
}
