<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useId, watch } from 'vue';
import { useData } from 'vitepress';
import { createEditor } from '@morfira-dev/wysiwyg';
import type { Editor, EditorSelectionHandle } from '@morfira-dev/wysiwyg';
import { documentAnchors, documentAnchorCommands, documentAnchorSchema } from '@morfira-dev/wysiwyg/plugins/document-anchors';
import type { DocumentAnchorEntry } from '@morfira-dev/wysiwyg/plugins/document-anchors';
import { createContentView } from '@morfira-dev/wysiwyg/content-view';
import type { ContentViewController } from '@morfira-dev/wysiwyg/content-view';
import '@morfira-dev/wysiwyg/style.css';
import '@morfira-dev/wysiwyg/content-view.css';

const { lang } = useData();
const t = (ru: string, en: string) => lang.value === 'ru' ? ru : en;
const selectId = `document-heading-${useId()}`;
const host = ref<HTMLElement>();
const readerHost = ref<HTMLElement>();
const fragmentField = ref<HTMLInputElement>();
const entries = shallowRef<readonly DocumentAnchorEntry[]>([]);
const selected = ref(0);
const id = ref('overview');
const label = ref('Read the section');
const fragment = ref('');
const status = ref('');
const readOnly = ref(false);
const current = ref(false);
const ready = ref(false);
const snapshot = ref('');
let editor: Editor | undefined;
let reader: ContentViewController | undefined;
let target: HTMLHeadingElement | undefined;
let linkSelection: EditorSelectionHandle | undefined;
let revision = 0;
let targetRevision = -1;
let disposed = false;
let stop: (() => void) | undefined;
let stopSelection: (() => void) | undefined;
const chosen = computed(() => entries.value[selected.value]);
const unique = computed(() => current.value && !!chosen.value?.id && !chosen.value.duplicate);
const refresh = () => {
  if (!editor) return;
  entries.value = documentAnchorCommands(editor).list();
  current.value = !!target && targetRevision === revision && entries.value.some((entry) => entry.heading === target);
};
const releaseLink = () => {
  if (editor && linkSelection) editor.selection.release(linkSelection);
  linkSelection = undefined;
};
const inspect = () => {
  target = chosen.value?.heading;
  targetRevision = revision;
  id.value = chosen.value?.id ?? '';
  fragment.value = '';
  refresh();
};
const run = (action: () => boolean) => {
  if (disposed || !editor) return;
  try { status.value = action() ? t('Готово', 'Done') : t('Действие отклонено. Выберите актуальную цель.', 'Action refused. Inspect the current target.'); }
  catch { status.value = t('ID недопустим или уже используется. Документ сохранён.', 'The ID is invalid or already used. Document retained.'); }
  refresh();
};
const assign = () => run(() => current.value && !!target && documentAnchorCommands(editor!).set(target, id.value));
const remove = () => run(() => current.value && !!target && documentAnchorCommands(editor!).remove(target));
const showFragment = () => {
  if (!editor || !current.value || !target) return;
  fragment.value = documentAnchorCommands(editor).getLink(target) ?? '';
};
const copy = async () => {
  showFragment();
  if (!fragment.value || disposed) return;
  const epoch = revision;
  const value = fragment.value;
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable.');
    await navigator.clipboard.writeText(value);
    if (!disposed && revision === epoch && fragment.value === value) status.value = t('Логическая ссылка скопирована', 'Logical fragment copied');
  }
  catch {
    if (disposed || revision !== epoch || fragment.value !== value) return;
    fragmentField.value?.focus();
    fragmentField.value?.select();
    status.value = t('Выделенную ссылку можно скопировать вручную.', 'Copy the selected fragment manually.');
  }
};
const placeCaret = () => {
  if (!editor || readOnly.value) return;
  releaseLink();
  editor.focus();
  const paragraph = editor.surface.querySelector('p:last-child');
  if (!paragraph) return;
  const range = paragraph.ownerDocument.createRange();
  range.selectNodeContents(paragraph);
  range.collapse(false);
  const selection = paragraph.ownerDocument.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
  linkSelection = editor.selection.capture();
};
const insert = () => run(() => {
  if (!editor || !unique.value || !chosen.value?.id || !linkSelection || !editor.selection.isCurrent(linkSelection)) return false;
  const expected = editor.selection.getRange(linkSelection);
  const native = editor.surface.ownerDocument.getSelection();
  const actual = native?.rangeCount === 1 ? native.getRangeAt(0) : undefined;
  if (!expected || native && native.rangeCount > 1 || actual && (actual.startContainer !== expected.startContainer
    || actual.startOffset !== expected.startOffset || actual.endContainer !== expected.endContainer || actual.endOffset !== expected.endOffset)) return false;
  if (!editor.selection.restore(linkSelection)) return false;
  return documentAnchorCommands(editor).insertLink(chosen.value.id, label.value);
});
const navigate = () => run(() => !!chosen.value?.id && documentAnchorCommands(editor!).navigate(chosen.value.id));
const publish = () => {
  if (!editor || !reader) return;
  const value = editor.getJSON();
  reader.setJSON(value);
  snapshot.value = JSON.stringify(value, null, 2);
};
const undo = () => { editor?.undo(); refresh(); };
watch(readOnly, (value) => {
  releaseLink();
  current.value = false;
  target = undefined;
  editor?.setReadOnly(value);
});
watch(lang, (value) => editor?.setLocale(value === 'ru' ? 'ru' : 'en'));
onMounted(() => {
  if (!host.value || !readerHost.value) return;
  editor = createEditor(host.value, {
    locale: lang.value === 'ru' ? 'ru' : 'en',
    value: '<h2 data-heading-id="overview">Overview</h2><p>Start here.</p><h3 data-heading-id="details">Details</h3><p>More information.</p><p>Links: </p>',
    plugins: [documentAnchors()],
  });
  reader = createContentView(readerHost.value, { schema: documentAnchorSchema, internalLinks: 'navigate' });
  stop = editor.subscribe(() => { revision++; releaseLink(); refresh(); });
  stopSelection = editor.onSelectionChange(() => {
    if (!editor || !linkSelection || editor.surface.ownerDocument.activeElement !== editor.surface) return;
    const expected = editor.selection.getRange(linkSelection);
    const native = editor.surface.ownerDocument.getSelection();
    const actual = native?.rangeCount === 1 ? native.getRangeAt(0) : undefined;
    if (!expected || actual && (actual.startContainer !== expected.startContainer || actual.startOffset !== expected.startOffset
      || actual.endContainer !== expected.endContainer || actual.endOffset !== expected.endOffset)) releaseLink();
  });
  refresh();
  inspect();
  publish();
  ready.value = true;
});
onBeforeUnmount(() => {
  disposed = true;
  releaseLink();
  stop?.();
  stopSelection?.();
  reader?.destroy();
  editor?.destroy();
});
</script>

