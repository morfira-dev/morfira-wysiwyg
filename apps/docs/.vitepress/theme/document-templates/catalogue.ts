import type { DocumentTemplate } from '@morfira-dev/wysiwyg/plugins/templates';

/** Application-owned example data; labels do not translate an existing document. */
export const exampleTemplates = (ru: boolean): readonly DocumentTemplate[] => [
  { id: 'article', label: ru ? 'Статья' : 'Article', document: { version: 1, children: [
    { type: 'element', tag: 'h2', attributes: {}, children: [{ type: 'text', text: ru ? 'Заголовок статьи' : 'Article heading' }] },
    { type: 'element', tag: 'p', attributes: {}, children: [{ type: 'text', text: ru ? 'Введение и основная мысль.' : 'Introduction and main idea.' }] },
  ] } },
  { id: 'instruction', label: ru ? 'Инструкция' : 'Instruction', document: { version: 1, children: [
    { type: 'element', tag: 'h2', attributes: {}, children: [{ type: 'text', text: ru ? 'Как выполнить задачу' : 'How to complete the task' }] },
    { type: 'element', tag: 'ol', attributes: {}, children: [
      { type: 'element', tag: 'li', attributes: {}, children: [{ type: 'text', text: ru ? 'Подготовьте данные.' : 'Prepare the data.' }] },
      { type: 'element', tag: 'li', attributes: {}, children: [{ type: 'text', text: ru ? 'Проверьте результат.' : 'Verify the result.' }] },
    ] },
  ] } },
  { id: 'table', label: ru ? 'Таблица' : 'Table', document: { version: 1, children: [
    { type: 'element', tag: 'table', attributes: {}, children: [
      { type: 'element', tag: 'tr', attributes: {}, children: [
        { type: 'element', tag: 'th', attributes: { scope: 'col' }, children: [{ type: 'text', text: ru ? 'Показатель' : 'Metric' }] },
        { type: 'element', tag: 'th', attributes: { scope: 'col' }, children: [{ type: 'text', text: ru ? 'Значение' : 'Value' }] },
      ] },
      { type: 'element', tag: 'tr', attributes: {}, children: [
        { type: 'element', tag: 'td', attributes: {}, children: [{ type: 'text', text: ru ? 'Пример' : 'Example' }] },
        { type: 'element', tag: 'td', attributes: {}, children: [{ type: 'text', text: '42' }] },
      ] },
    ] },
  ] } },
  { id: 'callout', label: ru ? 'Информационный блок' : 'Information block', document: { version: 1, children: [
    { type: 'element', tag: 'blockquote', attributes: {}, children: [{ type: 'element', tag: 'p', attributes: {}, children: [{ type: 'text', text: ru ? 'Важно: проверьте данные перед публикацией.' : 'Important: review the data before publishing.' }] }] },
  ] } },
];
