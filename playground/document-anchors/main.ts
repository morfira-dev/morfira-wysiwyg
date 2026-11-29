import { createEditor, createDocumentSchema } from '@morfira-dev/wysiwyg';
import { documentAnchors, documentAnchorCommands, documentAnchorSchema } from '@morfira-dev/wysiwyg/plugins/document-anchors';
import './types.js';
import '@morfira-dev/wysiwyg/style.css';

const editor = createEditor(document.querySelector<HTMLElement>('#anchor-host')!, {
  value: '<h2>Overview</h2><p>Read this section.</p><h3>Details</h3><p>More.</p>',
  plugins: [documentAnchors()],
});
window.anchorFixture = {
  editor,
  commands: documentAnchorCommands(editor),
  schema: createDocumentSchema(documentAnchorSchema),
  reset: (html) => editor.setHTML(html),
  dispose: () => editor.destroy(),
};