<template>
  <section class="document-anchors-example vp-raw">
    <div class="document-anchor-fields">
      <div><label :for="selectId">{{ t('Заголовок', 'Heading') }}</label><select :id="selectId" v-model="selected" @change="inspect"><option v-for="(entry, index) in entries" :key="index" :value="index">{{ entry.title || '—' }}</option></select></div>
      <label>{{ t('Логический ID', 'Logical ID') }}<input v-model="id" maxlength="64"></label>
    </div>
    <div class="document-anchor-actions" @pointerdown="(event) => { if ((event.target as Element).closest('button')) event.preventDefault(); }">
      <button type="button" :disabled="!ready" @click="inspect">{{ t('Выбрать заголовок', 'Inspect heading') }}</button>
      <button type="button" :disabled="!current || readOnly" @click="assign">{{ t('Назначить ID', 'Assign ID') }}</button>
      <button type="button" :disabled="!current || readOnly" @click="remove">{{ t('Убрать ID', 'Remove ID') }}</button>
      <button type="button" :disabled="!unique" @click="showFragment">{{ t('Показать ссылку', 'Show fragment') }}</button>
      <button type="button" :disabled="!unique" @click="copy">{{ t('Копировать ссылку', 'Copy fragment') }}</button>
      <button type="button" :disabled="!chosen?.id || chosen.duplicate" @click="navigate">{{ t('Перейти к заголовку', 'Go to heading') }}</button>
      <button type="button" :disabled="!ready || readOnly" @click="undo">Undo</button>
      <label><input v-model="readOnly" type="checkbox"> {{ t('Только чтение', 'Read only') }}</label>
    </div>
    <p v-if="chosen?.duplicate" role="alert">{{ t('ID повторяется: переход отключён до исправления.', 'Duplicate ID: navigation is disabled until repaired.') }}</p>
    <label v-if="fragment">{{ t('Логическая ссылка', 'Logical fragment') }}<input ref="fragmentField" :value="fragment" readonly></label>
    <p role="status">{{ status }}</p>
    <div ref="host" />
    <div class="document-anchor-fields"><label>{{ t('Текст новой ссылки', 'New link label') }}<input v-model="label" maxlength="20000"></label></div>
    <div class="document-anchor-actions" @pointerdown="(event) => { if ((event.target as Element).closest('button')) event.preventDefault(); }">
      <button type="button" :disabled="!ready || readOnly" @click="placeCaret">{{ t('Курсор в конец документа', 'Place link caret') }}</button>
      <button type="button" :disabled="!unique || readOnly" @click="insert">{{ t('Вставить внутреннюю ссылку', 'Insert internal link') }}</button>
      <button type="button" :disabled="!ready" @click="publish">{{ t('Показать сохранённый JSON', 'Display saved JSON') }}</button>
    </div>
    <h3>{{ t('Независимый просмотр', 'Independent reader') }}</h3>
    <div ref="readerHost" class="document-anchor-reader" />
    <details v-if="snapshot"><summary>{{ t('Сохранённый документ', 'Saved document') }}</summary><pre>{{ snapshot }}</pre></details>
  </section>
</template>

<style scoped>
.document-anchors-example { margin-block: 1.5rem; padding: 1rem; border: 1px solid var(--vp-c-divider); border-radius: 12px; }
.document-anchor-fields, .document-anchor-actions { display: flex; flex-wrap: wrap; gap: .5rem; margin-block: .75rem; }
.document-anchor-fields > label, .document-anchor-fields > div { display: grid; flex: 1 1 160px; gap: .25rem; min-width: 0; }
.document-anchor-fields input, .document-anchor-fields select { padding: .4rem; border: 1px solid var(--vp-c-divider); border-radius: 6px; min-width: 0; width: 100%; }
.document-anchor-actions button { padding: .4rem .65rem; border: 1px solid var(--vp-c-divider); border-radius: 6px; }
.document-anchor-actions button:disabled { opacity: .5; }
.document-anchor-reader { padding: 1rem; border: 1px solid var(--vp-c-divider); border-radius: 8px; }
.document-anchors-example pre { max-height: 220px; overflow: auto; }
</style>
