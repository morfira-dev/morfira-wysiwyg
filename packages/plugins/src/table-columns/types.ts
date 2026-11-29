export interface TableColumnState {
  readonly disabled: boolean;
  readonly width: string | false | 'mixed';
  readonly startColumn: number;
  readonly endColumn: number;
}
export interface TableColumnCommands {
  getState(): TableColumnState;
  setWidth(width: string | false): boolean;
}
