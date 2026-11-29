import type { Editor } from '@morfira-dev/wysiwyg';
import type { DocumentIOCommands } from '@morfira-dev/wysiwyg/plugins/document-io';

declare global {
  interface Window {
    documentIOFixture: { readonly editor: Editor; readonly api: DocumentIOCommands };
  }
}
