<script setup>
import AttachmentsExample from './.vitepress/theme/AttachmentsExample.vue';
</script>

# File attachments

Add an optional atomic file reference with a literal name, address, byte size and
media-type metadata. Storage and upload transport belong to your application.
The editor does not read file bytes, convert documents, embed a PDF viewer or
start a download automatically.

<AttachmentsExample />

Choose **Attach a file…**, enter a relative or HTTP(S) URL and name, then insert.
Select an attachment and reopen the dialog to update or remove it. Successful
changes use one Undo operation. To try uploading, choose a file; progress, cancel
and a retained-file retry are supplied by the dialog. **Fail next upload** causes
one simulated failure. File bytes are not sent or read by this example, and the
returned sample address does not represent a stored file.

## Install the optional plugin and form

```ts
import { createEditor } from '@morfira-dev/wysiwyg';
import { attachments, attachmentCommands } from '@morfira-dev/wysiwyg/plugins/attachments';
import { createAttachmentForm } from '@morfira-dev/wysiwyg/ui/attachments';
import '@morfira-dev/wysiwyg/style.css';
import '@morfira-dev/wysiwyg/plugins/attachments.css';
import '@morfira-dev/wysiwyg/ui/attachments.css';

const editor = createEditor(editorHost, {
  plugins: [attachments({ upload: applicationUpload, maxFileSize: 20 * 1024 * 1024 })],
});
const form = createAttachmentForm(dialogHost, editor);
const open = () => form.open();
openButton.addEventListener('click', open);
// On unmount: remove the listener, form.destroy(), then editor.destroy().
```

Use an empty connected external `dialogHost` outside the persisted surface.
The native dialog starts closed. Open it from a deliberate button action after
choosing a position in the editor; preserve the selection when opening external
controls. `open`, `close`, `isOpen`, `refresh`, `getValues`, `setValues`, `destroy`
are available. Enter applies the current selected-node update or insertion;
modified/handled Enter and IME keys are left to their owners. Escape cancels the
session. Invalid fields remain correctable. While uploading, the dialog stays visible without blocking editor focus; a recoverable error or upload cancellation restores modal interaction and field focus. Locale changes preserve drafts.
Read-only and composition block mutation and invalidate an active dialog.

## Commands and metadata

```ts
const api = attachmentCommands(editor);
api.insert({ url: '/files/report.pdf', name: 'Report.pdf', size: 12345, mime: 'application/pdf' });
const element = editor.surface.querySelector<HTMLElement>('[data-mw-node="mw:attachment"]');
if (element) {
  api.select(element);
  api.update(element, { name: 'Renamed.pdf' });
  const value = api.read(element);
  // api.remove(element);
}
```

`AttachmentValue` uses `url`, `name`, optional `size` and `mime`. Names are nonblank,
single-line literal text up to 256 UTF-16 units; MIME metadata is at most 128 units.
Size is an integer from 0 through 1000000000000. Metadata is not verified file
content or authorization. `update(element, patch)` uses actual owned identity;
Undo/reload may reconstruct nodes, requiring a new lookup. `getSelected()` returns
`{ element, value }` only for an exact current attachment node range.

The default file limit is 20 MiB. `upload(file, { signal?, onProgress? })` returns a
`Promise<boolean>`; stale/cancelled completion returns false, transport/metadata
errors reject. `isUploading`, `getUploadState` and `cancelUpload` expose one editor's
transport. `attachmentUploadChange` is a typed per-editor notification. A separate
application upload survives closing an unrelated form; the form cancels only its
own signal. Editing, API replacement, read-only, composition, another upload and
destroy revoke insertion authority. Progress and late results cannot retarget it.

The application callback receives `(file, { signal, reportProgress })` and returns
validated `AttachmentValue`. Authenticate and authorize on the server, enforce
file type/size/storage limits there, and pass cancellation to your transport.
A client abort does not roll back an already accepted server write.

## Save and show outside the editor

Import `attachmentSchema` into your reader's `schema` and preserve schema-v1 JSON.
The `mw:attachment` span stores filename text and `data-url`, optional `data-size`
and `data-mime`; runtime atomic annotations are omitted from canonical output.
Unknown-schema JSON refuses instead of guessing identity. HTML without the schema
may downgrade to ordinary text under the codec's usual policy.

```ts
import { attachmentSchema } from '@morfira-dev/wysiwyg/plugins/attachments';
import { createContentView } from '@morfira-dev/wysiwyg/content-view';
import '@morfira-dev/wysiwyg/content-view.css';
const view = createContentView(readerHost, {
  value: savedDocument, schema: attachmentSchema,
  attachments: 'text', // Explicit 'navigate' enables safe HTTP(S) file links.
});
```

Generic safe imported metadata can include destinations that are not file URLs;
the attachment command and reader's navigation policy refuse those as actions.
No blob/data/script or protocol-relative URL is accepted by commands. Explicit
navigation is not a promise of forced downloading: browser policy, response
headers and backend Content-Disposition determine the actual result. No resource
is opened before a reader's explicit link action.
