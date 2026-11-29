<script setup>
import DocumentIOExample from './.vitepress/theme/DocumentIOExample.vue';
</script>

# Local document import and export

Import a local HTML, schema-v1 JSON or Markdown document, check the normalized
source, and explicitly replace the editor contents. Export the current document
in any of those formats. The optional modules do not contact conversion services.

<DocumentIOExample />

## Connect the plugin and dialog

```ts
import { createEditor } from '@morfira-dev/wysiwyg';
import { documentIO, documentIOCommands } from '@morfira-dev/wysiwyg/plugins/document-io';
import { createDocumentIO } from '@morfira-dev/wysiwyg/ui/document-io';
import '@morfira-dev/wysiwyg/style.css';
import '@morfira-dev/wysiwyg/ui/document-io.css';

const editor = createEditor(editorHost, { plugins: [documentIO()] });
const dialog = createDocumentIO(dialogHost, editor, {
  onError: (error) => console.error(error),
});
// Open from an application control at the intended editor selection.
dialog.open();

// Dispose when the application screen is removed.
dialog.destroy();
editor.destroy();
```

`dialogHost` must be an empty connected HTML element in the same document,
outside every contenteditable. Each controller owns its own native dialog and
releases its listeners and outstanding file-read sessions on destruction. The UI
is optional; commands can be used with application-owned controls.

## Preview, import and export with commands

```ts
const io = documentIOCommands(editor);
const preview = io.preview({
  format: 'html',
  content: '<h2>Article</h2><p>Review before importing.</p>',
});
// Detached observations: schema-v1 document, canonical HTML,
// canonical text for the chosen format, and explicit warnings.
console.log(preview.document, preview.html, preview.normalized, preview.warnings);

// Explicit whole-document replacement at the current editor intent.
const changed = io.import({ format: 'html', content: preview.normalized });
// One Undo restores the previous content and selection; Redo reapplies it.
editor.undo();
editor.redo();

const exported = io.export('json');
console.log(exported.content, exported.mimeType, exported.extension, exported.warnings);
```

Formats are exactly `html`, `json` and `markdown`; there is no automatic detection.
Preview and export are observational and available in read-only mode. Preview
results are detached data, not permission to apply a stale draft. Import validates
again and returns `false` for unchanged content or a refused editing context.
Malformed input throws before replacing content. Read-only, composition, stale
focus/selection intent or a destroyed instance cannot authorize an import.

HTML and JSON use the current editor schema. Register the same plugin/custom-node
schema when semantic metadata must survive; JSON with an unknown semantic owner
is rejected. JSON is the schema-v1 document, not an editor configuration object.
Markdown uses the separate [Markdown codec](./markdown-codec) and reports a loss
warning: it does not promise roundtrip preservation of attachments, heading IDs,
custom nodes or every HTML formatting feature. Unsupported semantic nodes and
complex table structures can make Markdown conversion throw; HTML and JSON remain
the appropriate formats for preserving configured schema data.

## Dialog workflow and downloads

Choose a format, enter literal source or explicitly select a local file, then
check the draft. The preview is text: it does not mount imported markup or request
its images. Confirm whole-document replacement before applying it. Editing the
draft requires a fresh check. Cancel, a new file/draft, document replacement,
changed editor intent, read-only/composition, host loss or destruction invalidates
older file-read results and apply authority. Invalid drafts remain correctable.

Select HTML, JSON or Markdown and activate **Download document** to export the
**current editor document**, independently from the import draft. Read-only still allows
export. Downloads use a fixed safe extension/MIME and sanitized filename; the
short-lived object URL is revoked after the action. Merely opening the dialog
neither reads a file nor downloads anything.

Source text and generated preview/export strings are limited to 5,000,000 UTF-16 units; oversized output is rejected without truncation. Input is bounded before parsing; existing document
resource limits also apply. File input rejects files larger than 5 MiB before
`File.text()`. These are separate byte/text limits. Closing or changing the session
ignores stale results; it does not interrupt the browser’s underlying text read. No DOCX, PDF, binary conversion,
remote URL loading, template evaluation or backend storage is provided. Applying
validated HTML may load allowed editor resources: preview is inert, import is an
explicit editing action. Applications still own server validation, upload
permissions, origin policy and CSP.
