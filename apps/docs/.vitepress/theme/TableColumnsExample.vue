<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useData } from 'vitepress';
import { createEditor } from '@morfira-dev/wysiwyg';
import type { Editor } from '@morfira-dev/wysiwyg';
import { tables, tableCommands } from '@morfira-dev/wysiwyg/plugins/tables';
import { tableColumns } from '@morfira-dev/wysiwyg/plugins/table-columns';
import { createTableColumnForm } from '@morfira-dev/wysiwyg/ui/table-columns';
import type { TableColumnFormController } from '@morfira-dev/wysiwyg/ui/table-columns';
import '@morfira-dev/wysiwyg/style.css';
import '@morfira-dev/wysiwyg/plugins/tables.css';
import '@morfira-dev/wysiwyg/ui/table-columns.css';

const { lang } = useData();
const ru = computed(() => lang.value === 'ru');
const t = (russian: string, english: string) => ru.value ? russian : english;
const host = ref<HTMLElement>();
const actions = ref<HTMLElement>();
const formHost = ref<HTMLElement>();
const readonly = ref(false);
const ready = ref(false);
const status = ref('');
let editor: Editor | undefined;
let form: TableColumnFormController | undefined;
let stopSelectionHost: (() => void) | undefined;
const select = (column: number) => {
  if (!editor) return;
  try {
    editor.focus();
    const cell = editor.surface.querySelectorAll('tr')[1]?.querySelectorAll('td')[column];
    if (!cell) return;
    const range = cell.ownerDocument.createRange();
    range.selectNodeContents(cell);
    range.collapse(true);
    const native = cell.ownerDocument.getSelection();
    native?.removeAllRanges();
    native?.addRange(range);
    const api = tableCommands(editor);
    api.select({ row: 1, column });
    api.selectColumn();
    form?.refresh();
    status.value = '';
  }
  catch { status.value = t('Выделение недоступно.', 'Selection is unavailable.'); }
};
const undo = () => { editor?.undo(); form?.refresh(); };
const redo = () => { editor?.redo(); form?.refresh(); };
onMounted(() => {
  if (!host.value || !actions.value || !formHost.value) return;
  const name = t('Команда', 'Team');
  const metrics = t('Показатели', 'Metrics');
  const note = t('Примечание', 'Note');
  editor = createEditor(host.value, {
    value: `<table><tr><th>${name}</th><th colspan="2">${metrics}</th><th>${note}</th></tr><tr><td rowspan="2">North</td><td>Tea</td><td>12</td><td>A</td></tr><tr><td>Coffee</td><td>8</td><td>B</td></tr></table><p></p>`,
    locale: ru.value ? 'ru' : 'en', plugins: [tables(), tableColumns()],
  });
  stopSelectionHost = tableCommands(editor).registerSelectionHost(actions.value);
  form = createTableColumnForm(formHost.value, editor, {
    onError: () => { status.value = t('Ширину применить не удалось.', 'The width could not be applied.'); },
  });
  ready.value = true;
  select(1);
});
watch(readonly, (value) => { editor?.setReadOnly(value); form?.refresh(); });
watch(ru, (value) => { editor?.setLocale(value ? 'ru' : 'en'); form?.refresh(); });
onBeforeUnmount(() => {
  form?.destroy();
  stopSelectionHost?.();
  editor?.destroy();
});
</script>

<template>
  <section class="table-columns-example vp-raw">
    <p>{{ t('Выделите показатели: общий заголовок объединяет два логических столбца, поэтому ширина применяется к обоим во всех строках. Ячейка North занимает две строки и сохраняется.', 'Select metrics: the shared heading spans two logical columns, so width applies to both in every row. The North cell spans two rows and is preserved.') }}</p>
    <div ref="actions" class="table-column-actions" @pointerdown="(event) => { if ((event.target as Element).closest('button')) event.preventDefault(); }">
      <button type="button" :disabled="!ready || readonly" @click="select(1)">{{ t('Выделить столбцы показателей', 'Select metric columns') }}</button>
      <button type="button" :disabled="!ready || readonly" @click="select(0)">{{ t('Выделить первый столбец', 'Select first column') }}</button>
      <button type="button" :disabled="!ready || readonly" @click="undo">Undo</button>
      <button type="button" :disabled="!ready || readonly" @click="redo">Redo</button>
      <label><input v-model="readonly" type="checkbox"> {{ t('Только чтение', 'Read only') }}</label>
    </div>
    <p role="status">{{ status }}</p>
    <div ref="host" />
    <div ref="formHost" />
    <p>{{ t('В поле ширины: ↑/↓ — шаг 10px, Shift+↑/↓ — 50px. Изменения применяются кнопкой или Enter.', 'In the width field: ↑/↓ steps by 10px, Shift+↑/↓ by 50px. Apply the draft with the button or Enter.') }}</p>
    <p>{{ t('Это предпочтительная ширина CSS: содержимое и доступное место могут изменить фактическую геометрию таблицы.', 'This is a preferred CSS width: content and available space may change the actual table geometry.') }}</p>
  </section>
</template>

<style scoped>
.table-columns-example { margin-block: 24px; padding: 16px; border: 1px solid var(--vp-c-divider); border-radius: 12px; }
.table-column-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-block: 12px; align-items: center; }
.table-column-actions button { padding: 7px 10px; border: 1px solid var(--vp-c-divider); border-radius: 6px; }
.table-column-actions button:disabled { opacity: .45; }
.table-column-actions label { display: inline-flex; align-items: center; gap: 6px; }
</style>
