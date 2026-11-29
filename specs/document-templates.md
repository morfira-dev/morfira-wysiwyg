# Optional document and fragment templates

Status: accepted bounded implementation contract, 2026-11-29.

`/plugins/templates` exports `templates({ catalogue })` and `templateCommands`.
The application owns up to 32 labelled schema-v1 JSON documents, each with a unique
bounded opaque ID. Construction takes a detached snapshot using bounded shape
preflight (depth 32, aggregate 20000 nodes and 1000000 UTF-16 units); editor setup
validates and inertly normalizes every snapshot with the instance schema before registering commands.
No catalogue callback, template language, raw HTML interpolation or evaluation.
Missing semantic schema and malformed data reject before partial setup/UI mount.

Commands list copied metadata, get detached validated documents, insert an entry at
the current supported native range, or explicitly replace the whole document.
Insertion reuses existing insertHTML ownership/structure rules; unsupported target
or read-only/composition refuses without mutation. Capture revision and exact DOM
range before focus; validate both inside one outer transaction after its focus.
Nested insertion must not open a second focus boundary that can retarget the range.
Whole replacement is one
validated transaction with resetTyping, normal empty/trailing placeholders and
one Undo/Redo restoring prior content/selection. It is not external setJSON and
must not clear history. No-op changes create no history.

Optional `/ui/templates` opens a native dialog at a revision-bound actual range.
The picker shows a literal canonical HTML preview without rendering resources.
Changing entry selection changes only the preview. Insertion and whole-document
replacement are separate explicit buttons; replacement additionally requires a
fresh confirmation checkbox. New editor content/intent, API replacement, read-only,
composition, host loss and destruction invalidate the old session. Focus-time
callbacks are rechecked before commands; cancellation never applies a template.
Picker hosts must remain outside every contenteditable ancestor, including another
editor; reparenting or changing an ancestor into an editable region revokes the session.
Each handle, listener, dialog and subscription has per-editor cleanup. Labels and
messages use built-in RU/EN and follow locale without changing the document.

Catalogue entries are data, not trusted executable extensions or backend authority.
The instance codec validates stored metadata and URLs; allowed resources may load
only after explicit insertion/replacement into the live editor. Preview/export
serialization stays inert. Applications own remote loading policy, permissions,
server validation and durable storage. No new schema version or core/default
preset import is introduced.

Acceptance uses representative three-engine cases for snapshot/limits/schema,
fragment insertion and replacement history/selection/typing reset, invalid targets,
read-only/composition, stale/reentrant modal actions and disposal. RU/EN live
examples offer application-owned article/instruction/table/callout data and use
public subpaths. Root coordinates focused build/types/browser/package/size checks;
no full local suite, commit, push or publication is implied.
