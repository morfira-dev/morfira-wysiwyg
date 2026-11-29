# Product roadmap

## Implemented logical column widths — 2026-11-29

Implemented bounded everyday-table block follows `table-columns.md`: all-row
span-closed column preferred widths with separate plugin/UI, merged-cell history,
RU/EN examples and focused validation. Keep core/schema/presets/dependencies and
budgets unchanged; pointer resizing and a new table layout model are outside scope.
Focused headless/UI evidence: 21 three-engine executions passed in staged runs,
plus four RU/EN docs/home cases, build/types/tree-shaking and twenty-subpath
archive smoke. Plugin plus form: 6966 gzip JS bytes, CSS separate. See the
verification record; no full suites or Git/publication actions performed.

## Implemented local document interchange — 2026-11-29

Implemented bounded everyday-authoring block follows `document-io.md`: independently
imported HTML/JSON/Markdown preview, one-step undoable document import, bounded
local text-file selection and explicit exports/downloads. Reuse the current schema
and Markdown codec, with inert preview, canonical JSON/HTML metadata, explicit
Markdown losses and per-session asynchronous ownership. Keep transport, binary
Office/PDF conversion, storage and permissions application-owned. No core/preset
inclusion or dependency. Focused evidence: 27 three-engine executions, four RU/EN
UI/home scenarios, build/types/tree-shaking and eighteen-subpath archive smoke
passed; plugin plus UI measures 18517 gzip JS bytes with CSS separate. See the
verification record for staged runs. No full suite, commit, push or publication.


## Implemented attachments, heading links and reusable templates — 2026-11-29

Implemented bounded user-selected feature block: optional file attachments with
application-owned upload, progress/cancel/retry and metadata editing; stable
heading anchors/internal links shared by editor and saved reader; bounded JSON
catalogue templates for fragments and explicit undoable whole-document replacement.
Contracts: attachments.md, document-anchors.md, document-templates.md and the
content-view.md presentation addendum. No core/default-preset dependency or new
runtime library, file processor, untrusted HTML renderer or template language.

Provide public selective exports, bilingual ready examples and lazy home demos.
Validate security/lifecycle/history and new package boundaries with focused checks
and independent size accounting. Current focused evidence: 81 runtime engine
executions and 10 RU/EN docs examples passed, plus build/types/archive/tree-shaking
checks; see verification-backlog.md for staged runs and measured closures. No full
suites, commit, push or release were performed for this block.

## Implemented everyday tables, application extensions and integration readiness — 2026-11-25

Implemented bounded local product blocks 4–6 under `table-workflows.md`,
`application-extensions.md` and `adoption-feedback.md`.

4. Improve actual everyday table use through explicit whole-row, whole-column
   and whole-table selection over the existing logical span grid and contextual
   UI. Keep selection observational and preserve existing clipboard, structural
   mutations, history and keyboard ownership. Add complete demonstrable workflows.
5. Finish application-owned entity-reference, callout and template-variable
   extensions using the implemented SDK, shared editor/reader schema and literal
   approved-variable expansion. No new engine or automatic preset inclusion.
6. Prepare three local integration scenarios and explicit privacy-conscious report
   creation. No automatic document/log/file collection, telemetry, network sending,
   real-user contact or deployment. Local examples are not customer adoption,
   backend integrations or received feedback; those remain unverified external
   outcomes until actual applications/users are available and authorized.

Actual focused checks and independent gzip measurements are recorded in
`verification-backlog.md`; prepared local scenarios do not establish adoption.

Maintain previous uncommitted blocks 1–3 and validate focused affected contracts,
RU/EN examples and selected gzip profiles. No implicit full suites, commit, push
or publication. Internal execution evidence belongs in verification-backlog.md.

## Implemented application integration, consistent tools and published content — 2026-11-25

Implemented combined product blocks 1–3 locally. The application-owned editor
field uses existing adapters and ready UI: associated label/help/error, controlled
value, reactive read-only, cancellable local upload and concurrency-safe save/load.
Do not introduce another editor implementation or duplicate framework state engines.
Follow `editor-field-integration.md` for the field and wrapper examples.

Unify concrete insertion/editing inconsistencies under
`insertion-ui-consistency.md`: large dialogs, compact insertion popovers and
nonmodal search retain their respective presentation. Commands must preserve
selection, drafts, dismissal and focus ownership across read-only, composition,
API replacement and disposal. Fix observed differences rather than create a new
global overlay framework.

An optional standalone `content-view.md` profile displays validated saved HTML or
schema-v1 JSON without mounting an editor. Resource loading/navigation are explicit
application policies; canonical stored data remains separate from inert view
projection. Demonstrate save → load → display on the bilingual site and home through
public imports. Backend authorization, durable storage and concurrency enforcement
remain application-owned; local fake services are identified as examples.

Acceptance uses focused browser, documentation and public-package checks with
independent gzip accounting. New functionality stays outside core/default presets.
Final focused validation and independent size measurements are recorded in
`verification-backlog.md`; this is not a full-suite or remote CI result.
Do not run full local suites, publish, commit or push implicitly.

Status: revised development plan. SDK phase 1, P1–P3 behavior presets, U1/U2 modern UI and the first optional checklist/horizontal-rule slices are implemented locally. U3a opt-in group-priority overflow is implemented and verified under `editor-ui.md`; wrap stays the compatible default. U3b contextual text formatting and independent U3c caret-link, U3d selected-image and U3e table structure controls are implemented under their contextual specifications; current executed validation is recorded separately below and in the verification record. Bounded mixed-link, whole-figure and caption-caret contexts are implemented under the 2026-11-20 addenda, with staged verification below. Remaining milestones describe priorities and acceptance outcomes, not release dates. SDK boundaries follow `specs/plugin-sdk.md`. Current verification results, generated bundle measurements and remaining evidence gaps are recorded in [verification-backlog.md](verification-backlog.md).

