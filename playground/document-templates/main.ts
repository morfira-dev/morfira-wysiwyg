import { createEditor } from '@morfira-dev/wysiwyg';
import { templates, templateCommands } from '@morfira-dev/wysiwyg/plugins/templates';
import { createTemplatePicker } from '@morfira-dev/wysiwyg/ui/templates';
import '@morfira-dev/wysiwyg/style.css';
import '@morfira-dev/wysiwyg/ui/templates.css';
import './types.js';

const editor = createEditor(document.querySelector<HTMLElement>('#editor')!, {
  value: '<p>Before text</p>', locale: 'en',
  plugins: [templates({ catalogue: [
    { id: 'article', label: 'Article', document: { version: 1, children: [
      { type: 'element', tag: 'h2', attributes: {}, children: [{ type: 'text', text: 'New heading' }] },
      { type: 'element', tag: 'p', attributes: {}, children: [{ type: 'text', text: 'Template body' }] },
    ] } },
    { id: 'inline', label: 'Inline note', document: { version: 1, children: [{ type: 'text', text: 'NOTE' }] } },
    { id: 'unsafe', label: '<b>Literal label</b>', document: { version: 1, children: [
      { type: 'element', tag: 'p', attributes: {}, children: [{ type: 'text', text: '<img src=x onerror=alert(1)>' }] },
      { type: 'element', tag: 'img', attributes: { src: 'https://templates.example/photo.png', alt: 'Image' }, children: [] },
    ] } },
  ] })],
});
const ui = createTemplatePicker(document.querySelector<HTMLElement>('#picker')!, editor);
document.querySelector('#open')!.addEventListener('click', () => ui.open());
Object.assign(window, { templateEditor: editor, templateAPI: templateCommands(editor), templateUI: ui, templateFactory: templates, templateCreateEditor: createEditor });
