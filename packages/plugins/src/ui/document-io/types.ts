import type { documentIOMessages } from './messages.js';
export interface DocumentIOOptions {
  readonly label?: string;
  readonly onError?: (error: unknown) => void;
}
export interface DocumentIOController {
  readonly element: HTMLDialogElement;
  open(): boolean;
  close(): void;
  isOpen(): boolean;
  destroy(): void;
}
export type DocumentIOMessageKey = keyof typeof documentIOMessages.en;