Morfira is an independently implemented strict-TypeScript editor under MIT. The product target is a ready everyday-authoring experience close to mature editors in common tasks, with measurable improvements in selected bundle size, extension contracts, UI and documentation. CKEditor, TinyMCE and notectl are comparison references, not implementations to copy. Feature-for-feature enterprise or office-suite parity is not required. Heavy conversion, collaboration and processing remain optional integrations for explicitly requested use cases, outside core. Core/plugins retain zero runtime dependencies; adapters use optional framework peers.

Current 2026-11-23 SDK stage: revision-bound `editor.selection` handles and link-form adoption are implemented and focused-verified (156 editor / 12 docs checks); see [the contract](plugin-sdk-next.md) and [verification record](verification-backlog.md). The subsequent optional SDK adds bounded semantic atoms, external-host node views, CSS Highlight decorations and explicit transaction maps; see the optional SDK section below for its limits.

Every milestone follows specification → implementation → browser acceptance → size measurement → RU/EN documentation. Test a defined task/profile before claiming an advantage; smaller JavaScript does not prove faster input, lower history memory, complete accessibility or better compatibility.

Current 2026-11-20 follow-up: native root/simple-quote replacement, inline point-size
normalization, color draft/direction corrections, optional floating insertion UI
and nonmodal docked search are implemented locally. The fresh complete local run
passed 4714 editor/adapter executions with two existing duplicate Node-only skips
and no failed/flaky results; RU/EN docs passed 247/247, installed consumers 15/15
plus Angular 22 3/3, and release-tool tests 15/15. Static/build/type/archive and
size guards passed. Core / standard-ready / extended-ready are 29658 / 69472 /
86062 gzip JS bytes. Earlier unexecuted/staged statements below describe their
historical checkpoints and are superseded for this tested source by the latest
verification record. No remote CI or publication result is implied.

## Implemented authoring blocks 1–3 — 2026-11-23

The user selected the next three concrete authoring blocks for parallel
implementation, with local per-block commits and no push:

1. Optional root object navigation: exact image/HR/media node selection, gap
   paragraphs, two-step deletion and history. Contract: block-navigation.md.
2. Optional bounded paragraph line height/spacing plus an independent inline
   format painter. Contracts: text-layout.md and format-painter.md. Only the
   numeric paragraph declarations add shared codec persistence; presets stay
   unchanged.
3. Optional semantic code blocks and reusable insertion/editing UI, preserving
   literal source and language metadata; optional application-owned async
   highlighting stays outside stored content. Contract: code-blocks.md.

Add public exports, explicit CSS, RU/EN examples and lazy homepage demonstrations.
Measure raw/gzip/Brotli JS and separate CSS for each selected module, with no
runtime dependencies or implicit preset imports. Standalone optional entries
retain the 150000 gzip JS product guard; each new UI stylesheet has a 3000 raw
byte guard to keep these compact controls bounded. The bounded implementations and staged focused validation are complete locally.
The joint profile uses 83305 gzip JS / 19913 raw CSS bytes. Actual three-engine,
docs, archive and build/size evidence belongs to verification-backlog.md. Do not run
full suites or monitor CI by default. Physical-device/AT environments remain
unavailable evidence limitations, not proposed next work.

## Implemented extension blocks 4–7 — 2026-11-23

4. Explicit safe HTML-source draft/normalization preview and one undoable Apply;
   reset pending caret formats through a typed transaction option. See source-editing.md.
5. Opt-in in-editor visual node views in a sibling overlay outside persisted source;
   preserve canonical data/search/clipboard/history, no editable contentDOM. See inline-node-views.md.
6. Explicit validated structural plans and path-aware handles for supported
   split/join/insert/remove/move, actual history mapping and unknown-edit expiry.
   No automatic native mapping or immutable-engine rewrite. See structural-mapping.md.
7. Copyable application-owned upload, async mention, custom atom, version-conflict
   save and lazy-highlighting recipes with five wrapper examples and focused
   compilation/runtime evidence. See extension-recipes.md and recipe-example-checks.md.

Final local focused evidence passed 225/225 + 6/6 three-engine executions and
10/10 documentation cases; source-ready is 78255 gzip JS bytes. No full suite or
remote result is implied. Detailed limits/results are in verification-backlog.md.

Public optional imports, zero runtime dependencies, focused checks, independent
size accounting and local per-block commits remain required; no push or full-suite
run is implied. Actual outcomes belong to verification-backlog.md. Physical-device
and assistive-technology checks remain unavailable evidence limitations.

## Implemented baseline

- Versioned schema-v1 HTML/JSON boundaries, formatting, selection, bounded history, synchronous composable transactions and instance-local typed events. Contracts: `editor.md`, `transactions.md`, `events.md`.
- Nested lists, colors, alignment and link commands; images with application-owned upload, dimensions, captions and alt text; literal find/replace, Unicode statistics and Markdown typing shortcuts. Contracts: `lists-toolbar.md`, `colors-links.md`, `images.md`, `search.md`, `statistics.md`, `markdown-shortcuts.md`.
- Logical table grid, merged-cell operations, range HTML/TSV clipboard and column sizing. Contracts: `tables.md`, `table-clipboard.md`.
- Editable-text mentions/slash suggestions and structural slash actions; opt-in persistent editable mention references follow `persistent-mentions.md`. Bounded opt-in atomic mention navigation/deletion follows `atomic-mentions.md`; ID-preserving clipboard through ordinary blocks, items, selected trailing branches and final different-level intervals follows `atomic-mention-clipboard.md`. This completes planned mention feature expansion for this milestone; runtime validation remains pending while tests are paused. Further mention work targets concrete bugs instead of speculative list permutations. The separate bounded atom SDK is implemented under `plugin-extensions.md`; mention-specific clipboard support does not imply arbitrary cross-structure atom editing. Existing suggestion contract: `mentions-slash.md`.
- Per-instance RU/EN localization, translation overrides and live updates. Vue, React, Svelte, Angular 21/22 adapters and an explicitly registered framework-free Web Component. Contracts: `localization.md`, `adapters-angular.md`, `adapters-web-component.md`, `adapters-react-feedback.md`.
- Optional reusable link/image/search UI forms used by the homepage/playground, separate CSS and scoped upload cancellation. Contracts: `ui-forms.md`, `ui-links.md`, `ui-images.md`, `ui-search.md`.
- Feature-owned source organization, selective public imports/tree-shaking, isolated tarball consumer tooling for all five wrappers and observational large-document/history benchmarks. Contracts: `code-organization.md`, `modularity.md`, `package-consumers.md`, `performance.md`.
- Bounded composition and ordinary paragraph/heading keyboard contracts. Real-device OS IME, mobile/touch and screen-reader coverage remain unverified. Cross-block selection replacement requires further normalization. Contracts: `composition.md`, `block-boundaries.md`.

