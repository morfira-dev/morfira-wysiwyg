import type { Editor, createEditor } from '@morfira-dev/wysiwyg';
import type { TemplateCommands, templates } from '@morfira-dev/wysiwyg/plugins/templates';
import type { TemplatePickerController } from '@morfira-dev/wysiwyg/ui/templates';

declare global {
  interface Window {
    templateEditor: Editor;
    templateAPI: TemplateCommands;
    templateUI: TemplatePickerController;
    templateFactory: typeof templates;
    templateCreateEditor: typeof createEditor;
  }
}
