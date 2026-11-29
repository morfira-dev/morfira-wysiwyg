<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useData } from 'vitepress';
import { createEditor } from '@morfira-dev/wysiwyg';
import type { Editor } from '@morfira-dev/wysiwyg';
import { templates, templateCommands } from '@morfira-dev/wysiwyg/plugins/templates';
import { createTemplatePicker } from '@morfira-dev/wysiwyg/ui/templates';
import type { TemplatePickerController } from '@morfira-dev/wysiwyg/ui/templates';
import { createContentView } from '@morfira-dev/wysiwyg/content-view';
import type { ContentViewController } from '@morfira-dev/wysiwyg/content-view';
import { exampleTemplates } from './document-templates/catalogue.js';
import '@morfira-dev/wysiwyg/style.css';
import '@morfira-dev/wysiwyg/plugins/tables.css';
import '@morfira-dev/wysiwyg/ui/templates.css';
import '@morfira-dev/wysiwyg/content-view.css';

const { lang } = useData();
const ru = computed(() => lang.value === 'ru');
const t = (russian: string, english: string) => ru.value ? russian : english;
const host = ref<HTMLElement>();
const controls = ref<HTMLElement>();
const readerHost = ref<HTMLElement>();
const readonly = ref(false);
const ready = ref(false);
const selected = ref('article');
const catalogue = exampleTemplates(ru.value);
const status = ref('');
let editor: Editor | undefined;
let picker: TemplatePickerController | undefined;
let reader: ContentViewController | undefined;
const placeCaret = () => {
  if (!editor) return;
  editor.focus();
  editor.setSelection(editor.getText().length);
};
const open = () => {
  if (!editor || !picker) return;
  placeCaret();
  picker.open();
};
const insert = () => {
  if (!editor) return;
  placeCaret();
  try { status.value = templateCommands(editor).insert(selected.value) ? t('Фрагмент вставлен', 'Fragment inserted') : t('Вставка отклонена', 'Insertion refused'); }
  catch { status.value = t('Вставка недоступна для этой позиции', 'Insertion is unavailable at this position'); }
};
const publish = () => {
  if (!editor || !reader) return;
  reader.setJSON(JSON.parse(JSON.stringify(editor.getJSON())));
  status.value = t('Показан сохранённый снимок', 'Saved snapshot displayed');
};
const undo = () => editor?.undo();
onMounted(() => {
  if (!host.value || !controls.value || !readerHost.value) return;
  editor = createEditor(host.value, { value: `<p>${ru.value ? 'Мой черновик.' : 'My draft.'}</p>`, locale: ru.value ? 'ru' : 'en', plugins: [templates({ catalogue })] });
  picker = createTemplatePicker(controls.value, editor);
  reader = createContentView(readerHost.value, { value: editor.getJSON() });
  ready.value = true;
});
watch(readonly, (value) => editor?.setReadOnly(value));
watch(ru, (value) => editor?.setLocale(value ? 'ru' : 'en'));
onBeforeUnmount(() => {
  picker?.destroy();
  reader?.destroy();
  editor?.destroy();
});
</script>

<template>
  <section class="document-templates-example vp-raw">
    <p>{{ t('Выберите фрагмент для вставки или откройте отдельный выбор для полной замены документа с подтверждением. Каталог принадлежит приложению.', 'Choose a fragment to insert, or open the separate picker for confirmed whole-document replacement. The catalogue belongs to the application.') }}</p>
    <div class="document-template-actions">
      <select v-model="selected" :aria-label="t('Фрагмент', 'Fragment')"><option v-for="item in catalogue" :key="item.id" :value="item.id">{{ item.label }}</option></select>
      <button type="button" :disabled="!ready || readonly" @click="insert">{{ t('Вставить выбранный фрагмент', 'Insert selected fragment') }}</button>
      <button type="button" :disabled="!ready || readonly" @click="open">{{ t('Открыть выбор шаблона', 'Open template picker') }}</button>
      <button type="button" :disabled="!ready || readonly" @click="undo">Undo</button>
      <button type="button" :disabled="!ready" @click="publish">{{ t('Показать читателю', 'Show to reader') }}</button>
      <label><input v-model="readonly" type="checkbox"> {{ t('Только чтение', 'Read only') }}</label>
    </div>
    <p role="status">{{ status }}</p>
    <div ref="host" />
    <div ref="controls" />
    <h3>{{ t('Сохранённый контент', 'Saved content') }}</h3>
    <div ref="readerHost" />
  </section>
</template>

<style scoped>
.document-templates-example { margin-block: 24px; padding: 16px; border: 1px solid var(--vp-c-divider); border-radius: 12px; }
.document-template-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-block: 12px; align-items: center; }
.document-template-actions button,.document-template-actions select { padding: 7px 10px; border: 1px solid var(--vp-c-divider); border-radius: 6px; }
.document-template-actions button:disabled { opacity: .45; }
.document-template-actions label { display: inline-flex; align-items: center; gap: 6px; }
</style>
