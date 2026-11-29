# Verification record

## Column width draft keyboard stepping — 2026-11-29

Small optional UI addendum under table-columns.md, delegated implementation/tests/
RU/EN documentation with reciprocal review. ArrowUp/Down changes canonical in-range
pixel drafts by 10px (Shift 50px), clamped to 20–1000px. No document command runs
until Apply/unmodified Enter. Empty/invalid drafts retain native handling; unchanged
clamps do not introduce dirty state. Modifier/handled/IME/229/local/editorcomposition,
read-only, current-target/host and disposal guards remain. A localized native title
and visible bilingual demo/guide hint explain the controls. No API/dependency/CSS,
core or preset change.

Actual scoped validation: package build/declarations and all size guards passed;
root tsc --noEmit passed; docs:build:site passed. Existing input/locale/IME scenario
passed 3/3 desktop engines; new keyboard scenario passed 3/3 after correcting the
fixture's read-only recovery to explicitly reselect a real cell (revoked targets
are not automatically reused). Initial 3/6 failure was that fixture timeout, not
an assertion/timeout relaxation. Current focused staged coverage is six engine
executions, with draft-only/focus/limits/modifiers/IME/read-only/one-Undo assertions.
RU/EN table example checks passed 2/2; built-site link audit: 141 pages, zero errors.
No full editor/docs/adapter/consumer matrices or remote CI observation were run.
No commit/push/publication; physical-device/AT evidence remains unavailable.

Plugin plus form: 18823 minified / 7205 gzip / 6280 Brotli JS bytes (+239 gzip
versus prior6966). UI CSS unchanged1082/435/345 bytes; core unchanged116095/35946/
31581 bytes. Shared chunks counted once, framework runtimes/source maps/declarations
excluded and CSS separate. Full measurements remain size-report.json.

## Logical column preferred widths — 2026-11-29

Implemented `table-columns.md` with three delegated owners and reciprocal review.
The optional `/plugins/table-columns` adds selection-based all-row span closure,
uniform/mixed/unset state, 20–1000px per-logical-column setting and reset. One
merged origin receives the summed width (maximum 4000px); actual cells/content,
unrelated styles and columns remain owned/preserved. One transaction supplies
history and stale focus/selection refusal. The independent `/ui/table-columns`
form preserves an actual native target through field focus, reports the closed
interval and localizes Apply/Reset. No core/schema/runtime dependency/preset change.

This complements the existing tables.columnWidth/pointer resize rather than
replacing it. A present simple direct COLGROUP with exactly one unspanned COL per
logical column is also updated/reset in the selected interval, without creation,
rebuild or node replacement. Unselected COLs and table.width remain unchanged;
unsupported layouts refuse. These are preferred CSS widths, not fixed geometry
or an independent structural column model; merge/split retain their prior policy.

Review closed same-cell focus retargeting by checking actual native boundaries
before restoring an old range. Firefox testing exposed a local field composition
bug: disabling its enclosing fieldset interrupted input before compositionend.
Only action buttons now block during local composition; editor composition still
blocks the form. The regression asserts editable input plus disabled actions and
subsequent recovery. Security input grammar remains bounded integer pixels/false,
with complete-plan aggregate rejection before any write, not arbitrary CSS.

Actual scoped checks:

- Final `pnpm run build` passed, including package declarations and all unchanged
  JS/CSS size guards. Root `tsc --noEmit` and docs `vue-tsc --noEmit` passed.
- `check:project` and `check:tree-shaking` passed; the final narrow composition
  adjustment changes no imports/dependency boundaries. Core/preset closures do
  not include the new plugin/UI.
- `consumers:authoring` passed against final actual tarballs: twenty public
  subpaths, strict types, browser bundling without workspace aliases, SSR imports
  without DOM and optional CSS packaging/resolution.
- Headless four cases pass in all three engines (12 executions), staged after
  correcting fixture intent (native A versus explicit B correctly refused) and
  making IME recovery use a changed API value rather than a no-op setter.
  Content/identity/span/history/no-op/rollback assertions remain intact.
- Final UI run: 9/9 passed in Chromium, Firefox and WebKit after composition fix.
  Combined current focused coverage: 21 engine executions; not a full suite.
  Initial failed runs and isolated diagnostic probes are not passing evidence.
- Final `docs:build:site` passed; RU/EN column controls/history/read-only and home
  lazy mounting/disposal passed 4/4. Generated link/fragment audit: 141 pages,
  zero errors. `git diff --check` passed.
- No full editor/adapter/docs suites, complete installed-consumer matrices,
  remote CI observation, commit/push, release or deployment. Physical-device/AT
  verification remains unavailable under the standing owner policy.

Measured selected closures, bytes, shared chunks counted once; framework runtimes,
source maps, declarations and CSS excluded from JS:

| Closure | Minified JS | gzip JS | Brotli JS |
| --- | ---: | ---: | ---: |
| Table columns plugin | 10073 | 4112 | 3554 |
| Plugin + independent form | 18144 | 6966 | 6084 |
| Core | 116095 | 35946 | 31581 |
| Standard ready | 246770 | 76340 | 65065 |
| Extended ready | 303522 | 92943 | 78421 |

Form CSS separately: 1082 minified / 435 gzip / 345 Brotli bytes. Selected profile
byte-level changes can reflect shared-chunk naming/compression; no functionality
was removed and no budgets were raised. Full variants remain in size-report.json.

## Local HTML/JSON/Markdown interchange — 2026-11-29

Implemented `document-io.md` with three delegated owners (plugin/fixtures, UI,
RU/EN documentation) and independent reciprocal review. `/plugins/document-io`
provides inert preview, observational export and guarded one-Undo import;
`/ui/document-io` adds explicit local text-file reading, checked literal preview,
replacement confirmation and downloads. Core/default presets, document version,
runtime dependencies and budgets are unchanged. Existing uncommitted feature work
was preserved; no Git commit/push, publication, deployment or CI observation.

Review fixes before browser execution: preserve direct Markdown rejection rather
than stripping semantic metadata through default-schema projection; bind generated
strings as well as input; ignore old reads after manual/session/editor/host changes;
register download URL ownership before app click callbacks; revalidate selection
after modal close; close API-replaced sessions even while applying. Effective
empty-document no-ops are checked before typing reset; private refusal rollback
preserves post-focus formatting/selection when a transaction refuses. UI warnings
are RU/EN, and coarse-pointer/narrow-width styles are scoped.

Actual checks:

- Final `pnpm run build` passed (declarations, adapters' unchanged build stages,
  selected-profile raw/gzip/Brotli/CSS measurements and all existing size guards).
- Root `tsc --noEmit`, docs `vue-tsc --noEmit`, `check:project`, and
  `check:tree-shaking` passed.
- `consumers:authoring`: eighteen public subpaths validated from actual tarballs,
  strict published types, browser bundle without workspace sources, SSR import
  without DOM, and optional CSS resolution/content all passed.
- Scoped `document-io` + `document-io-ui` browser run passed 24/27; remaining
  failures were the same overspecified focus-call counter in all engines. The
  application callback itself invokes a formatting transaction/focus. Removed
  that implementation-count expectation, retaining all refusal/content/formatting/
  selection/IME/disposal assertions. Focused retry passed 3/3. Current nine distinct
  cases pass in Chromium, Firefox and WebKit: 27 engine executions total, staged.
- `docs:build:site` passed. Two new RU/EN import/download cases and two homepage
  lazy mount/disposal cases passed 4/4; all three actual downloads are exercised
  in each locale's read-only scenario. Internal generated-site link/fragment audit:
  139 HTML pages, zero errors.
- `git diff --check` passed. No full editor/adapter/docs suites or installed-consumer
  matrices were run. Physical-device/assistive-technology verification remains
  unavailable under the user's standing policy.

Selected closures in bytes, shared chunks once; framework runtimes/declarations/
source maps/CSS excluded from JS:

| Closure | Minified JS | gzip JS | Brotli JS |
| --- | ---: | ---: | ---: |
| Document IO plugin, including existing Markdown codec | 41819 | 14776 | 13243 |
| UI entry alone (application installs plugin separately) | 10521 | 4428 | 3764 |
| Plugin + UI | 51855 | 18517 | 16338 |
| Core | 116095 | 35946 | 31581 |
| Standard ready | 246774 | 76302 | 65144 |
| Extended ready | 303526 | 93142 | 78415 |

Independent UI CSS: 1404 minified / 557 gzip / 453 Brotli bytes. Standard ready CSS
remains 16581 / 4707 / 3904. Standard/extended raw JS is unchanged; split-chunk graph
names can change compressed byte counts without adding the new plugin to presets.
Source and generated strings share the 5000000 UTF-16 cap; local file cap is 5 MiB
before reading. File.text has no abort API here: stale results are ignored, not a
claim that underlying browser I/O is interrupted. Markdown rejects unsupported
semantic/structural documents and documents supported formatting loss; JSON/HTML
preserve the configured schema. Binary/remote conversion, persistence, backend
access control and validation are application-owned/outside this feature.

## Optional attachments, heading anchors and JSON templates — 2026-11-29

Implemented three independent optional features under `attachments.md`,
`document-anchors.md`, `document-templates.md` and the `content-view.md` addendum.
Core, document schema version, default presets and runtime dependencies are unchanged.
Public plugin/UI/CSS exports, package declarations, selective-import guards, lazy
homepage examples and dedicated RU/EN pages are included.

Attachments use SDK atoms and application-owned transport with progress, scoped
cancellation, correctable failure/retry and literal metadata. A native dialog is
modal for drafts and temporarily nonmodal during transport so WebKit can restore
and validate the captured editor range. Host loss, API changes, composition and
read-only revoke pending authority. Reviews found and fixed abort reentrancy and
retired-insertion failure state; late callbacks cannot overwrite a newer request.
The demo never reads/sends selected bytes and explicitly opens a separate synthetic
text fixture rather than pretending to download the selected file.

Heading IDs persist as bounded `data-heading-id`, not imported DOM IDs. Reader
navigation is separately opt-in, decodes logical fragments once, rejects ambiguous
or protected targets, owns generated DOM identities, preserves canonical JSON and
does not mutate the page hash. Interactive docs use VitePress raw islands so its
capture router does not preempt local navigation. Reader attachment navigation
requires a separate explicit policy and only projects resolved HTTP(S) links.

Templates snapshot bounded JSON, validate every catalogue entry against the editor
schema before registration, and insert through one guarded transaction or replace
with one Undo step and typing reset. Native previews remain literal/inert.
Reviews closed a second-focus retargeting path, sticky newer-selection intent and
foreign editable-host ownership. Combined regression covers all three plugins,
Undo/Redo, canonical reader data and separate resource/navigation policies.

Actual scoped validation:

- `pnpm run build` passed after fixes, including declarations and all size guards.
- Root `tsc --noEmit`, docs `vue-tsc`, `check:project`, and `check:tree-shaking` passed.
- `consumers:authoring` passed against actual tarballs: sixteen public subpaths,
  published types, browser bundling, SSR import without DOM and optional CSS.
- First runtime run: 53/60 passed; failures identified modal inertness, sticky
  selection intent, WebKit focus-test setup and an incorrect logical-fragment
  expectation. These were corrected without weakening history/security assertions.
- Final affected runtime run: 57/57 passed across Chromium, Firefox and WebKit
  (`attachments`, `document-templates`, `authoring-integration`, existing `content-view`).
  The unchanged `document-anchors` and `content-view-navigation` cases had already
  passed 24/24 across those engines. Combined current focused coverage: 81 engine
  executions; this is not a complete editor/adapter run.
- `docs:build:site` passed; final focused RU/EN attachment/anchor/template,
  homepage and content-view examples passed 10/10. Initial docs run 8/10 caught
  VitePress interception, resolved by the interactive-island integration above.
- Generated-site internal page/fragment audit: 137 HTML pages, zero errors.
- `git diff --check` passed. No complete suites, installed-consumer matrices,
  CI observation, Git commit/push, publication or deployment were requested/run.
  Physical-device/assistive-technology evidence remains unavailable as instructed.

Measured selected JS closures (bytes; framework runtimes, declarations, source maps
and CSS excluded; shared chunks counted once per selected closure):

| Closure | Minified | gzip | Brotli |
| --- | ---: | ---: | ---: |
| Core | 116095 | 35946 | 31581 |
| Attachments | 40528 | 13524 | 12153 |
| Attachments + form | 49402 | 16698 | 14876 |
| Heading anchors | 5966 | 2652 | 2324 |
| Templates | 4857 | 2023 | 1800 |
| Templates + picker | 11282 | 4547 | 3907 |
| Content view | 26292 | 9345 | 8358 |
| Standard ready | 246774 | 76400 | 65110 |
| Extended ready | 303526 | 93156 | 78396 |

CSS is separate: attachments 183/161/138 raw/gzip/Brotli bytes; attachment form
984/425/333; template picker 1255/528/426; shared forms 3126/948/792; content view
2184/712/597. Standard-ready CSS remains 16581/4707/3904. New plugins are absent
from preset/core dependency closures. Same-length existing preset JS can show small
compression differences when the split-chunk graph/names change; this is not new
preset functionality. Existing gzip budgets remain unchanged, including the 90000
standard and 110000 extended guards. See `size-report.json` for individual variants.

## Everyday tables, application extensions and integration readiness — 2026-11-25

Implemented bounded local blocks 4–6 under `table-workflows.md`,
`application-extensions.md` and `adoption-feedback.md`, preserving prior uncommitted
blocks 1–3. Tables add observational selectRow/selectColumn/selectTable commands,
span closure, contextual controls and region summary. A stale explicit/native
selection mismatch found during independent review now refuses before marker
changes. Read-only observation uses revision-bound ownership; mutations remain
guarded. Core and persisted schema are unchanged.

Application-owned examples implement entity/callout/template nodes with the
existing SDK, shared editor/reader schema and bounded literal expansion. Draft
freshness uses per-editor revisions rather than HTML equality alone. Expansion
rejects C0/C1 controls, unknown provided keys and resource overflows while retaining
unresolved own-key tokens and leaving source/history unchanged. No runtime package,
dependency, eval, HTML interpolation or backend authority was added.

Integration scenarios and explicit report preparation are local readiness tools,
not evidence of customers, deployments or received feedback. Reports do not read
editor data, files, logs, storage or clipboard; browser family is opt-in. Explicit
review/copy, synchronous source invalidation and late clipboard guards preserve
intent. A repository issue form is prepared but no issue/message was submitted.
The displayed version is the documentation build manifest's version, not a claim
about an external npm installation. Sensitive-pattern detection is a conservative
convenience, not guaranteed anonymization.

Actual validation:

- Package/declaration/size build, strict root TS and docs Vue/React types passed;
  docs types passed again after correcting the actual kind-selector label with a
  unique Vue ID. Project AST/dependency rules and selective tree-shaking passed.
- Focused three-package tarball smoke passed for eleven public subpaths, including
  the new table void signatures, CSS packaging, browser bundling and DOM-free SSR
  imports without workspace-source aliases. Full installed-consumer matrices were
  not run.
- Runtime selection included 45 executions across Chromium, Firefox and WebKit:
  4 new table cases, 3 application-extension cases and 8 existing contextual-table
  cases per engine. Initial 39/45 passed; six failures were expectations for the
  previous eight-button UI and LF instead of the existing CRLF clipboard format.
  Corrected expectations and Russian label assertions passed their 6/6 repeat.
  No runtime changes were made for these fixture corrections; this is staged
  evidence, not a single combined final 45/45 run.
- Final 13/13 selected documentation/helper cases passed in Chromium (9.3s),
  including RU/EN tables/extensions/reports, privacy and stale-copy cases, lazy
  homepage disposal and the prior publishing workflow. The earlier 8/13 run found
  the kind-selector accessible-name defect, an outdated report heading assertion
  and an ambiguous nested summary selector; original assertions were preserved
  or correctly scoped, without raising timeouts. Subsequent API prose alignment
  was built separately; live-example implementation stayed unchanged.
- RU/EN site build passed; 65 source pages per language and all 131 generated HTML
  pages passed the local link/anchor audit. Facade-import paths were checked.
  No full local editor/docs/adapter suite, CI monitoring or physical-device/AT
  verification was performed.

Final JS bytes raw / gzip / Brotli: core 116095 / 35946 / 31581 (unchanged);
standard-ready 246774 / 76549 / 65095; largest selected standard authoring-tools
281718 / 87149 / 73179; extended-ready 303526 / 92752 / 78390; contextual table
entry 36332 / 14499 / 12839. Contextual table CSS: 1464 raw / 632 gzip / 512 Brotli.
Largest selected standard CSS remains 19913 raw bytes. All existing guards passed;
no budgets or required CI matrix were changed. Application examples remain outside
editor runtime profiles and load explicitly on the homepage.

Task-owned test servers were fresh and runner-managed. No commit, push, npm
publication, external deployment or real-user contact performed.

## Application field, insertion sessions and saved-content view — 2026-11-25

Implemented the combined blocks under `editor-field-integration.md`,
`insertion-ui-consistency.md` and `content-view.md`. Application examples reuse the
Vue adapter, ready UI, save-state and image upload contracts; other adapters share
documented public ready/value/lifecycle connections. No new field runtime package
or framework dependency. Home lazily composes an editor field with a separate
published-content view; only accepted saved snapshots update that view.

Optional `/content-view` + `/content-view.css` validate canonical HTML/JSON without
an Editor or UI. Defaults omit images and navigation; explicit policies project
resolved HTTP(S) image URLs and safe navigable URLs independently from canonical
data. Host/element ownership, invalid replacement, schema fallback and disposal
are bounded. Images, media, formulas, links and tables retain their independent
UI imports. Changed session handling covers plain Enter, already-handled keys,
read-only, authoritative composition cancellation and focus ownership.

Actual local validation on the final runtime build:

- Package/declaration build and all size guards passed. Root strict TS and docs
  Vue/React types passed; a bad `/presets` example import was corrected to the
  existing `/presets/standard` before the final site build.
- Project contract/AST checks and selective-import/tree-shaking checks passed.
  Focused actual-tarball smoke passed for ten public subpaths (three packed
  packages), with public content-view types, CSS, browser bundling and SSR import
  without workspace source resolution. No full installed-consumer matrix run.
- Three-engine runtime scenarios were validated in stages: the 17 selected
  media/formula/ready-UI cases cover 51 executions. Initial 48/51 passed; the new
  collapsed-link test needed valid new-link text, then its three-engine repeat
  passed 3/3. Runtime code was unchanged by that fixture correction.
- Six content-view cases cover 18 executions. Default resource/canonical-data,
  malformed replacement, explicit URL/base policy, schema fallback and ownership
  cases passed in all engines. The initial wide-table fixture could legitimately
  shrink and did not force overflow; a preferred-col-width variant also shrank.
  Final fixture uses 24 validated columns/cells with real intrinsic minimum width,
  retains its merged header and canonical column data, and passed 3/3 for internal
  scrolling plus page containment. No runtime CSS was weakened. These staged
  results are not a single combined final 69/69 suite run.
- Built RU/EN site passed; ten selected docs cases passed in Chromium. Two
  workflow cases passed again after adding a 390px viewport assertion and a
  screenshot. Narrow-screen screenshot was visually inspected. This is desktop
  browser/touch-emulated evidence, not physical-device or AT verification.
- All 125 generated HTML pages passed the local file/anchor audit. No external
  links/network services, full editor/docs suite or GitHub CI were checked.

Final generated bytes (JS raw / gzip / Brotli): core 116095 / 35946 / 31581;
standard ready 244902 / 76016 / 64691; largest selected standard authoring-tools
279837 / 86592 / 72732; extended ready 301644 / 92203 / 77972; independently
bundled content-view 22678 / 8059 / 7219. Content-view CSS is 2184 raw / 712 gzip /
597 Brotli; largest selected standard CSS remains 19913 raw. Core is unchanged.
The viewer is outside default preset graphs. No runtime dependencies added.

The first default-sandbox build failed at tsx IPC binding (EPERM), before outputs;
the authorized build succeeded. Task-owned test servers were fresh and stopped
by the runner. No commit, push, npm publication or deployment performed.

## Public documentation cleanup and audit — 2026-11-25

Removed the public RU/EN architecture/size, testing/releases, performance/history
and roadmap/limitations pages, navigation entries and incoming references. The
existing maintainer specifications remain authoritative; public README/guides keep
installation, API usage, examples and concrete behavior/security constraints.
The audience contract is `documentation.md`, referenced by AGENTS and the SDD skill.

Updated README language parity, quick-start wrapper coverage, base-versus-optional
SDK descriptions, contextual link/image instruction scope and image-dialog versus
embedded-form guidance. Fixed eight pre-existing broken anchor references. Removed
the two page-content tests for the deleted performance guide; the existing RU/EN
accessibility test now checks the retained user-facing WCAG disclaimer instead of
the removed internal evidence table. No editor runtime behavior was changed.

Actual local validation: site build passed; internal file/anchor audit of all 121
generated HTML pages passed with no broken local links; RU/EN sets match at 60
Markdown pages each; all 598 quoted facade-import occurrences resolve to declared
export subpaths; all referenced spec/skill paths in both agent instruction entry
points exist. These import checks validate paths, not every snippet's types/runtime.
Two focused documentation cases passed (RU touch-emulated and EN desktop,
Chromium, 3.8s) on a fresh task-owned preview. The first sandboxed preview attempt
could not bind its port (EPERM); the authorized retry passed. No full suite,
editor build, external-link/network verification, CI observation or push performed.

## CI Office capture expectation correction, 2026-11-23

Release run `45200450333` at `13c3bdf` failed the same native Google Docs
assertion in all three engines: the old assertion rejected every `line-height`,
contradicting the implemented bounded paragraph text-layout contract. Build/static,
both documentation shards and both installed-consumer profiles passed in that run.
The replay now asserts the four imported paragraph values `1.38`, the unchanged
following paragraph, and removal of unsupported source margins/padding and Docs
metadata. Captured fixture bytes and runtime code are unchanged.

Focused local validation on a fresh task-owned Vite server: **39/39** cases passed
in Chromium, Firefox and WebKit across `office-corpus.spec.ts` and
`text-layout.spec.ts` (16.8 seconds). No full suite or new CI run was performed.

## Extension blocks 4–7 — final focused evidence, 2026-11-23

Implemented safe whole-document source editing, opt-in in-editor overlay node
views, explicit path-aware structural mapping and application-owned extension
recipes with five copyable wrapper examples. Source UI, SDK and business examples
remain selectively imported; no dependency, implicit preset, editable contentDOM,
backend integration, automatic native mapping or persisted schema revision was added.

Final actual validation:
- **225/225** focused executions in Chromium, Firefox and WebKit: source editing,
  inline views, structural mapping, recipes with real Vue/React StrictMode wrappers,
  literal caret input and affected existing SDK/mapping/transaction behavior.
- **6/6** separate prior pending-font/color regressions in the same three engines.
- **10/10** built RU/EN documentation/homepage scenarios in Chromium.
- Package/declaration/size build, strict TS/docs Vue+React types, project contracts,
  selective imports, eight archive checks and the focused nine-subpath real-tarball
  type/bundle/SSR smoke passed. This includes literal-caret and structural-handle
  public declarations. Source maps were checked against current runtime sources
  for the tested build; the new model cache/limits were part of that build.
- The Svelte recipe template and Angular 21 strict AOT recipe/transitive helpers
  compiled using public artifact declarations. Vue/React/Web Component examples
  type-check with the docs. This is not a full adapter/consumer matrix or fresh
  Angular 22 validation. No full editor/docs suites, CI inspection, publication,
  deployment or push were performed.

Pre-test review fixed intermediate structural resource limits, aggregate inserted
payload, initial actual-DOM/model path correspondence, semantic ancestor refusal,
focus reentrancy and repeated model parsing. Source resetTyping snapshots restore
pending formats through Undo. The initial browser run passed 203/207: Firefox's
root-gap caret created a separate paragraph after source Apply; WebKit exposed
an actual terminal-noneditable-atom input gap and its request-inspection protocol
omitted multipart file bytes. These were not treated as successful checks.

Source now selects the first actual ordinary body at child offset zero, with a
validated P/BR for empty replacement and root-gap fallback for protected roots.
The terminal atom diagnostic proved focused P-end selection plus keydown without
beforeinput/input. SDK now delegates only that concrete printable-key gap to the
typed core insertTextAtCaret method, reusing pending-format insertion and grouped
history without synthetic events/fillers/a second input engine. Composition
cancellation is reset only after confirmed core API/readonly cancellation. The
styled-input regression checks semantic identity; formatter DOM reconstruction
retains its existing contract. Plain controlled feedback still checks actual atom
identity. The upload test separately checks native FormData File bytes and the
visible wire multipart headers/name, without claiming WebKit exposes wire bytes.

| Selected closure | Raw JS | gzip JS | Brotli JS | Raw CSS | gzip CSS | Brotli CSS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Core | 116095 | 35946 | 31581 | 3397 | 1197 | 987 |
| Standard ready | 244750 | 75738 | 64639 | 16581 | 4707 | 3904 |
| Standard + HTML source ready | 252411 | 78255 | 66551 | 17656 | 5216 | 4322 |
| Standard + prior authoring tools | 279685 | 86328 | 72621 | 19913 | 6228 | 5152 |
| Extended ready | 301492 | 92556 | 77935 | 18046 | 5280 | 4355 |

Retained SDK closure: 16271 gzip JS bytes; source UI: 3636 gzip JS bytes. All existing guards pass unchanged.
These profiles are distinct selections, not a promise that every optional UI
combination fits one guard. Physical-device/assistive-technology evidence remains
unavailable, separate from automated checks and not a proposed follow-up task.

## Authoring blocks 1–3 — final focused evidence, 2026-11-23

Implemented optional root block navigation, bounded paragraph layout and inline
format painter, plus semantic code blocks with modal editing and an external
async-highlight view. The modules have independent public imports/CSS, no runtime
dependencies and no automatic preset inclusion. Native editing scopes and limits
follow block-navigation.md, text-layout.md, format-painter.md and code-blocks.md.

Final relevant evidence is staged, not a single final complete-suite run:
- Block navigation, text layout and painter: **57/57** in Chromium/Firefox/WebKit
  (19 scenarios per engine) after correcting native-selection/focus fixtures.
- Code blocks: **39/39** and shared codec security: **15/15** in the preceding
  coordinated three-engine run against the same final runtime build. These
  unchanged scenarios were not repeated in the last 57-case run.
- Built RU/EN demos and lazy homepage mount/unmount: **8/8** in Chromium.
- Final package/declaration/size build, project contracts, TypeScript and docs
  Vue types, selective-import/tree-shaking guards, eight archive checks and the
  focused seven-subpath real-tarball type/bundle/SSR smoke passed. The bilingual
  site build passed. No full editor/adapter/docs/consumer matrix, remote CI,
  package publication or push was performed.

The first runtime run passed 93/111; new fixtures incorrectly assumed concatenated
getText paragraphs, no core-added trailing paragraph, and portable native focus
behavior. Firefox's synthetic ClipboardEvent constructor discarded its supplied
DataTransfer: an isolated diagnostic proved an empty replacement before dispatch.
The corrected fixture asserts the literal payload before dispatch and retains the
paste/history expectations. A second run passed 105/111; remaining six failures
were corrected with exact supported native ranges and deterministic synchronous
application focus hooks around the real focus call. Hook invocation is explicit,
so early refusal cannot pass vacuously. No production regression was hidden by
changing expected paste contents or weakening a security/Undo assertion.

Pre-test review also fixed genuine focus-time target redirection, lost external
UI-host ownership and composition cancellation/lifecycle risks. A first combined
profile exceeded the raw CSS guard at 20332 bytes. Shared declarations and readable
native CSS nesting reduced it to 19913 without removing controls/rules or changing
the 20000-byte guard. Optional new UI styles require Chrome 112+, Firefox 117+,
Safari 16.5+; commands and persisted data are independent of those styles.

| Selected closure | Raw JS | gzip JS | Brotli JS | Raw CSS | gzip CSS | Brotli CSS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Core | 105948 | 32990 | 28951 | 3397 | 1197 | 987 |
| Standard ready | 234392 | 72882 | 62020 | 16581 | 4707 | 3904 |
| Standard + authoring tools ready | 269306 | 83305 | 70060 | 19913 | 6228 | 5152 |
| Standard + table properties ready | 257817 | 80026 | 67711 | 16581 | 4707 | 3904 |
| Extended ready | 291098 | 89854 | 75357 | 18046 | 5280 | 4355 |

The all-authoring-tools composition leaves 6695 gzip JS bytes and 87 raw CSS bytes
under its current guards. Core adds 122 gzip JS bytes versus the preceding
32868-byte measurement for bounded layout persistence. Do not infer arbitrary
structural block editing, in-document syntax highlighting, full Office fidelity
or physical-device/assistive-technology certification. Those unavailable
environments remain evidence limitations rather than proposed follow-up tasks.

## User-directed budget and evidence policy — 2026-11-23

Standard guard changes from 80000 to 90000 gzip JS bytes by explicit user request.
The existing measured largest Standard profile remains 79961 bytes; allowance is
10039 bytes. No runtime code or compression/accounting changes. Historical runs
and failures retain the guards used at that time. Physical-device/AT checks are
unavailable, retained as unverified evidence limits and removed from proposed
next tasks/release gates unless explicitly reopened by the user.

Validation for this policy-only change: `pnpm run check:project` passed;
`git diff --check` passed. No runtime build, new compression measurement, browser
suite or GitHub CI run was performed for the guard/documentation update.

## Quote/list boundary input and behavior-preserving reserve — 2026-11-23

Native collapsed Backspace/Delete joins ordinary p/h leaves within a direct list
quote and across adjacent body/quote or quote/quote edges of the same LI. Preserve
the actual left leaf/wrapper, remaining quote bodies and branches, exact caret,
next typing and one-step history. Branch, item, cell, semantic, foreign, image and
nested quote boundaries retain their stated guards. Quote-only absolute-start
Backspace still delegates to the existing unwrap/lift owner. An independent review
caught LI-element offsets beside nested branches returning unowned; these now
explicitly consume a no-op. Enter and the existing image-bearing quote regression
are unchanged. Contracts: list-quote-input.md and bundle-reserve-next.md.

