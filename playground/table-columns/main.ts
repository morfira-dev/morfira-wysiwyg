import { createEditor } from '@morfira-dev/wysiwyg';
import { tables, tableCommands } from '@morfira-dev/wysiwyg/plugins/tables';
import { tableColumns, tableColumnCommands } from '@morfira-dev/wysiwyg/plugins/table-columns';
import '@morfira-dev/wysiwyg/style.css';
import './types.js';

const editor = createEditor(document.querySelector<HTMLElement>('#editor')!, {
  locale: 'en', plugins: [tables(), tableColumns()],
  value: '<table><tbody><tr><td rowspan="2"><p><strong>A</strong></p></td><td><p>B</p></td><td><p>C</p></td></tr><tr><td colspan="2"><p><em>D</em></p></td></tr></tbody></table><p>After</p>',
});
editor.focus();
const range = document.createRange();
range.selectNodeContents(editor.surface.querySelector('td p')!);
range.collapse(true);
document.getSelection()!.removeAllRanges();
document.getSelection()!.addRange(range);
window.tableColumnsFixture = { editor, api: tableColumnCommands(editor), tables: tableCommands(editor) };
