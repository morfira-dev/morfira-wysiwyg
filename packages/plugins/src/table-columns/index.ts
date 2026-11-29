import type { Editor, EditorPlugin } from '@morfira-dev/wysiwyg-core';
import { readGrid } from '../tables/grid.js';
import { tableCommands } from '../tables/plugin.js';
import { sameTablePropertyTarget, tablePropertyTarget } from '../table-properties/target.js';
import { writeStyle } from '../table-properties/values.js';
import type { TableColumnPlan } from './internal-types.js';
import type { TableColumnCommands, TableColumnState } from './types.js';

export type { TableColumnCommands, TableColumnState } from './types.js';

const key = 'table-columns';
const checkedWidth = (width: string | false): number | false => {
  if (width === false) return false;
  if (typeof width !== 'string' || !/^[1-9]\d{1,3}px$/.test(width)) throw new TypeError('Column width must be an integer from 20px through 1000px, or false.');
  const pixels = Number(width.slice(0, -2));
  if (pixels < 20 || pixels > 1000) throw new RangeError('Column width must be between 20px and 1000px.');
  return pixels;
};
const plan = (editor: Editor): TableColumnPlan | undefined => {
  const target = tablePropertyTarget(editor);
  if (!target) return;
  const grid = readGrid(target.table);
  const groups = [...target.table.children].filter((element) => element.tagName === 'COLGROUP');
  if (groups.length > 1 || [...target.table.children].some((element) => element.tagName === 'COL')) return;
  let columns: HTMLTableColElement[] | undefined;
  if (groups.length) {
    const group = groups[0]!;
    if (group.hasAttribute('span') || [...group.children].some((element) => element.tagName !== 'COL' || element.hasAttribute('span'))
      || [...group.childNodes].some((node) => node.nodeType !== 1 && (node.nodeType !== 3 || !!node.textContent?.trim()))) return;
    columns = [...group.children] as HTMLTableColElement[];
    if (columns.length !== grid.columns) return;
  }
  let start = target.rectangle.left;
  let end = target.rectangle.right;
  let expanded = true;
  while (expanded) {
    expanded = false;
    for (const cell of grid.cells) {
      const right = cell.column + cell.colspan - 1;
      if (cell.column > end || right < start) continue;
      if (cell.column < start) { start = cell.column; expanded = true; }
      if (right > end) { end = right; expanded = true; }
    }
  }
  return { target, grid, start, end, columns, cells: grid.cells.filter((cell) => cell.column >= start && cell.column + cell.colspan - 1 <= end) };
};
const samePlan = (expected: TableColumnPlan, actual: TableColumnPlan): boolean => sameTablePropertyTarget(expected.target, actual.target)
  && expected.start === actual.start && expected.end === actual.end && expected.grid.cells.length === actual.grid.cells.length
  && (expected.columns?.length ?? 0) === (actual.columns?.length ?? 0)
  && (!expected.columns || expected.columns.every((column, index) => column === actual.columns?.[index]))
  && expected.grid.cells.every((cell, index) => {
    const other = actual.grid.cells[index]!;
    return cell.element === other.element && cell.row === other.row && cell.column === other.column
      && cell.rowspan === other.rowspan && cell.colspan === other.colspan;
  });
const widthState = (target: TableColumnPlan): string | false => {
  let common: string | false | undefined;
  for (const cell of target.cells) {
    const raw = cell.element.style.width || cell.element.getAttribute('width');
    let value: string | false = false;
    if (raw) {
      if (!/^[1-9]\d{0,3}px$/.test(raw)) return 'mixed';
      const perColumn = Number(raw.slice(0, -2)) / cell.colspan;
      if (!Number.isInteger(perColumn) || perColumn < 20 || perColumn > 1000) return 'mixed';
      value = `${perColumn}px`;
    }
    if (common === undefined) common = value;
    else if (common !== value) return 'mixed';
  }
  const cellWidth = common ?? false;
  let columnWidth: string | false | undefined;
  for (const column of target.columns?.slice(target.start, target.end + 1) ?? []) {
    const raw = column.style.width || column.getAttribute('width');
    let value: string | false = false;
    if (raw) {
      if (!/^[1-9]\d{1,3}px$/.test(raw) || Number(raw.slice(0, -2)) < 20 || Number(raw.slice(0, -2)) > 1000) return 'mixed';
      value = raw;
    }
    if (columnWidth === undefined) columnWidth = value;
    else if (columnWidth !== value) return 'mixed';
  }
  if (columnWidth && cellWidth && columnWidth !== cellWidth) return 'mixed';
  return columnWidth || cellWidth;
};
const sameRange = (first: Range, second: Range): boolean => first.startContainer === second.startContainer
  && first.startOffset === second.startOffset && first.endContainer === second.endContainer && first.endOffset === second.endOffset;

