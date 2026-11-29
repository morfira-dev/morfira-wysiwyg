export const tableColumnFormMessages = {
  en: {
    label: 'Table column widths', width: 'Column width', apply: 'Apply column width', reset: 'Reset column width',
    columns: 'Columns', mixed: 'Mixed widths', unset: 'Automatic width', ready: 'Choose a table cell or selection.',
    keyboardHint: 'Arrow Up/Down: 10px; Shift: 50px. Apply or Enter to update the table.',
    applied: 'Column widths updated.', error: 'Use an integer from 20px through 1000px.', stale: 'The table selection changed. Select the target again.',
  },
  ru: {
    label: 'Ширина столбцов таблицы', width: 'Ширина столбца', apply: 'Применить ширину столбцов', reset: 'Сбросить ширину столбцов',
    columns: 'Столбцы', mixed: 'Разная ширина', unset: 'Автоматическая ширина', ready: 'Выберите ячейку или область таблицы.',
    keyboardHint: 'Стрелки вверх/вниз: 10px; с Shift: 50px. Примените или нажмите Enter для изменения таблицы.',
    applied: 'Ширина столбцов обновлена.', error: 'Укажите целое число от 20px до 1000px.', stale: 'Выделение таблицы изменилось. Выберите цель снова.',
  },
} as const;
