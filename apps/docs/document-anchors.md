<script setup>
import DocumentAnchorsExample from './.vitepress/theme/DocumentAnchorsExample.vue';
</script>

# Heading anchors and internal links

Give a heading a stable logical ID and link to it from another part of the same
document. IDs survive heading text changes and HTML/JSON round trips. This is a
separate plugin; it does not assign IDs on every keystroke or modify page hash.

<DocumentAnchorsExample />

## Install and assign an ID

```ts
import { createEditor } from '@morfira-dev/wysiwyg';
import { documentAnchors, documentAnchorCommands, documentAnchorSchema } from '@morfira-dev/wysiwyg/plugins/document-anchors';
import '@morfira-dev/wysiwyg/style.css';

const editor = createEditor(editorHost, {
  value: '<h2>Overview</h2><p>Continue reading.</p>',
  plugins: [documentAnchors()],
});
const anchors = documentAnchorCommands(editor);
const heading = anchors.list()[0]?.heading;
if (heading) anchors.set(heading, 'overview');
```

Only `data-heading-id` is persisted on H1–H6. Arbitrary HTML `id` and `name` are
still excluded. A logical ID is 1–64 UTF-16 units with no whitespace, C0/C1 controls
or lone surrogates. Unicode IDs are supported and encoded when used in a fragment.
The plugin supports up to 500 ordinary headings. Protected semantic/foreign owners
remain outside this profile.

`list()` returns fresh observations: actual `heading`, `title`, `level`, supported
`id` and `duplicate`. Keep neither a node observation nor an array as permission to
apply an old draft after replacement. `set(heading, id)` and `remove(heading)`
recheck the actual heading and add one Undo only when metadata changes. Read-only
and composition refuse mutations. Renaming text leaves its ID unchanged.

## Insert, copy and follow a link

```ts
// With a current ordinary text selection:
anchors.insertLink('overview');
// At a caret outside an existing link, supply literal display text:
anchors.insertLink('overview', 'Read the overview');

const fragment = heading ? anchors.getLink(heading) : undefined; // '#overview'
anchors.navigate('overview');
```

`getLink()` returns a fragment; it never accesses the clipboard. The live example's
**Copy fragment** is an explicit application action, with manual copying available
when browser clipboard access is unavailable. Applications may combine the logical
fragment with their own document route. Authentication and document access remain
application-owned.

In the example, inspect a heading, then assign/remove its ID. A document change
invalidates that metadata draft; choose **Inspect heading** again to continue.
For a new link, choose **Place link caret**, then **Insert internal link**. Changing
the editor selection revokes the previous insertion intent. Labels are literal
text; HTML-like text creates no markup.

Plain primary internal-link clicks navigate within the editor, without a hash
change or an Undo entry. In editable mode `navigate` places a heading caret;
read-only scrolls while preserving its selection. Composition refuses navigation.
Modified and auxiliary browser actions are outside the editor's plain-click path.

IDs are unique per editor by exact value. Assignment refuses collisions. Imported
or copied headings may have duplicate IDs: they remain stored but ambiguous
navigation and link creation are disabled. Explicitly change or remove an ID to
repair that situation. Imported unsupported tokens are also not navigation targets.
Splitting a heading can copy metadata; no automatic identity rewrite is performed.

## Display the same saved document

```ts
import { createContentView } from '@morfira-dev/wysiwyg/content-view';
import '@morfira-dev/wysiwyg/content-view.css';

const reader = createContentView(readerHost, {
  value: editor.getJSON(),
  schema: documentAnchorSchema,
  internalLinks: 'navigate',
});
// An application router may explicitly restore a logical deep link:
reader.navigateToHeading('overview');
```

Use the same schema in editor and reader. Without the attribute contributions,
ordinary readers may discard unsupported heading metadata; do not infer identity
from heading text. The reader's opt-in internal navigation is independent of its
external-link policy. It generates per-view runtime IDs, resolves unique logical
targets locally and leaves canonical HTML/JSON unchanged. Unknown or duplicate
fragments remain inert.

Reader links expose the canonical logical fragment on a safe absolute page URL for
native Copy Link; clicking is handled inside the view without changing the URL.
Modified/auxiliary activation is prevented. The reader does not automatically read
an application hash: decode and pass it explicitly through your router policy.
Destroy the view and editor when removing their hosts. See [saved-content display](/content-view).
