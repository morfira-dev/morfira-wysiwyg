import type { Editor, DocumentSchema } from '@morfira-dev/wysiwyg';
import type { DocumentAnchorCommands } from '@morfira-dev/wysiwyg/plugins/document-anchors';

export interface AnchorFixture {
  readonly editor: Editor;
  readonly commands: DocumentAnchorCommands;
  readonly schema: DocumentSchema;
  reset(html: string): void;
  dispose(): void;
}

declare global {
  interface Window {
    anchorFixture: AnchorFixture;
  }
}
