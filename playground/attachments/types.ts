import type { Editor } from '@morfira-dev/wysiwyg';
import type { AttachmentCommands, AttachmentValue, AttachmentUploadContext } from '@morfira-dev/wysiwyg/plugins/attachments';
import type { AttachmentFormController } from '@morfira-dev/wysiwyg/ui/attachments';
export interface AttachmentPending { readonly context: AttachmentUploadContext; readonly resolve: (value: AttachmentValue) => void; readonly reject: (reason: unknown) => void; }
declare global { interface Window { attachmentFixture: { editor: Editor; api: AttachmentCommands; form: AttachmentFormController; pending: AttachmentPending[]; }; } }