The new bounded list-item replacement and boundary-deletion paths support direct-inline content or several ordinary paragraphs/headings per item. Replacement retains unselected body blocks; wrapped-body Enter splits the item and moves following blocks/branches, while Shift+Enter stays inside a body. Interior Delete/Backspace joins adjacent bodies. These paths are implemented locally; semantic body wrappers and mixed text/block shapes remain outside this slice; interleaved branches have only the separate structural quote-crossing profile below. Contracts follow `list-selection.md` and `lists-toolbar.md`; current browser, build, type and bundle evidence is recorded in [verification-backlog.md](verification-backlog.md). Evidence for a bounded profile does not imply arbitrary structural editing support.

## Special-character panel — implemented locally

The implemented everyday-authoring slice follows [special-characters.md](special-characters.md):
a separately imported Unicode catalog/search/keyboard UI using existing literal
insertion and history, with RU/EN examples and explicit CSS. Core and default
presets stay unchanged. Fullscreen, preview and application-owned save state are
implemented below; further table controls remain scoped tasks. Mention feature expansion is complete; only concrete
regressions return to it. Local behavioral testing resumed by the user's explicit
instruction during the 2026-11-19 CI follow-up; historical “tests paused” notes
below describe their original stage, not current verification authority. Actual
current results belong to verification-backlog.md. Since the user correction of
2026-11-20, default local validation is focused; each full local suite requires
a new explicit request. No new GitHub CI observation,
commit or push is part of this slice without an explicit request.

## Fullscreen workspace — implemented locally

The implemented everyday-authoring module follows [fullscreen.md](fullscreen.md): an
explicit in-place CSS viewport mode for an application-owned editor/toolbar
wrapper, with keyboard exit, instance/document ownership and cleanup. It does
not use the browser Fullscreen API, move framework DOM or alter persisted data.
Special characters remain implemented locally; preview and browser print are implemented below.
Use focused local validation only, preserving the user's full-suite opt-in policy.

## Preview and application-owned save state — implemented locally

Implemented two independent everyday-authoring capabilities under [preview.md](preview.md)
and [save-state.md](save-state.md): a safe noneditable document view with explicit
resource policy, and revision-aware save status with optional debounced application
callbacks. The editor owns no network/storage endpoint, document IDs or server
conflict policy. Both modules remain optional and separately measured, with a
combined standard-authoring-ready profile. Focused local validation only; no
implicit broad suites, publication or Git writes. Actual validation: 45/45 targeted
three-browser executions, 4/4 RU/EN documentation scenarios and the focused
real-archive Chromium consumer passed. Build, declarations, type checks, package
boundaries and selective imports passed. Standard-authoring-ready uses 69365 gzip
JS bytes and 14497 raw CSS bytes; core remains unchanged. See the verification
record for limits and exclusions. Printing, network persistence and server conflict
resolution are not supplied by these modules.

## Selected-cell typography and opt-in email completion — implemented locally

Implemented [table-cell-typography.md](table-cell-typography.md) and
[autolink-email.md](autolink-email.md) as independent extensions to existing
optional plugins. The table form adds physical cell text alignment and explicit
LTR/RTL/reset across complete logical rectangles; it preserves merged cells and
descendant overrides. Autolink adds conservative ASCII email recognition only
with explicit `email: true`, using the existing Space/controlled Enter/single-token
paste routes and current history/selection protections. No core schema expansion,
runtime dependency, implicit email default or heavy processing is introduced.
Focused browser, docs, archive and build/size checks determine final validation;
see verification-backlog.md for actual staged results. Archive integration also
exposed and now covers the empty structural-owner inline-formatting correction in
editor.md. Standard with the table-properties form is 73818 gzip JS bytes under
80000, with 12162 raw CSS bytes under 20000. No full local matrices or Git writes
are implicit. Remaining priorities include explicitly scoped print/content views,
real external-clipboard evidence and device/accessibility validation; advanced
media and later SDK capabilities retain their separate requested scope.

## Browser printing and document outline — implemented locally

Implemented [print.md](print.md) and [outline.md](outline.md) as separately imported
reader tools. Printing uses a validated system-font snapshot, default resource
omission and a bounded document print lease; native dialog, pagination and printer
output remain browser/OS owned. Outline observes ordinary headings and navigates
to retained actual nodes, without persisted anchors or a new position-mapping SDK.
Preserve source/history, zero dependencies, explicit CSS and measured selected
profiles. Add focused three-browser regressions, actual archive smoke and RU/EN
demo/guides. Actual local validation passed 42/42 three-browser executions,
4/4 localized documentation scenarios, package/type/selective-import checks and
the focused real-archive Chromium consumer. Standard-reading-ready is 69781 gzip
JS bytes and 15404 raw CSS bytes under unchanged guards; core remains unchanged.
See verification-backlog.md for native-dialog limitations and actual evidence.
Full local suites, Git writes and CI monitoring remain opt-in.

## Optional rich text drag/drop — implemented locally

