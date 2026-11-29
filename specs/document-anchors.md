# Heading anchors and internal document links

Status: accepted bounded optional plugin contract, 2026-11-29.

## Persisted identity

`/plugins/document-anchors` exports `documentAnchors()`,
`documentAnchorCommands(editor)` and reusable `documentAnchorSchema` contributions
for ordinary H1–H6. Only `data-heading-id` is persisted: bounded schema-v1 text,
not arbitrary HTML `id`/`name`. A supported logical ID is 1–64 UTF-16 units,
contains no whitespace or C0/C1 controls, and must be URI-encodable (no lone
surrogates). Unicode opaque IDs are allowed. Imported unsupported tokens remain
codec metadata but are not resolvable navigation targets. Commands reject them.

IDs change only through an explicit command, never on every keystroke or heading
rename. All six heading levels share one case-sensitive logical namespace per
editor. Assignment rejects a collision. Imported duplicate IDs remain canonical
metadata; ambiguous navigation/link creation refuses until explicitly repaired.
Splitting/copying a heading can therefore require a fresh explicit ID. No automatic
cross-document retargeting, identity authorization or backend lookup is implied.

## Commands and ownership

The API exposes `list`, `set(heading, id)`, `remove(heading)`, `getLink(heading)`,
`insertLink(id, label?)` and `navigate(id)`. Lists are fresh observational arrays,
with actual heading, bounded title, level, supported ID and duplicate flag. They
are not command authority. Support at most 500 ordinary headings; an over-limit
profile refuses rather than resolve a possibly ambiguous partial namespace.

`set`/`remove` validate actual owned ordinary heading identity and perform one
transaction with selection/history preserved. Read-only and active composition
refuse mutations. `insertLink` uses existing validated ordinary link formatting
at the actual supported current caret/selection; an empty caret needs a literal
nonempty label. Commands revalidate target/selection, lifecycle and document
revision after focus callbacks. Native split/link rules and protected semantic,
foreign, image/code contexts remain barriers. Disposal clears every listener and
per-editor API; retained commands cannot mutate a destroyed editor.

`getLink` returns `#` plus exactly one URI encoding of a unique supported ID.
It does not read/write the clipboard. `navigate` resolves only the same editor's
unique ordinary heading, scrolls it into view and places an editable caret; in
read-only it scrolls without changing document/selection/history. Navigation
refuses during composition and rechecks after focus before changing a range.
Unmodified primary internal-link clicks inside the editor are intercepted without
changing page hash; unknown/duplicate/invalid targets stay inert. Modified/native
auxiliary actions retain browser/application ownership.

## Published reader

The standalone reader's separate opt-in `internalLinks: 'navigate'` projection
follows `content-view.md`; absent opt-in preserves existing ordinary link policy.
It maps unique logical heading IDs to per-view generated runtime DOM IDs, never
imported IDs/selectors. Fragment links decode exactly once and resolve only within
that view. The projected safe absolute HTTP(S) href contains the canonical logical
fragment, not the generated DOM ID, for native Copy Link. Plain activation is
handled locally without changing page hash; modified/auxiliary activation is
prevented rather than opening an unresolved runtime destination. Unknown/duplicate
tokens remain inert. `navigateToHeading(id)` permits explicit app-router
restoration without reading/mutating global hash automatically. Canonical HTML/JSON
remain unchanged; independent views cannot collide. The root implementation owns
this reader integration and its lifecycle tests.

## Acceptance

Focused three-engine tests cover bounded metadata roundtrip, duplicate/invalid
IDs, stable renames, set/remove/link history, safe literal labels, stale focus/API
replacement, readonly/composition, click hash preservation and cleanup/isolation.
RU/EN live controls demonstrate assigning/copying a logical fragment, adding a
link and displaying the same saved JSON through an independent reader. No remote
request, dependency or implicit preset import; shared build/exports/size wiring
and reader tests are coordinated by the parent task. No full suite, commit/push
or device/AT claim is implied.
