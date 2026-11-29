<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useData } from 'vitepress';
import { createEditor } from '@morfira-dev/wysiwyg';
import type { Editor } from '@morfira-dev/wysiwyg';
import { documentIO } from '@morfira-dev/wysiwyg/plugins/document-io';
import { createDocumentIO } from '@morfira-dev/wysiwyg/ui/document-io';
import type { DocumentIOController } from '@morfira-dev/wysiwyg/ui/document-io';
import '@morfira-dev/wysiwyg/style.css';
import '@morfira-dev/wysiwyg/ui/document-io.css';

const { lang } = useData();
const ru = computed(() => lang.value === 'ru');
const t = (russian: string, english: string) => ru.value ? russian : english;
const host = ref<HTMLElement>();
const controls = ref<HTMLElement>();
const readonly = ref(false);
const ready = ref(false);
const status = ref('');
let editor: Editor | undefined;
let io: DocumentIOController | undefined;
const open = () => {
  if (!editor || !io) return;
  if (!editor.isReadOnly()) {
    editor.focus();
    const paragraph = editor.surface.querySelector('p') ?? editor.surface;
    const range = paragraph.ownerDocument.createRange();
    range.selectNodeContents(paragraph);
    range.collapse(false);
    const native = paragraph.ownerDocument.getSelection();
    native?.removeAllRanges();
    native?.addRange(range);
  }
  io.open();
};
const undo = () => editor?.undo();
const redo = () => editor?.redo();
onMounted(() => {
  if (!host.value || !controls.value) return;
  editor = createEditor(host.value, {
    value: `<p>${t('Мой исходный черновик.', 'My original draft.')}</p>`,
    locale: ru.value ? 'ru' : 'en', plugins: [documentIO()],
  });
  io = createDocumentIO(controls.value, editor, {
    onError: () => { status.value = t('Не удалось обработать документ. Исправьте исходный текст.', 'The document could not be processed. Correct the source text.'); },
  });
  ready.value = true;
});
watch(readonly, (value) => editor?.setReadOnly(value));
watch(ru, (value) => editor?.setLocale(value ? 'ru' : 'en'));
onBeforeUnmount(() => {
  io?.destroy();
  editor?.destroy();
});
</script>

<template>
  <section class="document-io-example vp-raw">
    <p>{{ t('Откройте диалог, выберите HTML, JSON или Markdown и проверьте исходный текст перед заменой. Экспорт доступен и в режиме чтения.', 'Open the dialog, choose HTML, JSON or Markdown and check the source before replacement. Export is also available in read-only mode.') }}</p>
    <div class="document-io-actions">
      <button type="button" :disabled="!ready" @click="open">{{ t('Импорт и экспорт документа', 'Import and export document') }}</button>
      <button type="button" :disabled="!ready || readonly" @click="undo">Undo</button>
      <button type="button" :disabled="!ready || readonly" @click="redo">Redo</button>
      <label><input v-model="readonly" type="checkbox"> {{ t('Только чтение', 'Read only') }}</label>
    </div>
    <p role="status">{{ status }}</p>
    <div ref="host" />
    <div ref="controls" />
  </section>
</template>

<style scoped>
.document-io-example { margin-block: 24px; padding: 16px; border: 1px solid var(--vp-c-divider); border-radius: 12px; }
.document-io-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-block: 12px; align-items: center; }
.document-io-actions button { padding: 7px 10px; border: 1px solid var(--vp-c-divider); border-radius: 6px; }
.document-io-actions button:disabled { opacity: .45; }
.document-io-actions label { display: inline-flex; align-items: center; gap: 6px; }
</style>