Retained refactors: feature-owned table enums/options and ordered patch validators,
cell-style/state projections, common image selection and ordinary-tree mechanics,
shared post-focus checks and Range application, ordinary-body joining, canonical
input leaf vocabulary and formatting text splitting. Different namespace/source,
edit-vs-resize, mark-vs-style/link, frame ownership and invalidation policies remain
separate. No dependencies, public API/schema changes, diagnostic shortening,
compression/charset changes, feature flags or budget/profile changes were added.

Final relevant built-artifact suite: **579/579 passed** in Chromium, Firefox and
WebKit (193 cases per engine), covering new quote input and affected list native
input, first-body Backspace, block boundaries, replacement/paste, inline formatting,
empty owners, table properties/forms, image edit/alignment/proportions. Separate
React StrictMode acceptance passed **3/3**, including actual-node/caret preservation
through controlled feedback, typing/history, readonly/external replacement/dispose.
An earlier targeted quote/repeated-paste run passed **114/114**; it is separate
staged evidence, not an additional set of unique product behaviors. No full suite
or full adapter/consumer matrix was run.

Built RU/EN docs/examples passed **12/12** plus **1/1** for the new lazy homepage
quote editor mount/collapse/remount. Buttons place a native caret; deletion is a
real keyboard action. Package build/declarations, final types (including added
React/home tests), project contracts, eight archive checks, selective-import guards
and the focused actual-tarball UI/SSR smoke passed. Fresh task-owned Vite/preview
servers were used after the final build. GitHub CI was not inspected, and no
publication/deployment/push was performed by this stage.

The first build caught a nullable fallback type in the new inspector; it was
corrected before browser checks. A diagnostic joint build exceeded the table
profile (80380 gzip). Further exact dedup reduced the final selected profile to
79961. Smaller raw source did not always reduce gzip: the shared recursive-inline
and detached-payload inspection candidates were discarded rather than retained
for nominal source savings. No failure was hidden by changing guards/assertions.

| Selected closure | Raw JS | gzip JS | Brotli JS | Raw CSS | gzip CSS | Brotli CSS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Core | 105486 | 32868 | 28895 | 3397 | 1197 | 987 |
| Standard ready | 233934 | 72638 | 61887 | 16581 | 4707 | 3904 |
| Standard + table properties ready | 257359 | 79961 | 67491 | 16581 | 4707 | 3904 |
| Extended ready | 290640 | 89488 | 75280 | 18046 | 5280 | 4355 |

Compared with the preceding combined source, raw JS of the table profile fell
1477 bytes but gzip grew 143 because the new behavior consumes the savings.
Its remaining reserve is only **39 bytes** under 80000. All enforced guards pass;
a useful 1–2KB reserve is not achieved and must not be advertised as complete.
Core/standard/extended gzip deltas are +485/+359/+363 bytes; CSS is unchanged.
Core's soft 80000-raw-byte target remains exceeded. Shared chunks count once;
frameworks, maps, declarations, fonts and additional locales are excluded. These
are transfer measurements, not runtime performance or device/AT certification.

## Accessibility and responsive UI — 2026-11-23

Contracts: ui-accessibility.md and ui-responsive.md. Added delegated toolbar
focusin synchronization of roving tabindex; native keys, document operations and
public APIs remain unchanged. Default muted #657185 improves placeholder/quote/
caption contrast, preserving application overrides and persisted document colors.
Scoped forced-colors outlines keep contenteditable/control keyboard focus visible.
Coarse-pointer controls use 44px activation sizes; native WebKit select requires
an explicit bounded height while retaining appearance:auto.

Forms/dialogs now use bounded border-box sizing, shrinkable/wrapping content and
vertical modal overflow. Docked search uses named inline-size container queries,
not viewport width; 320px hosts inside 1200px windows retain their two-column grid.
Optional CSS remains owned by each feature; there is no new runtime dependency,
listener beyond the existing shell's cleaned delegated focus listener, or preset
feature import. RU/EN public-API laboratory isolates documentation heading styles.

Final focused editor run: **135/135 passed** in Chromium, Firefox and WebKit.
Files: editor-ui-accessibility, ui-responsive, ui-contrast, editor-ui,
editor-ui-overflow and ui-image-dialog.spec.ts. The initial run was 132 passed /
3 failed: WebKit select rendered 22px despite min-height, and two native-dialog
checks assumed a browser-independent Tab cycle across browser chrome. The actual
select height is fixed; the checks now navigate owned controls. macOS WebKit uses
Option+Tab, while other platforms retain ordinary Tab. A subagent repeat of the
latter case was interrupted by coordinated server replacement; the final complete
focused run above covers the final effective macOS path. Linux execution of the
platform-specific test branch is deferred to existing CI, which was not inspected.

Final built-site coverage: **8/8 Chromium checks** for RU/EN accessibility,
media/formula and reusable UI examples. RU accessibility uses 390x844 mobile/touch
emulation; EN uses desktop viewport. Visually inspected local 390px and 1280px
laboratory captures; corrected a VitePress h2 border leaking into the embedded
example and added a regression. This is browser emulation/desktop automation, not
physical-device or screen-reader evidence. Host: macOS 27.2.1; visual capture
browser Chromium 158.0.8127.18. CSS large-text checks use 24px controls; they are not
claimed native OS/browser 400% zoom or an accessibility conformance audit.

Package build/declarations, final TypeScript/Svelte/Vue checks, project contracts,
selective-import guards, eight archive-boundary checks and focused actual-tarball
optional UI/SSR smoke passed. After the package build, only changed editor CSS was
rebundled using the same esbuild configuration and copied to the facade; size
measurement and site build then consumed those outputs. A fresh task-owned Vite
was started for final browser checks. Full suites, adapter matrices, GitHub CI,
publication and deployment were not run.

| Selected closure | Raw JS | gzip JS | Brotli JS | Raw CSS | gzip CSS | Brotli CSS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Core | 103768 | 32383 | 28451 | 3397 | 1197 | 987 |
| Standard ready | 233328 | 72279 | 61506 | 16581 | 4707 | 3904 |
| Extended ready | 290034 | 89125 | 74871 | 18046 | 5280 | 4355 |

Core JavaScript is unchanged; ready JavaScript adds 17 raw bytes for delegated
focus observation. Standard plus table properties is 79818 gzip JS bytes, leaving
182 bytes under its unchanged 80000 guard. All active gzip/CSS/adapter guards pass;
the core 80000 raw development target remains exceeded. Shared chunks count once;
framework runtimes, maps, declarations, fonts and additional locales are excluded.
Media CSS is 1997 raw/589 gzip/490 Brotli; formula CSS 1684/593/492.

Open evidence gate: actual iOS/Android hardware, virtual keyboard/IME and rotation,
native zoom, VoiceOver/NVDA/JAWS/TalkBack announcements and application-owned themes.
Use the bilingual accessibility guide's manual checklist; no WCAG, complete mobile
support or universal assistive-technology compatibility is claimed.

## Optional media, formulas and extended Markdown — 2026-11-23

Block 3 implements independent media/formula plugins and native modal forms,
external consent-owned video cards and external MathML views. Block 4 expands
inert Markdown with references, setext, indented code, entities, angle autolinks,
improved emphasis and opt-in tasks/table alignment. Contracts: media.md,
formulas.md, markdown-codec.md. No core/preset feature imports were added.

Final focused editor run: **67 passed, 2 skipped** across Chromium, Firefox and
WebKit (69 scheduled). The two intentional skips are the existing single-artifact
DOM-free Node codec process check outside Chromium; no browser behavior case is
skipped. The first run found canonical adjacent-text fragmentation after rejected
Markdown URLs; inline text normalization fixed it without weakening the roundtrip
assertion. Independent source review found effectively empty nested formula
arguments; literal-leaf accounting and existing parser regressions now reject
those inputs. The final run includes both fixes.

Final focused built-site coverage: **8/8 Chromium checks**, covering RU/EN guides,
modal insert/edit/cancel, external formula presentation, explicit intercepted
media Load/Unload and lazy homepage mount/unmount/remount. Provider responses are
intercepted; actual provider playback and privacy certification are not claimed.
Package build/declarations, TypeScript/Svelte/Vue diagnostics, project contracts,
eight archive boundaries, selective-import guards, all active size budgets and
focused actual-tarball optional UI/SSR smoke passed. Full editor/docs suites,
installed adapter matrices, GitHub CI and publication were not run.

| Selected public dependency closure | Raw JS | gzip JS | Brotli JS |
| --- | ---: | ---: | ---: |
| Core | 103768 | 32383 | 28451 |
| Standard ready | 233311 | 72268 | 61475 |
| Standard + table properties ready | 258819 | 79812 | 67368 |
| Extended ready | 290017 | 89120 | 74885 |
| Media plugin alone | 35677 | 12123 | 10897 |
| Media plugin + UI | 46665 | 15846 | 14145 |
| Formula plugin alone | 36716 | 12699 | 11449 |
| Formula plugin + UI | 45504 | 15809 | 14055 |
| Markdown standalone | 37974 | 13343 | 11919 |

Media CSS is 1236 raw / 390 gzip / 311 Brotli bytes; formula CSS is 1172 /
435 / 358. Core remains byte-identical to the preceding measurement; the
80000-raw-byte core development target remains exceeded. All enforced budgets
pass without increases; the table-properties standard profile still has only
188 gzip bytes of reserve. Optional closures include selected SDK/codec helpers,
count shared JavaScript once, exclude an editor instance/framework runtime,
and must not be added arithmetically to ready profiles as exact incremental cost.
Framework runtimes, maps, declarations, fonts and additional locales are excluded.

This closes these bounded product slices, not full LaTeX, arbitrary iframe HTML,
in-document rich node views, full CommonMark/GFM or enterprise editor parity.

## Office capture corpus, normalization and local replay — 2026-11-23

Added byte/source-pinned MIT clipboard data under tests/fixtures/office: two
upstream-documented real Word captures (Jodit), documented real Excel HTML/plain
(gridclip), separately classified Google Docs upstream samples (Lexical), and a
fresh project-native Google Docs HTML/plain capture. Raw hashes and original MIT
notices are preserved; Excel CRLF is protected by local .gitattributes.

The native Docs source was a newly created non-sensitive project test document,
with ordinary paragraphs, intentional bold and a bullet list. Native Cmd+C in
Chrome/macOS produced the stored text/html and text/plain at
2026-11-23T08:03:38.605Z. Exact browser/OS/rolling Docs versions are unknown;
private account/document URL and proprietary internal clipboard MIME are not
stored in the corpus. Browser UI confirmed text/formatting and saved state. This
is a real source capture; editor acceptance replays its saved MIME through
synthetic paste events, not a claimed real-application/device matrix.

Concrete fixes: nearest explicit Wingdings font qualifies the Word section-sign
bullet; a closer Arial declaration blocks reinterpretation. Excel mso-ignore:
colspan overflow restores empty adjacent cells rather than inventing a merge.
True merges/rowspans, protected semantic owners, bounded expansion and existing
input/history safety remain. Unknown/class-driven Office styles, exact spacing,
number-format formulas and unsupported metadata losses are documented per source.

Eight corpus cases and existing Office paste cases passed in all three engines
inside the final 267/267 focused run. Final docs run passed 6/6, including two
RU/EN corpus replay/capture/export cases and two existing homepage/playground
Office examples. The capture UI reads bounded raw MIME as inert text, supports
local JSON download with self-reported app metadata, and uploads nothing.
Types, package build/budgets, actual tarball smoke and selective imports passed;
no full suite, GitHub CI or publication was run. Final generated measurements
are committed with this stage and recorded in the SDK section below.


## Optional extension SDK and accepted mapping integration — 2026-11-23

Implemented /sdk safe semantic node commands, bounded inline atoms, external-host
node views and native range decorations under plugin-extensions.md. Core mapping
adds a narrow schema-validated contenteditable presentation setter, per-node
validation and owned mutation accounting; exact selection handles remain stricter.
Late cleanup on detached old nodes no longer expires current mapped positions.
Position notification dispatch reuses the existing per-instance event hub.

Final focused editor run: 267/267 passed, 1.3 minutes, Chromium/Firefox/WebKit,
three workers, no skips/retries. It covers 13 mapping cases, 10 extension cases,
Office corpus/paste, selection handles, typed commands, transactions and affected
link forms/ranges. Office provenance and behavior are described in its own record.
The final six RU/EN docs cases passed in 3.7 seconds, including the two extension
live examples. Builds, TS/Svelte/Vue, eight archive layouts and all selective-import
checks passed. Actual core/plugins/facade tarballs passed strict declarations,
SSR imports and a Chromium runtime consumer, including atom + mapping + decoration
undo/redo, readonly, external views, persisted-data isolation and the existing UI
smoke. Full adapter matrices and full editor/docs suites were not repeated.

Earlier attempts are retained: 209/210 first failed because Firefox substituted
a synthetic ClipboardEvent DataTransfer (runtime had written the correct real
buffer); binding the synthetic buffer like the existing mention fixtures fixed
that test, with assertions unchanged. Atom+mapping history initially failed in
three engines due to runtime annotation then detached-node cleanup; the projection
setter and current-surface record filter fix those concrete integration bugs.
An initial typecheck overlapped declaration rebuild and saw missing artifacts;
after-build typechecks passed. A docs label included selected-option text; explicit
localized aria-labels fixed the Office sample/capture control without weakening
its UI assertions.

Build guards were retained: the first complete feature build exceeded one 80000
byte standard-table-properties profile by 279 bytes. Explicit UTF-8 output,
shared notification machinery, simpler per-node validation and concise diagnostics
bring it to 79991 gzip bytes. No features or checks were removed. Current JS bytes
(raw/gzip/Brotli): core 103768/32383/28451; standard-ready 233311/72400/61570;
extended-ready 290017/89001/74777; optional SDK consumer including its codec
closure 36475/12602/11351. CSS unchanged, zero external runtime dependencies.
The table-properties selection has only nine gzip bytes of reserve; this is not
headroom for unrelated future core features. These numbers describe the final
joint SDK/Office source, not a competitor-equivalent performance benchmark.

Logs: /tmp/morfira-office-sdk-accepted-editor-20261123.log,
/tmp/morfira-office-sdk-docs-passed-20261123.log,
/tmp/morfira-sdk-office-build-accepted-20261123.log,
/tmp/morfira-sdk-office-types-accepted-20261123.log,
/tmp/morfira-office-sdk-accepted-consumer-20261123.log,
/tmp/morfira-office-sdk-accepted-tree-20261123.log.
No GitHub CI, push or package publication was performed.


## Explicit position mapping and transaction focus safety — 2026-11-23

Implemented editor.positions and explicit outer transaction mapping under
plugin-position-mapping.md. Plans validate exact sequential UTF-16 text replay;
unknown changes expire positions rather than guessing identities. Supported history
uses real entry-associated forward/inverse maps. Focus callbacks revalidate current
snapshot, read-only, composition and destruction before invoking transaction edits.
Mapping subscribers publish after core change events to preserve reentrant order.

Executed package builds/declarations and all existing size budgets passed;
TS/Svelte/Vue and project contracts passed. All 12 new mapping cases passed in
Chromium/Firefox/WebKit (36 executions) within the 210-case selected SDK/transaction
run. That run recorded 209 passes and one Firefox clipboard failure in the separate
new generic-atom module; mapping acceptance had no failures. Further optional-SDK
results are recorded separately when its clipboard regression is resolved.
Package archives and corrected selective imports passed. The first tree-shaking
attempt used the wrong generated /plugins/sdk path; the explicit /sdk probes fix
that tooling mistake without changing runtime or weakening dependency guards.

Core measured at 102749 raw / 31940 gzip / 28026 Brotli JS bytes; no CSS or runtime
dependency added. Logs: /tmp/morfira-sdk-next-editor-20261123.log,
/tmp/morfira-sdk-extensions-build-final-20261123.log,
/tmp/morfira-sdk-extensions-types-20261123.log,
/tmp/morfira-sdk-next-tree-final-20261123.log. Full suites were not run.


## Revision-bound selection SDK and link-form adoption — 2026-11-23

Implemented editor.selection capture/isCurrent/getRange/restore/release under
plugin-sdk-next.md. Opaque per-editor tokens retain exact boundary points and
direction; lazy mutation tracking rejects stale/same-markup replacements
synchronously, invalidation/release clears node references, and composition and
transaction guards retain command ownership. Observational queries remain usable
inside unchanged synchronous transactions; capture/restore refuse there. The link
form is the first consumer. A RU/EN plugin-author live example demonstrates an
external field, guarded command, undo and refusal after document replacement.

Executed on the final runtime:

- pnpm run build passed package/declaration/Angular builds and every existing size
  guard. pnpm run typecheck passed TS/Svelte/Vue; check:project passed ownership,
  arrow/type-layout, MIT and dependency guards.
- Focused editor acceptance: 156/156 passed, 49.7 seconds, Chromium/Firefox/WebKit,
  three workers. This includes 11 new SDK cases × 3 engines, link forms/contextual
  links and existing typed-command regressions. No skips/retries were added.
- The first editor attempt was interrupted after finding two Chromium anchor-link
  integration failures. The cause was observational lookup refusing inside the
  command transaction. Splitting observation from capture/restore guards fixed it;
  the final complete selected run above passed without weakening assertions.
- Focused RU/EN docs: 12/12 passed, 9.4 seconds, Chromium, including the new demo,
  existing SDK guide and affected link/form controls. docs:build:site passed.
- package:check passed all eight archive exports/declarations/MIT boundaries;
  check:tree-shaking passed all selected import guards.
- consumers:optional-ui passed strict declarations and browser behavior from actual
  core/plugins/facade tarballs, including public handle types, exact restoration,
  clone isolation, release/history neutrality and the existing UI smoke. SSR
  imports passed; this is Chromium-only, not the full installed-adapter matrix.

Final size-report.json JS bytes (raw / gzip / Brotli): core 98455 / 30562 / 26917;
standard-ready 236939 / 70659 / 60217; extended-ready 293937 / 87266 / 73471.
Compared with the preceding HEAD report, gzip changes are +904 / +1187 / +1204
bytes. CSS remains unchanged; no runtime dependency or schema revision was added.

No complete editor/docs suite, complete adapter consumer matrices, performance
benchmark, real-device IME/screen-reader audit, GitHub CI or publication was run
for this stage. The previous full verification below belongs to its earlier
source snapshot. No position mapping, node views, generic atoms or decorations
are claimed. Logs: /tmp/morfira-sdk-{editor-final,docs,consumer,build,types}-20261123.log.


## Full local pre-release verification — 2026-11-20

The user explicitly requested a fresh complete local run and local commits.
Runtime and browser-test source stayed unchanged throughout the complete run;
no fixes, weakened assertions or new skips were needed. This supersedes earlier
paused/unexecuted labels and staged-only results for the current tested source.
Those historical records remain below, with their original scope and limits.

| Gate | Executed result |
| --- | --- |
| pnpm run check:static | Passed project contracts, three consumer-toolchain regressions, all package builds/declarations, eight archive layouts, tree shaking, JS/CSS budgets and TS/Svelte/Vue type checks |
| Complete editor/adapter suite | 4714 passed, 2 existing Node-only duplicate skips, 0 failed and 0 flaky; 40.2 minutes |
| Complete RU/EN docs suite | 247 passed, 0 skipped/failed/flaky; 5.8 minutes |
| Default installed consumer | 15/15 production scenarios: Vue, React, Svelte, Angular 21 and Web Component × Chromium/Firefox/WebKit |
| Angular 22 installed consumer | 3/3 production scenarios under Node 24.16.0 and TypeScript 6.0.3 |
| Release tooling tests | 15/15 passed; no real publication or notification |

The two editor skips are the browser-independent Node Markdown-codec process
check in Firefox/WebKit; that exact test executed successfully in the Chromium
project. No browser behavior test was skipped to obtain a passing result.
Editor and docs checks used new task-owned servers on 5207 and 4207 after the
build; the user's existing preview sessions were preserved. Heavy browser stages
ran sequentially. These local timings do not measure GitHub runner/CI timings.

Both installed profiles packed the actual eight libraries, checked isolated tool
and library realpaths and declarations, performed AOT/production builds and ran
all configured browser scenarios. The default profile also passed framework-free
core consumption. Temporary consumers were removed. Reports remain under ignored
artifacts/consumer-packages.json and artifacts/consumer-angular22.json; detailed
local run logs/JSON are under /tmp/morfira-full-*-20261120.*.

The focused optional-UI actual-tarball smoke also passed: strict installed-package
TypeScript, SSR-safe exports, public JS/CSS and Chromium insertion/Undo/cleanup
for image/symbol dialogs, link/table popovers, docked search and existing optional
UI probes. After all behavioral suites, only documentation verification wording
was refreshed; the final site rebuild passed in 17.9 seconds. That text-only
refresh did not change runtime, controls or test definitions and was not followed
by an unnecessary repeat of the complete browser suites.

The tested runtime is committed as 108ce2f (core) and aab8534 (plugins/facade).
Source/test modification times were checked: no runtime or browser-test file was
changed after the full editor run started. This documentation commit records the
same checked code and generated size report. No GitHub CI observation, push, npm publication,
Telegram delivery or deployment was performed. Real-device IME/OS color-picker,
screen-reader certification and real Office application fidelity remain outside
these automated regression claims.


## Native quote input, point typography and insertion UI — 2026-11-20

Three subagents split native quote replacement, Office typography, independent
SDK/security review, and then the requested floating insertion UI. The parent
integrated RU/EN docs/demo and the independent special-character dialog. No
publication, push or CI inspection is part of this stage.

Implemented contracts: native-only root/simple-quote typing and selected deletion
in input-replacement.md; decoded inline HTML point-size conversion in office-paste.md;
ready-toolbar color draft preservation and demo change-to-apply in editor-ui.md;
optional floating link/table panels, image modal and nonmodal docked search;
independent optional special-character dialog. Inline library defaults remain
compatible. The homepage/playground opt into floating/modal presentation. SDK
selection handles in plugin-sdk-next.md are an unimplemented design proposal.

Executed intermediate evidence and corrections (not final all-suite results):

- Initial affected editor selection: 213 executions, 204 passed / 9 failed in
  3.8 minutes. The failures were three cases across all engines: Office pt-only
  imports missed an mso/docs prepass trigger; a former quote→root negative case
  now belonged to the accepted native contract; an empty endpoint expectation
  incorrectly discarded a retained empty em wrapper. Point conversion moved to
  existing inert readDOM traversal; the Office prepass itself was not broadened.
  Negative coverage was retained with a nested quote; empty-affinity assertions
  continue checking content, editable position and exact history.
- The following targeted 63 executions returned 51 passed / 12 failed in 1.4
  minutes. Six color failures used offset-only direction comparison after
  endpoints moved to different DOM nodes; they now compare the actual Range end.
  Four link/search setup failures used a nonexistent ui/standard.css URL; the
  tests now load the actual public ui/editor.css. One WebKit Escape fixture
  assumed pointer-click focuses a button; it now explicitly focuses/activates
  its known opener for the focus-return check. A Firefox symbol-dialog failure
  exposed native-close focus recapture; dialog restore now uses the captured
  revision-bound target with post-focus freshness/selection checks.
- First affected docs selection: 16 executions, 12 passed / 4 failed in 32.1s.
  Two color assertions matched both nested style spans after combining color and
  background; they now select the actual background owner and assert both colors.
  Two image alignment cases exposed premature capture-listener microtask finish:
  modal suspension now finishes after base action handlers in bubbling phase.
  A dedicated alignment/reset modal and unsaved-draft regression was added.
- Builds/declarations/size guards passed at the intermediate checkpoints. One
  initial build was blocked by sandbox tsx IPC and was rerun with permission.
  A typecheck incorrectly overlapped artifact regeneration and reported missing
  declarations; the later sequential TS/Svelte/Vue run passed. No declarations
  or checks were weakened. Project contracts, selective imports/tree shaking and
  eight archive-layout checks passed before the final symbol-focus correction.

- The next 42-execution subset returned 35 passed / 7 failed in 1.6 minutes.
  Correct Range-direction checks exposed a real existing core defect: the style
  transform always reselected forward. The style branch now restores backward
  direction, with direct color/background apply/reset/Undo/Redo evidence. The
  remaining Firefox image retry exposed incidental native-close focus recapture
  after an invalid draft; the image base now guards capture/inspection only
  during that synchronous suspension, keeping API invalidation and post-focus
  command validation active. The repeated 18-doc subset returned 16 passed /
  2 failed in 1.1 minutes: background-owner color assertions were reading the
  outer wrapper rather than the visible text's nested color owner. Assertions
  now inspect actual glyph-parent computed color and the background owner.
- After those corrections, the 36-execution subset passed 36/36 in 1.0 minute
  across Chromium, Firefox and WebKit: direct style direction/history, both
  native color drafts, all seven image-dialog scenarios, and symbol-dialog
  insertion/cancellation/stale/closed-control cases. The earlier passing link,
  docked-search, table, Office and quote cases were not repeated wholesale.

Final selected-profile measurements (bytes; shared chunks counted once):

| Profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 96009 | 29658 | 26084 | 3293 |
| Standard ready | 233509 | 69472 | 59148 | 15494 |
| Extended ready | 290515 | 86062 | 72615 | 16959 |

The independently measured contextual-image entry is 15921 gzip JS bytes under
its unchanged 16000-byte guard (79 bytes reserve). Native image dialog code is
kept outside that contextual entry through the public form wrapper; no budget
increase or dependency was introduced. Full package build/declarations/size
checks and the sequential TS/Svelte/Vue typecheck passed on this final runtime.

Final integration evidence:

- Final RU/EN site build passed. The selected live-example run passed 23/23 in
  53.7s (Chromium), including both color pickers, floating ready insertion/search,
  quote input, Office samples, image alignment/proportions/upload feedback,
  special-character modal, table picker and five migrated original image flows.
- Focused actual-tarball consumer passed SSR-safe public imports, strict TypeScript
  against extracted declarations with no workspace aliases, public JS/CSS and
  Chromium operations for anchored link/table panels, image/symbol dialogs,
  nonmodal search/replacement and cleanup, alongside its existing optional-UI
  probes. The first smoke attempt referenced a nonexistent standard.css in the
  test stylesheet; removed it in favor of the existing public editor.css. No
  package export or runtime change was required for that test-only correction.
- Final check:project and diff whitespace checks passed. Selective-import and
  eight archive-layout checks passed earlier in the stage; the final tarball
  smoke and declarations validate the changed public options. Complete editor,
  documentation and installed-consumer matrices were deliberately not run.
- Local built preview on 127.0.0.1:4185 returned HTTP 200. A fresh in-app browser
  tab loaded the actual homepage and opened the image modal with URL/alt/size/
  caption/upload fields; focus was inside the URL field. This observation does
  not certify physical OS color-picker, mobile IME or screen-reader behavior.

All passing subsets above are staged evidence, not a claim of one final complete
suite pass. No commit, push, publication or GitHub CI observation was performed
for this stage.
Complete editor/docs/installed-consumer matrices, real OS color dialogs, mobile
IME, screen-reader conformance and real Office clipboard captures are not newly
certified by these event/fixture regressions. Core/plugins retain zero runtime
dependencies and unchanged enforced gzip/CSS budgets.


## Expanded image and mixed linked-text contexts — 2026-11-20

Implemented the 2026-11-20 addenda in contextual-images.md/contextual-links.md and
the reusable link form's selection-scope removal contract in ui-links.md. Three
subagents implemented image runtime/regressions, link runtime/regressions and
RU/EN guides/demo. Independent reviews covered source/placement range separation,
selected-only metadata, hidden/protected ownership, focus-time drift and disposal.
No core, persisted schema, public factory/options, dependencies or preset defaults
changed. Whole-anchor link behavior and original IMG-node contexts are retained.

Simple FIGURE node selections and ordinary caption carets now target their own
actual IMG while preserving the source Range. Placement uses a separate IMG Range.
Whole-figure hidden caption/descendant contents and caption link/code/semantic paths
are refused. Mixed link context accepts bounded one-flow ranges intersecting safe
ordinary linked text. It has no ambiguous Open URL and reuses selection-scope
forms to patch/unlink only selected portions, preserving outside metadata and
backward selection/history. Pure unlinked text keeps its formatting toolbar.

Actual validation and corrections:

- Final pnpm run build passed declarations, Angular build and all size guards.
  First measurement exceeded the image entry's unchanged 16000 gzip JS guard by
  233 bytes. Importing the Range comparison from its actual shared owner instead
  of the contextual-text module removed an unnecessary side-effect chunk. No
  functionality, dependency boundary or budget was weakened.
- Facade declarations and TS/Svelte/Vue type checking passed after two explicit
  HTMLButtonElement casts in retained-control browser fixtures.
- Final check:project, check:tree-shaking and package:check passed, including eight
  public archive layouts with declarations/exports/MIT/file boundaries.
- Initial selected six-file run executed 96 browser executions: 84 passed, 12 failed
  in 4.3 minutes. All image cases passed: 18 expanded-context and 27 original
  image executions across Chromium/Firefox/WebKit. Image runtime then remained
  unchanged; those 45 passing executions were not repeated.
- The failing link families revealed invalid-submit draft loss during outer
  transaction rollback, hidden readonly buttons not synchronously disabled and
  selection-scope stale-form compatibility. Invalid metadata now validates before
  mutation; readonly updates controls synchronously; stale actions still refuse
  through selection guards. One old image-containing range expectation was
  restored to its proper unsupported state, not made eligible. A genuine
  reselection fixture now reports pointerup after Escape rather than bypassing
  dismissal suppression with a queued refresh.
- Final affected link repeat ran 51 executions: 48 passed, three failed only
  because a test referenced Node's sample variable inside page.evaluate without
  passing it. A three-browser repeat after fixing that argument passed 3/3 in
  13.8 seconds. Thus all 96 unique targeted executions have passing staged
  evidence; there is no single final all-green 96/96 run or full-suite claim.
- Final package-runtime docs build passed in 92.72 seconds while affected jobs
  were running. Six localized docs scenarios then passed 4/6: mixed-sample reload
  after Undo reused identical HTML and its dismissed selection. The explicit demo
  command now starts a fresh caret before constructing its requested backward
  range, preserving same-value editor feedback and dismissal contracts. Site-only
  rebuild passed in 18.00 seconds, and only the two affected RU/EN smokes repeated:
  2/2 passed in 12.8 seconds. All six targeted docs scenarios are covered by staged
  passing results; no packages were rebuilt while browser tests consumed them.
