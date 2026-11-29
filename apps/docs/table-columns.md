<script setup>
import TableColumnsExample from './.vitepress/theme/TableColumnsExample.vue';
</script>

# Table column widths

Set a preferred width for selected logical columns across the entire table.
Merged cells and row spans keep their content and structure. The optional plugin
and form use the existing table selection and can be imported independently.

<TableColumnsExample />

## Connect the plugin and form

```ts
import { createEditor } from '@morfira-dev/wysiwyg';
import { tables, tableCommands } from '@morfira-dev/wysiwyg/plugins/tables';
import { tableColumns, tableColumnCommands } from '@morfira-dev/wysiwyg/plugins/table-columns';
import { createTableColumnForm } from '@morfira-dev/wysiwyg/ui/table-columns';
import '@morfira-dev/wysiwyg/style.css';
import '@morfira-dev/wysiwyg/plugins/tables.css';
import '@morfira-dev/wysiwyg/ui/table-columns.css';

const editor = createEditor(editorHost, {
  value: '<table><tr><td>One</td><td>Two</td></tr></table>',
  plugins: [tables(), tableColumns()], // tables must be installed first
});
const form = createTableColumnForm(formHost, editor, {
  onError: (error) => console.error(error),
});

// With an actual caret or table selection in this table:
tableCommands(editor).selectColumn();
const columns = tableColumnCommands(editor);
const state = columns.getState();
const changed = columns.setWidth('180px');
editor.undo();
editor.redo();
columns.setWidth(false); // remove affected cell widths

form.destroy();
editor.destroy();
```

`formHost` must be an empty connected external HTML element, outside every
contenteditable. The form contains a localized width field, Apply/Reset actions
and a column interval summary. `createTableColumnForm` returns `element`,
`refresh()` and `destroy()`; options accept a literal `label` and `onError`.
The form preserves its captured selection through field focus and refuses newer
editor intent, document replacement, read-only, composition or host loss.

In the width field, ArrowUp/ArrowDown adjust a valid 20–1000px draft by 10px;
hold Shift for 50px steps. Values stop at the limits. Empty or invalid drafts
are left unchanged. These keys edit only the draft: activate Apply or press
unmodified Enter to change the table and create an undoable action.

## Width and selection rules

`setWidth` accepts a canonical integer CSS value from `'20px'` through `'1000px'`,
or `false` to reset. Unitless numbers, percentages, decimals and other units are
not supported. Arguments are validated even when there is no eligible table.
Missing/unsupported/stale targets, read-only and composition refuse changes.
A no-op preserves redo and pending formatting.

The current caret or explicit table selection determines an inclusive logical
column interval. The plugin expands it through **all rows** until it includes
whole colspan cells. Every affected column is formatted in every row, including
rows outside the original selection. For example, selecting one column beneath
a two-column heading includes both columns. A 180px logical width writes 360px
on that heading and 180px on each single-column cell. A rowspan origin is processed
once. A merged-cell aggregate above 4000px rejects the entire change before writes.

`getState()` returns `{ disabled, width, startColumn, endColumn }`. Bounds are
zero-based and inclusive, or `-1` when disabled. `width` is a common canonical pixel
string, `false` for unset, or `'mixed'` for nonuniform/noncanonical cell widths.
Merged-cell width is divided by its colspan when deriving this state.

The command preserves actual cells, text, spans, unrelated styles and columns.
Reset removes the affected cells' own CSS width and legacy width attributes.
Changes use one undoable action; reset is undoable too. HTML/JSON and supported
rectangular clipboard operations retain allowed cell widths.

Existing simple column metadata is supported too: one direct `COLGROUP` with
exactly one direct `COL` per logical grid column, no `span` on the group or columns,
and no direct table-level `COL`. Other column layouts are refused. Applying or
resetting also updates the selected existing `COL` widths and removes their legacy
width attributes, preserving those nodes, unselected columns and the table width.
The plugin never creates or rebuilds a `COLGROUP`. Uniform canonical column widths
can supply the state when cell widths are unset; conflicting or noncanonical
column/cell values report `'mixed'`.

## Preferred width and later structure changes

This is a **CSS preferred width**, not a fixed table layout or a guarantee of
exact browser pixels. Content, table sizing and available space can affect final
geometry. There is no pointer drag resizing or independent COL/COLGROUP model.
Existing merge/split commands keep their existing width policy; the plugin does
not persist a separate logical-width model through arbitrary structural edits.
After such edits, inspect the current state and explicitly apply a width if needed.
