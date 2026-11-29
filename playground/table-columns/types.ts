import type { Editor } from '@morfira-dev/wysiwyg';
import type { TableCommands } from '@morfira-dev/wysiwyg/plugins/tables';
import type { TableColumnCommands } from '@morfira-dev/wysiwyg/plugins/table-columns';

declare global {
  interface Window {
    tableColumnsFixture: { readonly editor: Editor; readonly api: TableColumnCommands; readonly tables: TableCommands };
  }
}
