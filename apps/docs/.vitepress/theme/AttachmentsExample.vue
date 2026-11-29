<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useData } from 'vitepress';
import { createEditor } from '@morfira-dev/wysiwyg';
import type { Editor } from '@morfira-dev/wysiwyg';
import { attachments, attachmentSchema } from '@morfira-dev/wysiwyg/plugins/attachments';
import { createContentView } from '@morfira-dev/wysiwyg/content-view';
import type { ContentViewController } from '@morfira-dev/wysiwyg/content-view';
import { createAttachmentForm } from '@morfira-dev/wysiwyg/ui/attachments';
import type { AttachmentFormController } from '@morfira-dev/wysiwyg/ui/attachments';
import '@morfira-dev/wysiwyg/style.css';
import '@morfira-dev/wysiwyg/content-view.css';
import '@morfira-dev/wysiwyg/plugins/attachments.css';
import '@morfira-dev/wysiwyg/ui/attachments.css';
const { lang } = useData();
const t = (ru: string, en: string) => lang.value === 'ru' ? ru : en;
const host = ref<HTMLElement>();
const controls = ref<HTMLElement>();
const readerHost = ref<HTMLElement>();
const allowLinks = ref(false);
const ready = ref(false);
const readOnly = ref(false);
const failNext = ref(false);
const saved = ref('');
let editor: Editor | undefined;
let form: AttachmentFormController | undefined;
let reader: ContentViewController | undefined;
const open = () => form?.open();
const save = () => {
  if (!editor || !reader) return;
  const value = editor.getJSON();
  saved.value = JSON.stringify(value, null, 2);
  reader.setJSON(value);
};
watch(allowLinks, (value) => {
  if (!reader || !readerHost.value) return;
  const document = reader.getJSON();
  reader.destroy();
  reader = createContentView(readerHost.value, { value: document, schema: attachmentSchema, attachments: value ? 'navigate' : 'text' });
});
watch(readOnly, (value) => editor?.setReadOnly(value));
watch(lang, (value) => editor?.setLocale(value === 'ru' ? 'ru' : 'en'));
onMounted(() => {
  if (!host.value || !controls.value) return;
  editor = createEditor(host.value, {
    locale: lang.value === 'ru' ? 'ru' : 'en', value: '<p>Files for the article: </p>',
    plugins: [attachments({ upload: async (file, context) => {
      const failed = failNext.value;
      failNext.value = false;
      const wait = () => new Promise<void>((resolve, reject) => {
        if (context.signal.aborted) { reject(new DOMException('Cancelled.', 'AbortError')); return; }
        const cancel = () => {
          clearTimeout(timer);
          context.signal.removeEventListener('abort', cancel);
          reject(new DOMException('Cancelled.', 'AbortError'));
        };
        const timer = setTimeout(() => {
          context.signal.removeEventListener('abort', cancel);
          resolve();
        }, 250);
        context.signal.addEventListener('abort', cancel, { once: true });
      });
      context.reportProgress({ loaded: 0, total: file.size });
      await wait();
      context.reportProgress({ loaded: Math.floor(file.size / 2), total: file.size });
      await wait();
      if (failed) throw new Error('Simulated failure.');
      context.reportProgress({ loaded: file.size, total: file.size });
      return { url: '/example-attachment.txt', name: file.name, size: file.size, ...(file.type ? { mime: file.type } : {}) };
    } })],
  });
  form = createAttachmentForm(controls.value, editor);
  if (readerHost.value) reader = createContentView(readerHost.value, { schema: attachmentSchema });
  editor.focus();
  editor.setSelection(editor.getText().length);
  ready.value = true;
});
onBeforeUnmount(() => {
  form?.destroy();
  reader?.destroy();
  editor?.destroy();
});
</script>

<template>
  <section class="attachments-example vp-raw">
    <p>{{ t('Вложение хранит имя, адрес и метаданные. Здесь загрузка имитируется локально: байты файла не читаются и никуда не отправляются. Имя и размер взяты из выбранного файла; ссылка открывает отдельный демонстрационный текст, а не выбранный файл.', 'An attachment stores a name, address and metadata. Upload is simulated locally here: file bytes are neither read nor sent anywhere. The name and size come from your chosen file; the link opens a separate sample text, rather than your file.') }}</p>
    <div class="attachment-demo-actions">
      <button type="button" :disabled="!ready || readOnly" @pointerdown.prevent @click="open">{{ t('Вложить файл…', 'Attach a file…') }}</button>
      <button type="button" :disabled="!ready" @click="save">{{ t('Показать JSON вложений', 'Show attachment JSON') }}</button>
      <label><input v-model="readOnly" type="checkbox">{{ t('Только чтение', 'Read only') }}</label>
      <label><input v-model="failNext" type="checkbox">{{ t('Следующая загрузка с ошибкой', 'Fail next upload') }}</label>
    </div>
    <div ref="host" />
    <div ref="controls" />
    <label><input v-model="allowLinks" type="checkbox">{{ t('Разрешить ссылки для читателя', 'Enable attachment links for the reader') }}</label>
    <div ref="readerHost" class="attachment-demo-reader" />
    <pre v-if="saved" class="attachment-demo-json">{{ saved }}</pre>
  </section>
</template>

<style scoped>
.attachments-example { margin-block: 24px; }
.attachment-demo-actions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-block: 12px; }
.attachment-demo-actions button { padding: 8px; border: 1px solid var(--vp-c-divider); border-radius: 6px; }
.attachment-demo-actions label { display: inline-flex; gap: 4px; }
.attachment-demo-json { max-height: 260px; overflow: auto; }
</style>
