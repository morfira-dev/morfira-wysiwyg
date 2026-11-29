export const documentIOMessages = {
  en: {
    title: 'Import and export document', format: 'Document format', source: 'Document source',
    file: 'Read a local document', check: 'Check document', preview: 'Literal normalized preview',
    confirm: 'Replace the entire document', apply: 'Apply document', cancel: 'Cancel', download: 'Download document',
    pending: 'Check this draft before applying. The document is unchanged.', checked: 'Checked. Review the literal preview and confirm replacement.',
    invalid: 'The document could not be accepted. Correct the draft and check again.', reading: 'Reading local file…',
    markdownWarning: 'Markdown supports a limited formatting profile; unsupported semantic nodes cannot be exported.',
    readonly: 'Read-only: export is available; importing is disabled.', stale: 'The session changed. Open the dialog again.',
  },
  ru: {
    title: 'Импорт и экспорт документа', format: 'Формат документа', source: 'Исходник документа',
    file: 'Прочитать локальный документ', check: 'Проверить документ', preview: 'Буквальный нормализованный предпросмотр',
    confirm: 'Заменить весь документ', apply: 'Применить документ', cancel: 'Отмена', download: 'Скачать документ',
    pending: 'Проверьте черновик перед применением. Документ не изменён.', checked: 'Проверено. Изучите текст предпросмотра и подтвердите замену.',
    invalid: 'Документ не принят. Исправьте черновик и проверьте снова.', reading: 'Чтение локального файла…',
    markdownWarning: 'Markdown поддерживает ограниченный набор оформления; неподдерживаемые семантические узлы нельзя экспортировать.',
    readonly: 'Только чтение: экспорт доступен, импорт отключён.', stale: 'Сеанс изменился. Откройте окно снова.',
  },
} as const;
