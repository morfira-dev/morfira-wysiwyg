export interface AttachmentFormValues { url: string; name: string; size: string; mime: string; }
export interface AttachmentFormOptions { readonly label?: string; readonly onError?: (error: unknown) => void; }
export interface AttachmentFormController {
  readonly element: HTMLDialogElement;
  open(): void;
  close(): void;
  isOpen(): boolean;
  refresh(): void;
  getValues(): AttachmentFormValues;
  setValues(values: Partial<AttachmentFormValues>): void;
  destroy(): void;
}
