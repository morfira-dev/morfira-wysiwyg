import { createEditor } from '@morfira-dev/wysiwyg';
import { attachments, attachmentCommands } from '@morfira-dev/wysiwyg/plugins/attachments';
import type { AttachmentValue } from '@morfira-dev/wysiwyg/plugins/attachments';
import { createAttachmentForm } from '@morfira-dev/wysiwyg/ui/attachments';
import type { AttachmentPending } from './types.js';
import '@morfira-dev/wysiwyg/style.css';
import '@morfira-dev/wysiwyg/plugins/attachments.css';
import '@morfira-dev/wysiwyg/ui/attachments.css';
const pending: AttachmentPending[] = [];
const editor = createEditor(document.querySelector<HTMLElement>('#editor')!, {
  value: '<p>Before after</p>', locale: 'en', plugins: [attachments({ upload: (_file, context) => new Promise<AttachmentValue>((resolve, reject) => pending.push({ context, resolve, reject })) })],
});
const api = attachmentCommands(editor);
const form = createAttachmentForm(document.querySelector<HTMLElement>('#controls')!, editor);
document.querySelector('#open')!.addEventListener('pointerdown', (event) => event.preventDefault());
document.querySelector('#open')!.addEventListener('click', () => form.open());
editor.focus();
editor.setSelection(7);
Object.assign(window, { attachmentFixture: { editor, api, form, pending } });
