<script setup>
import DocumentTemplatesExample from './.vitepress/theme/DocumentTemplatesExample.vue';
</script>

# Document and fragment templates

Keep reusable articles, instructions, tables and information blocks as application-
owned schema-v1 JSON. The optional template plugin adds insertion and explicit
whole-document replacement. It does not evaluate a template language or interpolate
untrusted HTML; for literal variable expansion see [application extensions](/application-extensions).

<DocumentTemplatesExample />

## Connect a catalogue

```ts
import { templates, templateCommands } from '@morfira-dev/wysiwyg/plugins/templates';
import type { DocumentTemplate } from '@morfira-dev/wysiwyg/plugins/templates';

const catalogue: readonly DocumentTemplate[] = [{
  id: 'article', label: 'Article', document: {
    version: 1, children: [
      { type: 'element', tag: 'h2', attributes: {}, children: [{ type: 'text', text: 'Heading' }] },
      { type: 'element', tag: 'p', attributes: {}, children: [{ type: 'text', text: 'Introduction' }] },
    ],
  },
}];
// Add templates({ catalogue }) to your editor's plugins.
const api = templateCommands(editor);
const summaries = api.list();
const copy = api.get('article');
api.insert('article'); // Current supported native selection; one Undo.
api.replace('article'); // Explicit whole-document replacement; one Undo.
```

Construction snapshots the catalogue; later application edits do not change a
mounted editor's definitions. Each editor validates every document with its own
schema. A template containing a custom semantic node requires that node's matching
schema in the editor; missing definitions reject instead of dropping its identity.
`list()` returns copied IDs/labels; `get()` returns detached validated JSON.

Catalogues contain 1–32 entries with unique IDs of 1–64 ASCII letters/digits,
underscores or hyphens (starting with a letter/digit), and nonempty literal labels
up to 160 UTF-16 units. Combined preflight allows 20000 nodes, depth 32 and 1000000
UTF-16 units including metadata. The editor's normal schema/resource rules also
apply. Invalid entries reject the entire catalogue; no partial registration.

## Insertion and replacement

`insert(id)` preserves the existing HTML insertion contract. Place a caret or
selection in an ordinary supported editing context. Unsupported cross-owner,
protected or structural intervals refuse; templates do not create a new general
structural editor. A successful insertion returns `true` and has one Undo.

`replace(id)` is an explicit document operation. It uses one transaction and resets
pending caret formatting; Undo restores the previous document and selection. It
is not an external controlled-value replacement and does not clear history. Empty
or structural documents receive the editor's normal editable placeholders.
Read-only/composition and no-op/refused operations return `false`; malformed IDs
and catalogue data throw. No-op document changes create no new history entry.

## Ready picker with confirmation

```ts
import { createTemplatePicker } from '@morfira-dev/wysiwyg/ui/templates';
import '@morfira-dev/wysiwyg/ui/templates.css';

const picker = createTemplatePicker(emptyExternalHost, editor);
const openTemplates = () => picker.open();
// Call openTemplates from an application button.
// On removal: picker.destroy(); then editor.destroy().
```

The native dialog opens closed by default. It remembers an actual revision-bound
range while its controls receive focus. Choosing an entry changes only a literal,
read-only HTML preview: it never renders images or remote resources. **Insert
fragment** and **Replace document** are separate actions. Replacement requires the
explicit **I want to replace the entire current document** checkbox; changing the
chosen template clears it. Cancel/Escape apply nothing. Unsupported insertion
keeps the picker open for another choice; content/API/read-only/composition changes
invalidate an old session. Newer editor selection intent and focus-time replacement
cannot silently redirect an action.

The controller exposes `element`, `open(): boolean`, `close()`, `isOpen()` and
idempotent `destroy()`. Its host must be connected, empty, in the editor document
and outside the editor surface. Destroy removes only its owned dialog/listeners.
Labels follow `editor.setLocale('ru' | 'en')`; optional `label` and `onError` belong
to trusted application code. CSS uses scoped `--mw-*` variables.

After an explicit insertion/replacement, allowed document images may load normally.
The application owns resource origins, backend authorization and durable storage.
To show the accepted saved JSON without another editor, use [content view](/content-view)
with the same schema and its explicit image/link policy.