Implemented [text-drop.md](text-drop.md): bounded same-editor single-flow rich-text
move/copy and external inline/plain-text copy at native pointer coordinates.
Preserve one transaction/history, concrete source/destination ownership and
file/semantic/structural barriers. Core defaults, schema and ready presets stay
unchanged; this is an independently imported plugin with no CSS or dependency.
Explicit three-browser regressions, localized demo and actual archive/size checks
determine final evidence. Final local validation passed 27/27 three-browser
executions, 2/2 RU/EN demo scenarios and the focused real-archive move/Undo smoke;
build/types/tree-shaking/package guards passed. Standard-text-drop-ready is 69837
gzip JS bytes with no extra CSS; core is unchanged. Real OS gestures and touch
require separate verification. Current exact limits/evidence belong to the
feature contract and verification-backlog.md.

## Expanded image and linked-range contexts — implemented locally

Implemented the 2026-11-20 addenda in [contextual-images.md](contextual-images.md)
and [contextual-links.md](contextual-links.md). Extend the existing optional UI:
simple whole-figure selection/caption carets and mixed ordinary linked-text
selections. Keep exact source ranges, actual-node ownership, safe/no ambiguous
Open behavior, selected-only link patches and one-step history. Reuse existing
image/link commands and forms without new core/schema/module dependencies.
Maintain independent import/size guards and focused three-browser/demo/archive
evidence. Public factories and preset defaults stay compatible. All 96 selected
browser executions are covered by passing staged evidence (45 image executions,
48 final link executions plus a three-execution fixture-correction repeat), with
six RU/EN examples and the real-archive Chromium scenario passed. No single final
96/96 run is claimed; see verification-backlog.md for original failures and fixes.
Image/link entry closures use 15841/11403 gzip JS bytes; selected standard profiles
use 70539/71447 under the existing 80000 guard. Core is unchanged. Cross-block
contextual link ranges, expanded caption selections and complex figures remain
outside this slice.

## Milestones

Single ordinary quote HTML insertion is implemented locally for list carets and supported selections, retaining prefix and suffix bodies around the standalone quote. Quote content accepts inline data or ordinary paragraph/heading children. Repeated block paste in ordinary bodies preserves unselected validated quotes before/after the insertion. Inside one ordinary quote, multiple paragraph/heading payloads or a single heading compose inside the same wrapper at its caret or across child bodies. Structural paste crossing or covering one or more ordinary quotes in a single item is implemented locally, including endpoints in different quotes: incoming wrappers remain item-level siblings, partial quoted edges retain their actual wrappers, fully covered quotes/bodies are removed, and an unquoted caret paragraph precedes a quoted suffix. Every affected quote passes strict source validation. Structural quote crossings across consecutive sibling items are also implemented locally: retain the actual first item and move the actual right suffix, following bodies and last trailing branches under it; trailing branches from all selected items are retained as actual subtrees after all result bodies, ordered first→intermediate→last without coalescing; earlier branches are deliberately relocated after the body sequence. The extension is limited to structural quote crossings; native/no-affected-quote paths keep earlier branch barriers. For selected items containing wrapped blocks after lists, a separate ordered quote-crossing profile preserves prefix order, interval branches between incoming payload and suffix, and the exact following body/list sequence; the trailing-only profile is unchanged. Structural insertion inside one direct quote in an interleaved owner also reuses inner composition at a caret or selected range, preserving the full outer sequence and validating owner branch roots. Cross-list/level/branch endpoints, native quote boundary editing, nested structural quote content and semantic block payloads remain later work. Acceptance scenarios, bilingual examples and current validation are tracked in [verification-backlog.md](verification-backlog.md).

Single ordinary heading HTML insertion is implemented locally for list carets and supported selections: prefix body → preserved incoming heading → suffix body, with the caret before the suffix. It preserves item/branch structure and has atomic semantic/malformed heading barriers. Its contract is `list-selection.md`; current validation and generated sizes are recorded in [verification-backlog.md](verification-backlog.md).

The local list-paste extension accepts at least two ordinary paragraph/heading payload blocks over supported list selections and at a collapsed caret within a supported item. It retains prefix/suffix formatting, unselected blocks and branches within one item and one history operation. Item-level caret boundaries resolve to the following body start or final body end. Pending caret formatting participates in undo without leaking into the new insertion point. Structural and semantic multi-root payloads remain outside this slice. Current validation and generated sizes are recorded in [verification-backlog.md](verification-backlog.md).

The local first-body Backspace extension joins a previous item's final body or removes one list level for a first item, preserving multi-block bodies, trailing branches and subsequent items. Nested lift also supports a nonfinal owner branch: later validated branches move after the lifted item's own branches and source siblings, preserving depth-first order; earlier branches remain with the owner. Its specification is `lists-toolbar.md`; test coverage, RU/EN examples and current validation are tracked in [verification-backlog.md](verification-backlog.md).

