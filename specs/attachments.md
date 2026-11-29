# Optional file attachments

Status: accepted bounded implementation contract, 2026-11-29.

`/plugins/attachments` supplies application-owned upload and typed attachment
commands; `/ui/attachments` supplies an explicit native dialog. Neither belongs
to core or preset defaults. No runtime dependency, file reader, content conversion,
preview, fetch, automatic navigation or automatic download is introduced.

Persist an atomic text-only inline `span` named `mw:attachment` in schema v1.
Its text is the literal filename (1–256 UTF-16 units, single line), required
`data-url` uses the existing schema URL validator; optional `data-size` is a safe
integer 0–1000000000000 and `data-mime` is single-line literal text up to 128 units.
Export readonly `attachmentSchema` for matching editor/readers. Generic schema
URLs may preserve safe mailto/tel metadata from import, but attachment commands
accept only resolved HTTP(S) destinations; unsupported imported destinations are
not actionable. The independently owned content-view projection defaults to text
and only permits explicit safe HTTP(S) navigation. Actual download disposition,
file content/type validation, authorization and storage remain backend-owned.

Commands insert/select/read/getSelected/update/remove use actual owned nodes and
existing SDK atomic behavior, transactions and selection guards. Update/remove
retain one Undo step. Metadata is untrusted display data, not verified server
file facts or authorization. Blob/data/script/protocol-relative URLs are rejected.

Upload invokes only the configured application callback, passing a File,
AbortSignal and bounded progress reporter. Default limit is 20 MiB; a configured
safe positive integer limit cannot exceed 1 TB. Capture the original native range
and document baseline before transport. Content changes, external replacement,
composition, read-only, scoped abort, another upload and destroy cancel authority.
Late resolution/progress cannot insert into a replacement target. Validate the
returned metadata before restoring the exact current range; successful insertion
is one SDK transaction/history action. Provider rejection is recoverable, while
cancellation/stale completion resolves false. If insertion itself throws after
transport retirement, the owning generation reports error without retaining an
uploading state or changing a newer request. No files are read by the plugin.

The dialog opens explicitly outside the persisted surface, captures native range
and selected node, and restores/revalidates only a still-current target. Invalid
input stays correctable. Native modal inertness is suspended around synchronous
commands. During a pending upload the same native dialog stays visible without
modal inertness, allowing guarded SDK insertion to restore editor focus across
browsers. A recoverable error or explicit upload cancellation restores modality
and field focus. Intentional physical close/show transitions do not close the
logical session or release its original range. Close/Escape cancels only its own upload; external upload
ownership is preserved. Retry retains the failed File and original UI range only
while they remain current. External edits/read-only/composition/destroy release
retry and stale draft authority. Locale changes preserve drafts. Host/dialog removal, movement or adoption also revoke the session through an
open-session ancestor observer; pending transport loses its scoped signal. Every
listener, observer, subscription and capture is per instance and released on cleanup.

Focused browser cases cover metadata/history/atomic navigation; upload progress,
error/retry, scoped cancellation and late results; invalid metadata/resource
bounds; focus/API/read-only/composition races; two instances and disposal. RU/EN
examples use an explicitly simulated upload with no file transport. Root owns
public exports/build/tree-shaking/size and reader integration. No full suite,
commit/push or publication is implied.
