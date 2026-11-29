import type { EditorSelectionHandle } from '@morfira-dev/wysiwyg-core';
export interface AttachmentRequest {
  readonly controller: AbortController;
  readonly handle: EditorSelectionHandle;
  readonly before: string;
  readonly generation: number;
  readonly detachSignal: () => void;
}