1. **Plugin SDK and extensible schema — phase 1 implemented.** Provides per-instance typed command tokens, validated execution/state and declarative schema contributions compiled before initial import. Phase 1 preserves schema v1: safe existing block/inline wrappers carry validated semantic markers and bounded metadata. Acceptance covers isolation, HTML/JSON/native-input round-trip, paste, rollback/history, invalid definitions and read-only/composition guards. See `plugin-sdk.md`. Mapped structural selection, custom node views, atoms, decorations and richer document operations are later SDK slices, not phase-1 claims. A full immutable-engine rewrite is not implicit. The [accepted next-SDK block](plugin-sdk-next.md) adds revision-bound selection handles and adopts them in the link form; implementation and focused evidence are tracked separately. General mapped positions, node views and decorations remain later blocks.
2. **Input correctness and measured history — bounded replacement and paste slices implemented locally.** Same-parent ordinary-block selection replacement and the bounded native-only root/simple-quote crossing addendum follow `input-replacement.md`; clipboard/API text and HTML insertion over these boundaries follows `paste-replacement.md`; registered heading exits and semantic join barriers follow `block-boundaries.md`. Broader structural replacement/deletion and complex selection insertion remain follow-ups under `input-correctness-next.md`. Bounded optional text drag/drop is implemented under `text-drop.md`; core retains its default blocked-drop policy. Expand real-device IME/autocorrect/dictation/mobile coverage. Measure history and locality on fixed large documents before selecting narrower inverse-operation or patch optimizations. Acceptance preserves content/selection/history and records actual device/browser evidence separately from simulated events.
3. **Product UI and ready presets — P1–P3, U1/U2 and U3a implemented locally.** Pure minimal/standard/extended factories, a grouped modern shell, native block/list/alignment/color controls, reusable link/image/search panels and extended suggestion views are implemented locally. U3a adds explicit `overflow: 'more'`, measured whole-group priority relocation and keyboard disclosure while preserving wrapping by default. The corrected final full check passed 3549 browser executions (1183 cases × 3 engines), with docs 163/163 and packed consumers 18/18; see the verification record for actual source/diagnostic distinctions and sizes. Preserve explicit CSS, per-instance lifecycle, focus and keyboard contracts. U3b contextual text formatting is implemented with explicit opt-in composition; staged verification distinguishes the pre-fix full pass from final static/affected/docs/consumer passes. Independent U3c caret-link, U3d image and U3e table contexts are implemented under their separate specifications; expanded ranges wholly inside one ordinary anchor are now supported locally under the same link contract; bounded mixed/cross-anchor ranges and simple whole-figure/caption-caret contexts now follow the 2026-11-20 addenda below. The optional floating presentation now uses anchored link/table panels and image dialogs; search remains a compact nonmodal dock below the toolbar. Special-character dialog presentation is independently opt-in. Native color draft preservation and demo auto-apply follow editor-ui.md. Contracts: `editor-presets.md`, `editor-ui.md`.
4. **Everyday feature gaps — first checklist and horizontal-rule slices implemented locally.** The optional `/plugins/checklists` entry provides task metadata and insert/check/uncheck/toggle/remove commands for one supported item, with separate CSS and external native-button examples. It is not included in default presets; direct marker activation and Ctrl/Meta+Enter are implemented locally with an interactive:false opt-out; native checkbox semantics and bulk-item editing remain later extensions. Current runtime verification is pending separately. The optional `/plugins/horizontal-rule` command is included in standard/extended by default with `horizontalRule: false` opt-out; it splits one direct-root P/H around a bare HR with one Undo. Images, semantic source descendants, nested containers and cross-block ranges remain excluded. See `checklists.md`, `horizontal-rule.md` and the current/historical evidence in `verification-backlog.md`. The first explicit opt-in `/plugins/fonts` slice is implemented and verified under `fonts.md` (full check 3570/3570, docs 165/165, packed consumers 18/18): bounded family syntax and configured integer 8–96 px choices, independent resets and actual/mixed CSS state. It stays outside preset defaults; existing safe imported size units remain supported and no font files load implicitly. The first explicit opt-in `/plugins/list-properties` slice is implemented and runtime-verified under `list-properties.md`: full check 3591/3591 (1197 cases × three engines, 14.1 minutes), docs 167/167 (1.4 minutes), packed consumers 18/18 including Angular 22/Node 24.16.0, and corrected focused 153/153 (46.4 seconds), all exit 0. Final test-only conversion assertions/type organization also passed 21/21 focused executions and repeated type checking, with runtime unchanged; see `verification-backlog.md`. It changes stored start/reversed/bounded-marker properties on one whole existing ordinary UL/OL, preserving actual item/branch nodes and selection, outside preset defaults and ready-toolbar built-ins. Native reversed is presence-based, omitted start remains false, and old readers may lose the additive properties. Structural clones retain attributes and explicit numbering boundaries resist automatic coalescing, but numeric offsets/continued multi-list counters are not recalculated; li.value/custom counters remain unsupported. The first optional `/plugins/text-direction` slice is implemented and verified locally under `text-direction.md`: full check 3615/3615 (1205 cases × three engines, 15.1 minutes), docs 169/169 (1.7 minutes), packed consumers 18/18 including Angular 22/Node 24.16.0, corrected direction 24/24 (15.9 seconds), new localized docs 2/2 (7.4 seconds), and TypeScript without errors; build/docs build and the entire static pipeline passed, all exit 0. It provides explicit LTR/RTL/reset and stored/mixed state on closest ordinary blocks or supported siblings sharing a parent/cell; it remains outside presets and ready-toolbar built-ins. Reset inherits surrounding direction, and native bidi does not imply automatic detection or character reordering. Recognized invalid own JSON dir now rejects atomically; HTML normalizes canonical values and older readers may discard the attribute. Astra review found two exit-path bugs, fixed with regressions before the final passing checks. The initial 291/294 focused run contained three fixture-only safe-span expectations, corrected without runtime changes; see the verification record. These are local results, not a claim about remote CI. U3b contextual text UI is implemented under `contextual-toolbar.md`: full check 3639/3639 passed before a narrow constructor/remount suppression correction; final static checks, 156/156 affected browser executions, docs 171/171 and packed consumers 18/18 passed after it. No single full-suite pass on the final build is claimed. U3c caret-link actions are implemented under `contextual-links.md`: final full check 3663/3663, docs 173/173 and packed consumers 18/18 passed; core JS is unchanged. The U3d image-properties slice follows contextual-images.md. The U3e contextual-table slice follows contextual-tables.md. Next prioritize separately specified image/caret contexts and everyday modules. Broader autolink HTML/multiline/email triggers require a separate bounded specification. The independent special-character and fullscreen UI slices are implemented locally under their specifications; preview and application-owned save-state integration are implemented under their specifications, with focused verification recorded separately. Font files never load implicitly. Each capability requires document round-trip, history, keyboard and selective-import acceptance.
5. **Images and tables.** The first optional raster clipboard/drop flow and explicit table-size picker are implemented locally under `image-input.md` and `table-picker.md`; current verification is recorded separately in `verification-backlog.md`. Neither is installed by default. The input module delegates transport to `images({ upload })`, consumes file transfers without parsing fallback markup, and supports bounded ordinary text targets. The picker supplies an 8×8 fast path while retaining numeric dimensions 1–100. The current numeric/keyboard image-size slice follows [image-resize.md](image-resize.md): a one-axis resize command and a default-off form checkbox preserve proportions using a stored pair or already-loaded natural dimensions, with one-step history and no extra image request. That numeric stage passed package/site builds and type checks, with actual sizes recorded separately; its browser tests remain unexecuted. The following independent pointer/keyboard handle slice follows [image-resize-handles.md](image-resize-handles.md): exact native IMG selection, an external aspect-locked preview without document edits during movement, one resize/Undo on pointerup and cancellation on stale state. It is explicit opt-in outside presets; its new tests remain unexecuted locally. The following image-placement slice follows [image-alignment.md](image-alignment.md): physical left/center/right/reset on the actual IMG, safe HTML/JSON block/margin persistence and immediate localized controls in the reusable form, with caption and dimensions preserved. Its new browser definitions remain unexecuted locally at the user's request; current non-test validation belongs to the verification record. The following upload-feedback slice is implemented locally under [image-upload-feedback.md](image-upload-feedback.md): application-reported byte progress, native determinate/indeterminate UI, generic localized errors and explicit original-range retry with invalidation and cancellation guards. Its demo simulates progress and one recoverable failure without reading or uploading user files; new runtime definitions remain unexecuted locally. The table header/caption slice is implemented locally under [table-headers-caption.md](table-headers-caption.md): first logical row/column TH scopes, direct literal caption and shared properties-form drafts, with atomic refusal across merged header/body boundaries and one-step history. Its new browser definitions remain unexecuted locally at the user-requested local test pause; use the verification record for actual non-test evidence. The minimum-row-height slice is implemented locally under [table-row-height.md](table-row-height.md): validated 1–1000px TR height, complete selected logical row interval through spans, mixed/reset state and existing localized properties form. It is a layout minimum, not fixed/clipped geometry; structural operations now preserve surviving logical-row heights, inserted rows are unset and rectangle clipboard still omits source row heights. New runtime definitions remain unexecuted locally; actual non-test evidence belongs to the verification record. The uniform-cell-box slice is implemented locally under [table-cell-box.md](table-cell-box.md): bounded TD/TH padding 0–48px, border width 0–12px and five border styles, independently resettable and exposed through the existing properties form. One combined patch retains actual merged cells/content and history; full-document/rectangle clipboard persists allowed cell styles. Per-edge controls remain unsupported, and new browser definitions are unexecuted locally; current static/size evidence belongs to the verification record. Next expand explicitly scoped table/cell controls and external paste compatibility while preserving merged-grid correctness. Acceptance includes HTML/JSON/clipboard persistence, one-step undo and keyboard-only operation; upload transport remains application-owned.
6. **External paste compatibility — bounded normalization implemented locally.** [office-paste.md](office-paste.md) covers inline Word list metadata and recognized labels, neutral Google Docs wrappers, bounded explicit inline point-size conversion to CSS pixels, and existing semantic HTML/TSV table import. Point-size conversion uses the inert HTML traversal, preserving declaration order; it does not evaluate stylesheets or broaden direct JSON units. The shared HTML codec applies the same rules to clipboard and API imports; JSON remains unchanged. Representative authored fixtures and bilingual demo controls do not constitute real clipboard captures or application-version verification. Maintain real Word, Excel, Google Docs, LibreOffice and browser fixtures as a follow-up support matrix; stylesheet evaluation, formula import and arbitrary Office fidelity remain outside this slice. Sanitization alone is not evidence of Office fidelity.
7. **Markdown, persistent mentions and search.** The independently imported Markdown codec is implemented locally under `markdown-codec.md`, with explicit bounded syntax and loss/refusal rules; current runtime verification remains separate in `verification-backlog.md`. Opt-in identity-bearing editable mention references are implemented locally under `persistent-mentions.md`; runtime verification is pending separately. Bounded atomic mention navigation/deletion is implemented locally under `atomic-mentions.md`, without a general atom/mapped-selection SDK; runtime verification remains pending. Opt-in non-persisted highlighting of all search matches is implemented locally under `search-highlights.md` using feature-detected native CSS highlights; runtime/paint verification remains pending separately. Use the shared command registry for slash actions. Acceptance includes codec fixtures, stable identity/history and no metadata/decorations leaking into exported content unintentionally.
8. **Optional advanced authoring.** Add provider-registry video embeds with click-to-load, a separately imported formula module with a documented format/native MathML scope, and content/print layouts. Specialized resources remain opt-in and separately measured. DOCX/PDF conversion, review and collaboration need their own requested integration scope and size/architecture assessment; they are not implied core work.
9. **Continuous security acceptance, documentation, accessibility and performance.** Maintain HTML/JSON reconstruction and bounded-resource defenses, inert string serialization, trusted-plugin boundaries and image/UI lifecycle guards under [security.md](security.md). Every relevant change needs threat-specific regression coverage and actual verification evidence; passing tests do not constitute complete security certification. Preserve server-validation, contextual-embedding, upload/auth and CSP/Trusted Types limitations in the RU/EN security guides. Each earlier milestone updates RU/EN API, working examples, limits, migrations and bundle reports. Expand plugin-author guides, five-wrapper/SSR/controlled-value recipes, CSP and storage/upload guidance. Maintain available visual, keyboard, contrast, zoom and reduced-motion checks. Unavailable physical-device/screen-reader environments remain explicit evidence limitations under the current policy, not proposed follow-up sessions. Benchmark identical document/task profiles with explicit input, operation, history-memory and cleanup definitions. This work is continuous, not postponed until all features ship.

