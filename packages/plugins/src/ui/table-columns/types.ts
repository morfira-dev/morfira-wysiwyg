import type { TableSelectionState } from '../../tables/types.js';
import type { tableColumnFormMessages } from './messages.js';
export interface TableColumnFormOptions {
  readonly label?: string;
  readonly onError?: (error: unknown) => void;
}
export interface TableColumnFormController {
  readonly element: HTMLElement;
  refresh(): void;
  destroy(): void;
}
export interface TableColumnFormTarget {
  readonly range: Range;
  readonly state: TableSelectionState;
  readonly revision: number;
}
export type TableColumnFormMessageKey = keyof typeof tableColumnFormMessages.en;