- Final consumers:optional-ui passed from three actual core/plugins/facade
  archives: native mixed selection with Open absent, selected unlink/Undo and
  caption-caret image removal/Undo. Public JS/CSS resolved from installed archives,
  with no source aliases, one Chromium only and no full consumer matrix.
- git diff --check and git diff --cached --check passed before recording results.

Focused servers used task-owned ports 5191/4183, preserving existing sessions.
No full local editor/docs/consumer matrices, GitHub monitoring, benchmarks, commit,
push or publication ran. The aggregate docs chunk advisory remains unchanged.
These checks do not certify every browser/device/assistive technology or arbitrary
structural ranges. Cross-block mixed contexts, expanded caption selections and
complex figures remain excluded. No user-resource previews/clones were added.

Measured bytes (raw / gzip / Brotli), shared retained chunks counted once:

| Entry/profile | Raw | gzip | Brotli |
| --- | ---: | ---: | ---: |
| Contextual image entry closure | 44605 | 15841 | 14143 |
| Contextual link entry closure | 29881 | 11403 | 10151 |
| Image contextual CSS | 1662 | 676 | 545 |
| Link contextual CSS | 1735 | 690 | 550 |
| Standard + image context ready JS | 237718 | 70539 | 59866 |
| Standard + link context ready JS | 239910 | 71447 | 60609 |

Both independent entry guards remain 16000 gzip JS / 3000 raw CSS. Selected
standard profiles retain 80000 gzip JS / 20000 raw CSS. They are independent
profiles, not a measurement of both panels plus every optional module. Core
remains 94084 / 29191 / 25689 JS bytes; the 80000 raw-byte soft target is still
exceeded independently of passing hard gzip guards. Framework runtimes, maps,
declarations and external resources are excluded.

## Optional rich text drag/drop — 2026-11-20

Implemented [text-drop.md](text-drop.md) with three subagents owning runtime,
risk-oriented browser/type regressions and RU/EN guides/demo. Public imports are
`/plugins/text-drop`; no core change, persisted schema, new dependency, stylesheet
or default preset installation. Plain/inline external transfers copy; instance-
owned valid tokens enable same-editor single-flow move or modifier copy. Source
deletion/insertion share one transaction, retaining actual surviving structures,
source selection direction in Undo and destination typing affinity in Redo.

Security/ownership review corrected source resource cloning before refusal,
stale-token fallback, canceled-drag gesture cleanup and late transfer callbacks.
Actual selected nodes are inspected before cloneContents. Bounded inert transfer
parsing rejects structural/resource/semantic/foreign payloads and never falls back
to plain text after rejected HTML. Files remain with their own handler. Exact
target point, document revision and HTML are revalidated around transfer/focus
callbacks. Transfer effects are set before mutation; stale operations cannot
delete their source. Empty-flow/ancestor cleanup now preserves unselected images,
empty semantic references and inline owners rather than replacing them with BR.

Actual final local validation:

- pnpm run build passed, including declarations, Angular build and size guards.
  A preceding build found a DOM type compatibility error: optional
  caretPositionFromPoint cannot override current Document's required method;
  the owning type now uses the existing image-input intersection pattern.
- Facade declarations and pnpm run typecheck passed (TS/Svelte/Vue).
- check:project, check:tree-shaking and package:check passed on final artifacts.
  Factory/commands retain only their feature closure; eight archive layouts
  preserve public exports/declarations/MIT/file boundaries without publication.
- Final tests/text-drop.spec.ts passed 27/27 across Chromium/Firefox/WebKit in
  21.6 seconds on a fresh task-owned server at 5189. Nine cases cover rich move,
  backward selection, no-op/redo, target style affinity, native caret geometry,
  LI/merged cells, literal multiline and inline payloads, invalid/resource/file
  refusal, no IMG clone and surviving-node identity, readonly/IME, stale/focus,
  transfer exceptions, cross-instance/factory reuse, disposal and SSR.
- The initial affected run passed 25/27 in 46.9 seconds; Chromium/WebKit extended
  the trailing bold mark after Redo. The plugin now preserves destination pending
  inline formats inside the same transaction/history, without core changes. The
  final 27/27 also retains italic destination formatting while avoiding source
  bold inheritance. Assertions were retained and strengthened.
- Final docs:build:site passed in 20.05 seconds without rebuilding packages during
  browser checks; two RU/EN live-example tests passed 2/2 in 4.6 seconds on a fresh
  task-owned preview server at 4181. Existing preview sessions were preserved.
- Final consumers:optional-ui passed: three real core/plugins/facade archives,
  DOM-free public import and actual move/Undo in one installed Chromium scenario,
  with public artifact resolution and no workspace aliases. An initial archive
  fixture used a collapsed Element Range with a zero rect; its actual native
  target geometry now comes from the text endpoint. No runtime bypass was added.
- git diff --check and git diff --cached --check passed before recording results.

DragEvent/DataTransfer fixtures and native caret-point geometry are real browser
API evidence, not proof of real OS pointer gestures, cross-application DnD or touch
behavior. Multi-block/structural/semantic/atomic-node dragging remains unsupported.
Existing transactions.md governs post-commit observer errors: they do not roll back
an already committed edit. No full editor/docs/consumer matrices, benchmarks,
GitHub monitoring, commit, push or publication ran. Site aggregate chunk advisory
remains unchanged; no warning threshold or budget was raised.

Measured bytes (raw / gzip / Brotli), retained shared chunks counted once:

| Artifact/profile | Raw | gzip | Brotli |
| --- | ---: | ---: | ---: |
| Text-drop entry closure | 10432 | 4184 | 3733 |
| Public standalone factory | 10263 | 4116 | 3673 |
| Standard + text-drop ready JS | 232844 | 69837 | 59233 |
| Standard + text-drop ready CSS | 12162 | 3924 | 3207 |

Standalone keeps its 15000 gzip JS guard. Selected standard retains 80000 gzip JS /
20000 raw CSS, leaving 10163 gzip JS bytes of reserve. No extra CSS is introduced.
Core remains 94084 / 29191 / 25689 JS bytes, with its 80000 raw-byte soft target
still exceeded independently of enforced gzip limits. Framework runtimes, source
maps, declarations and external resources are excluded.

## Optional browser print and document outline — 2026-11-20

Implemented [print.md](print.md) and [outline.md](outline.md) with three subagents
owning print runtime/regressions, outline runtime/regressions and bilingual guides,
homepage/playground examples and localized smokes. Public factories, declarations,
explicit styles and selective-import/profile/archive boundaries were integrated
without changing core, persisted schema, preset defaults or runtime dependencies.

Print uses a validated detached resource-omitting snapshot in a temporary direct
body child; images become literal alt placeholders, links cannot navigate and
source font-family is removed for the system-font print profile. Explicit CSS is
required and checked before invoking native print. Per-document ownership protects
the print marker/surface, cleanup and competing instances. Independent review fixed
a connected surface moved out of its owning editor wrapper and folded its regression
into the lifecycle case. Native afterprint/media-exit, explicit cancel, disposal,
ownership loss and synchronous failure release the snapshot without moving editor
DOM, changing its document/history or claiming control over the OS dialog.

Outline observes bounded ordinary H1–H6 nodes, including supported nesting, and
uses literal bounded labels/native buttons. It never adds persisted IDs or reads
full JSON per keystroke. Committed changes invalidate button generations before a
coalesced frame; navigation revalidates actual heading identity around focus and
works in readonly. Empty/long labels, Unicode truncation, semantic exclusions,
selection indication, ownership, callback errors and lifecycle are covered.

Actual local validation on final runtime:

- pnpm run build passed, including declarations, Angular build and all size guards.
- Facade declarations and pnpm run typecheck passed (TS/Svelte/Vue).
- check:project, check:tree-shaking and package:check passed; public imports retain
  only allowed feature closures and eight archive layouts preserve declarations,
  exports, MIT notices and file boundaries. Neither new factory imports CSS.
- Targeted print.spec.ts and outline.spec.ts passed 42/42 in Chromium, Firefox and
  WebKit, 34.0 seconds. The first default-port attempt ran no tests because 5173
  was already occupied. Its existing session was preserved; a temporary config
  used a fresh task-owned Vite server at 5187 with a separate result directory.
- docs:build:site passed in 25.08 seconds, without rebuilding packages during
  browser checks. Four targeted RU/EN docs scenarios passed 4/4 in 10.6 seconds
  on the built site.
- consumers:optional-ui passed: three actual core/plugins/facade archives,
  DOM-free public print/outline imports, archived JS/CSS without workspace aliases,
  actual heading navigation, stubbed native print request/completion, no document
  mutation/history and cleanup in one Chromium scenario. An initial smoke-only
  assertion incorrectly assumed Selection.anchorNode must be a text node; it now
  handles the actual heading Element boundary and retains collapsed/offset checks.
- git diff --check and git diff --cached --check passed before recording results.

Browser tests stub native window.print and emulate print media to inspect the
actual print DOM/CSS, resource policy and completion cleanup. Product demo calls
the real browser API. No physical printer, OS dialog, exact page pagination or
Save-as-PDF workflow is certified. Browser/OS controls those capabilities, and a
module cancel releases its snapshot rather than dismissing an OS dialog. Trusted
application global CSS can affect print layout/resources; this is not a sandboxed
rendering engine. The site still emits its aggregate demo chunk-size advisory;
no threshold/budget was raised. Full editor/docs/consumer matrices, performance
benchmarks, GitHub monitoring, publication, commit and push were not run.

Measured bytes (raw / gzip / Brotli), shared chunks counted once:

| Artifact/profile | Raw | gzip | Brotli |
| --- | ---: | ---: | ---: |
| Public print standalone JS | 7479 | 3112 | 2709 |
| Print optional CSS | 2045 | 765 | 605 |
| Public outline standalone JS | 6434 | 2769 | 2416 |
| Outline optional CSS | 1197 | 512 | 371 |
| Standard + print ready JS | 229045 | 68284 | 58277 |
| Standard + print ready CSS | 14207 | 4689 | 3812 |
| Standard + outline ready JS | 227990 | 67961 | 58085 |
| Standard + outline ready CSS | 13359 | 4436 | 3578 |
| Standard + both reading tools ready JS | 234533 | 69781 | 59457 |
| Standard + both reading tools ready CSS | 15404 | 5201 | 4183 |

Standalone print/outline keep 12000/10000 gzip JS and 4000/3000 raw CSS guards.
Combined standard keeps 80000 gzip JS / 20000 raw CSS, with 10219 gzip JS bytes
of reserve. Core remains 94084 / 29191 / 25689 JS bytes; its 80000 raw-byte soft
target remains exceeded independently of passing hard gzip limits. Framework
runtimes, source maps, declarations and external resources are excluded.

## Selected-cell typography, opt-in email and empty inline boundaries — 2026-11-20

Implemented [table-cell-typography.md](table-cell-typography.md) and
[autolink-email.md](autolink-email.md) with three subagents: table API/form and
regressions, email recognition and regressions, bilingual demo/guides. Independent
review fixed the valid `www.alice@example.com` ambiguity without authorizing URL
userinfo. Email remains explicit opt-in, conservative ASCII and locally processed;
no headers, address verification, network requests or broader paste routes.

Table properties now support physical left/center/right/justify and explicit
LTR/RTL/reset over authoritative merged-cell rectangles. Own-value mixed state,
dirty-only Apply, child overrides, strict patch validation and one-step history
are retained. HTML/JSON/clipboard already support these values; schema and default
preset installation did not change. Full form-value objects gain two string keys;
partial setValues callers remain compatible, as documented in the contract.

Real-archive validation exposed a concrete core defect: the inline transformer
treated an empty structural owner at a selected text offset as an inline leaf,
creating an extra empty link around an earlier P. A narrow guard now preserves
empty structural/semantic owners without new wrappers; ordinary IMG/BR affinity
is unchanged. The invariant is recorded in editor.md with direct link/color,
semantic, native cell input and Undo/Redo regressions. No dependency was added.

Actual validation:

- Final pnpm run build passed with declarations, Angular build and size guards;
  facade declarations and pnpm run typecheck passed (TS/Svelte/Vue).
- Final check:project, check:tree-shaking and package:check passed. Eight archive
  layouts retain public declarations, exports and MIT/file boundaries.
- New feature tests initially passed 33/39: six failures were an invalid test API
  and missing test-control focus. Corrections retained assertions; 39/39 then
  passed in 24.6 seconds before the subsequent core correction.
- On final runtime, four affected files (email, cell typography, empty boundaries,
  existing colors/links) ran 75 executions: 72 passed in 50.2 seconds and three
  failed only on a new fixture's hardcoded root-paragraph count. Core legitimately
  supplies a trailing editable paragraph after a table. The corrected test checks
  the actual pre-Space count and identified empty prefix, retaining exact one-link,
  merged-cell, neighbor, history and next-typing assertions. Targeted repeat passed
  12/12 in 14.9 seconds across all engines (three repaired failures plus nine
  repeated direct boundary checks). All 75 unique executions are therefore covered
  by passing staged evidence; no single 75/75 run on the final test text is claimed.
- Final selected compatibility repeat passed 24/24 in 26.4 seconds across three
  engines: URL Space/Enter/plain paste and table update/mixed/form/focus scenarios.
- Final docs:build:site passed in 28.27 seconds; four targeted RU/EN demo scenarios
  passed 4/4 in 6.5 seconds. The aggregate demo chunk advisory remains unchanged.
- Final consumers:optional-ui passed: actual core/plugins/facade tarballs, DOM-free
  public imports and archived JS/CSS without source aliases; one Chromium scenario
  includes merged-cell typography, native email completion and disposal. This is
  not the full framework/Angular consumer matrix.
- git diff --check and git diff --cached --check passed before recording results.

An intermediate partial declaration command omitted regenerated core declarations
after build.ts cleaned dist; dependent declarations/package checks consequently
failed. The complete normal build order and final package/type checks above passed;
no declarations were patched manually. No full local suites, GitHub monitoring,
publication, commit or push ran. These checks are bounded regression evidence,
not complete mobile, accessibility, security or external-email compatibility proof.

Measured bytes (raw / gzip / Brotli), retained shared chunks counted once:

| Artifact/profile | Raw | gzip | Brotli |
| --- | ---: | ---: | ---: |
| Core JS | 94084 | 29191 | 25689 |
| Autolink entry closure | 7481 | 3261 | 2925 |
| Table-properties behavior closure | 34361 | 12155 | 10880 |
| Table-properties form closure | 51792 | 18068 | 16067 |
| Standard ready JS | 222495 | 66163 | 56613 |
| Standard + table properties ready JS | 250302 | 73818 | 62421 |
| Standard + table properties ready CSS | 12162 | 3924 | 3207 |
| Standard + preview/save-state ready JS | 234744 | 69652 | 59480 |
| Extended ready JS | 279512 | 82579 | 70034 |
| Extended + table properties ready JS | 307326 | 90315 | 75786 |

Core grows 127 raw / 13 gzip JS bytes for the regression guard; its soft 80000
raw-byte target remains exceeded. The selected standard table profile retains
6182 gzip JS bytes below its unchanged 80000 guard; CSS is unchanged. Core,
optional, adapter, extended and feature-specific guards remain unchanged.
Framework runtimes, declarations, source maps and external resources are excluded.

## Preview and application-owned save state — 2026-11-20

Implemented two optional modules under [preview.md](preview.md) and
[save-state.md](save-state.md), with three subagents covering runtime, browser
regressions and bilingual documentation/demo. Independent review covered callback
reentrancy, prompt cancellation when application promises ignore AbortSignal,
stale completions, composition recovery and UI/editor disposal ownership.

Preview renders a validated detached document with an explicit DOM builder.
Default image placeholders create no additional IMG nodes or image requests;
image loading requires an explicit option. Links are inert. The source document,
actual nodes, selection and history remain observationally unchanged. The save
plugin delegates transport to the application and acknowledges only the dispatched
revision, preserving edits made during an active save. Optional UI provides generic
localized status and retry, without exposing application error text. Demo saving
is a local simulation, not network/storage persistence. No runtime dependency,
core format change or default preset installation was added.

Actual local validation on the final runtime:

- pnpm run build passed, including declarations and enforced size guards.
- pnpm exec tsc -p packages/wysiwyg and pnpm run typecheck passed (TS/Svelte/Vue).
- check:project, check:tree-shaking and package:check passed.
- Targeted preview.spec.ts and save-state.spec.ts passed 45/45 across
  Chromium/Firefox/WebKit in 28.1 seconds, on a fresh task-owned Vite server.
- docs:build:site passed in 25.34 seconds. Four targeted RU/EN demo/guide scenarios
  passed 4/4 in 9.9 seconds on a fresh task-owned preview server.
- consumers:optional-ui passed: actual core/plugins/facade archives, DOM-free public
  factory imports, archived JS/CSS without source aliases, one Chromium scenario
  including preview/save state and the preceding symbol/fullscreen modules.
- git diff --check and git diff --cached --check passed before recording results.

No full editor/docs/consumer matrices, performance benchmark, GitHub monitoring,
publication, commit or push were run for this stage. The aggregate documentation
demo still emits Vite's chunk-size advisory; its threshold was not raised. These
focused checks do not certify arbitrary browser/mobile behavior or backend safety.

Measured bytes (raw / gzip / Brotli):

| Selected artifact | Raw | gzip | Brotli |
| --- | ---: | ---: | ---: |
| Preview standalone public factory | 6514 | 2648 | 2302 |
| Preview optional CSS | 1715 | 659 | 520 |
| Save-state behavior entry with retained chunks | 3154 | 1624 | 1448 |
| Save-state UI standalone public factory | 4486 | 1827 | 1583 |
| Save-state optional CSS | 620 | 339 | 268 |
| Standard + preview ready JS | 227245 | 67491 | 57708 |
| Standard + save-state ready JS | 228328 | 67911 | 57952 |
| Standard + both modules ready JS | 233911 | 69365 | 59176 |
| Standard + both modules ready CSS | 14497 | 4922 | 3995 |

Standalone UI measurements retain required helpers; shared chunks are counted once
per selected profile. UI-only save-state factory size excludes separately installed
behavior; the combined ready profile includes both. Core stays at 93957 / 29178 /
25709 JS bytes. Standard keeps 80000 gzip JS / 20000 raw CSS guards, leaving 10635
gzip JS bytes in the combined profile. The core's 80000 raw-byte soft optimization
target remains exceeded independently of passing enforced gzip budgets. Framework
runtimes, source maps, declarations and external image resources are excluded.

## Optional fullscreen workspace — 2026-11-20

The new `/ui/fullscreen` factory and explicit CSS follow [fullscreen.md](fullscreen.md).
The application-owned editor/toolbar wrapper expands in place; browser chrome
remains visible. No editor/wrapper DOM is moved, cloned or remounted and no new
persisted format, core capability, preset installation, font or runtime dependency
is introduced. Light DOM only; ShadowRoot/slotted workspaces and unsupported
fixed-containing-block ancestors are rejected. Existing Web Component remains
compatible through its light-DOM workspace wrapper.

Three subagents implemented runtime, eight representative scenarios/public types,
and RU/EN demo/guides. Independent review corrected destruction/composition
callback reentrancy and focus restoration after trusted callbacks deliberately
focus outside the editor. The final contract also preserves entry page scroll
only while the module still owns the effective locked coordinates; later app
scrolling and changed overflow axes are retained. A document-level WeakMap owns
only the temporary scroll lock, while mode state/callbacks/observers stay local.
Ancestor observation is restricted to actual ownership paths, without document-
subtree input observation or polling. Escape respects handled nested UI and IME.

Actual local validation on the final runtime:

- pnpm run build: passed, package declarations and all enforced size guards.
- pnpm exec tsc -p packages/wysiwyg and pnpm run typecheck: passed (TS/Svelte/Vue).
- check:project, check:tree-shaking and package:check: passed, no framework/runtime
  dependency, source alias or implicit stylesheet retained by selective imports.
- Targeted tests/fullscreen.spec.ts: 24/24 passed across Chromium/Firefox/WebKit,
  20.2 seconds; no broad suite was run for this stage.
- docs:build:site passed (19.48 seconds); targeted RU/EN fullscreen docs passed
  2/2 (4.7 seconds), including 390px Russian viewport and actual viewport geometry.
- consumers:optional-ui passed: three real core/plugins/facade archives unpacked
  in an isolated consumer, DOM-free public factory imports, actual archived JS/CSS
  resolution and a single Chromium scenario for literal symbol insertion/Undo,
  fullscreen/Escape and cleanup. Frameworks and broad adapter matrices are absent.
  This also supplies later archive evidence for the preceding special-character
  entry, whose earlier stage had only authored broad consumer definitions.
- git diff --check passed. No full editor/docs/installed-consumer suites, GitHub
  monitoring, publication, commit or push ran during the fullscreen stage.

The new targeted archive command is explicit `pnpm run consumers:optional-ui`.
It builds from installed archive files with no workspace tsconfig aliases and
checks retained inputs; it is not a replacement for the complete CI consumer
matrices or evidence for every framework/browser profile. The ordinary CI graph
is unchanged. The site may warn about its aggregate demo chunk size; no warning
threshold or product budget was raised.

Measured bytes (raw / gzip / Brotli): standalone public fullscreen factory,
including retained core helpers, 9337 / 3639 / 3203; optional CSS
923 / 395 / 317; standard-fullscreen-ready JS 229130 / 68162 / 58218.
Standalone fullscreen uses 8000 gzip JS / 2000 raw CSS guards; selected standard
keeps 80000 gzip JS / 20000 raw CSS. Core remains 93957 / 29178 / 25709 JS,
with its existing 80000 raw-byte soft target still exceeded independently of the
passing enforced gzip guard. Shared chunks are counted once per profile and
frameworks, declarations and source maps are excluded.

## Optional special-character panel — 2026-11-20

The new separately imported `/ui/special-characters` factory and explicit CSS
follow [special-characters.md](special-characters.md). It provides 32 localized
symbols, bounded snapshotted custom catalogs, literal search/insertion, native
buttons with eight-column roving keyboard navigation and saved same-flow text
selection/history. No new persisted schema, core feature, preset installation,
font download or runtime dependency is added. RU/EN homepage/playground examples,
API/UI guides and five-adapter installed-tarball smoke use the public entry.

Three subagents implemented runtime, focused tests, and bilingual docs/demo;
an independent runtime review found composition-cancellation recovery and sparse
catalog validation defects before execution, and both were corrected. All types
remain adjacent to their owning feature. Selection boundaries are revalidated
against exact DOM points and mutation revisions after focus callbacks, without
loading runtime table grid code. Semantic/resource/foreign/noneditable ranges,
explicit cell rectangles, stale API targets and cross-own-flow selections decline.

First focused run passed 21/24: all three engines exposed editor-surface locale
metadata invalidating the saved target. The observer now ignores transient root
attributes, retaining descendant attributes/childList/characterData guards, and
locale rerender preserves the same focused visible symbol without stealing
outside/search focus. The final focused run passed 24/24 (21.7 seconds), including
IME cancellation without compositionend, readonly/API recovery, stale focus and
resource barriers. No new test cases or browser matrix were added for those fixes.

Initial docs smoke exposed a sample that used a numeric text selection starting
outside its strong wrapper. The example now selects the actual strong contents
with a native Range; formatting assertions were retained. Both final localized
smokes passed (4.2 seconds), with the Russian example at a 390px viewport.

Final package/static stage passed pnpm run check:static: toolchain unit checks,
all package builds/declarations, archive/public export checks, strict TS/Svelte/Vue,
selective imports/tree-shaking and every enforced bundle guard. Site-only build
passed (7.82 seconds). Its existing aggregate documentation-chunk warning is not
a library-profile failure and no budget was raised. The broader local editor
run was stopped at the user's instruction (exit 130): 2565 passed, 1 skipped,
6 interrupted and 1826 not run. It is not a complete passing run. Complete site
and installed-consumer matrices were not started for this slice and are deferred;
only the targeted 24 editor and 2 docs executions above establish browser evidence.
Tarball smoke definitions are added but actual installed runtime is not yet verified
for the new entry. Per the user's 2026-11-20 correction, full local runs require a
new explicit request and are not repeated after each feature. AGENTS.md and the
project skill now make focused default validation explicit. The task-owned test
process/server/browsers were stopped; no GitHub CI observation, commit or push ran.

Measured bytes (raw / gzip / Brotli): plugin entry closure 17173 / 6014 / 5260;
standalone public panel including selected core helpers 17525 / 5761 / 5061;
optional CSS 1445 / 524 / 437. Standard ready is 221662 / 65898 / 56307 JS;
standard-special-characters-ready is 236962 / 70003 / 59469 JS and
13607 / 4448 / 3644 CSS. The added profile keeps 80000 gzip JS / 20000 raw CSS
caps; standalone panel uses 12000 gzip JS / 3000 raw CSS. Core remains
93957 / 29178 / 25709 JS: the existing 80000 raw-byte soft target is still exceeded,
independently of its passing enforced gzip guard. Frameworks/maps/declarations
are excluded and shared chunks counted once per selected closure.

## Follow-up CI corrections with resumed local tests — 2026-11-19

