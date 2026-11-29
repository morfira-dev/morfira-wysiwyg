export interface TemplatePickerOptions {
  readonly label?: string;
  readonly onError?: (error: unknown) => void;
}
export interface TemplatePickerController {
  readonly element: HTMLDialogElement;
  open(): boolean;
  close(): void;
  isOpen(): boolean;
  destroy(): void;
}