Standalone `autolink()` is implemented locally through `/plugins/autolink` for native Space, controlled Enter and one whitespace-free plain-text clipboard URL at a collapsed caret; final verification of this bounded extension passed as recorded in `verification-backlog.md`. Shift+Enter, uncontrolled native Enter, HTML/multiline clipboard content, selected replacement and API/import paths remain excluded. HTML/multiline/email completion is considered only through a separate explicit specification, not a promise to handle all input. It is included by default in the implemented standard/extended presets; a runtime disable flag does not remove its static import graph. Contract: `specs/autolink.md`.

## Size profiles and comparison rules

On 2026-11-18 the user approved increasing the standard JS guard from 65000 to 80000 gzip bytes to retain useful feature headroom. At the last measured 64602-byte largest selection this provides 15398 bytes of reserve instead of 398. Extended, core, optional-entry, adapter and CSS limits, zero-runtime-dependency/tree-shaking rules and compression/accounting remain unchanged. See editor-presets.md P4. Historical measurements and their original guards below are retained.

All sizes below are decimal bytes. Raw means minified JavaScript/CSS, not package archive size. Measure gzip and Brotli separately and count each shared chunk once per selected closure. Framework runtimes, source maps and declarations are excluded; fonts and additional locale alternatives are separate resources.