Remote [Release #41](https://github.com/morfira-dev/morfira-wysiwyg/actions/runs/44556321819)
at 2587a67 still failed editor and documentation shards; build/static and both
installed-consumer profiles passed. Investigation used that completed run only;
no subsequent GitHub pipeline is monitored for this correction.

The user explicitly resumed local testing before commit/push. A focused local
WebKit reproduction confirmed lost input after inserting atomic mentions. A
valid DOM Range survived annotation, while WebKit's native editing position did
not: reinstalling the same Range after adding contenteditable=false restored
native input. The presentation owner now preserves range/direction only for its
focused editor when a batch actually changes annotations. Normalize deletion
text before setting the caret and restrict equivalent text-affinity adjustment
to actual adjacent mention boundaries, retaining ordinary placeholder/mark points.

Documentation regressions now select the search form's status independently of
the search-highlight snapshot status. Markdown checks visible replacement text,
the formatted leaf and removal of the old word rather than requiring identical
nested marks to be flattened; exact Undo remains checked. The macOS readonly
fixture targets backward-deletion intents at the editor and keeps native Delete
coverage instead of invoking body-level Backspace browser-history navigation.
No new skips or relaxed timeouts were added.

The full editor/adapter run passed: 4369 passed, 2 pre-existing conditional skips,
0 failed, 17.3 minutes locally with six workers and a fresh task-owned Vite server.
This full run preceded the additional contextual-image correction below. The
first resumed docs run passed 217 and failed its two Markdown wrapper-count
assertions; after correcting those assertions, all 219 docs cases passed.

Installed consumers subsequently exposed a repeatable macOS WebKit checkbox
focus issue not reproduced by that GitHub consumer run: clicking the proportion
checkbox blurred the text field to body and dismissed its image draft. An isolated
trace confirmed the lost focus and removed form. Contextual image pointer handling
now focuses enabled checkbox/label targets explicitly while preserving native
click toggling and real outside dismissal. The final correction passed all 45
contextual-image and image-form proportion cases in Chromium/Firefox/WebKit,
including a new checkbox/label/input/Undo/outside-focus regression. This focused
final run supplements, rather than relabels, the earlier complete editor run.
An initial new regression expected noncanonical input HTML after Undo; it now
compares the actual canonical pre-edit HTML, retaining exact Undo verification.

Both final real tarball consumers passed: default 15 production browser scenarios
(five adapters times three engines), Angular 22 three scenarios. Two earlier
default runs failed the checkbox scenario before its correction. Angular 22 first
refused local Node 22.22.2 as unsupported; the unchanged profile passed using the
already installed Node 24.16.0. No dependency or lockfile changes were needed.

Final static validation passed pnpm run check:static, including consumer-tooling
unit tests, package build/declarations, packaging, selective imports/tree-shaking,
TypeScript/Svelte/Vue checks and all enforced bundle guards. docs:build:site also
passed after the final UI correction; the complete final docs rerun also passed
all 219 cases (1.7 minutes). Its aggregate demo chunk warning is not a library-
profile failure and no threshold was raised. No runtime dependencies,
CSS or core implementation were changed. The 80000 raw-byte soft core target
remains exceeded, independently of the passing enforced gzip guards.

Measured JS bytes (raw / gzip / Brotli): core 93957 / 29178 / 25709;
mentions 47560 / 15782 / 14299; contextual-image 43601 / 15745 / 14032;
standard-ready 221658 / 65767 / 56307; extended-ready 278675 / 82126 / 69716;
standard-contextual-image-ready 233337 / 69108 / 59038. Core CSS is unchanged at
3293 / 1164 / 962; standard/extended CSS remains 12162 / 3924 / 3207 and
13627 / 4499 / 3661. A later successful GitHub result is still user-reported
follow-up evidence, not established by local validation.

## CI failure investigation and local corrections — 2026-11-19

Remote [Release #40](https://github.com/morfira-dev/morfira-wysiwyg/actions/runs/44549281069)
at 1cf5b0c failed. Build/static and both packed-consumer profiles passed;
both docs shards and several editor shards failed. Publication was skipped by
the existing aggregate gate. The failed cycle took approximately 8m55s, not a
successful publication timing.

Confirmed source/fixture causes: extended preset rejected the public persistent/
atomic mention options used by the full demo; Markdown fence recognition consumed
standalone inline backtick spans; Firefox synthetic ClipboardEvent construction
did not expose the fixture's supplied DataTransfer; one evaluate referenced a Node
constant without passing it; table fixtures omitted canonical tbody or a required
cell caret; one anchor-scope form fixture attempted to fill its intentionally
disabled/hidden new-link-text input. Corrected those definitions without dropping
their assertions or changing timeouts, and added one public preset/clipboard
integration regression.

Additional local corrections target the observed WebKit clipboard/caret failures:
retain the composer Range independently of native caret affinity, normalize before
installing final selection, use equivalent neighboring text endpoints, handle
ordinary text insertion beside tokens explicitly and prevent default pointer
focus from disturbing whole-token activation. Contextual links now resolve explicit
refresh geometry synchronously and can retain a matching readonly preview after
contenteditable blur to body. Their browser effects remain unverified locally.

Passed locally: pnpm exec tsc --noEmit, pnpm run build, pnpm run typecheck,
pnpm run docs:build:site, pnpm run check:project, pnpm run check:tree-shaking,
and git diff --check. Initial sandboxed pnpm auto-sync could not access the
registry; retry completed dependency synchronization without lockfile changes.
No local behavioral/browser tests, installed-consumer runs or new remote pipeline
ran. No commit or push is part of this investigation. The remote failing results
remain the latest browser evidence; these corrections do not establish a green CI.

Measured JS bytes (raw / gzip / Brotli): core 93957 / 29178 / 25709;
mentions 47261 / 15697 / 14227; standard-ready 221658 / 65767 / 56307;
extended-ready 278373 / 82047 / 69746. Standard/extended CSS is unchanged:
12162 / 3924 / 3207 and 13627 / 4499 / 3661 respectively. All enforced guards
passed; the existing 80000 raw-byte soft core target remains exceeded.

## Checklist marker and keyboard interaction — 2026-11-19

Local implementation after b3dd3ff follows [checklists.md](checklists.md). The
explicit checklist plugin now enables direct marker interaction by default;
checklists({interactive:false}) keeps command-only behavior. ChecklistOptions is
exported through both the plugin and public facade. No preset default, schema
version, persisted metadata shape, runtime dependency or core source changed.

A primary unmodified press/release/click sequence inside the actual visible CSS
::before marker toggles its actual marked LI once. Text/padding misses, drag-away,
cancellation, mismatched/descendant targets and already handled/noncancelable
events refuse. Geometry uses computed marker dimensions/insets, item bounds,
border and scale for LTR/RTL/custom size/gap/scroll, without content clones or a
global layout loop. The private root runtime class enables pointer styling and
is removed only when owned. Glyphs are not focusable native checkboxes; existing
external native buttons remain the explicit Enter/Space-accessible alternative.

Ctrl+Enter or Meta+Enter (one modifier, no Alt/Shift) toggles a supported current
task/range without splitting it. Repeats, IME/legacy229, readonly, unsupported/
protected/foreign/cross-item selections and disposed instances do not mutate.
Each actual toggle writes only the canonical boolean metadata in one existing
transaction/change/history step, preserving actual content nodes and concrete
selection direction/points. Target checked state, DOM/intent revision and native
selection are revalidated after focus, including identical-HTML reconstruction.
All observers/listeners/pending gestures and owned root styling have cleanup.

Three subagents implemented behavior, focused tests and RU/EN demo/documentation;
the docs agent reviewed pointer geometry/foreign endpoint ownership. Review
strengthened the existing foreign-namespace selection barrier and required actual
pseudo-marker events to target their LI, preventing an overlaid descendant owner
from toggling a parent at matching coordinates. The sample includes nested,
wrapped and RTL tasks, caret/backward-selection controls, shortcut and guide
instructions; the original command sample remains compatible.

Passed: pnpm run build (declarations and all size guards), pnpm run typecheck
(TypeScript/Svelte/Vue), pnpm run docs:build:site, pnpm run check:project,
pnpm run check:tree-shaking, pnpm run package:check (eight archives) and git diff
--check. An initial typecheck found a missing facade ChecklistOptions re-export,
an overly broad DOM KeyboardEventInit passed through Playwright's serialization
types, and a Node-versus-Element cleanup assertion. These were corrected; facade
declarations were regenerated with pnpm exec tsc -p packages/wysiwyg. Full
typecheck then passed, and final added foreign-endpoint coverage passed a repeated
pnpm exec tsc --noEmit. Final project/package checks also passed. The facade edit
is type-only; final runtime/style measurements are from the completed build.

The docs build emitted a Vite warning about a minified site/demo chunk over
500 kB, but exited successfully. This is the aggregate documentation application,
not a library profile size failure; no chunk-size threshold was raised. No local
behavioral/browser tests, installed-consumer execution, live browser/device checks
or GitHub CI observation ran. Static success does not prove pointer/keyboard
acceptance across browsers or assistive technologies.

Eight editor definitions and two localized docs definitions are authored, unrun.
They cover real marker mouse activation, backward selection/Undo/Redo, Ctrl/Meta
shortcut, nested/RTL/custom geometry/wrapped and merged-cell tasks, misses/drag/
cancel/invalid gestures, readonly/IME/repeat/modifier/handled/noncancelable guards,
focus-time target/selection changes and same-HTML reconstruction, options/opt-out,
plugin reuse/disposal/root-class ownership, actual image/semantic node retention,
no resource clones, descendant pointer ownership and foreign keyboard endpoints,
HTML/JSON without UI children, external readonly replacement and bilingual public
controls. No complete accessibility or real-device touch claim is implied.

Final selected closures, bytes, shared JS counted once:

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 93957 | 29178 | 25709 | 3293 |
| Checklists | 7570 | 3062 | 2681 | 741 optional |
| Standard ready | 221658 | 65767 | 56307 | 12162 |
| Extended ready | 277619 | 81886 | 69537 | 13627 |

Against captured b3dd3ff, checklist JS grows 4861 raw / 1903 gzip bytes; its CSS
grows 305 raw / 114 gzip bytes to 741/354/271 raw/gzip/Brotli. The existing feature
guards remain 8000 raw JS and 2000 raw CSS, with 430 and 1259 bytes remaining.
Core and default standard/extended JS/CSS are unchanged because checklists remain
explicitly selected. These profiles do not imply all demo extras are included.
Core CSS stays 3293/1164/962 raw/gzip/Brotli; standard CSS 12162/3924/3207 and
extended 13627/4499/3661. Hard guards pass; the existing soft core raw target stays
exceeded. Framework runtimes/maps/declarations are excluded. Interactive:false
is a runtime opt-out, not a measured promise to erase interaction implementation.

## Final planned mention slice: different list levels — 2026-11-19

Local extension after bc29a62 follows the different-level structural-interval
section of [atomic-mention-clipboard.md](atomic-mention-clipboard.md). This closes
planned mention expansion for this milestone; subsequent work returns to the
broader roadmap, while concrete mention bugs remain regressions. Implemented
scope and authored tests do not establish runtime acceptance during the test pause.

Own-body endpoints may span ancestor-to-descendant, descendant-to-later-outer
item and cousin branches within one ordinary list tree. Existing sibling/same-flow
profiles keep priority. A new fallback requires different immediate LI parents
and resolves the closest common actual UL/OL, refusing unrelated trees, container
offsets, protected owners and unsupported mixed/interleaved source structures.
Typed selected-tree projection clips endpoint text/marks and retains required
LI/UL/OL context shells, attributes, hierarchy and IDs without copying unselected
ancestor text or cloning active DOM. Context-only empty own bodies may gain a BR.

Different-level cut removes exactly the validated interval and leaves partial
endpoint paths at their original levels; it does not flatten/dedent/join their
text. Unselected suffix/branch nodes retain identity. Only affected empty own
bodies/path shells are repaired. Paste performs that deletion and uses the
existing same-item inline/P-H/recursive-list composer at the retained starting
caret inside the same transaction. Copied context shells remain structural data,
not relative-depth instructions. Native dual-format write-before-cut and all
existing readonly/IME/disposal/table/file gates remain.

Preflight validates intersected paths/subtrees through the existing bounded
recursive list grammar and receiver schema. Snapshots bind the actual common
root, endpoint bodies/paths, range/direction and intent/API/DOM revisions; callbacks
cannot redirect a retained operation to a reconstructed tree. The optional
fallback remains inside mentions, with no core changes, CSS, runtime dependency
or public API/schema change.

Three subagents implemented source, focused regressions and RU/EN docs/demo;
the docs agent also reviewed the helper. The memory lab adds three backward
selection controls and a separate destination caret. Static review found the
empty-Text-plus-repaired-BR boundary: empty Text leaves are removed only inside
the affected first/last own flows before placeholder repair, skipping opaque
branches, sibling body blocks and atomic labels. The final source includes this
narrow correction and was rebuilt before the checks below.

Passed on final source: pnpm run build (declarations and all size guards), pnpm run
typecheck (TypeScript/Svelte/Vue), pnpm run docs:build:site, pnpm run check:project,
pnpm run check:tree-shaking, pnpm run package:check (eight archives) and git diff
--check. No local behavioral/browser tests, installed-consumer execution, live
OS clipboard/device checks or GitHub CI observation ran. These are static passes,
not evidence that the browser regressions have passed.

Eight editor definitions and two localized docs definitions are authored, unrun.
The prior generic cross-level refusal is migrated to a protected endpoint case.
Coverage includes all three level relationships, partial/backward ID copy and
context shells, source/receiver isolation, native cut without flattening, actual
surviving suffix/path nodes, one-step history/next typing, inline/P-H/recursive
payloads, empty own bodies/caret-before-BR, protected paths/resources/tree limits,
readonly/IME, merged cells and same-HTML writer/focus tree reconstruction. The
empty-Text repair regression is included within the existing empty-path case,
without another factor matrix. Synthetic events do not establish OS support.

Final selected closures, bytes, shared JS counted once:

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 93957 | 29178 | 25709 | 3293 |
| Mentions | 46531 | 15539 | 14148 | 1465 optional shared suggestions |
| Suggestions behavior set | 55872 | 19238 | 17368 | 1465 optional |
| Standard ready | 221658 | 65767 | 56307 | 12162 |
| Extended ready | 277619 | 81886 | 69537 | 13627 |

Against the captured bc29a62 baseline, core/standard are unchanged; mentions and
suggestions-set grow 1030 gzip bytes, extended grows 1129. Standard retains 14233
gzip bytes under 80000; extended retains 28114 under 110000. Hard guards pass;
core's soft 80000 raw target remains exceeded. CSS is unchanged: core
3293/1164/962 raw/gzip/Brotli, suggestions 1465/575/454, extended
13627/4499/3661. Framework runtimes, source maps and declarations are excluded.
The clipboard getter-only probe remains 192 raw bytes and retains no table runtime;
it is not the cost of installing the complete atomic mention plugin.

## Atomic mention clipboard through selected nested branches — 2026-11-19

Local extension after e1d4498 follows the recursive trailing-branch section of
[atomic-mention-clipboard.md](atomic-mention-clipboard.md). Same-list sibling own-
body endpoints may now cross fully selected trailing UL/OL branches of the first
and intermediate items. Recursive direct-inline/P-H bodies and trailing branches
retain list types, hierarchy, attributes and registered IDs. Different-level or
ancestor/descendant endpoints, interleaved bodies after branches, task/foreign/
resource/quote/code/pre/table/other-owned content remain barriers. This is not a
general structural-selection engine. API, configuration and schema stay unchanged.

Copy includes selected nested trees once after the corresponding own-body
fragments, without focus/Selection/history changes or active DOM clones. Plain
text preserves source order with LF at body/item/branch boundaries, without
identity syntax or a claim to retain hierarchy. Native cut removes covered trees
only after both format writes succeed. Final unselected bodies/branches remain
outside copied data and retain actual node identity when moved. Inline/P-H
replacement also removes fully selected trees as selected content.

Incoming recursive trees use the same bounded grammar as reconstructed selected
source branches. First incoming branches remain under the retained first LI;
final own bodies/suffix/following bodies precede incoming branches, followed by
actual unselected source branches. Root lists are not merged/retagged/renumbered.
Empty own bodies receive bounded editable placeholders at every depth. Source
plans aggregate own-body and selected-branch counts/text, including synthesized
placeholder counts; final receiver schema enforces serialized/attribute bounds.
All earlier concrete node/range/direction/revision, readonly/IME/disposal,
writer/reader/focus replacement and table/file ownership gates remain.

Three subagents implemented source, focused regressions and RU/EN docs/demo; the
documentation agent also reviewed the helper without execution. The memory lab
adds a nested sample with five IDs, selected first/middle/deep branches and a
separate final unselected branch. Existing selection/copy/cut/paste controls show
the difference. No core source, runtime dependency, CSS or public entrypoint was
added. Instructions, security contract and roadmap were updated.

Review corrected a source own-BR plus selected branch join so the placeholder
does not become a real leading newline, and accounted for synthesized placeholders
across the shared source budget. Initial declaration build failed because a broad
list type predicate narrowed every non-list element to TextNode. It was corrected
to an internal UL/OL-specific subtype; the subsequent complete build and all final
static checks passed. No runtime behavior was changed by that type-only correction.

Passed on final source: pnpm run build (declarations and all size guards), pnpm run
typecheck (TypeScript/Svelte/Vue), pnpm run docs:build:site, pnpm run check:project,
pnpm run check:tree-shaking, pnpm run package:check (eight archives) and git diff
--check. No local behavioral/browser tests, installed-consumer execution, live
browser/OS clipboard or real-device checks ran. No GitHub CI was inspected.
Static passes are not runtime acceptance evidence.

Eight new editor definitions and two new localized docs definitions are authored,
unrun. Three obsolete branch/nested-payload refusal fixtures now use actual
protected deep branches. New cases cover partial/backward first/middle/deep ID
copy, plain endpoints with identity only inside a branch, native cut/history,
actual unselected final nodes, nested caret/range/one-item paste, source/body/
incoming/unselected branch ordering, own-BR and recursive empty-body placeholders,
next typing, P-H replacement without duplicated IDs, deep protected/resource/
namespace/task/malformed/depth/node/serialized limits before writes/no fallback,
resource-clone side effects, readonly/IME, merged cells and same-HTML branch-only
writer/focus replacement. Synthetic clipboard events do not establish OS support.

Final selected closures, bytes, shared JS counted once:

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 93957 | 29178 | 25709 | 3293 |
| Mentions | 42241 | 14509 | 13144 | 1465 optional shared suggestions |
| Suggestions behavior set | 51582 | 18208 | 16364 | 1465 optional |
| Standard ready | 221658 | 65767 | 56307 | 12162 |
| Extended ready | 273325 | 80757 | 68695 | 13627 |

Against the captured e1d4498 baseline, core/standard are unchanged; mentions and
suggestions-set grow 873 gzip bytes, extended grows 902. Standard retains 14233
gzip bytes under 80000; extended retains 29243 under 110000. Hard guards pass;
core's soft 80000 raw target remains exceeded. CSS is unchanged: core
3293/1164/962 raw/gzip/Brotli, suggestions 1465/575/454, extended
13627/4499/3661. Framework runtimes, source maps and declarations are excluded.
The clipboard getter-only probe remains 192 raw bytes and retains no table runtime;
it is not the cost of installing the full atomic mention plugin.

## Atomic mention clipboard across consecutive list items — 2026-11-19

Local extension after 361dcd5 follows the consecutive sibling LI section of
[atomic-mention-clipboard.md](atomic-mention-clipboard.md). Existing API/configuration
and schema-v1 reference spans remain unchanged. Cross-item selections support
ordinary consecutive LI siblings of one actual UL/OL, with direct-inline or
ordinary P/H bodies. Different lists/levels/cells, checklist metadata, crossed
first/intermediate nested branches and protected/mixed item bodies refuse.
Unselected final following bodies and trailing branches are preserved as actual
nodes, without cloning or copying their opaque contents. Same-item clipboard
retains its earlier inline/block representation.

Cross-item copy emits a safe UL/OL with selected LI/body fragments, inline marks
and whole IDs; plaintext uses LF without bullet or hidden identity syntax. Cut
keeps the first item/list, joins edges and moves final following nodes in order.
Flat UL/OL payloads insert items at a caret or over the eligible item selection:
the target list type/attributes win, later incoming LI become siblings and the
last receives the suffix/following bodies/branches. Inline/P/H payloads compose
within the retained item. Direct bodies are promoted to P only when needed, by
moving actual descendants. Selected list numbering is not recalculated and
nested branch payloads are not claimed.

Three subagents implemented source, focused tests and bilingual docs/demo; the
documentation agent also reviewed the editing helper without executing it.
The memory-clipboard lab adds three source OL items, backward selection and
destination UL caret/range controls, including final unselected body/branch
preservation. No system clipboard transport/permission is implicit. New helpers
remain inside mentions; no core source, runtime dependency, CSS or public subpath
was added. Instructions and roadmap link the bounded profile.

Review fixed descendant caret relocation during direct-body promotion, blank
retained-first-item placeholders after suffix movement, temporary heading suffix
placeholder leakage and direct blank-item plaintext separators. Source inline
inspection is depth/node bounded; list-copy body lookup uses a Map instead of
quadratic includes/indexOf scans. Raw task attributes reject before schema
filtering can discard them. Covered body formatting gaps are removed with the
selected sibling span, preserving gaps outside same-item selections. The final
source includes that correction and was rebuilt before the checks below.

Plans bind actual list/item/body/branch nodes as well as native endpoints,
direction and revision/DOM mutation observations. Existing native dual-format
write-before-cut, reader/writer/focus replacement, readonly/IME/disposal and
file/table ownership gates remain. Incoming lists are inertly parsed and bounded
through the receiving schema before active rendering; full-result validation and
rollback stay inside the existing transaction. IDs remain untrusted references
requiring backend resolution/authorization.

Passed: pnpm run build (declarations and all size guards), pnpm run typecheck
(TypeScript, Svelte and Vue), pnpm run docs:build:site, pnpm run check:project,
pnpm run check:tree-shaking, pnpm run package:check (eight archives) and git diff
--check. No local behavioral/browser tests, installed-consumer execution, live
browser/OS clipboard or real-device checks ran; no GitHub CI was inspected.
Static passes are not runtime acceptance evidence.

Nine new editor definitions and two new localized docs definitions are authored,
unrun. The old generic cross-item refusal is migrated to a real cross-list barrier.
New cases cover partial/backward rich OL/LI copy, multi-body fragments and blank
items, native cut/one-step history/actual preserved nodes, marked descendant caret
promotion, flat-list caret/range composition and target numbering attributes,
P/H versus LI structure, empty edges/temporary heading placeholders/next typing,
plain text without IDs, crossed branches/list levels/task metadata/resources/
mixed bodies, malformed/oversize inputs, readonly/IME, merged cells and same-HTML
writer/focus list replacement. Synthetic events do not establish OS clipboard
behavior. Existing first-slice browser regressions also remain unrun.

Final selected closures, bytes, shared JS counted once:

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 93957 | 29178 | 25709 | 3293 |
| Mentions | 39030 | 13636 | 12369 | 1465 optional shared suggestions |
| Suggestions behavior set | 48371 | 17335 | 15589 | 1465 optional |
| Standard ready | 221658 | 65767 | 56307 | 12162 |
| Extended ready | 270132 | 79855 | 67785 | 13627 |

Against the captured 361dcd5 baseline, core/standard are unchanged; mentions and
suggestions-set grow 2148 gzip bytes, extended grows 2200. Standard retains 14233
gzip bytes under 80000; extended retains 30145 under 110000. Hard budgets pass;
the soft 80000 raw core target remains exceeded. CSS is unchanged: core
3293/1164/962 raw/gzip/Brotli, suggestions 1465/575/454, extended
13627/4499/3661. Framework runtimes, source maps and declarations are excluded.
The getter-only clipboard probe remains 192 raw bytes with no retained table
runtime; it is not the cost of installing the atomic mention plugin.

## Atomic mention clipboard across ordinary sibling blocks — 2026-11-19

Local extension after 40228da follows the ordinary sibling-block section of
[atomic-mention-clipboard.md](atomic-mention-clipboard.md). Public clipboard APIs,
schema-v1 spans and opt-in configuration are unchanged. Copy/cut and paste over
selection support ordinary P/H leaves under one root, ordinary quote, cell or
list item. Cross-item/container/cell/branch ranges and protected structures remain
refused; direct-inline container flows retain their earlier inline-only profile.

Copy retains selected source block wrappers, validated attributes, inline marks
and complete IDs; text separates blocks with LF and adds no ID syntax. Private
token-edge expansion remains observational. Cut keeps the actual first wrapper,
joins its prefix with the last suffix and removes only covered later siblings/
formatting gaps. Inline/one-P paste joins those edges; multiple ordinary incoming
leaves retain intermediate/final wrappers, with final suffix/caret composition.
One heading stays standalone between prefix and suffix. No core source, runtime
dependency, stylesheet or new public entrypoint was added.

Three subagents implemented behavior, focused regressions and bilingual demo/
documentation. The existing memory-clipboard lab adds a multi-block sample,
backward source selection and destination caret/range controls, reusing copy/cut/
paste and HTML/text/reference snapshots. These controls use page memory and do
not request system clipboard access.

Source eligibility validates complete affected leaves before safe extraction;
plans now bind all actual leaves and their common parent as well as concrete
range points, direction, intent/API and drained DOM revisions. Existing native
two-format write-before-cut, file/table ownership, readonly/IME/disposal and
callback replacement checks remain. Source/payload formatting gaps accept only
ASCII markup whitespace: NBSP is real content, not silently discarded.

Static reviews corrected loss of a real trailing BR, missing editable placeholders
in empty middle/single-heading blocks, final empty-block caret placement before
BR, empty source placeholder joining and classification of a single P surrounded
by formatting newlines. Large child/block moves use fragments/loops rather than
unbounded argument spreading. Full-result schema/resource validation remains
inside the core transaction rollback boundary. No universal structural-selection
engine or cross-browser/OS clipboard guarantee is implied.

Passed: pnpm run build (declarations and all size guards), pnpm run typecheck
(TypeScript/Vue/Svelte), pnpm run docs:build:site, pnpm run check:project,
pnpm run check:tree-shaking, pnpm run package:check (eight archives) and git diff
--check. No local behavioral/browser tests, installed-consumer execution or live
OS clipboard/device checks ran; no GitHub CI was inspected. These are static
results, not runtime browser acceptance.

Nine new editor definitions and two new localized docs definitions are authored,
unrun. Two obsolete prior rejection cases are migrated to unsupported mixed
payload/container boundaries, retaining their safety value. New cases cover
rich partial/backward block copy, LF/blank blocks, native cut/one-step history,
actual unaffected/prefix/suffix nodes, selection/caret multi-block paste, one
heading and whitespace-wrapped one-P paste, next typing outside IDs, empty edges
and real BR, quote/LI/merged-cell ownership, protected middle structures/NBSP,
invalid IDs, readonly/IME and same-HTML focus replacement. Existing first-slice
native writer/reader races and ownership tests remain in the suite, also unrun.

Final selected closures, bytes, shared JS counted once:

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 93957 | 29178 | 25709 | 3293 |
| Mentions | 31346 | 11488 | 10436 | 1465 optional shared suggestions |
| Suggestions behavior set | 40687 | 15187 | 13656 | 1465 optional |
| Standard ready | 221658 | 65767 | 56307 | 12162 |
| Extended ready | 262467 | 77655 | 65980 | 13627 |

Against the captured 40228da baseline, core/standard are unchanged; mentions and
suggestions-set grow 917 gzip bytes, extended grows 927. Standard has 14233 gzip
bytes remaining under 80000; extended has 32345 under 110000. Hard guards pass;
core's soft 80000 raw target remains exceeded. CSS is unchanged: core
3293/1164/962 raw/gzip/Brotli, suggestions 1465/575/454, extended
13627/4499/3661. Framework runtimes, source maps and declarations are excluded.
The getter-only clipboard probe remains 192 raw bytes and retains no table runtime;
it does not represent the cost of installing the full atomic behavior.

## Atomic mention clipboard — 2026-11-19

Local implementation follows [atomic-mention-clipboard.md](atomic-mention-clipboard.md)
after 54e15d3. Existing explicit persistent+atomic mention configuration adds native
copy/cut/paste and `mentionClipboardCommands(editor)` for application-owned memory
buffers. Supported same-flow transfers preserve IDs and inline marks through HTML;
plain text carries visible labels/BR newlines and never reconstructs an identity.
Copy privately expands partial endpoints without focusing or changing Selection.
Cut/paste use one editor transaction; structural/cross-flow/resource/other-semantic
payloads remain refused. Read-only permits copy, not mutation. No schema version,
CSS, core behavior or runtime dependency was added.

Three subagents implemented behavior, representative regressions and RU/EN demo/
documentation. The full demo exposes page-memory copy/cut, paste with ID/plain
text and HTML/text/reference snapshots on the homepage and playground. No OS
clipboard transport or permission is implicit in the explicit API.

Static review corrected projected plaintext node allocation before split/flatMap,
clipboard-reader callback target replacement, backward-direction validation and
file-event ownership. A MutationObserver is drained synchronously to reject even
same-HTML DOM reconstruction; concrete native range points and document/intent
revisions are rechecked after focus and clipboard callbacks. Native cut writes
both formats before deletion, preserves unrelated formats and refuses a later
deleteByCut fallback after write failure. Partial OS clipboard writes cannot be
rolled back transactionally. Source serialization reconstructs typed inline data
without cloning active resource DOM; receiver schema validation precedes rendering.

Explicit table-grid selection keeps its separate owner irrespective of plugin
setup order: native copy/cut run after table capture, and the existing table-owned
per-editor selection observation blocks mention commands/paste. Its import is
type-only; the selective-import check confirms no retained table runtime in the
mentions entry. No spoofable selection attribute is used as command authority.

Passed: pnpm run build (all declaration builds and bundle guards), pnpm run
typecheck (TypeScript, Svelte and Vue), pnpm run docs:build:site, pnpm run
check:project, pnpm run check:tree-shaking, pnpm run package:check (eight archives)
and git diff --check. No local behavioral/browser tests, installed-consumer
execution, live OS clipboard or real-device IME checks ran. No GitHub CI was
inspected. Static success does not prove browser acceptance.

Nine editor definitions and two localized docs definitions are authored, unrun.
They cover observational partial/backward copy and surrounding marks, native
formats/write ordering/unrelated data, second-write failure and deleteByCut,
same-HTML reconstruction and reader/focus races, caret/selected-token paste,
following typing and one-step history, plain text/final-token placeholder,
schema/serialized-size/projected-node limits, merged-cell geometry and explicit
table ownership, structural refusal, readonly/IME/disposal, files, already handled
and noncancelable events, plus localized demo controls. Synthetic ClipboardEvents
are distinct from actual browser/OS clipboard support when testing resumes.

Final selected closures, bytes, shared chunks counted once:

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 93957 | 29178 | 25709 | 3293 |
| Mentions | 28060 | 10571 | 9566 | 1465 optional shared suggestions |
| Suggestions behavior set | 37401 | 14270 | 12786 | 1465 optional |
| Standard ready | 221658 | 65767 | 56307 | 12162 |
| Extended ready | 259177 | 76728 | 65264 | 13627 |

Against the captured 54e15d3 baseline, core/standard are unchanged; mentions and
suggestions-set grow 1941 gzip bytes, extended grows 1943. Standard retains 14233
gzip bytes under 80000 and extended retains 33272 under 110000. Core's soft raw
80000-byte target remains exceeded; hard product guards pass. CSS is unchanged:
core 3293/1164/962 raw/gzip/Brotli, suggestions 1465/575/454, extended
13627/4499/3661. Framework runtimes, source maps and declarations are excluded.
The dedicated clipboard getter probe retains only 192 minified bytes; that is
an observation helper's closure, not the cost of installing atomic mentions.

## Atomic mention navigation/deletion — 2026-11-19

Local implementation follows [atomic-mentions.md](atomic-mentions.md). Explicit
mentions({persistent:true, atomic:true}) adds mention-specific whole-token user
navigation/deletion over the same schema-v1 ID span. Plain and editable persistent
defaults are unchanged. Every atomic reader opts in; createMentionSchema({atomic:
true}) validates bounded text-only labels without installing runtime behavior.
Runtime contenteditable=false is an owned derived annotation, never a new allowed
saved attribute or persisted atomic flag. Old registered editable readers retain
IDs; rich/empty/long labels reject in the new profile and need deliberate migration
or editable mode. This is not a generic atom/node-view/mapped-position engine.

The optional runtime handles ordinary-flow LTR/RTL horizontal/Shift boundaries,
whole-pointer selection, nearest-edge interior caret snapping and expanded partial
ranges. Backspace/Delete remove a whole token in one transaction, retaining normal
trailing spaces, unaffected content and an editable empty-block placeholder.
Selected text replacement is bounded to the supported flow; atom-touching cross-
block/owner or unsupported structural operations refuse without partial ID edits.
Readonly/IME/legacy keys, disposal, actual selection and focus-time revisions are
rechecked. Noncancelable keyboard/beforeinput events never start an extra owned
transaction. A single-node delete has a fast path without scanning the full flow.

Presentation scans initial content and changed subtrees, flushes on editor changes,
and restores only owned annotations during cleanup. Readonly/API replacement reset
local composition guards. getMentions validates actual text-versus-element shape
so the new nonempty-content rule does not silently discard valid references.
An intermediate static review found and corrected that empty-probe integration
edge, noncancelable input handling and the single-token deletion scan cost.

Core adds a declarative semantic text-content rule with copied bounds and no
execution callback. HTML/JSON normalize safe children, reject element children or
invalid text, and bound aggregate length before concatenation and output rendering.
All existing public codec/render paths use that validator; default definitions
and non-owning attribute contributions preserve their contracts. IDs remain
untrusted references requiring backend identity/permission checks.

Three subagents implemented behavior, representative tests and RU/EN docs/demo;
one also reviewed core validator propagation without executing tests. Full demo
explicitly enables the atomic option and provides before/after/whole-token controls.
No runtime dependency, new public subpath, schema version or CSS was added.

Passed: pnpm run build (declarations and all size guards), pnpm run typecheck
(including Vue/Svelte), pnpm run check:project, pnpm run check:tree-shaking,
pnpm run package:check (eight archives), pnpm run docs:build:site and git diff
--check. No local behavioral tests, installed-consumer execution, live browser or
real-device IME checks ran. No GitHub pipeline was inspected.

Nine editor definitions and two localized atomic-demo definitions are authored;
the existing persistent demo adds a transient-rendering assertion after provider
choice. Cases cover compatibility, stored/runtime attributes, Arrow/Shift/pointer/
API selection, adjacent tokens/spaces, whole deletion/history/next typing, ordinary
lists/merged cells, structural refusal, readonly/IME/noncancelable/focus replacement,
external reconstruction/reuse/disposal and schema text-content/definition boundaries.
The installed Node schema smoke is updated to the atomic content profile for later
execution. These outcomes remain unverified across Chromium/Firefox/WebKit at the
user's explicit test pause; static checks are not runtime browser evidence.

Final selected dependency closures, bytes (shared JS counted once):

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 93957 | 29178 | 25709 | 3293 |
| Mentions | 21517 | 8630 | 7778 | 1465 optional shared suggestions |
| Suggestions behavior set | 30858 | 12329 | 10998 | 1465 optional |
| Standard ready | 221658 | 65767 | 56307 | 12162 |
| Extended ready | 252739 | 74785 | 63683 | 13627 |

Against baseline core grows 264 gzip bytes, mentions/suggestions-set 3086,
standard 252 and extended 2763. Product guards all pass; standard retains 14233
gzip bytes under 80000 and extended 35215 under 110000. The soft raw core target
remains exceeded. CSS is unchanged: core 3293/1164/962 raw/gzip/Brotli, suggestions
1465/575/454 and extended 13627/4499/3661. Framework runtimes, maps and declarations
are excluded. No full every-module or universal browser/IME claim is implied.

## Native all-result search highlights — 2026-11-19

Local implementation follows [search-highlights.md](search-highlights.md).
Independent /ui/search-highlights and CSS expose createSearchHighlights with
getState/refresh/destroy and ready/unsupported/conflict status. It paints bounded
search matches and the current result through native CSS Custom Highlights,
without document wrappers, attributes, dynamic stylesheets, selection writes,
layout reads or scroll/resize polling. The stylesheet is explicitly imported and
uses four --mw-search-* color variables. Core and default presets do not install
the UI. Older/unsupported platforms keep ordinary search/navigation usable.

Search adds getSearchRanges: fresh observational Range clones plus current index
from its actual index, draining pending mutations and respecting semantic/foreign
barriers. Ownership marker attribute changes now invalidate search as well.
Snapshots do not authorize commands or introduce mapped SDK positions. Search
and schema persisted formats remain unchanged; no runtime dependencies added.

Two fixed native keys are privately shared per owner Document. Owner-specific
range deletion preserves other editors; current ranges have higher priority.
Collisions/external replacement never overwrite foreign entries or call registry/
shared Highlight clear. Disposal releases only owned ranges, listeners, observer,
animation frames and exact native objects. Explicit refresh is synchronous;
automatic content/query updates coalesce in RAF and current-only navigation
reuses existing ranges. API replacement/composition clears the owned paint state.
The W3C platform model is referenced in the feature spec; it is not browser-run
evidence for this implementation.

Three subagents implemented renderer/registry, representative tests and RU/EN
docs/demo. Full demo explicitly mounts it with a checkbox, sample, whole-word
query, manual state snapshot and clear controls. Count is registered owned ranges,
not confirmation of visible pixel paint. No local manual browser check occurred.

Passed: pnpm run build (declarations and every size/profile guard), pnpm run
typecheck (including Vue/Svelte), pnpm run check:project, pnpm run
check:tree-shaking (range helper/UI isolation and all existing graphs),
pnpm run package:check (eight archives), pnpm run docs:build:site and git diff
--check. No local behavioral tests or installed-consumer execution ran; no GitHub
pipeline was inspected. No passing runtime outcome is inferred from these checks.

Seven editor definitions and two localized demo definitions are authored for
actual all/current ranges, clone isolation, cross-mark/cell/semantic boundaries,
content/selection/history nonmutation, options/replace/history/API/identical-DOM
refresh, ownership attributes, match-limit cleanup, readonly/IME, unsupported
platforms, malformed/duplicate setup, foreign collisions and two-editor cleanup/
stale frames. Native-only definitions check real API availability first; fallback
has its own scenario. An installed-tarball smoke is authored on one representative
adapter per browser/profile without expanding the complete adapter matrix. It
checks native capability/state and unchanged controlled feedback before disposal.
These runtime scenarios remain unverified during the user's explicit test pause.

Final selected dependency closures, bytes (shared JS counted once):

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 93136 | 28914 | 25471 | 3293 |
| Search | 7954 | 3478 | 3080 | — |
| Search highlight UI package closure | 12747 | 5431 | 4808 | 411 extra |
| Standard ready without highlight UI | 220837 | 65515 | 56161 | 12162 |
| Standard ready + highlight UI | 225817 | 67184 | 57494 | 12573 |

Core is unchanged; search grows 139 gzip bytes for observational range access.
The optional entry retains 2569 gzip bytes under 8000. Selected standard retains
12816 gzip bytes under 80000. Extra CSS is 411 raw / 162 gzip / 126 Brotli bytes;
selected profile CSS is 12573 / 4086 / 3333. Core and existing profile CSS do not
grow. Standard raw JS grows 217 bytes while compressed output varies by -51 gzip
bytes against baseline. Framework runtimes, maps and declarations are excluded.
These are selected static artifact measurements, not a claim that every optional
module combination or every browser paint implementation has been verified.

## Persistent editable mention references — 2026-11-19

Local implementation follows [persistent-mentions.md](persistent-mentions.md).
Explicit mentions({ persistent:true }) contributes the schema before initial
import and inserts a registered morfira:mention span with opaque data-mention-id,
literal @Label and a separate trailing space in one choice transaction. Default
mentions/presets retain plain-text insertion. New createMentionSchema returns a
fresh provider-independent definition; getMentions returns fresh {id,text}
references in order without running/canceling suggestion state or auto-scanning
the document on input. HTML/JSON/history/HTML clipboard share registered schema
metadata; missing-schema HTML drops identity while JSON and Markdown fail closed.

References remain editable semantic spans, not atoms. Display text can change
without changing ID, and existing formatting may split/duplicate wrappers. No
immutable label, atomic deletion/caret model or backend authorization is implied.
IDs and copied references are untrusted claims; no lookup/notification is sent.
Native input/structural semantic boundaries retain their separately scoped rules.

Core adds compatible text attribute minLength/singleLine rules, default 0/false,
with copied validated bounds and C0/DEL/U2028/U2029 rejection when enabled. IDs
require 1–256 units and singleLine true. Suggestion scanning excludes semantic/
foreign subtrees and choice rechecks generation/disposal after transaction focus.
Search now excludes semantic/foreign subtrees while advancing global text offsets,
preventing automatic replacement from rewriting references. Statistics still
counts visible labels once. Optional suggestions CSS styles the fixed marker with
four --mw-mention-* variables; core CSS and arbitrary attribute rules are unchanged.

Three subagents implemented plugin/suggestion code, representative regressions
and RU/EN docs/demo. The full demo explicitly opts in, with actual provider choice,
ID inspection and HTML/JSON round-trip controls; query inspection works read-only.
No new runtime dependencies, package, public subpath or document version.

Passed: pnpm run build (declarations and all size guards), pnpm run typecheck
(including Vue/Svelte), final pnpm exec tsc --noEmit after tooling correction,
pnpm run check:project, pnpm run check:tree-shaking, pnpm run package:check
(eight archives), pnpm run docs:build:site and git diff --check.
The first new helper-import probe counted an ignored side-effect-free bare import
in esbuild.metafile.inputs as retained code. Ownership checks now use actual
positive bytesInOutput contributions; no feature allowlist was relaxed. Dedicated
helper probes pass at 202/667 raw bytes including their probe wrappers, without
retaining the suggestion engine. Existing core/plugin/preset isolation still passes.

No local behavioral tests, installed-consumer execution or live browser checks
ran; GitHub CI was not inspected. Eight editor definitions plus two localized
demo definitions are authored: opt-in/default compatibility, insertion/history/
caret, initial HTML/JSON, copy/paste in a merged table, unsafe-looking literals,
invalid identity atomics, editable labels, snapshot isolation, semantic suggestion/
search barriers and following offsets, visible statistics, deferred readonly/IME/
disposal and reuse across editors. Focused SDK rule/type boundaries cover the
additive text constraints and legacy empty/multiline compatibility. The installed
consumer Node smoke is extended to validate stored IDs without a provider; it is
authored for later execution. Runtime outcomes remain unverified at the test pause.

Final selected dependency closures, bytes (shared JS counted once):

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 93136 | 28914 | 25471 | 3293 |
| Mentions | 12982 | 5544 | 4941 | — |
| Suggestions behavior set | 22323 | 9243 | 8161 | 1465 optional |
| Standard ready | 220620 | 65566 | 56116 | 12162 |
| Extended ready | 243185 | 72150 | 61381 | 13627 |

Compared with baseline, core grows 115 gzip JS bytes, mentions 955, search 70,
standard ready 132 and extended ready 498. Core/preset guards all pass; standard
retains 14434 gzip bytes under 80000. The soft raw core target remains exceeded.
Core/standard CSS is unchanged. Suggestions CSS grows 269 raw / 83 gzip bytes to
1465 raw / 575 gzip / 454 Brotli; extended CSS is 13627 / 4499 / 3661. Runtime
frameworks, source maps and declarations are excluded. These are build/static
measurements rather than evidence of three-browser runtime behavior.

## Independent Markdown import/export — 2026-11-19

Local implementation follows [markdown-codec.md](markdown-codec.md). New public
`@morfira-dev/wysiwyg/codecs/markdown` exports parseMarkdown and serializeMarkdown
over schema-v1 JSON. It is separate from typing shortcuts, optional editor
plugins and preset installation. Core source and persisted schema are unchanged;
there are no third-party runtime dependencies, DOM calls or network operations
in either codec. The facade and plugins package export the independently built
entry, and the behavior-only all-plugins size aggregate explicitly excludes it.

The bounded grammar covers paragraphs/ATX headings, fences, ordinary lists with
two-space nesting, explicit quotes, thematic breaks, inline marks/code, safe
links/images and simple rectangular pipe tables. Raw HTML stays text; unsafe
destinations degrade to label/alt. Export escapes literal syntax, selects safe
code fences/padding and emits explicit backslash-newline hard breaks. Balanced
labels preserve code containing a closing bracket and linked images. Unsupported
merged/nested/multiline tables, multiline headings/inline code, negative or
ten-digit ordered starts, nested actual links and unregistered semantics reject;
visual styles and documented unrepresentable empty/metadata structures are lost.
This is an explicit subset, not CommonMark/GFM conformance certification.

Limits are 1,000,000 UTF-16 source/output units, 10,000 nodes, depth 32 and
32,000,000 parser scan-work units; final core schema validation still applies.
Export preflight and output construction enforce limits without changing input.
Three subagents implemented import, export, regression definitions and bilingual
docs/demo. Review corrected code delimiter/backslash boundaries, nested label
scanning and physical-newline tracking for consecutive/trailing hard breaks.
The demo lazily loads the codec on user action, guards stale async requests and
distinguishes replacement/history clearing from insertion/history participation.

Passed: pnpm run build (all declarations and bundle guards), pnpm run typecheck
(including Vue/Svelte), pnpm run check:project, pnpm run check:tree-shaking
(each codec export and unchanged preset isolation), pnpm run package:check
(eight archives), pnpm run docs:build:site and git diff --check. An intermediate
source type check caught optional-title inference errors, corrected before build;
the new public declarations were generated before final type checking.

No local behavioral tests, installed-consumer execution or live browser checks
ran. No GitHub pipeline was inspected. Six editor definitions and two localized
demo definitions are authored, including supported round trips, literal HTML,
unsafe URLs, escaping/fences/hard breaks, linked code/images, table refusals,
source/output/node/depth limits, nonmutation and actual selection/history.
One of the six definitions authors a DOM-free Node execution once (Chromium
project only), with a fetch guard. A separate installed-tarball resolution
and Node codec smoke is authored for later consumer runs. Runtime outcomes and
broader syntax interoperability remain unverified at the user's local test pause.

Final selected dependency closures, bytes (shared JS counted once):

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Codec package chunks | 13392 | 4857 | 4440 | 0 |
| Standalone codec consumer incl. selected core validation | 29926 | 10269 | 9272 | 0 |
| Core | 92677 | 28799 | 25393 | 3293 |
| Standard ready, without codec | 220034 | 65434 | 56008 | 12162 |
| Extended ready, without codec | 241217 | 71652 | 61051 | 13358 |

Standalone codec retains 4731 gzip bytes under its 15000-byte guard. Core and
CSS are unchanged; no codec owner appears in core or preset selective-import
closures. Standard/extended raw JS is unchanged; compressed generated profiles
vary by +9/+158 gzip bytes with the new build/chunk layout. Standard retains
14566 gzip bytes under 80000. Framework runtimes, maps and declarations are
excluded. No combined every-module profile is implied by these measurements.

## Selected-link contextual actions — 2026-11-19

Local implementation extends [contextual-links.md](contextual-links.md) to
nonempty text ranges wholly inside one ordinary actual anchor. Open remains
explicit and URL-validated. Edit/Remove operate on the whole link, keeping rich
children and the selected interval/direction in one history operation. Mixed,
cross-link, image-containing selected ranges and protected/foreign target
descendants (including outside the selected substring) are refused. Core and
the persisted schema are unchanged; all controllers remain independently opt-in.

The additive LinkFormOptions.scope='anchor' is edit-only and binds a draft to the
actual range/anchor. The compatible default 'selection' retains partial-range
formatting and link creation. A shared helper uses existing caret commands inside
an outer transaction, with temporary comment boundaries removed before commit;
it avoids another focus call during final selection restoration. Review fixed
collapsed-state capture before unlink and actual native selection departure while
owned controls keep focus, retaining the WebKit lost-selection fallback.

A private per-editor UI preference registry makes the ordinary text toolbar yield
visibility/actions/Alt+F10 to a mounted link controller for supported ranges. Its
listeners and owner registration are disposed, rollback refresh is best-effort,
and no command bus, public manager or implicit installation is introduced.
Three subagents implemented UI, regression definitions and RU/EN examples/docs.

Passed: final pnpm run build (declarations and all size guards), pnpm run
typecheck (including Vue/Svelte), pnpm run check:tree-shaking, pnpm run
package:check (eight archives), pnpm run check:project, pnpm run
docs:build:site and git diff --check. Intermediate source type checking saw stale
generated LinkFormOptions declarations before build; final checking passed.
The initial selective-import check caught the link form importing a range helper
from contextual/selection. Moving that pure helper to ui/shared, preserving the
internal re-export, repaired the feature boundary; no allowlist was relaxed.
Final rebuilt artifacts and dependency checks include that repair.

No local behavioral tests, installed-consumer execution or live browser checks
ran. No GitHub CI run was inspected. Six new representative browser definitions
cover safe explicit Open, backward whole-link edits/unlink/history/actual rich
children, selected/protected boundaries, focus/API races, stale drafts,
readonly/IME and coexistence/disposal across editors. The existing two localized
demo definitions now exercise forward/backward ranges and toolbar arbitration;
one old ineligibility assertion now uses a genuinely cross-link range. Public
scope type assertions are authored. These outcomes remain unverified at runtime;
historical caret-only passes do not validate this extension.

Final selected dependency closures, bytes (shared JS counted once):

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 92677 | 28799 | 25393 | 3293 |
| Link form | 11924 | 4790 | 4272 | 1922 shared forms |
| Contextual link UI | 25482 | 10211 | 9083 | 1683 extra |
| Contextual text UI | 32408 | 12578 | 11022 | 470 extra |
| Standard ready | 220034 | 65425 | 55986 | 12162 |
| Standard + contextual link ready | 232522 | 69075 | 58948 | 13845 |

Core is unchanged. Against the task baseline, contextual-link closure grows 1683
gzip JS bytes, the form 1188, standard ready 943 and selected contextual profile
1143. The latter retains 10925 bytes under 80000 gzip JS; the optional link entry
retains 5789 under 16000. CSS is unchanged: contextual-link extra 1683 raw / 678
gzip / 548 Brotli; selected profile 13845 / 4602 / 3755. Framework runtimes,
source maps and declarations are excluded; no runtime dependencies were added.

## Bounded Office HTML import — 2026-11-19

Local implementation follows [office-paste.md](office-paste.md). The shared HTML
codec normalizes explicit inline-marked Word lists and unwraps explicitly neutral
Google Docs B artifacts. Decimal starts, adjacent list identity, bounded nesting
and numbering discontinuities have defined behavior. Unknown labels/jumps and
protected application semantics retain their content. Excel semantic HTML and
quoted TSV continue through the existing table importer; this is not an Office
file converter, stylesheet evaluator or formula engine. JSON and public APIs are
unchanged; core/plugins retain zero runtime dependencies.

Three subagents implemented the codec/specification, representative regressions
and bilingual docs/demo. Review corrected block-invalid Docs wrappers, guarded
marker descendants and replaced spread-based unwrapping with iterative moves.
The source tree is bounded before cleanup; safe reconstruction and normalized
output budgets remain authoritative. Demo controls dispatch synthetic paste and
explicitly warn that loading a sample replaces content and prior history.

Passed: pnpm run build (declarations and all bundle guards), final pnpm run
typecheck (including Vue/Svelte), pnpm run check:project, pnpm run
check:tree-shaking, pnpm run docs:build:site and git diff --check.
The first sandboxed build stopped on tsx IPC permissions and was rerun outside
the sandbox. An early type check overlapped the Angular artifact rebuild and
could not resolve that temporary output; the complete post-build check passed.
No local behavioral tests, installed-consumer execution or live browser checks
ran. No GitHub CI status was requested or inspected.

Six editor definitions and two localized demo definitions are authored. They
cover list structure/numbering, original selection and Undo/Redo, Docs formatting,
Excel HTML precedence/merged destination range, unsafe markup, pre-cleanup depth
rejection with retained redo, readonly/composition and protected semantic nodes.
All Office fixtures are hand-authored representative inputs, not real clipboard
captures. Browser outcomes and concrete Word/Excel/Google Docs versions remain
unverified; no universal application compatibility is claimed.

Final selected dependency closures, bytes (shared JS chunks counted once):

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 92677 | 28799 | 25393 | 3293 |
| Standard ready | 217071 | 64482 | 55260 | 12162 |
| Standard ready + properties/form | 242575 | 71563 | 60796 | 12162 |
| Extended ready | 238260 | 70548 | 60300 | 13358 |

Compared with the task baseline, core grows 831 gzip JS bytes, standard ready
835 and the properties profile 855. Standard ready retains 15518 gzip bytes
under its 80000-byte guard; the properties profile retains 8437. CSS is unchanged:
standard ready 12162 raw / 3924 gzip / 3207 Brotli bytes, core 3293 / 1164 / 962.
The soft 80000-byte raw core target remains exceeded; it is not the product gzip
limit. Framework runtimes, maps and declarations are excluded. These are static
build measurements, not behavioral browser evidence.

## Cell padding and border width/style — 2026-11-19

Local implementation follows [table-cell-box.md](table-cell-box.md). The existing
optional properties plugin/form adds uniform cellPadding 0–48px, cellBorderWidth
0–12px and closed-enum cellBorderStyle with independent resets, mixed state and
one combined transaction. Public TableCellBorderStyle is exported through the
plugins package and facade; the form gains three string drafts. Commands reuse
strict merged-grid authority, SDK focus/revision/readonly/IME gates and preserve
actual cells/content. No new runtime dependency, CSS or preset installation.

Core schema v1 adds only bounded TD/TH padding/border-width/border-style plus a
canonical bounded border triple needed for CSSOM serialization. It is retained
as one atomic shorthand so a CSS-invalid color cannot partially import width or
style; the existing safe color grammar does not certify recognized CSS names.
The retained style limit is enforced after all normalization, including IMG
dimension mirroring. Review caught both the prior partial-expansion risk and
normalized-attribute amplification; both were corrected before the final build.

Passed: final pnpm run build (package declarations and all budgets),
pnpm run typecheck, pnpm exec tsc --noEmit for the final test additions,
pnpm run check:project, pnpm run check:tree-shaking, pnpm run package:check
(eight archives), pnpm run docs:build:site and git diff --check.
The initial local type command hit stale-module confirmation after prior release
metadata synchronization; dependency refresh completed without a lockfile change.
An intermediate type check caught a missing facade type export, which was added
and regenerated before final checks. No local behavioral tests, installed-consumer
execution or live browser checks ran; no GitHub pipeline was inspected.

Five API definitions, two form definitions and two localized demo definitions,
public types and existing exact-state expectations are authored. They cover
merged/mixed updates, persistence/clipboard, reset/history/ownership, unsafe CSS,
and pre-render overflow for both HTML/JSON while preserving nonempty undo/redo.
These runtime outcomes remain unverified at the user's local test pause.

Final selected dependency closures, bytes (shared JS chunks counted once):

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 90267 | 27968 | 24599 | 3293 |
| Table properties | 33331 | 11940 | 10686 | — |
| Table properties form | 49409 | 17551 | 15649 | 1922 shared forms |
| Standard ready | 214665 | 63647 | 54490 | 12162 |
| Standard ready + properties/form | 240169 | 70708 | 60098 | 12162 |

Compared with the task baseline, core grows 264 gzip JS bytes, properties 273,
the form closure 524, standard ready 266 and standard properties profile 794.
The latter retains 9292 gzip bytes below the unchanged 80000 guard; headless/form
remain within 15000/20000. All CSS measurements are unchanged: standard ready
12162 raw / 3924 gzip / 3207 Brotli bytes, shared forms 1922 / 709 / 578, core
3293 / 1164 / 962. Framework runtimes, maps and types are excluded. The generated
size-report.json records every profile; static passes are not browser evidence.

## Structural row-height retention — 2026-11-18

Local implementation after 6cc8514 extends [table-row-height.md](table-row-height.md)
to preserve inline row height when the tables plugin rebuilds its grid. Column
edits/width, merge/split and target paste/cut keep the logical row-height sequence.
Row insertion/deletion splice a bounded height snapshot around the actual edited
row, including spanning origin migration. New/appended/grown rows are unset;
source clipboard heights are not applied to target rows. Rectangle copy still
omits row metadata, and row-wrapper identity/section preservation is not promised.
Only existing row height is carried, not arbitrary attributes/styles or computed
geometry. No properties-plugin dependency, core/schema/public API or CSS change.

Passed: pnpm run build (declarations and all bundle guards), pnpm run typecheck,
pnpm run check:project, pnpm run check:tree-shaking, pnpm run package:check (eight
archives), pnpm run docs:build:site and git diff --check. No local behavioral
tests, installed-consumer execution or live browser checks ran; no GitHub
pipeline was inspected. Five browser definitions cover column operations, row
insertion/Tab, deletion through rowspans, merge/split/paste/clipboard and blocked
or invalid edits, with Undo and retained content. Both existing RU/EN demo
definitions additionally exercise structural commands; their outcomes remain
unverified until explicitly executed elsewhere.

Final selected closures, bytes (shared JS chunks counted once):

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 89363 | 27704 | 24347 | 3293 |
| Table properties | 32072 | 11667 | 10438 | — |
| Table properties form | 46765 | 17027 | 15172 | 1922 shared forms |
| Standard ready | 213765 | 63381 | 54339 | 12162 |
| Standard ready + properties/form | 236609 | 69914 | 59368 | 12162 |

Standard-ready grows by 45 gzip JS bytes and the selected properties profile by
55. Core JS and every CSS profile are unchanged; standard ready and the
properties profile retain 16619/10086 bytes below their 80000-byte gzip guard.
Standard CSS is 12162 raw / 3924 gzip / 3207 Brotli bytes; shared forms remains
1922 / 709 / 578. Measurements exclude framework runtimes, source maps and types.
This supersedes the earlier recorded structural row-height limitation without
retroactively changing those historical runtime validation results.

## CI fixture correction after e3ecdce — 2026-11-18

Inspected completed GitHub run 44386207520 at e3ecdce. Build/static checks,
both documentation shards and both installed-consumer profiles passed. Remaining
failures are the resize cancellation composition scenario in all three browsers
and four focus-replacement scenarios in WebKit. Publication was skipped.

The composition fixture incorrectly expected same-value setHTML acknowledgement
to end an active composition. The existing composition contract deliberately
leaves it untouched. The scenario now verifies handles remain hidden for the same
value, then verifies a genuinely different external document ends the session.
Both assertions remain in the original browser/cancellation coverage.

WebKit blur removed the native image/cell selection before the command was
eligible, so application replacement never ran. Those four scenarios now retain
a valid original selection and use an explicit one-shot focus hook that delegates
to native focus, replaces the document synchronously and restores the focus
method in finally. Each asserts called=true along with replacement, absence of
stale edits/history and existing disposal guards. This tests focus-time reentrancy
without depending on browser blur selection retention; no assertion was dropped,
timeout raised or browser excluded.

pnpm run typecheck and git diff --check passed. No local behavioral tests ran.
Only test fixtures and this verification record changed: runtime implementation,
public API, dependency graph, CSS and measured bundle sizes are unchanged from
e3ecdce. The user explicitly requested commit/push and no observation of the next
pipeline. No follow-up outcome is claimed here.

## CI follow-up for the image/table batch — 2026-11-18

GitHub run 44382814844 at c698849 failed browser editor/docs jobs; build/static
checks and both installed-consumer profiles passed. Publication was skipped.
Logs and retained traces distinguish actual image UI focus/selection issues from
incorrect test assumptions: unsupported TABLE dir instead of supported TD dir,
stale total button/example counts, selection APIs refocusing the editor before
a focus hook was registered, API replacement notifications counted as user edits,
and a Firefox drag leaving the viewport. No matrix, assertion intent or timeout
was removed to hide these failures.

Corrections stage an owned image range before focus with post-focus revision and
identity checks, retain cached image selection only while an actual handle owns
focus and native selection is outside/empty, and require actual keyboard focus.
A different native range within the editor still invalidates the target.
Fixtures explicitly blur after setting native selection so focus races actually
execute. Tests identify intended controls/standalone cleanup examples and keep
extreme captured pointer motion within the viewport; cancellation checks count
user edits separately from externally requested API notifications.

Local package build/declarations/all budgets, type checks, project contracts,
tree-shaking and diff whitespace pass. No local behavioral tests ran. Current
measurements (raw/gzip/Brotli JS bytes): core 89363/27704/24347 unchanged,
standard ready 213569/63336/54186, contextual image 43227/15535/13825,
image resize UI 29511/11069/9882. CSS is unchanged. Remote verification of the
correction must be reported from the actual follow-up workflow, not inferred
from these static passes.

## Minimum table row height — 2026-11-18

Local implementation after d28a78a follows
[table-row-height.md](table-row-height.md). The opt-in properties patch accepts
rowMinHeight as a canonical integer 1–1000px string or false; state reports the
selected actual rows' inline heights or mixed. Native TR height is a minimum,
not clipping or an exact rendered-height promise. The authoritative rectangle
includes full rowspans and applies once per actual row, preserving row/cell/child
identity, existing caption/headers and native/logical selection. Full patch
validation and SDK focus/revision/readonly/IME gates are reused.

The existing form adds a localized text draft with mixed/reset/dirty-only Apply.
Main/playground examples explain the merged-row scope and native minimum sizing.
No codec, schema, CSS, new runtime dependency or preset-installation change.
The existing structural operations rebuild row wrappers and discard their height;
cell-rectangle clipboard also omits it. Those explicit limits remain future work.

Passed: `pnpm run build` (declarations and all bundle guards),
`pnpm run typecheck`, `pnpm run check:project`,
`pnpm run check:tree-shaking`, `pnpm run package:check` (eight archives),
`pnpm run docs:build:site`, and `git diff --check`.
No local behavioral tests, installed-consumer execution or live browser checks
ran, as requested. Five new API definitions, two form definitions and two RU/EN
demo definitions plus public type assertions are authored; existing exact-state
expectations/types include the new field. Native geometry, history, lifecycle and
browser outcomes remain unverified across all three browsers.

Final selected closures, bytes (shared JS chunks counted once):

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 89363 | 27704 | 24347 | 3293 |
| Table properties | 31877 | 11614 | 10385 | — |
| Table properties form | 46422 | 16935 | 15069 | 1922 shared forms |
| Standard ready | 213221 | 63256 | 54228 | 12162 |
| Standard ready + properties/form | 236062 | 69764 | 59289 | 12162 |

Properties grows by 209 gzip JS bytes, its form by 271 and the selected properties
profile by 255. Core JS/CSS, standard-ready JS and all CSS measurements are
unchanged. The properties profile keeps 10236 bytes below the 80000 gzip JS guard;
headless/form guards stay 15000/20000. Standard-ready CSS remains
12162 raw / 3924 gzip / 3207 Brotli bytes, shared forms 1922 / 709 / 578 and table
CSS 2055 / 783 / 622. Full measurements are in size-report.json, excluding
framework runtimes, declarations and source maps. Static passes are not runtime
correctness evidence.

## Table headers and caption — 2026-11-18

Local implementation after 5906743 follows
[table-headers-caption.md](table-headers-caption.md). The opt-in table-properties
patch/state adds the first logical header row/column and literal caption. The
existing form adds localized selects and a multiline caption textarea; public
string drafts include three new fields. Dirty-only application and existing
target/focus/lifecycle gates are preserved. Caption appearance has scoped
--mw-table-caption-* variables. Core schema and runtime dependencies are unchanged.

Header writes plan all crossing-span refusals before changing any styles/content.
TD/TH conversion moves actual child nodes, preserves spans/attributes and restores
native endpoints/direction and the private selected rectangle to surviving/new
wrappers. Unchanged wrappers and table/rows/caption children remain actual nodes;
retagged cell wrapper identity necessarily changes. Equal caption text preserves
rich children; changed caption text uses textContent. Unsupported crossing merges
and header axes without a following body row/column reject atomically.

Passed: final `pnpm run build` with declarations/all bundle guards,
`pnpm run typecheck`, `pnpm run check:project`,
`pnpm run check:tree-shaking`, `pnpm run package:check` (eight archives),
`pnpm run docs:build:site`, and `git diff --check`.
The final build includes the textarea correction preserving multiline drafts.
No local behavioral tests, installed-consumer execution or live browser checks
ran at the user's request. Six API definitions, two form definitions and two
RU/EN demo definitions, public types and updated existing exact-state expectations
are authored. Runtime outcomes across all browsers/adapters remain unverified.

Final measured selected closures, bytes (shared JS chunks counted once):

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 89363 | 27704 | 24347 | 3293 |
| Table properties | 31218 | 11405 | 10223 | — |
| Table properties form | 45490 | 16664 | 14826 | 1922 shared forms |
| Standard ready | 213221 | 63256 | 54228 | 12162 |
| Standard ready + properties/form | 235124 | 69509 | 59103 | 12162 |

Core JS/CSS and standard-ready JS are unchanged. Properties grows by 1158 gzip
JS bytes, its form closure by 1415, and selected standard properties profile by
1320. The selected properties profile keeps 10491 bytes below its 80000 gzip JS
guard; headless/form guards remain 15000/20000 gzip bytes. Table CSS measures
2055 raw / 783 gzip / 622 Brotli bytes (+242 raw, +67 gzip). Standard-ready CSS
is 12162 / 3924 / 3207. Shared forms CSS remains 1922 / 709 / 578. Other selected
CSS and JS measurements are in size-report.json; framework runtimes, declarations
and source maps are excluded. Static passes do not certify browser correctness.

## Image upload feedback — 2026-11-18

Local implementation after d666f51 follows
[image-upload-feedback.md](image-upload-feedback.md). The application-owned
transport receives a scoped reportProgress callback; caller options can observe
validated immutable byte snapshots. The all-mode image form provides native
determinate/indeterminate progress, generic localized errors and explicit retry
at the original insertion range. Retry authority and retained File references
are invalidated by cancellation, document changes, readonly, IME and disposal.
Core completion checks ownership again after focus, and a reentrant abort
listener cannot overwrite a newer upload. No runtime dependencies/schema changes.

Passed: final `pnpm run build` with declarations and all size budgets,
`pnpm run typecheck`, `pnpm run check:project`,
`pnpm run check:tree-shaking`, `pnpm run package:check` (eight archives),
`pnpm run docs:build:site`, and `git diff --check`.
The first build exceeded the unchanged 16000 gzip-byte contextual-image guard.
Separating the shared form constructor from the full-form upload factory removed
upload UI from the contextual edit-only graph; the final build and an explicit
source-ownership tree-shaking guard verify that boundary. No budget was raised.

No local behavioral tests, installed-consumer execution or live browser checks
ran, as requested. Seven new API definitions, five form definitions and two
localized demo definitions plus public type assertions are authored. Their
browser outcomes, including races, native progress/retry controls and one-step
history, remain unverified. The demo simulates progress and fail-once/retry
locally without reading or sending the chosen file.

Final measured selected closures (bytes; shared chunks counted once):

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 89363 | 27704 | 24347 | 3293 |
| Images | 13225 | 4535 | 4052 | — |
| Full image form | 33392 | 11873 | 10623 | 1922 shared forms |
| Contextual image | 42883 | 15453 | 13746 | 1662 + 1922 shared forms |
| Standard ready | 213221 | 63256 | 54228 | 11920 |
| Standard ready + contextual image | 224752 | 66577 | 56772 | 13582 |
| Standard ready + resize handles | 227282 | 67604 | 57690 | 13883 |

Core JS/CSS is unchanged; images grows by 278 gzip JS bytes, full image form
by 1649, contextual image by 196, standard ready by 1034. Standard ready keeps
16744 gzip JS bytes below the 80000-byte guard. Shared forms CSS measures
1922 raw / 709 gzip / 578 Brotli bytes; standard ready CSS is
11920 / 3857 / 3128. All raw/gzip/Brotli CSS profiles are in size-report.json.
Framework runtimes, declarations and source maps are excluded. Passing static
and size guards is not runtime behavior evidence.

## Image alignment — 2026-11-18

Local implementation after 5c0749b follows [image-alignment.md](image-alignment.md).
It adds left/center/right/reset commands, bounded IMG display/margin persistence
in the plugin-independent HTML/JSON codec and immediate localized controls in
the reusable image form (including contextual edit mode). Actual image, rich
caption, dimensions and container structures are retained. Public form draft
shape, runtime dependencies and preset installation choices are unchanged.

Passed: `pnpm run build` (including declarations and all bundle budgets),
`pnpm run typecheck`, `pnpm run check:project`,
`pnpm run check:tree-shaking`, `pnpm run package:check` (eight archives),
`pnpm run docs:build:site` and `git diff --check`.
The sandbox initially blocked tsx IPC; the same build completed with the required
permission. No behavioral tests or live browser checks ran, as requested.
Six new editor definitions, three form definitions, two RU/EN demo definitions,
public type assertions and an installed-consumer alignment/Undo definition are
authored; their runtime outcomes remain unverified across all browsers/adapters.

Measured selected dependency closures from this build (bytes, shared JS chunks
counted once; framework runtimes excluded):

| Entry/profile | Minified JS | gzip JS | Brotli JS | Minified CSS |
| --- | ---: | ---: | ---: | ---: |
| Core | 89363 | 27704 | 24347 | 3293 |
| Images | 12357 | 4257 | 3802 | — |
| Image form | 29636 | 10224 | 9158 | 1787 shared forms |
| Contextual image | 42131 | 15257 | 13566 | 1662 + 1787 shared forms |
| Standard ready | 209800 | 62222 | 53213 | 11785 |
| Standard ready + resize handles | 223843 | 66414 | 56766 | 13748 |

Core grows by 14 gzip bytes; images by 398; standard ready by 1017.
Standard ready retains 17778 gzip bytes below its 80000-byte guard.
Shared forms CSS is 1787 raw / 682 gzip / 559 Brotli bytes; core CSS is
3293 / 1164 / 962. Profile CSS is measured separately in size-report.json:
standard ready 11785 / 3830 / 3109, ready + handles 13748 / 4520 / 3663.
These are build measurements, not browser correctness evidence.

## Image resize handles — 2026-11-18

Local implementation after 54163c9 follows [image-resize-handles.md](image-resize-handles.md). The independent `/ui/image-resize` and explicit CSS provide four pointer-captured corner controls, fixed-ratio external preview, one proportional update at pointerup, keyboard sizing and cancellation/identity/revision/focus/lifecycle guards. Core/schema/preset defaults and runtime dependencies stay unchanged. The full demo has an owned viewport-layer toggle and RU/EN instructions; package exports, installed-consumer definitions and selected-profile measurement include the new entry.

Final build/declarations/budgets, TS/Svelte/Vue, selective imports/tree-shaking, eight package archive/export guards and the RU/EN site build passed. The project source-contract guard passed during implementation. **No browser or other behavioral tests ran**, including eleven new editor definitions, two localized demo definitions and extended installed-consumer sequences; no manual browser/device checks or push/CI/publication occurred. Keep these unexecuted definitions separate from previous stage passes.

The new closure is 10245 gzip JS bytes, plus 1963 raw/690 gzip/554 Brotli CSS bytes. Standard ready+handles is 65518 gzip JS/13467 raw CSS; default standard-ready stays 61205 gzip JS/11504 raw CSS. Core remains 27690 gzip JS bytes. The largest standard variant is 66277 gzip JS bytes under 80000; all build guards passed. Separate raw/Brotli/selected-profile figures and limitations are recorded in the feature spec and size-report.json.

## Proportional image dimensions — 2026-11-18

Local implementation after f802a83 follows [image-resize.md](image-resize.md): one-axis `ImageResize`/`resize`, fixed-ratio width/height drafts in both image-form modes, opt-in default-off checkbox and constructor option, atomic existing update/history, stale ownership/readonly/composition guards, and RU/EN live-demo instructions. Pointer handles/cropping remain future work. No new dependencies or CSS were added; the unchanged-source `src` guard avoids re-requesting an image solely for metadata/size updates.

Final package/declaration/budget build, TS/Svelte/Vue type checking and `docs:build:site` passed. The source-contract guard passed during implementation. These are non-test checks: **no browser, docs, release or installed-consumer tests ran**, and no manual browser verification was performed, as requested. Eight command tests, six form tests and two localized demo tests are authored for the existing browser matrix; installed-consumer flows now exercise the checkbox and public resize command without workspace aliases. Actual runtime correctness remains unverified until these run.

The measured image entry is 3859 gzip JS bytes; form closure 9274, contextual image closure 13876, core unchanged at 27690. Standard ready is 61205 gzip JS/11504 minified CSS bytes; standard contextual-image ready is 64478 gzip JS/13166 minified CSS bytes. The largest standard JS profile is 66279 gzip bytes under its 80000 budget. Separate raw/gzip/Brotli/CSS figures are in image-resize.md and generated size-report.json. All existing build budgets passed. This stage is committed locally only; no push, CI run or npm publication is authorized.

## Table/cell properties and revised standard budget — 2026-11-18

Implementation working tree after 5472626, under [table-properties.md](table-properties.md). Explicit `/plugins/table-properties` and `/ui/table-properties` add atomic width/physical placement and selected-cell background/border/vertical-alignment changes. Presets/default UI do not import these modules. Core adds only TABLE 0px/auto margins and TD/TH top/middle/bottom style persistence; schema version 1, no runtime dependencies or external resources. Existing context UI reuses feature-owned shared table-range predicates without public path changes. The shared form selection helper adds an optional internal post-focus acceptance guard; omitted guards preserve existing form behavior.

The user explicitly raised the standard guard from 65000 to **80000 gzip JS bytes** on 2026-11-18. AGENTS, skill, size script, active specifications and RU/EN docs agree; historical 65000 results remain historical. Extended/core/optional/adapter/CSS limits and compression settings are unchanged. This is product reserve for useful functionality and maintainability, not an optimization result or permission to add unnecessary dependencies. The newly introduced form's own guard is 20000 gzip bytes for its complete shipped closure (shared table/query/property code included); headless properties is 15000. The first unmeasured 15000 form draft guard caught a 15006-byte closure, while the selected-profile increment was about 4750 bytes; the revised guard avoids byte-chasing against that draft. Final measurements are below.

| Validation | Actual result |
| --- | --- |
| Final static chain | Passed project rules, consumer-toolchain tests, package/declaration builds, archive exports, selective-import ownership, sizes and TS/Svelte/Vue diagnostics. The aggregate check repeats this chain before its browser stage |
| Aggregate final `pnpm run check` | **3864/3864 passed**, 1288 cases × Chromium/Firefox/WebKit, **23.9 minutes**, two workers, fresh task-owned server 5186, exit 0; final static chain included |
| New plugin/codec focused coverage | 36/36 headless executions passed in the initial three-browser run; UI corrections followed as recorded below |
| Final UI WebKit regression | 7/7 passed, 5.6s, including direct DOM focus retarget, API replacement after composition, independent editor destruction and pointer Apply |
| New built-site examples | 2/2 passed, 4.6s; Russian 390px merged rectangle/atomic patch/Undo and English mixed colors/dirty width/Enter/readonly |
| Entire final built-site suite | **183/183 passed**, **2.7 minutes**, final built RU/EN site on task-owned preview 4175, exit 0 |
| Installed tarball consumers | 15/15 default plus 3/3 Angular 22 passed in all three engines; Angular 22 used Node 24.16.0. Existing adapter scenarios now include actual form Apply, table/cell styles, one controlled change and independent Undo |

The initial focused run had 36 passed / 21 UI failures; a too-early native-range check prevented restoring the saved cell Range. The revised run had 52 passed / 5 WebKit failures. Final corrections use a post-focus/pre-restore target guard and retain field focus on pointer Apply in WebKit, while checking actual cells/revision/readonly/IME again before commands. Review also found a mixed-select reset ambiguity and an API-replacement composition tail; both have regressions within the existing seven UI cases. A second-editor fixture now explicitly uses English instead of relying on the default Russian locale. No timeout or assertion was weakened and no unique test was removed.

The first new RU site case exposed implicit-label lookup including SELECT option text; native controls now have explicit localized aria-labels. A debug-only runtime build had removed declarations before the first consumer attempt; the full build restored them. All 125 runtime/CSS outputs were SHA-256 identical before and after declaration restoration and again after the final aggregate check, so the tested site and consumers use the same final runtime. A later consumer fixture scrolled to the new form and left the editor outside the viewport before an existing contextual-toolbar assertion; scrolling the editor back into view preserves the intended assertion. Passing consumer results above are after these corrections.

Current decimal bytes, shared JS once per selected profile, frameworks/maps/declarations excluded. Independent entry closures share existing table code and must not be added arithmetically to profiles. The form uses existing forms.css, with no new stylesheet:

| Selection | JS minified | JS gzip | JS Brotli | Selected CSS minified |
| --- | ---: | ---: | ---: | ---: |
| Core | 89310 | 27690 | 24363 | 3293 |
| Table properties entry | 28122 | 10247 | 9164 | 0 |
| Properties form closure | 41288 | 15249 | 13563 | 0 |
| Standard ready | 200795 | 59617 | 51103 | 11504 |
| Standard properties ready | 218514 | 64592 | 55079 | 11504 |
| Largest measured standard | 216970 | 64696 | 54947 | 11974 |
| Extended properties ready | 239701 | 70754 | 60164 | 12700 |

Standard properties ready adds 4975 gzip JS bytes to standard ready. The largest measured standard profile has 15304 bytes below its new 80000 guard. Core adds 162 minified / 53 gzip / 82 Brotli bytes relative to 5472626, but remains above its separate 80000-byte raw soft target. No new runtime-performance benchmark, full accessibility/device IME/system clipboard certification, Office fidelity, header/caption commands or table-metadata rectangle clipboard preservation is claimed. This record describes the locally validated editor implementation before its commit. No push, manual package publication or documentation deployment was performed. The previous push's Release run 44120782836 is independently verified successful; that is not CI evidence for this unpushed code.

## Optional table picker and raster input — 2026-11-17

Working tree after 99b3de6. Contracts: [table-picker.md](table-picker.md), [image-input.md](image-input.md). Both modules are explicit imports, outside preset defaults; standard UI retains only a type-only factory contract and optional integration glue. Existing numeric dimensions remain 1–100. Core source and runtime dependencies are unchanged. Before committing, main includes 855fd84, the preceding release metadata synchronization (package versions/internal dependency ranges and pnpm-lock.yaml only). The implementation checks below were run before that metadata-only fast-forward; no editing source changed during integration. No manual package publication or documentation deployment was performed.

| Check | Actual result |
| --- | --- |
| Static chain | Passed: project rules, three consumer-toolchain tests, package/declaration builds, archive exports, selective imports, gzip/CSS budgets, TypeScript/Svelte/Vue diagnostics. Final build, types and selective-import checks repeated after empty-block hardening, all exit 0 |
| Complete editor suite before the final optional empty-block correction | **3804/3804 passed**, 1268 cases × Chromium/Firefox/WebKit, **17.6 minutes**, four workers, fresh task-owned server on 5185, exit 0 |
| Final affected browser suite | **123/123 passed**, images, image-input and table-picker in all three engines, **1.2 minutes**, two workers, rebuilt packages and a fresh task-owned server, exit 0 |
| Site build and existing live examples | Initial whole-site run: **177 passed / 4 new cases failed**, **2.4 minutes**. The four failures were investigated rather than counted as passing |
| Final new RU/EN examples | **4/4 passed**, **5.7 seconds**, after loading the intended sample and fixing the empty-editor boundary; the RU picker case runs at 390px and checks page overflow; final site-only build passed in **15.41s**. This is staged coverage of 181 scenarios, not one all-green full-site run on the final build |
| Installed tarball consumers | **15/15 default + 3/3 Angular 22 passed**, all three engines, final built packages and new public JS/CSS exports; Angular 22 used Node 24.16.0. Existing five-adapter scenarios now also exercise picker insertion and file paste with controlled updates and one-step Undo |

The complete suite predates a narrow change confined to the opt-in image-input target resolver. It normalizes a collapsed surface boundary only when the document contains exactly one empty ordinary P/H with empty text or attribute-free HTML BR placeholders. Native browser clicks in the empty editor produced DIV/0 boundaries; this was a real acceptance gap, not merely a fixture issue. Nonempty/multiple blocks and protected placeholders remain refused. Final affected regressions cover paste, fresh-point drop, one-step Undo and these refusal cases. No second complete-suite pass is claimed after this correction; core, default preset code, standard UI and existing images code were unchanged by it.

Earlier focused runs found a real panel-focus bug resetting the roving picker to 1×1, Firefox synthetic ClipboardEvent fixtures not delivering clipboardData, and focus fixtures relying on unfocused selection retention. The panel now respects negative tabindex; fixtures explicitly deliver clipboard data and test actual fired focus callbacks through drop, while a separate test uses the native pointer API. Initial focused outcomes were 42 passed / 15 failed and then 54 passed / 3 focus-fixture failures. Diagnostic retries and corrections are retained separately from the final passing results. New docs fixtures also initially selected a sample without clicking Load sample. The final new examples use the public controls and target the paragraph.

Security review closed selected foreign SVG/MathML descendants with HTML parent endpoints, contained sync/async error-presentation failures, validated options and rechecked actual target/revision/editability after focus. Both images and image-input ignore compositionstart while already read-only, preserving resumption after returning to editable state. No upload transport, file decoding or backend security claim was added. The demo returns /logo.svg without sending or storing selected files.

Current generated decimal bytes; shared JS counted once per profile, framework runtimes/maps/declarations excluded. Entry closures exclude external core and may share existing image/UI logic; do not add them to a ready profile arithmetically.

| Selection | JS raw | JS gzip | JS Brotli | CSS raw |
| --- | ---: | ---: | ---: | ---: |
| Core | 89148 | 27637 | 24281 | 3293 |
| Picker entry | 3969 | 1946 | 1676 | 779 |
| Image-input entry including its images closure | 12854 | 4981 | 4402 | 0 |
| Standard ready | 200622 | 59544 | 51044 | 11504 |
| Standard with explicit picker | 203921 | 60595 | 51783 | 12283 |
| Standard with explicit image input | 205119 | 61063 | 52136 | 11504 |
| Standard with both new modules | 208317 | 62053 | 52846 | 12283 |
| Largest existing standard selection | 216797 | 64602 | 54882 | 11974 |

Picker CSS is 779 raw / 418 gzip / 327 Brotli bytes; selected standard-with-both CSS is 12283 / 4165 / 3365. All unchanged product/profile guards pass. The largest measured standard selection has only 398 gzip bytes of headroom; this is not a claim that every arbitrary combination of optional plugins fits 65000 bytes. Core remains 9148 raw bytes above the 80000-byte soft target, while passing the user-directed gzip guard. No full accessibility, real OS clipboard/device or mobile IME certification is established by simulated events/browser tests. Local browser-heavy jobs were sequential; the existing user-owned server on 5173 was preserved.

## Current behavior-preserving bundle slice — 2026-11-16

Baseline: 691f32f. Contract: bundle-optimization.md. The selected factories, plugin/default capabilities, public API, schema, labels, DOM hierarchy, errors and budgets are unchanged. Reused exact validated multi-block composition, source-inline predicates, native form construction and listener/disposer plumbing; factored table-axis mechanics while retaining per-operation grid rebuilds; removed unreachable internal codec fallbacks and unread ownEmpty state. No runtime/dev dependency, minifier setting, charset, compression policy or feature/test removal is retained.

The largest standard closure decreased from **220993 / 64999 / 55110** to **216326 / 64482 / 54754** raw/gzip/Brotli JS bytes: **4667 raw / 517 gzip / 356 Brotli bytes saved**, with **518 bytes** below the unchanged 65000 gzip guard. Standard ready is **59394 gzip bytes**, down **535**. Core is **27637 gzip bytes**, down **159**; its raw size remains **9148 bytes above** the 80000-byte soft target. The initial aim of 2000 bytes reserve was **not reached**; this is a modest safe structural reduction, not a larger reserve claim.

| Check | Actual result |
| --- | --- |
| Structural-build and final static chains | Passed, including package/declaration/type/tree-shaking/size checks; final chain repeated after metadata integration |
| Release-metadata integration | Fast-forwarded 1e5bb01 (only plugin/facade versions and lock metadata); offline frozen install passed. All **113 runtime/style outputs are SHA-256-identical** before/after rebuild |
| Final complete check | **3747/3747 passed**, 1249 cases × Chromium/Firefox/WebKit, 17.2 minutes, two workers, fresh task-owned server, exit 0 |
| Built RU/EN site and full live-example suite | Initial run: **159 passed / 18 failed**, 2.6h across the prolonged pause; unchanged `--last-failed` repeat: **18/18 passed**, 14.6s, exit 0. All 177 scenarios covered in stages; no single all-green site-suite run is claimed |
| Installed tarball consumers (default + Angular 22) | **15/15 default + 3/3 Angular 22 passed**, all three engines, final version metadata; Angular 22 used Node 24.16.0 |
| Final site/verification-text refresh | Site-only build passed in **6.19s** before the site tests, with current size/full-check/consumer status. Final verification-record update changes only this project specification |

The site process completed after the user interruption/prolonged pause, reporting timeouts, closed pages and a few unmet assertions. All 18 failed scenarios then passed on the same built site and unchanged code/default timeouts. Preserve the initial failed run separately from the successful repeat; this is staged site coverage rather than a new complete all-green site run.

All existing editor/docs tests remain unchanged. The complete existing browser suite includes the affected formatting/schema/security, multi-block/list/quote/caret/history, merged-table/clipboard and UI/lifecycle regressions rather than adding implementation-mirroring tests or repeating a focused matrix without a new failure. Local browser-heavy jobs are sequential for this slice; no package builds run under active editor tests. No new runtime-performance benchmark or GitHub runner timing is claimed.

Generated decimal bytes, shared JS once per selected graph; framework runtimes/maps/declarations/fonts excluded. CSS is separate and unchanged:

| Selection | JS raw | JS gzip | JS Brotli | CSS raw | CSS gzip | CSS Brotli |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Core | 89148 | 27637 | 24281 | 3293 | 1164 | 962 |
| Standard ready | 200151 | 59394 | 50946 | 11504 | 3747 | 3038 |
| Largest standard selection | 216326 | 64482 | 54754 | 11974 | 4019 | 3260 |
| Standard table-context ready | 210933 | 62866 | 53729 | 12787 | 4322 | 3500 |
| Extended ready | 221339 | 65528 | 56052 | 12700 | 4239 | 3414 |

Rejected diagnostics are retained separately under ignored artifacts/bundle-optimization. UTF-8 emission gave only about 189 bytes in a diagnostic and was not adopted. Terser 5.51.2 per-module minification increased the unchanged consumer profile: 65294/65572/65704 gzip bytes for 1/2/3 passes against the structural checkpoint 64527. Core-only and plugin-only variants also regressed. Its temporary dev dependency was removed; package.json and pnpm-lock.yaml are unchanged. Private-field shortening gave only 122 additional gzip bytes for audited long names and 251 for a broader unapproved estimate; no field renaming, source-prefix policy or mangle configuration was adopted. Tests, validation and diagnostic strings were not traded for bytes.

The latest user instruction authorizes committing and pushing this completed slice, followed by stopping until explicitly resumed. Documentation hosting remains local-only; no manual npm publication/deployment is part of this work.

## Previous contextual tables stage

## Current contextual table structure — 2026-11-15–16

The explicit `/ui/contextual-table` entry implements contextual-tables.md with eight localized row/column/merge/split controls over existing logical-grid commands. It preserves native Ranges, actual cell identity, one-command history, focus-time target revalidation and per-editor cleanup. `getTableSelection` is a separate selective query; the table factory retains only its private state reader, typed notification token and owned external-host registration. Presets/core do not install the UI. No runtime dependencies, persisted schema change, image clones or new editing engine were added.

| Check | Actual result |
| --- | --- |
| Affected state/UI/editor/native/composition tables | **162/162 passed**, Chromium/Firefox/WebKit, 46.2s |
| Complete bilingual built-site suite | **177/177 passed**, exit 0, 6.2 minutes under concurrent local load |
| Actual installed tarball consumers | **15/15 default + 3/3 Angular 22 passed**, all three engines; Angular 22 used Node 24.16.0 |
| Builds/declarations/packages/types/tree-shaking/size guards | Passed; also completed in the full-check static chain |
| Complete `pnpm run check --workers=4` | **Exit 1: 3745 passed / 2 Firefox Angular timeouts**, 31.4 minutes; all 1249 cases × three engines executed |
| Separate Angular regression confirmation | **18/18 passed**, all three engines, 22.4s, unchanged source and default timeouts |
| Final site after verification-text update | Site-only build passed (6.90s), RU/EN live examples **2/2 passed** (4.7s); existing user preview on port 4173 returns HTTP 200 |

The initial affected run had 153 passes/9 failures in three new fixture groups: detached Range reuse after core composition cancellation; treating another editor's own native invalidation as a leaked explicit selection intent; and focus-race setup retaining a conflicting private region or failing before a successful WebKit callback. Fixtures now capture live nodes and deliberate logical selection and assert the callback actually ran. Read-only/API/IME focus guards were retained. Independent review found a real multi-Range UI ambiguity; the UI now requires exactly one native Range and retains a Firefox regression inside its existing boundary case. The corrected affected run passed all 162. The first built-site run passed 176/177; its old clipboard button locator incorrectly scoped an existing control to `.lab-tables` instead of `.lab-data-grid`. Only that locator was corrected before the complete 177/177 rerun.

The complete local run had two 30-second timeouts in the unchanged Firefox Angular form/model fixtures while independent browser-heavy docs/consumer jobs overlapped. The other 3745 executions passed. The complete Angular suite then passed 18/18 on a fresh server with two workers after that load ended, without runtime, assertion or timeout changes. Together these cover all 3747 executions, but this is **not** a single all-green complete check. Preserve that distinction; laptop timings are not GitHub CI timings. Future complete local editor/docs/consumer browser-heavy runs should be sequential on this machine. The site had already completed 177/177 before an attempted stop reached its exited process; it was not interrupted.

Generated decimal bytes on the final frozen runtime, shared code once per selected graph; framework runtimes, maps, declarations and fonts excluded:

| Selection | JS raw | JS gzip | JS Brotli | CSS raw | CSS gzip | CSS Brotli |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Core | 90311 | 27796 | 24380 | 3293 | 1164 | 962 |
| Contextual table entry (table/selection closure) | 34165 | 12951 | 11612 | 1283 | 575 | 462 |
| Standard ready | 204757 | 59929 | 51254 | 11504 | 3747 | 3038 |
| Standard + contextual table ready | 215545 | 63372 | 54003 | 12787 | 4322 | 3500 |

The standalone CSS column is only the additional stylesheet; the selected ready profile includes required core/table/forms/editor/new UI styles once. The contextual table profile adds **3443 gzip JS bytes** over standard ready and remains within 65000 gzip JS / 20000 raw CSS. Standalone entry limits are 16000 gzip JS / 3000 raw CSS. An earlier attached query design exceeded the unchanged most-selected standard guard by about 400 gzip bytes; the selective helper corrected it without changing limits. The current standard+fonts+list-properties+direction+text-context profile is **64999 gzip JS bytes**, only **1 byte** below 65000; optimize its closure before further growth, rather than treating this as useful reserve. Core is unchanged and still **10311 raw JS bytes above** its 80000-byte soft optimization target.

The first UI profile deliberately excludes incomplete/nested/protected tables, cross-cell native text ranges and ambiguous multiple native ranges. Cell/table properties, header/caption UI, resize and clipboard controls remain separate capabilities; existing APIs are unchanged. These checks do not certify arbitrary Office imports, OS/mobile IME, all accessibility/device behavior, every optional-UI combination or security. GitHub CI results must be recorded from the actual pushed revision, not inferred from local timings. The documentation site remains local-only.

## Previous contextual image properties stage

## Current image properties and edit-only form — 2026-11-15

The independent `/ui/contextual-image` entry follows contextual-images.md and reuses ImageFormMode='edit' under ui-forms.md. It accepts exact native IMG selection (inline or simple figure), renders text-only alt/dimensions, provides Properties/Remove and preserves native zero-text node Ranges, identity, caption ownership and normal command history. No preset/core installation, thumbnail request, new dependency or schema/node-view model. Whole-figure/caption-caret selection and resize/crop remain excluded.

| Check | Actual result |
| --- | --- |
| Affected image context/edit-mode/legacy image form/contextual links | **102/102 passed** across Chromium/Firefox/WebKit, 34.5s |
| Bilingual built site | Complete **175/175 passed**, including both new live examples and existing image/form-guide scenarios |
| Actual installed tarball consumers | **15/15 default + 3/3 Angular 22 passed**, all three engines; Angular 22 used Node 24.16.0 |
| Builds/types/packages/selective imports/size guards | Passed; final static chain also ran as part of the complete check |
| Final site after verification-text refresh | Site-only build passed (6.33s), both RU/EN live scenarios **2/2 passed** (4.8s), existing user preview preserved on port 4173 |
| Complete `pnpm run check --workers=6` | **Passed, exit 0: 3705/3705 = 1235 per Chromium/Firefox/WebKit**, final frozen runtime and fresh Vite server |

The full local Playwright phase took 30.0 minutes with six workers, partly overlapping independent docs builds/tests. This laptop observation is not a new GitHub CI measurement; no push or remote run was made for this slice. Existing CI shard/profile requirements and budgets are unchanged.

Review fixed protected semantic/foreign caption ownership in the standalone edit form and the contextual figure gate, and Escape now cancels opening before its first RAF. Tests retain those risks. Initial focused failures also exposed fixture mistakes: text offset zero landed inside a caption for upload, repeat programmatic same-node selection did not constitute explicit reopening, and focus-time destruction needed to await actual focus. These fixtures now exercise native paragraph Range / explicit Alt+F10 / confirmed focus. The initial docs run passed 172/175; its three failures were ambiguous example naming and a stronger-than-contract read-only visibility expectation, corrected before the complete 175/175 rerun. No core SDK workaround, retry/skip or budget increase was added.

Generated decimal bytes, shared chunks once per selected graph; framework runtimes, fonts, maps and declarations excluded:

| Selection | JS raw | JS gzip | JS Brotli | CSS raw | CSS gzip | CSS Brotli |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Contextual image entry (image/form closure) | 33595 | 11985 | 10634 | 1662 | 676 | 545 |
| Standard ready | 203648 | 59523 | 50932 | 11504 | 3747 | 3038 |
| Standard + contextual image ready | 215194 | 62791 | 53535 | 13166 | 4423 | 3583 |

The standalone CSS column is only the new stylesheet; ready profiles include required core/table/forms/editor/image-context styles once. The edit-mode implementation is retained by the existing all-mode factory too; it is not a runtime-flag tree-shaking claim. Core remains **90311 / 27796 / 24380** raw/gzip/Brotli JS bytes, unchanged and above the 80000 raw soft target. The existing most-selected standard utility/text-context profile is **64618 gzip JS bytes**, still within 65000. New entry guards are 16000 gzip JS / 3000 raw CSS, selected standard remains 65000 gzip JS / 20000 raw CSS. No unmeasured all-optional-UI combination or universal browser/device/security certification is claimed. This work is local only, with no push/publication.

## Previous caret-link stage

## Current caret-link UI — 2026-11-15

The independent `/ui/contextual-link` module implements `contextual-links.md`: caret-only URL preview, explicit safe native Open, existing link-form editing and whole-anchor removal, exact caret/history, localized controls, clipped viewport placement and per-instance cleanup. Presets/core do not install it implicitly. Expanded-range link menus and image/table contexts remain future work.

| Final local check | Actual result |
| --- | --- |
| Affected contextual links/text toolbar/link form | **78/78 passed**, Chromium/Firefox/WebKit, 24.6s |
| RU/EN site from built artifacts | `docs:build:site` passed; complete docs suite **173/173 passed** |
| Actual installed tarball consumers | **15/15 default + 3/3 Angular 22 passed**, all three engines; Angular 22 used Node 24.16.0 |
| Package/type/import/size validation | Final full check static chain passed; integrated main also passed docs:build, package:check, check:tree-shaking and typecheck with current package versions |
| Final integrated-main live examples | **2/2 passed**, RU narrow homepage / EN dark playground; site rebuilt in 6.07s after verification-text refresh |
| SDK/Web Component fresh-server diagnostic | **57/57 passed** after stopping the task-owned server that had survived artifact rebuilds |
| Complete final `pnpm run check` | **Passed, exit 0: 3663/3663 = 1221 per browser**, on the final runtime and a fresh server |

The final local browser run took 24.1 minutes with four workers; this laptop observation includes concurrent independent main-checkout builds and documentation rebuilds and is not a GitHub CI benchmark. The separately measured GitHub run completed its gate in 5m08s and publication in 7m35s. All **103 JS/CSS outputs** across the eight packages are SHA-256-identical between the tested isolated checkout and integrated main; declarations/package boundaries were also checked on main.

Initial focused runs exposed real new-UI bugs in transient focus restoration, native Open focus transfer, and changed-form blur/change reentrancy. These were corrected with retained regressions. A later focused timeout was an outside fixture field covered by the floating form; the field now occupies a genuinely clickable separate layer without forced clicks. The final affected run passed. An initial complete run was interrupted after unrelated SDK token-instance errors: a reused Vite server had retained HMR-versioned core module URLs alongside plain dynamic imports. A fresh server passed all 57 SDK/Web Component cases; no core behavior was changed. Never report the interrupted run as a passing global check.

Generated sizes on the final runtime, decimal bytes, shared JS counted once per selected graph:

| Selection | JS raw | JS gzip | JS Brotli | CSS raw | CSS gzip | CSS Brotli |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Contextual-link entry, including reused form | 21061 | 8006 | 7079 | 1683 | 678 | 548 |
| Standard ready | 202212 | 59004 | 50436 | 11504 | 3747 | 3038 |
| Standard + contextual-link ready | 214004 | 62594 | 53311 | 13187 | 4425 | 3586 |

The standalone CSS column is only the new stylesheet; the selected ready graph includes core/table/forms/editor/new UI CSS once. The new module contributes **3590 gzip JS bytes** over standard ready in the deduplicated profile. Core remains **90311 / 27796 / 24380** raw/gzip/Brotli JS bytes, unchanged and still above its 80000-byte soft raw target. Existing guards are unchanged; the new entry meets 16000 gzip JS / 3000 raw CSS guards and its standard profile meets 65000 gzip JS / 20000 raw CSS. Framework runtimes, fonts, maps and declarations remain excluded. These results do not certify all accessibility/device/Office inputs or every optional-module combination. Feature work is local only; the earlier CI measurement push succeeded separately as recorded in continuous-integration.md.

## Previous contextual text UI stage

Status: contextual text UI is implemented with completed staged local validation. Full check 3639/3639 passed before the final narrow constructor/remount correction; after that context-only fix, the static chain, 156/156 affected browser executions, docs 171/171 and packed consumers 18/18 passed. This is not a single full-suite pass on the final build. Direction `e77e99d` and earlier results below remain historical evidence. The later authorized CI measurement run 43740723004 succeeded: 5m08s required gate / 7m35s including publication; see continuous-integration.md. Subsequent feature work remains local only.

## Current contextual text-toolbar verification — completed staged validation

The explicit `/ui/contextual` factory composes the existing shell for eligible visible text ranges with saved-range state projection, Alt+F10/Escape, per-instance dismissal/geometry and cleanup. It is outside preset defaults and ready UI installation; the full demo enables it through its own optional switch. Automatic showing takes no focus and creates no history. Image/table/collapsed-caret link contexts remain future work. No runtime dependency, model change or complete accessibility/device certification is implied.

| Check / source checkpoint | Actual result |
| --- | --- |
| Initial focused suite | **150/153 passed**: one fixture repeated the same range after read-only dismissal; corrected targeted run **24/24 passed**, 15.0 seconds |
| Full check before final constructor/remount fix | **3639/3639 passed**, **1213 cases × Chromium/Firefox/WebKit**, 14.8 minutes, including the static pipeline. This preceded the final context-only correction and is not a final-build single-run pass |
| New docs discovery after that full run | Initial **0/2** exposed a real constructor/remount suppression bug for a range the new controller had never owned. A narrow context-only branch was corrected |
| Final-build static checks | Passed, exit 0, after the constructor/remount correction |
| Final affected browser suite | **156/156 passed**, 44.5 seconds: contextual UI, editor UI and all three forms |
| Final complete docs browser suite | **171/171 passed**, 1.4 minutes, exit 0 |
| Final installed consumers | **18/18 passed**, exit 0, including Angular 22 on Node 24.16.0 |
| Final site-only build | **7.01 seconds**, passed; checked package artifacts were reused and no packages were rebuilt during browser checks |
| Separate CI optimization | Local commit `b5698cd` contains the CI change and its actionlint/static validation. No new GitHub runner timing, completed remote CI result or push is claimed here |

The final static/affected/docs/consumer passes cover the actual narrow correction; the preceding full run remains a distinct checkpoint. They are not presented as a new full-suite execution on the final build. Existing history, selection, cleanup and headless boundaries remain the acceptance contract.

### Current contextual generated sizes

Fresh `size-report.json`: minified JS, gzip and Brotli separately; CSS is separate, shared shell chunks count once per selected graph. Framework runtimes, maps, declarations and application assets are excluded. The contextual JS entry includes its existing shared shell, not merely placement code. Its CSS column reports only the additional contextual stylesheet; existing ui/editor.css is also required and is counted once in each selected ready profile.

| Entry / selected profile | JS raw | JS gzip | JS Brotli | CSS raw | CSS gzip | CSS Brotli |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Core | 90311 | 27796 | 24380 | 3293 | 1164 | 962 |
| Contextual entry including shell | 30685 | 11207 | 9876 | 470 | 272 | 222 |
| Standard ready | 202212 | 59004 | 50436 | 11504 | 3747 | 3038 |
| Standard + contextual ready | 210339 | 61595 | 52452 | 11974 | 4019 | 3260 |
| Standard + fonts + list properties + direction + contextual ready | 218421 | 64143 | 54339 | 11974 | 4019 | 3260 |
| Extended ready | 223386 | 65150 | 55555 | 12700 | 4239 | 3414 |

Core is **90311 / 27796 / 24380** raw/gzip/Brotli JS bytes, **10311 raw bytes above** the soft 80000-byte optimization target. The contextual entry is **30685 / 11207 / 9876**, within its 16000-byte gzip guard, with **470 / 272 / 222** extra CSS bytes within its 2000-byte raw guard. Standard+contextual is **61595 gzip**, leaving **3405** bytes below 65000; the explicit all-selected profile is **64143 gzip**, leaving **857**. Core/optional/adapter/profile guards remain unchanged; no feature size is hidden by adding already-counted shell code again.

## Historical text-direction baseline — `e77e99d`

The explicit `/plugins/text-direction` entry provides guarded LTR/RTL/reset commands and stored/mixed state, outside preset defaults and ready-toolbar built-ins. Targets are closest ordinary blocks or supported siblings sharing a parent/cell boundary; cross-parent inner LI paragraphs and unsupported structural endpoints remain barriers. Reset inherits rather than forcing LTR. Native bidi stays browser-owned: no text/control-character rewriting, automatic detection, inline direction wrappers or spoofing guarantee. HTML normalizes accepted dir values; recognized invalid own JSON dir now rejects atomically rather than being treated as an unknown filtered attribute. Older readers may lose the additive attribute. No runtime dependencies or plugin CSS were added.

| Check | Current status |
| --- | --- |
| Review and regressions | Astra identified two exit-path bugs; both fixed with regressions before the measured build. Review is not a passing test result |
| Package build / budgets | Passed, exit 0; current measurements below |
| Initial focused browser suite | **291/294 passed**, 1.3 minutes. Three failures were one fixture expecting a safe span wrapper to disappear when its unsupported dir was stripped; only the expectation changed, runtime unchanged |
| Corrected direction suite | **24/24 passed**, 15.9 seconds, Chromium/Firefox/WebKit (`/tmp/morfira-text-direction-corrected.log`) |
| TypeScript checks | Passed, zero errors |
| Documentation build / focused controls | Build passed, exit 0; both new localized controls **2/2 passed**, 7.4 seconds |
| Complete documentation browser suite | **169/169 passed**, 1.7 minutes, exit 0 (`/tmp/morfira-text-direction-docs-full.log`) |
| Default installed consumers | **15/15 passed**, exit 0, across five wrappers and three engines; actual dir/computed direction, unchanged text/alignment and one Undo |
| New definitions | Eight editor definitions and two localized docs definitions; counts are not execution evidence |
| Angular 22 installed consumers | **3/3 passed**, exit 0, Node 24.16.0; current total **18/18** installed consumer scenarios |
| Final full check | **3615/3615 passed**, **1205 cases × Chromium/Firefox/WebKit**, 15.1 minutes, **exit 0**, including the entire static pipeline |

### Historical text-direction generated sizes — `e77e99d`

Read from current `size-report.json`: raw minified JS, gzip, Brotli and CSS separately, shared chunks once per selected profile. Framework runtimes/maps/declarations/application assets are excluded. These measurements do not establish input latency, memory behavior or complete accessibility.

| Entry / selected profile | JS raw | JS gzip | JS Brotli | CSS raw | CSS gzip | CSS Brotli |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Core | 89916 | 27679 | 24337 | 3293 | 1164 | 962 |
| Optional text direction | 2246 | 1108 | 974 | 0 | 0 | 0 |
| Standard ready | 201628 | 58815 | 50301 | 11504 | 3747 | 3038 |
| Standard + direction ready | 203633 | 59641 | 50823 | 11504 | 3747 | 3038 |
| Standard + fonts + list properties + direction ready | 209710 | 61441 | 52160 | 11504 | 3747 | 3038 |
| Extended ready | 222799 | 64947 | 55338 | 12700 | 4239 | 3414 |

Core is **89916 / 27679 / 24337** raw/gzip/Brotli JS bytes, **+823 raw / +221 gzip** versus list-properties `9b06a69`, and **9916 raw bytes above** the soft 80000-byte target. Optional direction is **2246 / 1108 / 974**, below its unchanged 8000-byte gzip feature ceiling. Standard+direction is **59641 gzip** (5359 bytes below 65000); the explicit fonts+list-properties+direction ready profile is **61441 gzip** (3559 bytes below 65000). CSS is unchanged. Core 200000 gzip, optional entry 150000 gzip, standard/extended 65000/110000 gzip, profile CSS 20000 raw, adapter and existing small-feature guards remain unchanged.

## Historical list-properties baseline — `9b06a69`

The explicit `/plugins/list-properties` entry changes stored start/reversed/bounded-marker properties on one whole current UL/OL, using native selection and validated transactions. Presets and ready-toolbar built-ins remain unchanged. The actual container/item/branch nodes and selected range are preserved by property operations; read-only/composition and same-cell/semantic/malformed-source guards apply. Native reversed uses presence semantics, missing explicit start stays false, and older readers may discard new properties. Structural clones retain attributes without recalculating split offsets or continued counters; li.value/custom counters are unsupported. No runtime dependencies or plugin CSS were added.

| Check | Current status |
| --- | --- |
| Package build and docs build | Passed, exit 0 |
| TypeScript checking | Passed, zero errors |
| Initial focused browser suite | **150/153 passed**. Three failures were fixture expectations for typing across the first item's nested branch, outside the existing list-selection replacement contract. Runtime unchanged; corrected assertions cover native backward-range Redo, reset-all and caret typing inside Alpha |
| Corrected focused suite | **153/153 passed**, 46.4 seconds, across Chromium/Firefox/WebKit (`/tmp/morfira-list-properties-focused-final.log`) |
| New localized docs smoke cases | **2/2 passed**, 11.4 seconds |
| Documentation browser suite | **167/167 passed**, 1.4 minutes, exit 0 (`/tmp/morfira-list-properties-docs-full.log`) |
| Default packed consumers | **15/15 passed**, exit 0: Vue, React, Svelte, Angular 21 and Web Component × three engines; explicit composed property commands produce one change/Undo |
| Angular 22 packed consumers | **3/3 passed**, exit 0, using Node 24.16.0; total current packed consumers **18/18** |
| Final full check | **3591/3591 passed**, **1197 cases × Chromium/Firefox/WebKit**, 14.1 minutes, **exit 0**, including the complete static pipeline (`/tmp/morfira-list-properties-full-check.log`) |
| Final test-only strengthening | Existing OL↔UL conversion assertions and adjacent type declarations: **21/21 passed**, 13.1 seconds, plus repeated type checking with zero errors; runtime unchanged (`/tmp/morfira-list-properties-final-assertions.log`, `/tmp/morfira-list-properties-final-types.log`) |

### Historical list-properties generated sizes — `9b06a69`

From current build-generated `size-report.json`: raw minified JS, gzip, Brotli and CSS separately, with shared chunks counted once per selected graph. Framework runtimes, source maps, declarations and application assets are excluded. These are bundle measurements, not input/performance evidence.

| Entry / selected profile | JS raw | JS gzip | JS Brotli | CSS raw | CSS gzip | CSS Brotli |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Core | 89093 | 27458 | 24084 | 3293 | 1164 | 962 |
| Optional list properties | 3429 | 1435 | 1252 | 0 | 0 | 0 |
| Standard ready | 200618 | 58479 | 50017 | 11504 | 3747 | 3038 |
| Standard + list properties ready | 203826 | 59617 | 50765 | 11504 | 3747 | 3038 |
| Standard + fonts + list properties ready | 206695 | 60578 | 51433 | 11504 | 3747 | 3038 |
| Extended ready | 221789 | 64664 | 55103 | 12700 | 4239 | 3414 |

Core is **89093 / 27458 / 24084** raw/gzip/Brotli JS bytes: **+711 raw / +205 gzip** against fonts `a092286` (**88382 / 27253**), and **9093 raw bytes above** the soft 80000-byte optimization target. The optional entry is **3429 / 1435 / 1252**, within its 8000-byte gzip feature ceiling. Standard+list-properties is **59617 gzip**, leaving **5383** bytes within the retained 65000-byte standard guard; standard+fonts+list-properties is **60578 gzip**, leaving **4422**. Existing gzip JS/raw CSS/adapter/feature guards remain unchanged; CSS is unchanged and the plugin has no stylesheet of its own.

## Historical optional-fonts baseline — `a092286`

The explicit `/plugins/fonts` entry adds configured family/px-size commands, independent resets and actual/mixed CSS state. Preset defaults and ready-toolbar built-ins remain unchanged. Families use bounded safe syntax (eight names, 256 characters); configured sizes are integers 8–96 px. Existing safe import units remain supported, and the plugin loads no font files. Core codec/formatting reuse existing selection, typing/history and security boundaries.

| Check | Current status |
| --- | --- |
| Initial focused browser run | **130/138**: three split-anchor and three nested-span fixture expectations needed correction; two Firefox/WebKit failures exposed a real CSSOM canonicalization issue, corrected in source |
| Corrected focused browser suite | **138/138 passed**, 39.3 seconds, across Chromium/Firefox/WebKit |
| TypeScript checking | Passed, zero errors |
| Corrected build and docs build | Both passed, exit 0; current measured sizes below |
| Final full check | **3570/3570 passed**, **1190 cases × Chromium/Firefox/WebKit**, 15.8 minutes, **exit 0**, including the entire static pipeline (`/tmp/morfira-fonts-full-check.log`) |
| Documentation browser suite | Final **165/165 passed**, 5.3 minutes, **exit 0**. The corrected new localized cases also passed **2/2**, 5.0 seconds; initial **1/2** used a single-strong-wrapper expectation, corrected to joined text, actual typed-X computed styles and surrounding-text/link checks |
| Packed consumers | Final **18/18 passed**, exit 0: 15 default-wrapper scenarios plus 3 Angular 22 scenarios, including composed font commands producing one change/one Undo |

### Historical fonts generated sizes — `a092286`

From current build-generated `size-report.json`; minified JS/CSS, gzip and Brotli separately, shared chunks once per selected graph, framework runtimes/maps/declarations/application font assets excluded. Measurements are not input-latency or memory evidence.

| Entry / selected profile | JS raw | JS gzip | JS Brotli | CSS raw | CSS gzip | CSS Brotli |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Core | 88382 | 27253 | 23942 | 3293 | 1164 | 962 |
| Optional fonts | 3143 | 1380 | 1185 | 0 | 0 | 0 |
| Minimal headless | 84855 | 25749 | 22565 | 3293 | 1164 | 962 |
| Minimal ready | 106888 | 32520 | 28412 | 8185 | 2432 | 2007 |
| Standard headless | 140101 | 42719 | 36953 | 5106 | 1880 | 1505 |
| Standard ready | 199911 | 58334 | 49819 | 11504 | 3747 | 3038 |
| Standard + fonts ready | 202780 | 59402 | 50578 | 11504 | 3747 | 3038 |
| Extended headless | 152644 | 46366 | 40090 | 5106 | 1880 | 1505 |
| Extended ready | 221082 | 64519 | 54883 | 12700 | 4239 | 3414 |

Core is **88382 / 27253 / 23942** raw/gzip/Brotli JS bytes: **1132 raw bytes above** U3a `e092011` and **8382 above** the soft 80000-byte raw target. The optional fonts entry is **3143 / 1380 / 1185**, within its 8000-byte gzip feature guard. Explicit standard+fonts adds **2869 raw / 1068 gzip** bytes to standard ready and remains within the retained 65000-byte gzip standard profile guard (**59402**, 5598 bytes headroom). Preset defaults still omit fonts. CSS is unchanged; no budgets were raised or implicit font assets introduced.

## Historical U3a baseline — `e092011`

`overflow: 'more'` adds measured whole-group overflow to optional shell/standard/extended UI; `wrap` remains the default. The shell validates finite priorities; ready compositions own their priorities. Existing controls move without duplication, native More opens a nonmodal region, and editor selection/history stay under the existing UI contracts. Demo switching remounts only UI. Contextual controls remain future work. No runtime dependencies or core/headless overflow imports are added.

| Check | Actual current status |
| --- | --- |
| Build and bundle guards | Corrected-source `docs:build` passed, exit 0, under the clarified gzip policy (`/tmp/morfira-u3-final-docs-build.log`); current sizes below |
| Project rules | Passed |
| TypeScript checking | Passed, zero errors |
| Initial focused browser run | **144/147** passed across Chromium, Firefox and WebKit; three expectations incorrectly assumed the read-only link launcher was disabled. The existing launcher may open a form whose mutating controls are disabled; only those assertions were corrected, runtime unchanged |
| Final new overflow suite | **18/18 passed**, 19.4 seconds, six definitions × three engines (`/tmp/morfira-u3-overflow-verified.log`). Earlier **15/18** used an incorrect stale-range fixture; a corrected-source **146/147** focused run exposed a WebKit native button-focus expectation, reproduced without UI (focus moved to BODY). The assertion now checks UI does not steal focus; no runtime change for that adjustment |
| Complete `pnpm run check` | **3549/3549 passed**, **1183 cases × Chromium/Firefox/WebKit**, 14.1 minutes, **exit 0**, including the entire static pipeline (`/tmp/morfira-u3-verified-check.log`) |
| Documentation build / Chromium suite | Final corrected-source build passed after the gzip-policy change; **163/163** Chromium scenarios passed, 2.7 minutes, **exit 0**. Both real-theme/outside-click regressions also passed their focused **2/2** run, 5.9 seconds |
| Packed consumers | Final **18/18 passed**, exit 0: 15 default-wrapper scenarios plus 3 Angular 22 scenarios |

The earlier full check was intentionally interrupted with **exit 130**: **1853 passed / 1688 did not run**, plus interrupted current cases, 7.0 minutes. It was not a pass. Pre-fix docs **163/163** (3.6 minutes) and consumers **18/18** remain prior-source evidence; final corrected-source results are in the table above.

A real visual probe found that closing the in-flow overflow region on outside `pointerdown` could shift the external theme button before mouseup/click and swallow the intended action. The runtime correction changes only the overflow document listener from `pointerdown` to `click`. Both existing localized docs smoke cases now use a real external theme click and assert dark computed toolbar CSS, dismissal and unchanged content/history before continuing. The corrected-source two-case docs regression passed; real screenshots also confirmed mobile light and desktop 520px-host dark layouts, including `dark-demo` and computed toolbar background `rgb(34, 40, 57)`. These observations do not claim complete accessibility/device coverage.

### Historical U3a generated sizes — `e092011`

Read from current corrected-source build-generated `size-report.json`: minified JS/CSS, gzip and Brotli separately; shared profile chunks counted once, framework runtimes/maps/declarations excluded. These are bundle measurements, not input/performance results.

| Entry / selected profile | JS raw | JS gzip | JS Brotli | CSS raw | CSS gzip | CSS Brotli |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Core | 87250 | 26812 | 23512 | 3293 | 1164 | 962 |
| Optional UI shell | 22369 | 7905 | 6946 | 4892 | 1268 | 1045 |
| Minimal headless | 83729 | 25307 | 22157 | 3293 | 1164 | 962 |
| Minimal ready | 105762 | 32079 | 28057 | 8185 | 2432 | 2007 |
| Standard headless | 138975 | 42276 | 36584 | 5106 | 1880 | 1505 |
| Standard ready | 198785 | 57907 | 49467 | 11504 | 3747 | 3038 |
| Extended headless | 151518 | 46220 | 39746 | 5106 | 1880 | 1505 |
| Extended ready | 219956 | 64434 | 54576 | 12700 | 4239 | 3414 |

Core and all three headless profiles are unchanged from `4818ffd`: core remains **87250** raw JS bytes, **7250 above** the working 80000-byte target. Standard ready is **198785** raw JS bytes and **57907 gzip**, leaving **7093 gzip bytes** below its retained 65000-byte profile guard; the duplicate 200000-byte raw profile guard is removed. Extended ready is **219956 / 64434 / 54576** raw/gzip/Brotli JS bytes. Ready CSS stays below the existing 20000-byte profile guard. The user clarified the original limits as gzip: core hard 200000 gzip JS bytes; table/individual optional entries hard 150000 gzip. Existing stricter standard/extended gzip guards of 65000/110000 remain; their duplicate 200000/350000 raw JS guards are removed. Adapter 10000-byte raw and tighter HR/checklist raw guards remain, as does the soft core 80000-byte raw optimization target. These are current corrected-source measurements from the successful clarified-policy build; the final full browser/documentation/consumer passes are recorded separately above.


## Historical horizontal-rule baseline — `4818ffd`

The optional `/plugins/horizontal-rule` entry provides `horizontalRule()` and typed `horizontalRuleCommands(editor)`. Standard/extended install it by default; `horizontalRule: false` omits its instance, while selective imports are required to narrow the static graph. Ready UI adds a localized native button only when installed. A single ordinary direct-root P/H caret or same-block range splits into same-tag prefix, bare HR and editable same-tag suffix, retaining empty BR edges and one Undo/Redo step. Lists, quotes, tables, PRE, root-offset/cross-block selections and source blocks with any image or owning semantic descendant are disabled, including descendants outside the selection. Contract: `horizontal-rule.md`.

The ready UI reads a saved Range through side-effect-free `getState(range?)`; activation restores valid selection and `insert()` still checks the actual native selection. This slice also fixes stale collapsed typing-format overrides for initially expanded outer transactions, retaining legitimate collapsed affinity. HR content CSS exposes scoped color/spacing variables; no plugin stylesheet or runtime dependency is added.

| Check | Actual current status |
| --- | --- |
| Focused browser regression suite | **252/252 passed**, 59.1 seconds, across Chromium, Firefox and WebKit; a focused run, not a complete-editor pass |
| TypeScript checking | Passed with zero errors |
| Complete `pnpm run check` | Exit **1**: **3528 passed / 3 failed**, 13.1 minutes, from **1177 cases × 3 engines = 3531 executions**. All failures were the same extended-UI SSR inventory expectation (expected 8, actual 9), with no DOM/fetch/provider effects |
| Corrected last-failed check | Only the stale inventory expectation changed from 8 to 9. `pnpm run check --last-failed --workers=3` completed the entire static pipeline and **3/3** SSR executions (3.0 seconds), **exit 0**. Together with the initial 3528 passes this covers all **3531** executions; it is not a new single-run full-suite pass |
| RU/EN documentation build and documentation browser suite | `docs:build` exit 0; **161/161** Chromium scenarios passed, 2.4 minutes, including both new localized ready-HR controls |
| Default packed consumers | **15/15** passed, exit 0: Vue, React, Svelte, Angular 21 and Web Component × Chromium/Firefox/WebKit |
| Angular 22 packed consumers | **3/3 passed**, exit 0; combined current packed-consumer total **18/18** |
| Bundle measurements | Current build-generated `size-report.json` measurements below; they do not establish full-suite or performance success |

Initial focused diagnostics were **92/96**, exposing stale caret-format restoration and a WebKit selection/UI issue; a later **66/69** run exposed composition cancellation in the UI. These were real failures addressed before the final **252/252** focused pass, not additional successful runs or complete-editor evidence.

## Historical generated measurements — horizontal-rule baseline `4818ffd`

Minified JS and CSS are separate; gzip/Brotli are compression measurements, with shared chunks counted once per selected profile. Framework runtimes, maps and declarations are excluded. No input-latency or history-memory benchmark was run for this slice.

| Entry / selected profile | JS raw | JS gzip | JS Brotli | CSS raw | CSS gzip | CSS Brotli |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Core entry | 87250 | 26812 | 23512 | 3293 | 1164 | 962 |
| Optional horizontal-rule entry | 2241 | 1197 | 1033 | 0 | 0 | 0 |
| Minimal headless | 83729 | 25307 | 22157 | 3293 | 1164 | 962 |
| Minimal ready | 102031 | 30725 | 26850 | 7342 | 2291 | 1891 |
| Standard headless | 138975 | 42276 | 36584 | 5106 | 1880 | 1505 |
| Standard ready | 194792 | 56501 | 48223 | 10661 | 3606 | 2922 |
| Extended headless | 151518 | 46220 | 39746 | 5106 | 1880 | 1505 |
| Extended ready | 215973 | 62999 | 53389 | 11857 | 4098 | 3298 |

Core is **87250 raw minified JS bytes**, **7250 above** the working 80000-byte target; its enforced 200000-byte guard stays unchanged. The new optional command is **2241 / 1197 / 1033** raw/gzip/Brotli JS bytes, within its 5000-byte feature guard. Standard ready is **194792 raw / 56501 gzip** JS bytes; extended ready is **215973 raw / 62999 gzip**. Their existing JS/CSS budgets remain unchanged. Core content CSS is **3293 / 1164 / 962** raw/gzip/Brotli bytes. Earlier measurements below are retained for provenance; do not sum standalone entries to derive shared profile totals.

## Historical autolink input-completion verification — completed

That completed source added controlled collapsed-caret Enter completion, one plain-text URL from an actual clipboard event, and core-owned readonly `inputcommit` receipts. Shift+Enter, native-only paragraph edits, HTML/whitespace/multiline clipboard payloads, selected replacement and API insertion remain excluded. Conversion is a separate history operation with no preview/network requests or core import of autolink. Exact caret/history restoration includes the Redo regression described below. Contracts: `autolink.md`, `events.md`.

| Check | Recorded status for that source |
| --- | --- |
| Full project build, declarations, package boundaries, tree-shaking, budgets and types | Passed in the final `pnpm run check`, exit 0 |
| Complete editor suite, Chromium / Firefox / WebKit | Passed: final `pnpm run check`, exit 0; **3507/3507 browser executions = 1169 cases × 3 engines**, 12.5 minutes; baseline 1154 cases plus 15 new receipt/autolink definitions. The first 3504-execution run was intentionally interrupted by the parent with exit 130 for the additional inline-normalization/caret correction; it was not a pass |
| RU/EN documentation build and Chromium suite | Passed after the inline-normalization/caret correction: final docs build and **159/159** Chromium scenarios, exit 0, 1.9 minutes |
| Packed consumers | Passed against that source’s final tarballs: **18/18**, including 15 default-wrapper and 3 Angular 22 browser scenarios |
| Focused receipt/autolink verification | After the inline-normalization/caret fix, **237/237** executions across seven focused specs passed, 58.1 seconds. Earlier source separately passed 72/72; these are targeted historical results separate from the final full run |
| Bundle measurements | Fresh post-fix build-generated measurements are recorded below; preceding autolink and security-baseline measurements remain historical evidence |

An initial focused run recorded **69/72**: three pending-format expectations were corrected to compare the actual preceding state rather than assume it was empty. Subsequent diagnosis exposed a real Redo caret defect: restoring a post-paste point could leave subsequent typing inside the generated anchor. Caret normalization was corrected; the final focused 72/72 run passed. These diagnostic and targeted results are historical; the final complete run above establishes success for that historical source. No large-document scans, preview fetches or new runtime dependencies are introduced; core receipt/typing-guard size overhead is measured in the current table below.

A subsequent isolated probe (`/tmp/morfira-autolink-undo-probe.ts`) demonstrated a generic core plain-text-paste Redo offset error even with autolink disabled, plus an enabled-autolink first-Undo offset error. This is an actual editing defect, not an incorrect pending-format expectation. The accepted fix normalizes local block inline text before fallback bookmark restoration; paste completion now restores the point in the actual text node following the anchor, including the terminal-punctuation offset. One additional terminal-punctuation regression brings the new total to 1169 cases. The corrected isolated probe now reports the expected offset **26** for disabled-autolink Redo, enabled-autolink first Undo and enabled-autolink Redo. The post-fix seven-spec run passed **237/237**, 58.1 seconds. Final full, documentation and packed-consumer reruns after these corrections passed as recorded above.

## Historical generated measurements — after inline-normalization/caret correction

Read from fresh `size-report.json` after the correction. Minified JavaScript, gzip, Brotli and CSS are reported separately; shared profile chunks are counted once, excluding framework runtimes, maps and declarations. Autolink has no CSS. These are size measurements, separate from the full-suite results above and not performance evidence.

| Entry / selected profile | JS bytes | gzip bytes | Brotli bytes | Raw CSS bytes |
| --- | ---: | ---: | ---: | ---: |
| Core entry | 87218 | 26810 | 23498 | 3138 |
| Optional autolink entry | 6786 | 2992 | 2675 | 0 |
| Minimal headless | 83697 | 25305 | 22146 | 3138 |
| Minimal with ready UI | 101932 | 30696 | 26833 | 7187 |
| Standard headless | 136721 | 41666 | 36136 | 4951 |
| Standard with ready UI | 191942 | 55691 | 47651 | 10506 |
| Extended headless | 149245 | 45607 | 39249 | 4951 |
| Extended with ready UI | 213105 | 62202 | 52766 | 11702 |

That source’s core was **87218 raw minified bytes**, **7218 bytes above** the working 80000-byte target, with the enforced 200000-byte guard unchanged. Against security baseline `ddc5aaf`, core increased by **810 raw bytes**. Optional autolink is **6786 / 2992 / 2675** raw/gzip/Brotli bytes. CSS remains unchanged. Earlier measurements below are retained for provenance.

## Historical autolink measurements — before inline-normalization/caret correction

Read from the preceding autolink build-generated `size-report.json`, before the additional inline-normalization/caret correction; those weights preceded the subsequent correction. Raw JavaScript is minified; gzip/Brotli are separate. Selected profile closures count shared chunks once and exclude framework runtimes, declarations and source maps. CSS remains unchanged; the standalone autolink entry needs no CSS. These are bundle measurements, not performance benchmarks or a full-suite pass.

| Entry / selected profile | JS bytes | gzip bytes | Brotli bytes | Raw CSS bytes |
| --- | ---: | ---: | ---: | ---: |
| Core entry | 87182 | 26801 | 23494 | 3138 |
| Optional autolink entry | 6711 | 2944 | 2641 | 0 |
| Minimal headless | 83661 | 25294 | 22158 | 3138 |
| Minimal with ready UI | 101896 | 30686 | 26824 | 7187 |
| Standard headless | 136610 | 41628 | 36071 | 4951 |
| Standard with ready UI | 191831 | 55650 | 47600 | 10506 |
| Extended headless | 149134 | 45562 | 39223 | 4951 |
| Extended with ready UI | 212994 | 62147 | 52759 | 11702 |

This preceding core was **87182 raw minified bytes**, **7182 bytes above** the working 80000-byte target; the enforced 200000-byte guard remains unchanged. Relative to security baseline `ddc5aaf`, core increased by **774 raw bytes** (86408 → 87182). Optional autolink is **6711 / 2944 / 2641** raw/gzip/Brotli bytes; standard and extended ready profile totals must not be obtained by adding standalone entries. The historical baseline table below remains intact.

## Completed checklist and security baseline — `ddc5aaf`

Baseline `ddc5aaf` follows test consolidation `c97ff95` and adds optional checklists, generic non-owning schema attributes/split policy, exports, live documentation and security hardening. Security changes bound normalized serialized output, prevent resource fetches during string serialization, cancel image uploads on composition and reject image/search form hosts inside editable content. Static/build gates and final full-suite results passed; earlier diagnostic findings remain separately identified below.

| Check | Recorded `ddc5aaf` status |
| --- | --- |
| Project contracts, package/declaration builds, public-package boundaries, tree-shaking, size budgets and TypeScript/Vue/Svelte checks | Passed for baseline `ddc5aaf` |
| Complete editor suite, Chromium / Firefox / WebKit | Passed: final `pnpm run check`, exit 0; **3462/3462 browser executions = 1154 registered cases × 3 engines**, 12.2 minutes. The earlier checklist-only full run was interrupted by the parent with exit 130 to apply security corrections; it was not a pass |
| RU/EN documentation build and complete Chromium suite | Passed: final `pnpm run docs:build` and **157/157** Chromium scenarios, 2.0 minutes, exit 0. The prior 155-case run recorded **154 passes and one fixture timing failure**; the slash-history fixture was corrected to use single real keys H/C |
| Packed consumers against `ddc5aaf` security tarballs | **18/18 passed**: 15 default-wrapper browser scenarios plus 3 Angular 22 scenarios |
| Release automation | Earlier **10/10** passed for `0f2face`; release automation is unchanged, but this is not a new security-run claim |
| Focused security/image/form diagnostic | **201 executions: 200 passed, one WebKit text-chunk expectation failed**. The full text was intact across 77 chunks; only the test expectation was corrected. A subsequent security-codec rerun passed **15/15**, 9.4 seconds |

The editor total is **1191 baseline cases − 58 consolidated cases + 14 checklist cases + 5 security cases + 2 image/form cases = 1154 cases**. Checklists added 42 browser executions; security and image/form cases add another 21. A browser execution is not a distinct user scenario. Documentation is **153 baseline + 2 checklist integration + 2 security-guide scenarios = 157**. The final full-run results above, rather than targeted diagnostics, establish completion for this source.

The slash fixture failure was timing-dependent: multi-character typing exceeded the 600 ms history grouping window, so two Undo clicks could leave an empty heading. Single-key H/C fixtures still verify command history and subsequent real input without relying on typing duration. This was not evidence of an ambiguous checklist selector or editor mutation defect.

The checklist read-only diagnostic also corrected a test expectation: core external `setHTML` synchronization emits an API-origin change (`source: 'api'`); adapters suppress controlled-value feedback separately. Read-only does not promise a silent core `setHTML`. These expectation corrections are distinct from the actual codec, resource-fetch and keyboard defects recorded in this document and `security.md`.

## Completed baseline — `0f2face`

These are historical successful results for the completed list/quote/editor slice before test consolidation and optional checklists. They must not be described as a full green result for the current checklist/security source or merely as a working tree “based on cabb619”.

| Check | Recorded baseline result |
| --- | --- |
| Project contracts, package/declaration build, archive boundaries, tree-shaking, budgets and TypeScript/Vue/Svelte checks | Passed |
| Complete editor suite, Chromium / Firefox / WebKit | Passed: `pnpm run check --workers=7`, exit 0; **3573 browser executions = 1191 cases × 3 engines**, 14.6 minutes. An earlier full run recorded 3516 passes and 15 WebKit failures; the bounded key-protocol fix and cancellation regressions passed in this final baseline run |
| RU/EN documentation build | Passed: `pnpm run docs:build` |
| Complete documentation suite, Chromium | Passed: **153/153**, `pnpm run test:docs --workers=1`; includes 390px RU and 1280px EN inner-quote scenarios |
| Release automation | Passed: **10/10**, `pnpm run test:release`; isolated local fixture remotes only |
| Packed consumers, Vue / React / Svelte / Angular 21 / Web Component | Passed: **15** production-browser scenarios across three engines, `pnpm run consumers:check` |
| Packed Angular 22 consumer | Passed: **3** production-browser scenarios across three engines, `pnpm run consumers:angular22` with Node 24.16.0 |

The baseline used Node 22.22.2 and pnpm 11.0.7 for ordinary workspace runs; Angular 22 used the isolated supported Node toolchain. Consumers installed the actual eight tarballs offline without workspace source aliases. No tests were removed during that baseline verification; the later consolidation is recorded separately. These results do not certify real OS/mobile IME, complete accessibility, arbitrary Office HTML fidelity or performance capacity. Documentation browser tests use Chromium only.

## Test consolidation — `c97ff95`

The separately committed cleanup reduced repeated Cartesian core-paste combinations by **58 registered editor cases**, or **174 browser executions** across the three engines: **1191 → 1133 cases**, **3573 → 3399 executions** before the new checklist cases. The focused affected-contract run passed **435 browser executions**. This is targeted consolidation evidence, not a replacement for the subsequent complete checklist run. Unique boundary, node-identity, rollback, history and browser regressions remain the priority over raw test count.

## Historical diagnostic findings and fixes

Diagnostic runs exposed a real codec defect: valid `ol.start` was removed on import. The additive, bounded attribute contract and regression tests are now in `document-attributes.md` and `tests/list-attributes.spec.ts`. Other fixes corrected test contracts: literal text checks use `textContent` rather than browser-dependent `innerText` block separators; expected styles use canonical serialized spacing; an expanded-range Undo does not revive an override from an earlier caret; ordinary key-input scenarios use real key events. In the measured Firefox automation diagnostic, `keyboard.insertText` produced noncancelable composition input, while `keyboard.type` produced ordinary cancelable `insertText`. Composition-specific and explicit synthetic-input scenarios retain their own protocols. Assertions about content, selection, formatting, history and node identity remain in place.

A complete run then exposed two WebKit key-protocol differences: first-body Backspace could omit `beforeinput`, and Shift+Enter could report `insertParagraph`. Owned list keys now dispatch one normalized, cancelable `beforeinput` through the existing mutation pipeline; capture cancellation, composition/read-only/modifier guards, selection and one-operation history have dedicated regressions in `tests/list-keyboard-protocol.spec.ts`. The synthetic event has `isTrusted === false`, as documented in `lists-toolbar.md`. A focused cancellation/boundary rerun passed 120 scenarios across all three engines. The final baseline run passed and is the authority for the `0f2face` baseline status, not for the later checklist source.

Initial diagnostic runs were stopped after identifying these shared causes; they are not counted as successful complete runs. The completed `0f2face` baseline editor and documentation results were recorded from exit status 0.

## Recorded bundle measurements — security baseline `ddc5aaf`

Read from the security-baseline build-generated `size-report.json`; these measurements predate the current autolink extension. JavaScript is minified; raw, gzip and Brotli are separate. CSS is measured separately. Selected profiles count their shared closure once and exclude framework runtimes, declarations and source maps. This is bundle evidence, not an input-latency or memory benchmark. Do not add standalone entries to profile totals and assume shared code is counted correctly.

| Entry / selected profile | JS bytes | gzip bytes | Brotli bytes | Raw CSS bytes |
| --- | ---: | ---: | ---: | ---: |
| Core entry | 86408 | 26551 | 23275 | 3138 |
| Optional checklists entry | 2709 | 1159 | 995 | 436 |
| Minimal headless | 82885 | 25029 | 21922 | 3138 |
| Minimal with ready UI | 101118 | 30427 | 26589 | 7187 |
| Standard headless | 132476 | 40391 | 35066 | 4951 |
| Standard with ready UI | 187681 | 54399 | 46611 | 10506 |
| Extended headless | 144996 | 44303 | 38215 | 4951 |
| Extended with ready UI | 208838 | 60856 | 51734 | 11702 |

| CSS entry | Raw bytes | gzip bytes | Brotli bytes |
| --- | ---: | ---: | ---: |
| Core | 3138 | 1123 | 923 |
| Optional checklists | 436 | 240 | 187 |
| Standard with ready UI | 10506 | 3565 | 2883 |
| Extended with ready UI | 11702 | 4057 | 3259 |

All enforced bundle budgets passed for this baseline. Its full core entry is **86408 raw minified bytes**, **6408 bytes above** the working 80000-byte target; the enforced 200000-byte guard remains unchanged. The earlier `0f2face` core was 83983 / 25779 / 22577 raw/gzip/Brotli bytes, so schema-attribute support and subsequent security bounds have a measurable core cost. Standalone checklist behavior is 2709 / 1159 / 995 JS bytes, with 436 / 240 / 187 CSS bytes.

Standard/extended preset defaults do **not** include the new checklist plugin or its stylesheet. Their measured profiles above retain those defaults; the full documentation demo explicitly adds checklists. No dedicated combined ready-UI-plus-checklists profile is implied by adding standalone totals. The older `cbfb30d` table below remains a historical paste baseline, not a current measurement.

## Current bounded work

- Selection replacement across ordinary direct-inline or p/h1–h6-body-sequence sibling list items under one ul/ol, and between distinct supported bodies of one item: typing, selected Backspace/Delete, and inline/single-ordinary-p API or clipboard insertion.
- Forward Delete at an ordinary item's own-content end: join the next sibling within the same list, preserving branches and metadata; stop at unsupported/container boundaries.
- Selection direction, exact caret/history, read-only/composition/cancellation, external synchronization and React StrictMode acceptance scenarios.
- Pending caret-formatting state across native/API replacements, failed operations and undo/redo. At the initial deferral checkpoint, the regression definitions were source-review candidates rather than executed reproductions.
- Wrapped/direct body combinations, first-wrapper tag/alignment and inline semantic metadata, unselected branch identity outside the wrapper, item-level endpoint normalization and exact undo boundaries.
- Wrapped Enter/Shift+Enter and the explicit empty/semantic/complex-body limits described in `lists-toolbar.md`.
- Multiple ordinary paragraph/heading bodies per item: same-item cross-body replacement, preserved outside bodies, splitting with subsequent bodies, and bounded internal Delete/Backspace joins. Semantic bodies, mixed direct text/block shapes and arbitrary structural payloads remain unsupported.
- First-body Backspace in a supported multi-body item: merge into the previous sibling, unwrap a first root item into actual bodies/branches, or lift a first nested item with trailing siblings. Includes lifting from nonfinal owner branches with unchanged earlier branches, actual later branch moves in content order, guarded semantic/malformed/container cases, exact caret/history and controlled feedback.
- RU/EN API, list guide, roadmap and local homepage/playground examples, including single-body and multiple-body paragraph/heading modes and backward same-item selection controls.

The accepted source/payload boundaries are specified in `list-selection.md` and the forward-Delete addendum in `lists-toolbar.md`. Existing ordinary-block insertion remains under `paste-replacement.md`. Validation claims follow the recorded executed results; accepting a behavior contract alone does not establish a passing run.

## Historical deferred acceptance checklist

The following acceptance groups were collected while execution was deferred. Their historical status is retained separately from the current verification results; they are not a claim that the latest checks remain unexecuted.

The inside-quote block-paste extension additionally requires `tests/list-inside-quote-paste.spec.ts`, `tests/list-inside-quote-paste-react.spec.ts` and `tests/docs/list-inside-quote-paste.spec.ts`. Exercise API/clipboard carets and same-quote child-body ranges, inline-quote promotion, actual quote identity/attributes, untouched inner/outer bodies and branches, real child-node offsets with whitespace, placeholders, pending-format history, guarded cross-level quote endpoints/nested payloads/semantic or unsupported sources, merged-cell isolation and controlled feedback. Exercise the RU/EN inside-quote sample, caret/range buttons, multi-block/heading controls and read-only state. At the earlier deferral checkpoint these definitions had not been executed; use the current verification record for actual results.

The repeated-quote block-paste extension additionally requires `tests/list-quote-repeat-paste.spec.ts`, `tests/list-quote-repeat-paste-react.spec.ts` and `tests/docs/list-quote-repeat-paste.spec.ts`. Exercise actual quote identity before/after insertion, multiple quotes, quote→heading→multi-block sequences without reload, surrounding bodies/branches, exact caret and isolated undo/redo, guarded cross-level crossings and semantic/malformed source quotes, native/inline path isolation and controlled feedback. Same-quote endpoint acceptance follows the inside-quote extension above. Exercise RU/EN repeated-insertion sample, before/after caret controls and read-only behavior. At the earlier deferral checkpoint these definitions had not been executed; use the current verification record for actual results.

The single-quote list extension additionally requires `tests/list-quote-paste.spec.ts`, `tests/list-quote-paste-react.spec.ts` and `tests/docs/list-quote-paste.spec.ts`. Cover inline and ordinary-body quotes, wrapper/child attributes, placeholders, collapsed and selected-range insertion, prefix/quote/suffix order, suffix-start caret, surrounding body/branch identity, guarded semantic/mixed/nested quote candidates, pending formatting and exact history. Exercise RU/EN Quote HTML controls and ordinary suffix typing/Undo, alongside the repeated-insertion extension above. Execution was deferred when these acceptance definitions were collected; actual results belong to the current verification record.

The single-heading list extension additionally requires `tests/list-single-heading-paste.spec.ts`, `tests/list-single-heading-paste-react.spec.ts` and `tests/docs/list-single-heading-paste.spec.ts`. Cover the incoming heading's own tag/attributes, separate retained prefix and suffix bodies, editable empty edges, suffix-start caret, same-body/cross-body/sibling-item API and clipboard routes, collapsed positions, pending-format history, guarded semantic or malformed candidates, actual neighboring body/branch identity and React StrictMode. Exercise the RU/EN Single heading HTML controls with both caret and selected-range examples. Execution was deferred when these acceptance definitions were collected; actual results belong to the current verification record.

The multi-block list-paste extension also requires `tests/list-block-paste.spec.ts`, `tests/list-block-paste-react.spec.ts` and `tests/docs/list-block-paste.spec.ts`. Cover same-body, same-item and sibling-item API/clipboard replacement; retained first-body formatting, incoming middle/final tags, suffix caret, direct-inline promotion, unselected body/branch identity, empty payload bodies, guards and unsupported payload refusals. No execution or bundle result was recorded at the earlier deferral checkpoint; use the current verification record.

The collapsed-caret extension additionally requires `tests/list-caret-block-paste.spec.ts`, `tests/list-caret-block-paste-react.spec.ts` and `tests/docs/list-caret-block-paste.spec.ts`. Cover start/middle/end positions in direct and wrapped bodies, item-level boundary normalization, source placeholders, preserved surrounding bodies/branches, prefix/suffix affinity, invalid multi-root preflight, caret-formatting reset inside the transaction and exact undo restoration. The RU/EN demo's position selector and caret button must be exercised alongside existing selected-range examples and read-only controls. Execution was deferred when these scenarios were collected; actual results belong to the current verification record.

1. Read the final source diff and specifications before selecting the checks; preserve unrelated work.
2. Build packages and run focused list behavior tests in Chromium, Firefox and WebKit: `tests/list-selection.spec.ts`, `tests/list-selection-guards.spec.ts`, `tests/list-selection-react.spec.ts`, `tests/list-forward-delete.spec.ts` and `tests/caret-replacement-state.spec.ts`, plus `tests/list-wrapped-selection.spec.ts`, `tests/list-wrapped-input.spec.ts`, `tests/list-wrapped-guards.spec.ts`, `tests/list-wrapped-react.spec.ts`, `tests/list-multiblock-selection.spec.ts`, `tests/list-multiblock-input.spec.ts`, `tests/list-first-body-backspace.spec.ts`, `tests/list-first-body-backspace-react.spec.ts`, `tests/list-nonfinal-branch-backspace.spec.ts` and `tests/list-nonfinal-branch-backspace-react.spec.ts`, together with the existing list, native input, composition, transaction and paste suites relevant to shared helpers.
3. Run `pnpm run check --workers=2` for project contracts, declarations, package boundaries, selective-import/tree-shaking checks, type checks, budgets and the complete browser suite. Avoid concurrent package builds while browser tests consume their output.
4. Run `pnpm run docs:build` and `pnpm run test:docs --workers=2` for both language versions and the new examples, including `tests/docs/list-selection.spec.ts`, `tests/docs/list-wrapped.spec.ts`, `tests/docs/list-multiblock.spec.ts` and `tests/docs/list-first-body-backspace.spec.ts` and `tests/docs/list-nonfinal-branch-backspace.spec.ts`. Inspect the actual new demo controls and a narrow viewport; a successful build alone is not browser proof.
5. Run `pnpm run consumers:check` on actual tarball packages. Run `pnpm run consumers:angular22` with a supported Node version and the isolated Angular 22 toolchain. Keep heavy browser/consumer jobs separate if the host is under load.
6. Compare raw minified JS, gzip, Brotli and CSS with the baseline below; update `size-report.json` only through the build tooling. Count shared code once for selected profiles and exclude framework runtimes, declarations and source maps.
7. Record actual failures, retries, remaining limitations and the source revision tested. Remove the new list slice's unverified status only after the required results exist.

## Last measured baseline, not current list sizes

The committed `size-report.json` at `cbfb30d` belongs to the preceding paste implementation. It is retained as a historical baseline and does **not** measure the new list code.

| Selected JS profile | Raw minified bytes | gzip bytes | Brotli bytes |
| --- | ---: | ---: | ---: |
| Core | 58949 | 18888 | 16887 |
| Minimal with ready toolbar | 73412 | 22802 | 20090 |
| Standard with ready UI/forms | 159478 | 46669 | 40035 |
| Extended with suggestion UI | 180637 | 52803 | 45155 |

The current generated measurements are recorded above. No new input-performance result, mobile/OS IME certification or accessibility certification is established by these bundle measurements. Existing budget thresholds and zero-runtime-dependency requirements remain in force.

## Single-quote crossing block-paste follow-up

Run the new `tests/list-cross-quote-paste.spec.ts`, `tests/list-cross-quote-paste-react.spec.ts` and `tests/docs/list-cross-quote-paste.spec.ts` definitions alongside the migrated inside/repeated-quote guards. Exercise both outside→inside and inside→outside directions plus whole-quote coverage in one LI. Verify actual partial-quote identity/attributes, retained quoted edges and untouched child bodies, every incoming wrapper/attribute at LI level (including the first multi-block paragraph), a fresh editable pBR before a quoted right remainder, outside suffix caret start, exact backward-selection undo/redo, pending formatting, source gaps/other bodies/branches, clipboard/API parity and controlled feedback. Guard unsupported cross-item ranges and unsupported/semantic source/payload shapes; different-quote endpoints and multiple covered quotes follow the extension below; retain same-quote and native/inline path behavior. Exercise RU/EN sample directions, existing payload controls, structure, quote identity, exact undo and read-only disabling. These definitions were collected before execution; actual browser, build, type and size results belong to the current verification record.

## Multiple-quote crossing block-paste follow-up

Run `tests/list-multi-quote-paste.spec.ts`, `tests/list-multi-quote-paste-react.spec.ts` and `tests/docs/list-multi-quote-paste.spec.ts` alongside the migrated crossing guards. Exercise different-quote endpoints with a wholly covered middle quote, outside-to-last-quote, first-quote-to-outside and full sequence coverage in one LI. Verify both actual partial quote/body wrappers, unselected children/gaps and attributes, removal of fully covered quotes/intervening bodies, standalone incoming wrappers, fresh pBR caret before a quoted suffix or outside suffix-start caret, empty edges, exact forward/backward history and pending state. Every affected source quote must pass strict validation even when fully removed; malformed/semantic/image/nested middle quotes reject atomically. Retain unsupported cross-item/branch and LI-edge quote barriers, merged-cell isolation, controlled React feedback and existing native/inline paths. Exercise all four RU/EN sample controls, retained identity/order, Undo/Redo and read-only disabling. These scenarios describe the earlier acceptance checklist; actual results belong to the current verification record.

## Sibling-item quote crossing block-paste follow-up

Run `tests/list-sibling-quote-paste.spec.ts`, `tests/list-sibling-quote-paste-react.spec.ts` and `tests/docs/list-sibling-quote-paste.spec.ts` with the migrated quote-crossing guards. Exercise consecutive sibling items under one ordinary UL/OL: quote-to-quote, outside-to-quote, quote-to-outside and whole-quote coverage, including fully covered middle items. Verify actual first-item/list identity and attributes; retained partial quote/body wrappers, children/gaps and placeholders; movement of the last suffix, following bodies/opaque quotes and wholly unselected trailing branches into the first item in order; removal of other selected items/quotes and inter-item formatting gaps; direct-inline edge promotion, standalone payload wrappers, quoted-right pBR or outside-suffix caret, exact forward/backward history, pending state and API/clipboard parity. Validate every affected quote including fully covered middle quotes; cross-parent/level/branch endpoints and quote-resolving LI edges remain atomic barriers; first/intermediate trailing branches follow the preservation extension below. Include malformed/semantic/image middle sources, guards, merged-cell isolation, React controlled feedback and retained native/inline ownership. Exercise all four RU/EN sibling sample selections, actual moved-node identity/order, Undo/Redo and read-only controls. These scenarios describe the earlier acceptance checklist; actual results belong to the current verification record.

## Quote-crossing preservation of all selected item branches

Run `tests/list-quote-branches-paste.spec.ts`, its React companion and `tests/docs/list-quote-branches-paste.spec.ts` with the migrated sibling quote guards. Exercise structural quote-crossing replacement while first, middle and last items own multiple mixed UL/OL trailing branches. Verify actual subtree identity, attributes/start values, deeper nesting and empty-item placeholders; detach before direct-inline clipping and removal; append after the entire resulting body sequence in source-item order and original branch order within each item. Do not assert the former global body/branch traversal order. Verify all four directions, payload wrappers, quoted-right pBR/outside suffix caret, exact backward/forward history, pending state, strict affected quote refusal and malformed/semantic branch root barriers; interleaved own bodies follow the new profile below. Native/inline and no-affected-quote paths retain prior barriers. Exercise the eight RU/EN branch sample definitions, moved branch order/identity/HTML, caret, Undo/Redo and read-only. These definitions were collected while execution was deferred; actual results belong to the current verification record.

## Interleaved own bodies and nested branches in quote-crossing paste

Run `tests/list-interleaved-quote-paste.spec.ts`, its React companion and `tests/docs/list-interleaved-quote-paste.spec.ts` with migrated unsupported-source guards. Exercise one item and consecutive siblings where a wrapped own body follows a nested list. Preserve actual prefix sequence/branches, insert all payload roots before protected interval branches, retain those branch subtrees in source order before the right suffix, and keep right-following body/list children in their exact original sequence. For a quoted right edge, assert a pBR caret after protected branches immediately before the actual quote; outside suffix caret stays at its body start. Verify prefix/following nodes, branch HTML/metadata/placeholders, consumed items/gaps, strict affected quote and ordinary branch root preflight, direct-inline noninterleaved neighbor promotion, real child offsets and branch-edge barriers, guards, exact history, merged cells and React controlled feedback. Native/inline, ordinary same-body outside-quote and no-affected-quote interleaved paths remain blocked; inner quote insertion follows the extension below; the trailing-only profile keeps earlier relocation rules. Exercise all eight RU/EN demo directions, node identity/order, caret, Undo/Redo and read-only. These scenarios were collected while execution was deferred; actual results belong to the current verification record.

## Inner quote insertion in an interleaved item

Run `tests/list-interleaved-inside-quote-paste.spec.ts`, its React companion and `tests/docs/list-interleaved-inside-quote-paste.spec.ts` alongside the existing inner/crossing/trailing/ordered list suites. Exercise caret, same-child-body and forward/backward child-body selections inside an ordinary direct quote whose owning item also has bodies after lists. Validate target quote and every interleaved branch root before mutation. Preserve the exact actual outer sequence, neighboring quotes, prefix/following branch subtrees and untouched quote children; compose multi-p/h or one heading only inside the original quote. Cover placeholders, inline promotion, childNodes/gaps, pending formatting, exact history/caret, nested-quote and source-image/semantic refusals, read-only/composition, merged cells and React controlled feedback. The RU/EN sample defines caret/range × multi-block/heading cases with actual outer identity/order/HTML, nested quote refusal, Undo/Redo and read-only controls. Keep acceptance definitions separate from recorded executed results rather than treating static review as passing browser evidence.

## Static coverage audit of the deferred list work

The following files exist and their scenario groups were reviewed against the deferred contracts. This maps definitions, not executed passes. Editor files live under `tests/`; live examples live under `tests/docs/`. The parent verification report must record the actual browser/project results independently.

| Contract group | Editor definitions | Adapter definitions | Live example definitions |
| --- | --- | --- | --- |
| Base item selection/deletion and forward Delete | `list-selection.spec.ts`, `list-selection-guards.spec.ts`, `list-forward-delete.spec.ts` | `list-selection-react.spec.ts` | `list-selection.spec.ts` |
| Wrapped/multiple bodies, Enter and boundaries | `list-wrapped-selection.spec.ts`, `list-wrapped-input.spec.ts`, `list-wrapped-guards.spec.ts`, `list-multiblock-selection.spec.ts`, `list-multiblock-input.spec.ts` | `list-wrapped-react.spec.ts` | `list-wrapped.spec.ts`, `list-multiblock.spec.ts` |
| First-body Backspace and nonfinal branch lifting | `list-first-body-backspace.spec.ts`, `list-nonfinal-branch-backspace.spec.ts` | Their `-react.spec.ts` companions | Same basenames |
| Block replacement and caret insertion | `list-block-paste.spec.ts`, `list-caret-block-paste.spec.ts` | Their `-react.spec.ts` companions | Same basenames |
| Single heading, quote, repeated quote and inner quote | `list-single-heading-paste.spec.ts`, `list-quote-paste.spec.ts`, `list-quote-repeat-paste.spec.ts`, `list-inside-quote-paste.spec.ts` | Their `-react.spec.ts` companions | Same basenames |
| One/multiple/sibling quote crossings | `list-cross-quote-paste.spec.ts`, `list-multi-quote-paste.spec.ts`, `list-sibling-quote-paste.spec.ts` | Their `-react.spec.ts` companions | Same basenames |
| All branch retention and interleaved body/list order | `list-quote-branches-paste.spec.ts`, `list-interleaved-quote-paste.spec.ts` | Their `-react.spec.ts` companions | Same basenames |
| Inner quote in an interleaved item | `list-interleaved-inside-quote-paste.spec.ts` | `list-interleaved-inside-quote-paste-react.spec.ts` | `list-interleaved-inside-quote-paste.spec.ts` |

The new inner-interleaved demo definitions exercise Russian at a 390px viewport and English at a desktop viewport, including page overflow and usable control widths. They do not establish responsiveness of every preceding sample. Documentation browser coverage is configured for Chromium; editor browser projects cover their configured engines when actually run. Real OS/mobile IME, a full accessibility audit and arbitrary office-document fidelity remain separate evidence gaps.