export const tableColumns = (): EditorPlugin => ({
  name: key,
  setup: (editor) => {
    tableCommands(editor);
    const root = editor.surface;
    let disposed = false;
    let composing = false;
    const active = () => { if (disposed) throw new Error('Table columns has been disposed.'); };
    const mutable = () => !disposed && !composing && !editor.isReadOnly() && root.isConnected;
    const commands: TableColumnCommands = {
      getState: (): TableColumnState => {
        active();
        const target = plan(editor);
        if (!target || !mutable()) return { disabled: true, width: false, startColumn: -1, endColumn: -1 };
        return { disabled: false, width: widthState(target), startColumn: target.start, endColumn: target.end };
      },
      setWidth: (input) => {
        active();
        const width = checkedWidth(input);
        if (!mutable()) return false;
        const expected = plan(editor);
        if (!expected) return false;
        if (width !== false && expected.cells.some((cell) => width * cell.colspan > 4000)) throw new RangeError('A merged cell preferred width must not exceed 4000px.');
        const changes = expected.cells.some(({ element, colspan }) => element.hasAttribute('width')
          || (element.style.width || false) !== (width === false ? false : `${width * colspan}px`))
          || expected.columns?.slice(expected.start, expected.end + 1).some((column) => column.hasAttribute('width')
            || (column.style.width || false) !== (width === false ? false : `${width}px`));
        if (!changes) return false;
        const before = editor.getHTML();
        const handle = editor.selection.capture();
        if (!handle && !expected.target.explicit) return false;
        const range = handle ? editor.selection.getRange(handle) : undefined;
        const refusal = new Error('The table column target changed during focus.');
        let changed = false;
        try {
          editor.transact(() => {
            const actual = mutable() ? plan(editor) : undefined;
            const native = root.ownerDocument.getSelection();
            const currentRange = native?.rangeCount === 1 ? native.getRangeAt(0) : undefined;
            if (!actual || !samePlan(expected, actual) || editor.getHTML() !== before
              || handle && (!editor.selection.isCurrent(handle) || !range || !currentRange || !sameRange(range, currentRange))) throw refusal;
            for (const cell of actual.cells) {
              cell.element.removeAttribute('width');
              writeStyle(cell.element, 'width', width === false ? false : `${width * cell.colspan}px`);
            }
            for (const column of actual.columns?.slice(actual.start, actual.end + 1) ?? []) {
              column.removeAttribute('width');
              writeStyle(column, 'width', width === false ? false : `${width}px`);
            }
            changed = true;
          });
          return changed && !disposed && editor.getHTML() !== before;
        }
        catch (error) {
          if (error !== refusal) throw error;
          return false;
        }
        finally { if (handle) editor.selection.release(handle); }
      },
    };
    const unregister = editor.providePlugin<TableColumnCommands>(key, commands);
    const start = () => { composing = true; };
    const end = () => { composing = false; };
    root.addEventListener('compositionstart', start);
    root.addEventListener('compositionend', end);
    const stopChange = editor.subscribe((change) => { if (change.source === 'api') composing = false; });
    const stopReadonly = editor.events.on('readonlychange', (value) => { if (value) composing = false; });
    return () => {
      if (disposed) return;
      disposed = true;
      stopChange();
      stopReadonly();
      root.removeEventListener('compositionstart', start);
      root.removeEventListener('compositionend', end);
      unregister();
    };
  },
});

export const tableColumnCommands = (editor: Editor): TableColumnCommands => {
  const commands = editor.getPlugin<TableColumnCommands>(key);
  if (!commands) throw new Error('Install tableColumns() after tables().');
  return commands;
};
