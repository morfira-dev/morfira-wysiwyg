import type { GridCell, TableGrid, TableSelectionState } from '../tables/types.js';

export interface TableColumnPlan {
  readonly target: TableSelectionState;
  readonly grid: TableGrid;
  readonly cells: readonly GridCell[];
  readonly start: number;
  readonly end: number;
  readonly columns?: readonly HTMLTableColElement[];
}
