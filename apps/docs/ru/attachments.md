<script setup>
import AttachmentsExample from '../.vitepress/theme/AttachmentsExample.vue';
</script>

# Файловые вложения

Подключите необязательное атомарное вложение с буквальным именем, адресом,
размером в байтах и типом содержимого. Транспорт и хранилище принадлежат приложению.
Редактор не читает байты файла, не конвертирует документы, не встраивает PDF-viewer
и не начинает скачивание автоматически.

<AttachmentsExample />

Нажмите **Вложить файл…**, задайте относительный либо HTTP(S)-адрес и имя, вставьте.
Выделите вложение и снова откройте окно для обновления или удаления. Успешная
правка — один Undo. Выбор файла показывает прогресс, отмену и повтор после ошибки.
**Следующая загрузка с ошибкой** имитирует один сбой. Байты файла в этом примере
не читаются и не отправляются; возвращаемый адрес не означает сохранённый файл.

## Плагин и готовая форма

```ts
import { createEditor } from '@morfira-dev/wysiwyg';
import { attachments, attachmentCommands } from '@morfira-dev/wysiwyg/plugins/attachments';
import { createAttachmentForm } from '@morfira-dev/wysiwyg/ui/attachments';
import '@morfira-dev/wysiwyg/style.css';
import '@morfira-dev/wysiwyg/plugins/attachments.css';
import '@morfira-dev/wysiwyg/ui/attachments.css';

const editor = createEditor(editorHost, {
  plugins: [attachments({ upload: applicationUpload, maxFileSize: 20 * 1024 * 1024 })],
});
const form = createAttachmentForm(dialogHost, editor);
const open = () => form.open();
openButton.addEventListener('click', open);
// При удалении: снять listener, form.destroy(), затем editor.destroy().
```

`dialogHost` — пустой подключённый контейнер вне содержимого редактора. Нативное
окно изначально закрыто. Открывайте его явным действием после выбора позиции;
сохраняйте выделение при переходе к внешним controls. Есть `open`, `close`,
`isOpen`, `refresh`, `getValues`, `setValues`, `destroy`. Enter применяет обновление
выбранного узла или вставку; обработанный Enter, модификаторы и IME остаются своим
владельцам. Escape отменяет сеанс. Ошибочные поля можно исправить, смена языка
сохраняет черновик. Во время загрузки окно остаётся видимым, но не блокирует фокус редактора; после исправимой ошибки или отмены загрузки возвращаются модальность и фокус поля. Read-only и composition блокируют правки и закрывают окно.

## Команды и метаданные

```ts
const api = attachmentCommands(editor);
api.insert({ url: '/files/report.pdf', name: 'Report.pdf', size: 12345, mime: 'application/pdf' });
const element = editor.surface.querySelector<HTMLElement>('[data-mw-node="mw:attachment"]');
if (element) {
  api.select(element);
  api.update(element, { name: 'Renamed.pdf' });
  const value = api.read(element);
  // api.remove(element);
}
```

`AttachmentValue`: `url`, `name`, необязательные `size` и `mime`. Имя — непустой
однострочный буквальный текст до 256 UTF-16 единиц; MIME — до 128 единиц. Размер —
целое от 0 до 1000000000000. Метаданные не подтверждают содержимое файла или права.
`update(element, patch)` использует настоящий узел; Undo/reload могут пересоздать
его, поэтому нужен новый поиск. `getSelected()` возвращает `{ element, value }`
только при точном выделении узла вложения.

Лимит файла по умолчанию 20 MiB. `upload(file, { signal?, onProgress? })` возвращает
`Promise<boolean>`: отменённый/устаревший результат — false, ошибка транспорта или
метаданных отклоняет Promise. `isUploading`, `getUploadState`, `cancelUpload`
относятся к одному экземпляру. `attachmentUploadChange` — типизированное событие.
Закрытие чужой формы не отменяет загрузку приложения: форма владеет только своим
signal. Правка, API-замена, read-only, composition, другая загрузка и destroy
отзывают право вставки. Поздний результат и progress не выбирают новую цель.

Callback приложения получает `(file, { signal, reportProgress })` и возвращает
валидный `AttachmentValue`. Сервер проверяет авторизацию, права, тип/размер файла
и хранение; transport должен учитывать отмену. Отмена клиента не откатывает запись,
которую сервер уже принял.

## Сохранение и показ читателю

Передайте `attachmentSchema` в `schema` читателя и сохраняйте JSON схемы v1.
`mw:attachment` — span с текстом имени, `data-url`, необязательными `data-size` и
`data-mime`; runtime-атрибуты атома не входят в канонический экспорт. JSON без
нужной схемы отклоняется; HTML может перейти в обычный текст по правилам кодека.

```ts
import { attachmentSchema } from '@morfira-dev/wysiwyg/plugins/attachments';
import { createContentView } from '@morfira-dev/wysiwyg/content-view';
import '@morfira-dev/wysiwyg/content-view.css';
const view = createContentView(readerHost, {
  value: savedDocument, schema: attachmentSchema,
  attachments: 'text', // Явный 'navigate' включает безопасные HTTP(S)-ссылки.
});
```

Общий валидатор URL может сохранить безопасный адрес, не являющийся файловым;
команды и навигация читателя не делают его действием вложения. Команды отвергают
blob/data/script и protocol-relative URL. Явный переход не гарантирует принудительное
скачивание: результат зависит от браузера, ответа и серверного Content-Disposition.
Ресурс не открывается до явного действия читателя.
