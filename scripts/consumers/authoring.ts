import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { build } from 'esbuild';

// Focused real-archive integration for the optional everyday-authoring modules.
const repository = resolve('.');
const temporary = await mkdtemp(join(tmpdir(), 'morfira-authoring-'));
try {
  const archives = join(temporary, 'archives');
  await mkdir(archives);
  for (const name of ['core', 'plugins', 'wysiwyg']) {
    const directory = join(repository, 'packages', name);
    const manifest = JSON.parse(await readFile(join(directory, 'package.json'), 'utf8')) as { name: string; version: string };
    execFileSync('pnpm', ['pack', '--pack-destination', archives], { cwd: directory, stdio: 'pipe' });
    const archive = `${manifest.name.replace('@', '').replace('/', '-')}-${manifest.version}.tgz`;
    const destination = join(temporary, 'node_modules', manifest.name);
    await mkdir(destination, { recursive: true });
    execFileSync('tar', ['-xzf', join(archives, archive), '--strip-components=1', '-C', destination]);
  }
  const entries = ['sdk', 'ui/source', 'plugins/block-navigation', 'plugins/text-layout', 'plugins/format-painter', 'plugins/code-blocks', 'ui/text-layout', 'ui/format-painter', 'ui/code-blocks', 'content-view', 'plugins/tables', 'plugins/attachments', 'plugins/document-anchors', 'plugins/templates', 'ui/attachments', 'ui/templates', 'plugins/document-io', 'ui/document-io', 'plugins/table-columns', 'ui/table-columns'];
  const imports = entries.map((entry, index) => `import * as feature${index} from '@morfira-dev/wysiwyg/${entry}';`).join('\n');
  const retain = `export default [${entries.map((_, index) => `feature${index}`).join(',')}];`;
  const entry = join(temporary, 'entry.ts');
  await writeFile(entry, `${imports}
import type { Editor, EditorDocument, EditorNodePositionHandle, EditorMappedNodePosition } from '@morfira-dev/wysiwyg';
import { createContentView } from '@morfira-dev/wysiwyg/content-view';
import type { ContentViewController, ContentViewOptions } from '@morfira-dev/wysiwyg/content-view';
import { tableCommands } from '@morfira-dev/wysiwyg/plugins/tables';
import { attachments, attachmentCommands, attachmentSchema, attachmentUploadChange } from '@morfira-dev/wysiwyg/plugins/attachments';
import type { AttachmentCommands, AttachmentOptions, AttachmentPatch, AttachmentSelection, AttachmentUploadOptions, AttachmentUploadProgress, AttachmentUploadContext, AttachmentUploadState, AttachmentValue } from '@morfira-dev/wysiwyg/plugins/attachments';
import { documentAnchors, documentAnchorCommands, documentAnchorSchema } from '@morfira-dev/wysiwyg/plugins/document-anchors';
import type { DocumentAnchorCommands, DocumentAnchorEntry } from '@morfira-dev/wysiwyg/plugins/document-anchors';
import { templates, templateCommands } from '@morfira-dev/wysiwyg/plugins/templates';
import type { DocumentTemplate, TemplatesOptions, TemplateSummary, TemplateCommands } from '@morfira-dev/wysiwyg/plugins/templates';
import { createAttachmentForm } from '@morfira-dev/wysiwyg/ui/attachments';
import type { AttachmentFormController, AttachmentFormOptions, AttachmentFormValues } from '@morfira-dev/wysiwyg/ui/attachments';
import { documentIO, documentIOCommands } from '@morfira-dev/wysiwyg/plugins/document-io';
import type { DocumentFormat, DocumentIOInput, DocumentIOPreview, DocumentIOExport, DocumentIOCommands } from '@morfira-dev/wysiwyg/plugins/document-io';
import { createDocumentIO } from '@morfira-dev/wysiwyg/ui/document-io';
import type { DocumentIOController, DocumentIOOptions } from '@morfira-dev/wysiwyg/ui/document-io';
import { createTemplatePicker, templatePickerMessages } from '@morfira-dev/wysiwyg/ui/templates';
import type { TemplatePickerController, TemplatePickerOptions } from '@morfira-dev/wysiwyg/ui/templates';
const checkTableColumnsBoundary = (editor: Editor, host: HTMLElement) => {
  const commands = feature18.tableColumnCommands(editor);
  const state: import('@morfira-dev/wysiwyg/plugins/table-columns').TableColumnState = commands.getState();
  const changed: boolean = commands.setWidth('120px');
  const ui: import('@morfira-dev/wysiwyg/ui/table-columns').TableColumnFormController = feature19.createTableColumnForm(host, editor, { label: 'Columns' });
  ui.refresh();
  ui.destroy();
  return { plugin: feature18.tableColumns(), state, changed };
};
const checkDocumentIOBoundary = (editor: Editor, host: HTMLElement) => {
  const format: DocumentFormat = 'json';
  const input: DocumentIOInput = { format, content: '{"version":1,"children":[]}' };
  const commands: DocumentIOCommands = documentIOCommands(editor);
  const preview: DocumentIOPreview = commands.preview(input);
  const exported: DocumentIOExport = commands.export(format);
  const accepted: boolean = commands.import(input);
  const options: DocumentIOOptions = { label: 'Document files' };
  const ui: DocumentIOController = createDocumentIO(host, editor, options);
  ui.open();
  ui.close();
  ui.destroy();
  return { plugin: documentIO(), preview, exported, accepted };
};
const checkTableSelectionBoundary = (editor: Editor): void => {
  const commands = tableCommands(editor);
  commands.selectRow();
  commands.selectColumn();
  commands.selectTable();
};
const checkPublishedContentBoundary = (host: HTMLElement, value: EditorDocument): EditorDocument => {
  const options: ContentViewOptions = { value, images: 'omit', links: 'text', attachments: 'text', internalLinks: 'navigate', schema: [...attachmentSchema, ...documentAnchorSchema] };
  const view: ContentViewController = createContentView(host, options);
  view.setJSON(value);
  view.setHTML('<p>Published text</p>');
  const document = view.getJSON();
  const html: string = view.getHTML();
  const navigated: boolean = view.navigateToHeading('introduction');
  view.destroy();
  return document;
};
const checkNewEditorBoundary = (editor: Editor) => {
  const inserted: boolean = editor.insertTextAtCaret('literal');
  const handle: EditorNodePositionHandle | undefined = editor.positions.trackNode([0], 0);
  const point: EditorMappedNodePosition | undefined = handle ? editor.positions.resolveNode(handle) : undefined;
  if (handle) editor.positions.releaseNode(handle);
  return { inserted, point };
};
const checkNewAuthoringBoundary = (editor: Editor, host: HTMLElement, heading: HTMLHeadingElement, document: EditorDocument, file: File) => {
  const value: AttachmentValue = { url: '/files/guide.pdf', name: 'Guide.pdf', size: 42, mime: 'application/pdf' };
  const uploadOptions: AttachmentUploadOptions = { onProgress: (progress: AttachmentUploadProgress) => void progress.loaded };
  const options: AttachmentOptions = { upload: async (_file: File, context: AttachmentUploadContext) => {
    context.reportProgress({ loaded: 1, total: 42 });
    return value;
  } };
  const attachment: AttachmentCommands = attachmentCommands(editor);
  const selected: AttachmentSelection | undefined = attachment.getSelected();
  const state: AttachmentUploadState = attachment.getUploadState();
  const patch: AttachmentPatch = { name: 'Updated.pdf' };
  if (selected) attachment.update(selected.element, patch);
  const pending: Promise<boolean> = attachment.upload(file, uploadOptions);
  editor.events.on(attachmentUploadChange, (next: AttachmentUploadState) => void next.status)();
  const anchors: DocumentAnchorCommands = documentAnchorCommands(editor);
  const headings: readonly DocumentAnchorEntry[] = anchors.list();
  anchors.set(heading, 'introduction');
  const link: string | undefined = anchors.getLink(heading);
  anchors.insertLink('introduction', 'Introduction');
  anchors.navigate('introduction');
  anchors.remove(heading);
  const template: DocumentTemplate = { id: 'article', label: 'Article', document };
  const templateOptions: TemplatesOptions = { catalogue: [template] };
  const commands: TemplateCommands = templateCommands(editor);
  const summaries: readonly TemplateSummary[] = commands.list();
  const copied: DocumentTemplate = commands.get(template.id);
  commands.insert(template.id);
  commands.replace(template.id);
  const formOptions: AttachmentFormOptions = { label: 'Files' };
  const form: AttachmentFormController = createAttachmentForm(host, editor, formOptions);
  const drafts: AttachmentFormValues = form.getValues();
  form.setValues(drafts);
  form.destroy();
  const pickerOptions: TemplatePickerOptions = { label: 'Templates' };
  const picker: TemplatePickerController = createTemplatePicker(host, editor, pickerOptions);
  picker.destroy();
  return { plugins: [attachments(options), documentAnchors(), templates(templateOptions)], state, pending, headings, link, summaries, copied, templatePickerMessages };
};
${retain}`);
  execFileSync(process.execPath, [join(repository, 'node_modules/typescript/bin/tsc'), '--noEmit', '--strict', '--skipLibCheck', '--module', 'ESNext', '--moduleResolution', 'Bundler', '--target', 'ES2022', '--lib', 'ES2022,DOM,DOM.Iterable', entry], { cwd: temporary, stdio: 'pipe' });
  const result = await build({ entryPoints: [entry], bundle: true, platform: 'browser', format: 'esm', write: false, metafile: true, tsconfigRaw: { compilerOptions: {} }, logLevel: 'silent' });
  assert.ok(Object.keys(result.metafile!.inputs).every((input) => !resolve(input).startsWith(`${repository}/packages/`)), 'Archive consumers must not resolve workspace sources or artifacts.');
  execFileSync(process.execPath, ['--input-type=module', '--eval', `
    import assert from 'node:assert/strict';
    const modules = await Promise.all(${JSON.stringify(entries)}.map((entry) => import('@morfira-dev/wysiwyg/' + entry)));
    for (const feature of modules) {
      assert.ok(Object.values(feature).some((value) => typeof value === 'function'));
    }
    const sdk = modules[0];
    assert.equal(typeof sdk.createInlineNodeViews, 'function');
    assert.equal(typeof sdk.structuralCommands, 'function');
    assert.equal(typeof modules[1].createSourceEditor, 'function');
    assert.equal(typeof modules[9].createContentView, 'function');
    assert.equal(typeof modules[10].tableCommands, 'function');
    assert.equal(typeof modules[11].attachments, 'function');
    assert.equal(typeof modules[11].attachmentCommands, 'function');
    assert.ok(Array.isArray(modules[11].attachmentSchema));
    assert.equal(typeof modules[12].documentAnchors, 'function');
    assert.equal(typeof modules[12].documentAnchorCommands, 'function');
    assert.ok(Array.isArray(modules[12].documentAnchorSchema));
    assert.equal(typeof modules[13].templates, 'function');
    assert.equal(typeof modules[13].templateCommands, 'function');
    assert.equal(typeof modules[14].createAttachmentForm, 'function');
    assert.equal(typeof modules[15].createTemplatePicker, 'function');
    assert.equal(typeof modules[16].documentIO, 'function');
    assert.equal(typeof modules[16].documentIOCommands, 'function');
    assert.equal(typeof modules[17].createDocumentIO, 'function');
    assert.equal(typeof modules[18].tableColumns, 'function');
    assert.equal(typeof modules[18].tableColumnCommands, 'function');
    assert.equal(typeof modules[19].createTableColumnForm, 'function');
    for (const entry of ['plugins/attachments.css', 'ui/attachments.css', 'ui/templates.css', 'ui/document-io.css', 'ui/table-columns.css']) {
      assert.ok(import.meta.resolve('@morfira-dev/wysiwyg/' + entry).endsWith('/dist/' + entry));
    }
    assert.equal(typeof globalThis.document, 'undefined');
  `], { cwd: temporary, stdio: 'pipe' });
  assert.match(await readFile(join(temporary, 'node_modules/@morfira-dev/wysiwyg/dist/content-view.css'), 'utf8'), /\.mw-content-view/);
  for (const [entry, selector] of [['ui/table-columns.css', /\.mw-table-column/], ['ui/document-io.css', /\.mw-document-io/], ['plugins/attachments.css', /\.mw-content/], ['ui/attachments.css', /\.mw-attachment-form/], ['ui/templates.css', /\.mw-template-picker/]] as const) {
    assert.match(await readFile(join(temporary, 'node_modules/@morfira-dev/wysiwyg/dist', entry), 'utf8'), selector);
  }
  console.log('Authoring archive smoke: twenty public subpaths typecheck/bundle from actual tarballs and import without a browser; authoring types, content-view projection options and optional CSS are packaged.');
}
finally {
  await rm(temporary, { recursive: true, force: true });
}
