# Optional logical column widths

Accepted bounded authoring contract, 2026-11-29. `/plugins/table-columns` exports
`tableColumns()` and `tableColumnCommands(editor)`; install `tables()` first.
`getState()` returns `{disabled, width: string|false|'mixed', startColumn, endColumn}`
with zero-based inclusive bounds, -1 when disabled. `setWidth(string|false):boolean`
accepts canonical integer 20–1000px per logical column; false resets own CSS width
and legacy width attributes on every affected actual TD/TH. It is a CSS preferred
width, not fixed layout or a promise of exact browser geometry.

Bind current valid ordinary table selection, expand its column interval through
all rows until closed over colspan origins; preserve logical row/column semantics
and bound traversal using existing validated grid limits. Affect those columns in
all rows, not only selected rows. Each merged cell receives per-column width times
colspan (reject aggregate >4000px before any mutation). Rowspan origins counted
once. State derives common integer pixel width divided by colspan; unset=false,
nonuniform/noncanonical widths=mixed. Keep all actual cells/content/spans/table,
unrelated styles and columns; no COL/COLGROUP/schema version/layout rewrite.
For compatibility with the existing table resize/columnWidth representation, an
already-present single direct COLGROUP with exactly one direct unspanned COL per
logical column is updated/reset for the affected interval as well. Never create,
rebuild or replace this group. Multiple, spanned, malformed or mismatched groups
are unsupported and refuse atomically. An explicit uniform canonical COL width
supplies legacy state when cell widths are absent; conflicting explicit cell/COL
widths or noncanonical COL widths report mixed. Unselected COLs and table width
remain unchanged.

Validate arguments even without target. Missing/unsupported/read-only/composition
or stale focus targets return false; no-op preserves redo/pending formatting.
Use one atomic command/history action, revalidate exact region/grid/cells and
column plan after transaction focus before write; rollback refusal must not reset
unrelated pending formatting. Use per-editor commands and cleanup, no dependency
or default preset installation. Existing full HTML/JSON and rectangle clipboard
retain allowed cell widths; structural merge/split keeps its existing policy,
not a persistent independent column-width model.

`/ui/table-columns` exports `createTableColumnForm(host,editor,options?)`, returning
`element,refresh,destroy`. Options optional label/onError; external empty owned host,
localized field + Apply/Reset + interval summary. Reuse existing table selection
host/range-preservation patterns; handle native caret and explicit merged selection,
keep original selection through form focus, refuse newer intent/API/read-only/IME/
host loss, release subscriptions and captures. Scoped CSS separate; no pointer
resize, new overlay system, table layout algorithm or core import implied.

Provide RU/EN docs, dedicated demo/playground and lazy homepage sample. Focused
three-engine cases cover merged/rowspan grid closure, actual node/content identity,
width/reset/history/no-op, invalid inputs/aggregate overflow, focus replacement,
read-only/composition/lifecycle and HTML/JSON persistence. UI/docs tests focus
public controls/localization. Measure selected JS closure gzip/raw/Brotli and CSS
independently, preserve existing budgets; no full suites or Git actions implicit.

## Draft-only keyboard stepping — 2026-11-29

For a canonical in-range 20–1000px field draft, ArrowUp/ArrowDown adjust by 10px;
Shift adjusts by 50px. Clamp to the existing limits. Empty/mixed/noncanonical or
out-of-range drafts retain native behavior and are not rewritten. Do not derive a
width from layout or invent an automatic starting width. Only the draft changes:
Apply or unmodified Enter remains the explicit mutation/history action. A clamped
unchanged value must not introduce a dirty draft. Provide a localized native title
hint and RU/EN usage beside the example. Preserve input focus and selection target.
Ignore handled/defaultPrevented events, Ctrl/Meta/Alt, IME/229, active local/editor
composition, read-only, invalid targets, lost host and disposed UI; do not consume
those keys. No new dependency/CSS/public API/preset or core change. Cover stepping,
limits, invalid drafts, guards and unchanged document/history before Apply in one
representative focused case per desktop engine, reusing existing fixtures.
