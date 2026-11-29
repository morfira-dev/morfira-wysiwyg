# Optional local document import and export

Accepted bounded contract, 2026-11-29. This stage adds `/plugins/document-io`
and `/ui/document-io`, independent from core/default presets and without runtime
libraries. Public functions and named types stay feature-owned strict TypeScript.

`documentIO()` registers `documentIOCommands(editor)`. Formats are `html`, `json`,
and `markdown`. `preview({ format, content })` validates literal input through the
instance schema and existing Markdown codec when selected, returning detached
`{ document, html, normalized, warnings }`. Bound content to 5000000 UTF-16 units
before parsing, then use all existing schema resource bounds. Generated preview/export
strings have the same 5000000-unit cap; reject overflow without truncation. Preview serialization
is inert; no live DOM/resource fetch, template interpolation or external service.
JSON must be schema-v1. No DOCX/PDF/binary/remote conversion or automatic detection.
Markdown preserves only its documented codec profile: return an explicit loss
warning for supported data; unsupported semantic nodes/structures reject directly; never promise semantic attachment/anchor/custom-node roundtrip in Markdown.
`export(format)` returns `{ format, content, mimeType, extension, warnings }` from
current validated canonical data; JSON/HTML preserve registered schema metadata.
Export is observational and available in read-only. No automatic download/network.

`import({ format, content })` is an explicit whole-document replacement, one Undo
step including selection, with typing reset. Validate before mutation, capture
revision/native range before focus, check again inside one transaction after its
focus; do not reopen a second focus boundary. Establish ordinary first P/H caret,
otherwise root gap, normalize an empty document to editable P/BR. Same canonical
content is a no-op, including empty input normalized to the editable P/BR
placeholder. A refused/no-op import must preserve pending formatting and history;
callback-time refusal rolls back transaction-local typing reset. Read-only, composition, disposal, stale document/focus changes
refuse; malformed input throws without document/history changes. Captures and
subscriptions are per instance and released. No external setHTML/setJSON/history
clear is used. Preview results are observations, never trusted capabilities.

`createDocumentIO(host, editor, options?)` is optional explicit UI returning
`element, open, close, isOpen, destroy`. Empty connected external HTML host must
remain outside any contenteditable. Native dialog: explicit format, literal source
textarea, file input, Check/preview, Apply, Cancel and Download. Options may include
bounded literal label and onError diagnostic callback. File selection reads at most
5 MiB with File.text(), never file URLs/object previews. Reject oversized input
before reading. One session owns asynchronous results: fresh open/file/manual draft
changes, API replacement, new editor selection intent, read-only, composition,
host loss, cancellation and disposal invalidate older reads/apply authority. Checks
and previews render only text. Apply closes modal inertness, restores and checks
exact captured current selection, then invokes guarded import. Failed drafts stay
correctable; whole replacement requires explicit checkbox confirmation. Export
uses current editor value, sanitized fixed extension/MIME and an application-safe
filename; object URL lives only for the explicit download action and is revoked.
No user content is read or downloaded until the matching explicit action.

RU/EN messages, public integration docs, lazy homepage example and standalone
playground demonstrate opening → preview → undoable import and three exports.
Tests cover representative actual history/selection/read-only/IME, malformed and
hostile input, semantic JSON/HTML preservation, Markdown loss warning, asynchronous
file races, host loss, bounded file reads and URL cleanup. Use focused three-engine
regressions and RU/EN examples; do not run full suites, commit or push implicitly.
Track raw/gzip/Brotli/CSS separately and keep existing guards unchanged.