| Profile | Target or guard | Status |
| --- | --- | --- |
| Core | 80000 raw JS bytes | Working development target |
| Core | 200000 gzip JS bytes | User-directed product hard guard |
| Table / optional entry | 150000 gzip JS bytes | User-directed product hard guard |
| Each adapter | 10000 raw JS bytes | Existing enforced hard guard, framework excluded |
| Standard editor with selected plugins/UI | 90000 gzip JS bytes | Active measured-profile guard, headless and ready |
| Extended selection | 110000 gzip JS bytes | Active measured-profile guard, headless and ready |
| Standard/extended CSS | 20000 raw CSS bytes | Active selected-profile guard, headless and ready |

P4 guards are active in `scripts/size.ts` for the measured standard/extended closures; `editor-presets.md` records the lightweight-product reason and profile boundaries. Minimal remains measured without an additional preset guard. A preset must publish its actual feature list and resource/loading boundaries. Do not equate competitors' full distributions with a minimal local core or treat different feature sets as a functional parity benchmark. Tightening guards requires an explained product reason and a measured profile; writing a future target does not change build limits by itself.

## Delivery limits

Current tests do not certify arbitrary Office documents, every mobile/IME input path, accessibility conformance, memory-leak freedom or production readiness. New public API/document changes require explicit compatibility notes and migration decisions. The documentation site is deployed to GitHub Pages by the checked main workflow. Package publication and Git writes remain user-authorized actions.


The independently imported caret-link UI slice is specified in [contextual-links.md](contextual-links.md). It reuses the existing link form for whole-anchor metadata edits/unlink and adds explicit safe Open, without introducing a node-selection model. Image/table contexts now have their separate U3d/U3e specifications below; the local expanded-range extension accepts text wholly within one existing anchor, with whole-anchor edits/unlink, exact range/direction restoration and explicit anchor-scoped form reuse. Bounded ordinary mixed contexts now follow the 2026-11-20 addendum. New runtime tests are authored but unexecuted at the local test pause; historical caret-only results do not validate this extension. Implementation and actual validation results must be reported separately.

### U3d — Contextual image properties

The accepted slice follows [contextual-images.md](contextual-images.md) and additive ImageFormMode under [ui-forms.md](ui-forms.md). It uses exact native IMG selection (including an IMG inside a simple figure), Properties/Remove, saved node Ranges, existing image commands/history and edit-only form reuse. That historical U3d slice added no new engine/node views/atom model, thumbnail requests, insertion/upload surface, drag resize/crop or implicit preset installation. The subsequent numeric proportion control is specified separately in [image-resize.md](image-resize.md) and is not covered by the historical validation below. Whole-figure/caption-caret menus remain later work; table structure controls follow U3e below. Final full check 3705/3705, affected suite 102/102, bilingual docs 175/175 and installed consumers 18/18 passed locally. The selected standard-image-context profile is 62791 gzip JS bytes plus 676 gzip bytes of extra CSS; core remains unchanged. Details and separate raw/gzip/Brotli measurements are in verification-backlog.md.


### U3e — Contextual table structure

The explicit opt-in `/ui/contextual-table` module follows [contextual-tables.md](contextual-tables.md): eight row/column/merge/split controls over existing logical-grid commands and history, actual node/selection revalidation, per-editor external-host registration and typed selection notifications. Its separately imported `getTableSelection` query keeps full grid inspection out of legacy headless command closures. Core and preset defaults remain unchanged; nested/protected tables and ambiguous native cross-cell/multiple ranges are not supported targets. RU/EN demo/guide and installed-consumer smoke are included; actual executed results and selected gzip/CSS weights belong to verification-backlog.md.

Current U3e acceptance: affected 162/162, built bilingual docs 177/177 and installed consumers 18/18 passed. The complete local check ran all 3747 executions: 3745 passed and two unchanged Firefox Angular fixtures timed out under concurrent load; a separate complete Angular repeat then passed 18/18 without code/timeout changes. This is staged coverage rather than a single all-green full check. The selected standard-table profile is 63372 gzip JS bytes; added table-context CSS is 575 gzip bytes. Full measurements and limits remain in verification-backlog.md.


### Historical standard bundle optimization — 2026-11-16

The behavior-preserving structural slice follows bundle-optimization.md. That build’s largest standard JS is 64482 gzip bytes, down 517, with 518 bytes reserve under the unchanged 65000 guard. Standard ready is 59394 gzip bytes. No feature, test, dependency or safety check was removed; minifier/charset/compression experiments were rejected rather than changing the measurement. The original 2000-byte reserve aim is not achieved. Report completed validation from verification-backlog.md; this completed historical slice does not change the current roadmap or authorize new Git operations.

Final local validation for this optimization: complete check 3747/3747 passed in one run, installed consumers 18/18 passed including Angular 22, and site coverage completed as 159 initial passes plus 18/18 successful failed-case repeats after the prolonged pause. No single all-green complete site run is claimed. The release-metadata-only fast-forward and rebuild preserved all 113 runtime/style outputs byte-for-byte. Details are in verification-backlog.md.

