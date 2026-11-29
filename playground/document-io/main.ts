import { createEditor } from '@morfira-dev/wysiwyg';
import { documentIO, documentIOCommands } from '@morfira-dev/wysiwyg/plugins/document-io';
import { attachmentSchema } from '@morfira-dev/wysiwyg/plugins/attachments';
import { documentAnchorSchema } from '@morfira-dev/wysiwyg/plugins/document-anchors';
import '@morfira-dev/wysiwyg/style.css';
import './types.js';

const editor = createEditor(document.querySelector<HTMLElement>('#editor')!, {
  value: '<p>Before text</p>', locale: 'en',
  schema: [...attachmentSchema, ...documentAnchorSchema], plugins: [documentIO()],
});
editor.focus();
editor.setSelection(7, 4);
window.documentIOFixture = { editor, api: documentIOCommands(editor) };