## Comparison scope — 2026-11-23

User-directed product comparisons now use TinyMCE, CKEditor 5 and notectl only.
Quill is no longer an active benchmark or roadmap target. Preserve historical
measurements as historical evidence without extending that comparison. Compare
explicit feature profiles, selected bundles and maturity evidence; do not infer
input performance or universal superiority from transfer size.

## Optional extension SDK — 2026-11-23

Implemented explicit UTF-16 transaction/history position maps, safe semantic node
commands, bounded generic inline atoms, external-host node-view lifecycle and
native CSS Highlight decorations. Contracts: plugin-position-mapping.md and
plugin-extensions.md; exact revision handles retain their separate invalidation
contract. Runtime presentation has a narrow schema-validated setter; detached old
subtree cleanup cannot invalidate accepted current mappings. Optional /sdk stays
out of core and presets. This is not arbitrary structural mapping, editable
contentDOM or widget decorations. Focused evidence belongs to the verification
record, not a full-suite or production-maturity claim.

## Real Office source corpus — 2026-11-23

The Office guide now replays licensed pinned Word/Excel upstream captures and a
fresh native Google Docs capture, preserving hashes and explicit provenance/loss
classification. Lexical Docs samples remain separately marked as weaker evidence.
Word font-qualified bullets and Excel overflow-cell interpretation are corrected.
Local raw-MIME capture/export helps extend the corpus without executing source
HTML or uploading it. These fixtures and three-engine replay are not a full
current Word/Excel/Docs/browser/device compatibility certification; see
office-paste.md and the verification record.

## Optional media/formulas and extended Markdown — 2026-11-23

Blocks 3 and 4 add independently imported zero-runtime-dependency features:

- `/plugins/media` and `/ui/media`: validated YouTube/public Vimeo references,
  modal editing and external consent-owned playback. No arbitrary embeds,
  persisted iframe, thumbnail request or network access before explicit Load.
- `/plugins/formula` and `/ui/formula`: bounded original TeX-like parser, semantic
  inline source atoms, modal editing and external native MathML. This is not
  full LaTeX, editable in-document MathML or a remote rendering integration.
- `/codecs/markdown`: reference links, setext headings, indented code, bounded
  entities, safe angle autolinks and improved emphasis. Task metadata and column
  alignment are opt-in. Raw HTML stays literal; full CommonMark/GFM conformance,
  complex table serialization and arbitrary extension-node conversion are not
  claimed.

Specs: media.md, formulas.md and markdown-codec.md. RU/EN examples and lazy
homepage demos explicitly select each optional dependency. Core and ready
presets do not install media/formula. Validation and raw/gzip/Brotli/CSS evidence
belong to verification-backlog.md. The next product gaps remain accessibility
and real-device evidence, followed by consistent responsive UI/focus behavior;
this stage does not certify those areas or authorize publication.

## Blocks 5/6 — bounded accessibility and responsive UI — 2026-11-23

Implemented the automated accessibility slice: direct toolbar focus updates its
roving Tab stop, native input/select keys retain their ownership, default muted
text meets the tested contrast threshold, and forced-colors keyboard focus stays
visible. Coarse-pointer toolbar targets are at least 44px, including native
WebKit selects without replacing their appearance. Contract: ui-accessibility.md.

Responsive forms now bound their border boxes and modal height, wrap long labels
and actions, and expose coarse-pointer activation areas. Docked search chooses
its grid from its actual named inline-size container, including narrow columns
inside wide windows. Dialog keyboard tests follow owned controls and the native
macOS WebKit Option+Tab policy rather than assuming browser-chrome Tab cycling.
Contract: ui-responsive.md. A RU/EN public-API laboratory demonstrates width,
density, locale and read-only; docs styles are isolated from its editor headings.

Final focused evidence is in verification-backlog.md. These bounded implementation
slices are complete locally. Physical iOS/Android, OS keyboards/IME, native zoom
and VoiceOver/NVDA/JAWS/TalkBack remain unverified because these environments are
unavailable. They are evidence limitations, not scheduled work or release gates
under the current user policy below. Desktop engines, touch emulation and source
review do not establish real-device coverage or WCAG conformance.

## Quote/list boundary deletion and reserve follow-up — 2026-11-23

Implemented collapsed Backspace/Delete joins between adjacent ordinary quote/body
leaves within one list item, including quote-child and quote-to-quote edges.
Preserve left wrappers, actual surviving quote/branch identity and history; nested
branches, other items, semantic/image/foreign/nested-quote shapes stay guarded.
The old absolute-start Backspace unwrap/lift for quote-only items remains. Enter,
selected replacement and clipboard scope are not broadened. See list-quote-input.md.

Behavior-preserving refactors share fixed ordinary leaf metadata, text splitting,
Range application, list body joins, image inspection mechanics and table-property
metadata/validation while retaining distinct policies. All budgets pass, but
standard plus table properties has only 39 gzip bytes of reserve. A substantial
reserve is still not achieved; do not claim that priority fully closed. See
bundle-reserve-next.md and the verification record. Real-device/AT verification
remains an unavailable-evidence limitation; broader structural intervals remain
separate work.


## Current policy — 2026-11-23

Standard is user-approved at 90000 gzip JS bytes; the last measured largest
Standard composition (79961) has 10039 bytes of allowance. Further byte-level
reserve work is no longer a next priority. Keep all other guards and measurements
unchanged; see editor-presets.md. Earlier reserve statements are historical.

Physical-device and assistive-technology verification is unavailable to the owner.
Record it as a separate unverified-evidence limitation, not a proposed task,
schedule or release prerequisite. Do not recommend it again unless the user
explicitly reopens that scope. Automated desktop/touch-emulated evidence remains
valid only for its actual scope; no device/AT/WCAG certification is implied.
