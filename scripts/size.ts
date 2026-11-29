import { readdir, readFile, writeFile } from 'node:fs/promises';
import { gzipSync, brotliCompressSync } from 'node:zlib';
import { compile } from 'svelte/compiler';
import { build, transform } from 'esbuild';
import { fileURLToPath } from 'node:url';

const report: Record<string, { raw: number; gzip: number; brotli: number; }> = {};
let failed = false;
for (const name of ['core', 'plugins', 'vue', 'react', 'svelte', 'angular', 'web-component']) {
  const path = `packages/${name}/dist`;
  const files = (await readdir(path)).filter((file) => /\.(js|css)$/.test(file));
  for (const extension of ['js', 'css']) {
    const entryMap = name === 'plugins' ? JSON.parse(await readFile(`${path}/entries.json`, 'utf8')) as Record<string, string[]> : undefined;
    const buffers = await Promise.all(files.filter((file) => file.endsWith(`.${extension}`) && (!entryMap || (extension === 'js' ? entryMap.tables.includes(file) : file === 'tables.css'))).map((file) => readFile(`${path}/${file}`)));
    if (name === 'svelte' && extension === 'js') {
      const source = await readFile(`${path}/MorfiraEditor.svelte`, 'utf8');
      const compiled = compile(source, { filename: 'MorfiraEditor.svelte', generate: 'client', dev: false });
      const minified = await transform(compiled.js.code, { minify: true, charset: 'utf8', format: 'esm', target: 'es2022' });
      buffers.push(Buffer.from(minified.code));
    }
    if (!buffers.length) continue;
    report[`${name}.${extension}`] = buffers.reduce((size, buffer) => ({ raw: size.raw + buffer.length, gzip: size.gzip + gzipSync(buffer).length, brotli: size.brotli + brotliCompressSync(buffer).length }), { raw: 0, gzip: 0, brotli: 0 });
  }
  if (name === 'plugins') {
    const entries = JSON.parse(await readFile(`${path}/entries.json`, 'utf8')) as Record<string, string[]>;
    for (const [group, selectedEntries] of [['suggestions-set', ['mentions', 'slash', 'suggestions']], ['all-plugins', Object.keys(entries).filter((entry) => !entry.startsWith('ui/') && !entry.startsWith('presets/') && !entry.startsWith('codecs/'))], ['ui-forms', ['ui/links', 'ui/images', 'ui/search']]] as const) {
      const selected = [...new Set(selectedEntries.flatMap((entry) => entries[entry]))];
      const buffers = await Promise.all(selected.map((file) => readFile(`${path}/${file}`)));
      report[`${group}.js`] = buffers.reduce((size, buffer) => ({ raw: size.raw + buffer.length, gzip: size.gzip + gzipSync(buffer).length, brotli: size.brotli + brotliCompressSync(buffer).length }), { raw: 0, gzip: 0, brotli: 0 });
    }
    const checklistCSS = await readFile(`${path}/checklists.css`);
    report['checklists.css'] = { raw: checklistCSS.length, gzip: gzipSync(checklistCSS).length, brotli: brotliCompressSync(checklistCSS).length };
    if (checklistCSS.length > 2000) { console.error('checklists: exceeds 2000 byte CSS budget'); failed = true; }
    const css = await readFile(`${path}/suggestions.css`); report['suggestions.css'] = { raw: css.length, gzip: gzipSync(css).length, brotli: brotliCompressSync(css).length };
    const formCSS = await readFile(`${path}/ui/forms.css`); report['ui-forms.css'] = { raw: formCSS.length, gzip: gzipSync(formCSS).length, brotli: brotliCompressSync(formCSS).length };
    const pickerCSS = await readFile(`${path}/ui/table-picker.css`);
    report['ui-table-picker.css'] = { raw: pickerCSS.length, gzip: gzipSync(pickerCSS).length, brotli: brotliCompressSync(pickerCSS).length };
    if (pickerCSS.length > 2000) { console.error('table-picker: exceeds 2000 raw CSS byte budget'); failed = true; }
    for (const [feature, budget] of [['media', 5000], ['formula', 5000], ['preview', 3000], ['save-state', 2000], ['print', 4000], ['outline', 3000]] as const) {
      const css = await readFile(`${path}/ui/${feature}.css`);
      report[`ui-${feature}.css`] = { raw: css.length, gzip: gzipSync(css).length, brotli: brotliCompressSync(css).length };
      if (css.length > budget) { console.error(`${feature}: exceeds ${budget} raw CSS byte budget`); failed = true; }
    }
    const fullscreenCSS = await readFile(`${path}/ui/fullscreen.css`);
    report['ui-fullscreen.css'] = { raw: fullscreenCSS.length, gzip: gzipSync(fullscreenCSS).length, brotli: brotliCompressSync(fullscreenCSS).length };
    if (fullscreenCSS.length > 2000) { console.error('fullscreen: exceeds 2000 raw CSS byte budget'); failed = true; }
    const contentViewCSS = await readFile(`${path}/content-view.css`);
    report['content-view.css'] = { raw: contentViewCSS.length, gzip: gzipSync(contentViewCSS).length, brotli: brotliCompressSync(contentViewCSS).length };
    if (contentViewCSS.length > 4000) { console.error('content-view: exceeds 4000 raw CSS byte guard'); failed = true; }
    const characterCSS = await readFile(`${path}/ui/special-characters.css`);
    report['ui-special-characters.css'] = { raw: characterCSS.length, gzip: gzipSync(characterCSS).length, brotli: brotliCompressSync(characterCSS).length };
    if (characterCSS.length > 3000) { console.error('special characters: exceeds 3000 raw CSS byte budget'); failed = true; }
    const tableCSS = await readFile(`${path}/ui/contextual-table.css`);
    report['ui-contextual-table.css'] = { raw: tableCSS.length, gzip: gzipSync(tableCSS).length, brotli: brotliCompressSync(tableCSS).length };
    if (tableCSS.length > 3000) { console.error('contextual-table: exceeds 3000 raw CSS byte budget'); failed = true; }
    const imageCSS = await readFile(`${path}/ui/contextual-image.css`);
    report['ui-contextual-image.css'] = { raw: imageCSS.length, gzip: gzipSync(imageCSS).length, brotli: brotliCompressSync(imageCSS).length };
    if (imageCSS.length > 3000) { console.error('contextual-image: exceeds 3000 raw CSS byte budget'); failed = true; }
    const resizeCSS = await readFile(`${path}/ui/image-resize.css`);
    report['ui-image-resize.css'] = { raw: resizeCSS.length, gzip: gzipSync(resizeCSS).length, brotli: brotliCompressSync(resizeCSS).length };
    if (resizeCSS.length > 3000) { console.error('image-resize: exceeds 3000 raw CSS byte budget'); failed = true; }
    const linkCSS = await readFile(`${path}/ui/contextual-link.css`);
    report['ui-contextual-link.css'] = { raw: linkCSS.length, gzip: gzipSync(linkCSS).length, brotli: brotliCompressSync(linkCSS).length };
    if (linkCSS.length > 3000) { console.error('contextual-link: exceeds 3000 raw CSS byte budget'); failed = true; }
    const contextualCSS = await readFile(`${path}/ui/contextual.css`);
    report['ui-contextual.css'] = { raw: contextualCSS.length, gzip: gzipSync(contextualCSS).length, brotli: brotliCompressSync(contextualCSS).length };
    if (contextualCSS.length > 2000) { console.error('contextual: exceeds 2000 raw CSS byte budget'); failed = true; }
    const searchCSS = await readFile(`${path}/ui/search-highlights.css`);
    report['ui-search-highlights.css'] = { raw: searchCSS.length, gzip: gzipSync(searchCSS).length, brotli: brotliCompressSync(searchCSS).length };
    if (searchCSS.length > 1500) { console.error('search highlights: exceeds 1500 raw CSS byte budget'); failed = true; }
    const editorCSS = await readFile(`${path}/ui/editor.css`); report['ui-editor.css'] = { raw: editorCSS.length, gzip: gzipSync(editorCSS).length, brotli: brotliCompressSync(editorCSS).length };
    for (const entry of ['table-columns', 'ui/table-columns', 'document-io', 'ui/document-io', 'attachments', 'document-anchors', 'templates', 'ui/attachments', 'ui/templates', 'content-view', 'media', 'formula', 'ui/media', 'ui/formula', 'sdk', 'presets/minimal', 'presets/standard', 'presets/extended', 'ui/editor', 'ui/standard', 'ui/extended', 'ui/contextual', 'ui/contextual-link', 'ui/contextual-image', 'ui/image-resize', 'ui/contextual-table', 'ui/table-picker', 'ui/special-characters', 'ui/fullscreen', 'ui/preview', 'ui/save-state', 'ui/print', 'ui/outline', 'text-drop', 'save-state', 'ui/table-properties', 'table-properties', 'images', 'image-input', 'search', 'statistics', 'markdown', 'codecs/markdown', 'autolink', 'fonts', 'list-properties', 'text-direction', 'horizontal-rule', 'checklists', 'mentions', 'slash', 'suggestions', 'ui/links', 'ui/images', 'ui/search', 'ui/search-highlights']) {
      const buffers = await Promise.all(entries[entry].map((file) => readFile(`${path}/${file}`)));
      report[`${entry}.js`] = buffers.reduce((size, buffer) => ({ raw: size.raw + buffer.length, gzip: size.gzip + gzipSync(buffer).length, brotli: size.brotli + brotliCompressSync(buffer).length }), { raw: 0, gzip: 0, brotli: 0 });
      if (report[`${entry}.js`].gzip > 150_000) { console.error(`${entry}: exceeds 150000 byte gzip JS budget`); failed = true; }
      if (entry === 'codecs/markdown' && report[`${entry}.js`].gzip > 15000) { console.error('markdown codec: exceeds 15000 gzip JS byte budget'); failed = true; }
      if (entry === 'ui/search-highlights' && report[`${entry}.js`].gzip > 8000) { console.error('search highlights: exceeds 8000 gzip JS byte budget'); failed = true; }
      if (entry === 'checklists' && report[`${entry}.js`].raw > 8000) { console.error('checklists: exceeds 8000 byte JS budget'); failed = true; }
      if (entry === 'horizontal-rule' && report[`${entry}.js`].raw > 5000) { console.error('horizontal-rule: exceeds 5000 byte JS budget'); failed = true; }
      if (['ui/preview', 'ui/save-state', 'ui/print'].includes(entry) && report[`${entry}.js`].gzip > 12000) { console.error(`${entry}: exceeds 12000 gzip JS byte budget`); failed = true; }
      if (entry === 'ui/outline' && report[`${entry}.js`].gzip > 10000) { console.error('outline: exceeds 10000 gzip JS byte budget'); failed = true; }
      if (entry === 'text-drop' && report[`${entry}.js`].gzip > 15000) { console.error('text-drop: exceeds 15000 gzip JS byte budget'); failed = true; }
      if (entry === 'save-state' && report[`${entry}.js`].gzip > 8000) { console.error('save-state: exceeds 8000 gzip JS byte budget'); failed = true; }
      if (entry === 'ui/fullscreen' && report[`${entry}.js`].gzip > 8000) { console.error('fullscreen: exceeds 8000 gzip JS byte budget'); failed = true; }
      if (entry === 'ui/special-characters' && report[`${entry}.js`].gzip > 12000) { console.error('special characters: exceeds 12000 gzip JS byte budget'); failed = true; }
      if (entry === 'ui/table-picker' && report[`${entry}.js`].gzip > 4000) { console.error('table-picker: exceeds 4000 gzip JS byte budget'); failed = true; }
      if (entry === 'table-properties' && report[`${entry}.js`].gzip > 15000) { console.error('table-properties: exceeds 15000 gzip JS byte budget'); failed = true; }
      if (entry === 'ui/table-properties' && report[`${entry}.js`].gzip > 20000) { console.error('table-properties form: exceeds 20000 gzip JS byte budget'); failed = true; }
      if (entry === 'image-input' && report[`${entry}.js`].gzip > 8000) { console.error('image-input: exceeds 8000 gzip JS byte budget'); failed = true; }
      if (entry === 'fonts' && report[`${entry}.js`].gzip > 8000) { console.error('fonts: exceeds 8000 byte gzip JS budget'); failed = true; }
      if (entry === 'ui/contextual-table' && report[`${entry}.js`].gzip > 16000) { console.error('contextual-table: exceeds 16000 gzip JS byte budget'); failed = true; }
      if (entry === 'ui/contextual-image' && report[`${entry}.js`].gzip > 16000) { console.error('contextual-image: exceeds 16000 gzip JS byte budget'); failed = true; }
      if (entry === 'ui/image-resize' && report[`${entry}.js`].gzip > 12000) { console.error('image-resize: exceeds 12000 gzip JS byte budget'); failed = true; }
      if (entry === 'ui/contextual-link' && report[`${entry}.js`].gzip > 16000) { console.error('contextual-link: exceeds 16000 gzip JS byte budget'); failed = true; }
      if (entry === 'ui/contextual' && report[`${entry}.js`].gzip > 16000) { console.error('contextual: exceeds 16000 gzip JS byte budget'); failed = true; }
      if (entry === 'text-direction' && report[`${entry}.js`].gzip > 8000) { console.error('text-direction: exceeds 8000 byte gzip JS budget'); failed = true; }
      if (entry === 'list-properties' && report[`${entry}.js`].gzip > 8000) { console.error('list-properties: exceeds 8000 byte gzip JS budget'); failed = true; }
    }
  }
  const budget = name === 'core' ? 200_000 : name === 'plugins' ? 150_000 : 10_000;
  const metric = name === 'core' || name === 'plugins' ? 'gzip' : 'raw';
  if (report[`${name}.js`][metric] > budget) { console.error(`${name}: exceeds ${budget} byte ${metric} JS budget`); failed = true; }
}
// A standalone codec consumer also includes its selected core validation helpers.
const markdownCodec = await build({
  stdin: { contents: "import { parseMarkdown, serializeMarkdown } from '@morfira-dev/wysiwyg/codecs/markdown'; globalThis.__morfiraMarkdownCodec = { parseMarkdown, serializeMarkdown };", resolveDir: process.cwd(), loader: 'ts' },
  bundle: true, minify: true, charset: 'utf8', write: false, format: 'esm', platform: 'browser',
  target: 'es2022', tsconfigRaw: { compilerOptions: {} }, logLevel: 'silent',
});
const markdownBuffer = markdownCodec.outputFiles[0].contents;
report['markdown-codec-standalone.js'] = { raw: markdownBuffer.length, gzip: gzipSync(markdownBuffer).length, brotli: brotliCompressSync(markdownBuffer).length };
if (report['markdown-codec-standalone.js'].gzip > 15000) {
  console.error('standalone Markdown codec: exceeds 15000 gzip JS byte budget');
  failed = true;
}
// Include the optional panel's selected core helpers in its standalone guard.
const specialCharacterUI = await build({
  stdin: { contents: "import { createSpecialCharacterUI } from '@morfira-dev/wysiwyg/ui/special-characters'; globalThis.__morfiraSpecialCharacterUI = createSpecialCharacterUI;", resolveDir: process.cwd(), loader: 'ts' },
  bundle: true, minify: true, charset: 'utf8', write: false, format: 'esm', platform: 'browser',
  target: 'es2022', tsconfigRaw: { compilerOptions: {} }, logLevel: 'silent',
});
const specialCharacterBuffer = specialCharacterUI.outputFiles[0].contents;
report['special-characters-standalone.js'] = { raw: specialCharacterBuffer.length, gzip: gzipSync(specialCharacterBuffer).length, brotli: brotliCompressSync(specialCharacterBuffer).length };
if (report['special-characters-standalone.js'].gzip > 12000) {
  console.error('standalone special characters: exceeds 12000 gzip JS byte budget');
  failed = true;
}
const fullscreenUI = await build({
  stdin: { contents: "import { createFullscreenUI } from '@morfira-dev/wysiwyg/ui/fullscreen'; globalThis.__morfiraFullscreenUI = createFullscreenUI;", resolveDir: process.cwd(), loader: 'ts' },
  bundle: true, minify: true, charset: 'utf8', write: false, format: 'esm', platform: 'browser',
  target: 'es2022', tsconfigRaw: { compilerOptions: {} }, logLevel: 'silent',
});
const fullscreenBuffer = fullscreenUI.outputFiles[0].contents;
report['fullscreen-standalone.js'] = { raw: fullscreenBuffer.length, gzip: gzipSync(fullscreenBuffer).length, brotli: brotliCompressSync(fullscreenBuffer).length };
if (report['fullscreen-standalone.js'].gzip > 8000) {
  console.error('standalone fullscreen: exceeds 8000 gzip JS byte budget');
  failed = true;
}
for (const [entry, symbol, label, budget] of [['ui/preview', 'createPreviewUI', 'preview', 12000], ['ui/save-state', 'createSaveStateUI', 'save-state-ui', 12000], ['ui/print', 'createPrintUI', 'print', 12000], ['ui/outline', 'createOutlineUI', 'outline', 10000], ['plugins/text-drop', 'textDrop', 'text-drop', 15000]] as const) {
  const result = await build({
    stdin: { contents: `import { ${symbol} } from '@morfira-dev/wysiwyg/${entry}'; globalThis.__morfiraAuthoringUI = ${symbol};`, resolveDir: process.cwd(), loader: 'ts' },
    bundle: true, minify: true, charset: 'utf8', write: false, format: 'esm', platform: 'browser',
    target: 'es2022', tsconfigRaw: { compilerOptions: {} }, logLevel: 'silent',
  });
  const buffer = result.outputFiles[0].contents;
  report[`${label}-standalone.js`] = { raw: buffer.length, gzip: gzipSync(buffer).length, brotli: brotliCompressSync(buffer).length };
  if (report[`${label}-standalone.js`].gzip > budget) { console.error(`${label}: exceeds ${budget} gzip JS byte budget`); failed = true; }
}
// Optional plugins/UI include their selected SDK and validation dependency closure.
for (const [entry, label] of [['plugins/table-columns', 'table-columns'], ['ui/table-columns', 'table-columns-ui'], ['plugins/document-io', 'document-io'], ['ui/document-io', 'document-io-ui'], ['plugins/attachments', 'attachments'], ['plugins/document-anchors', 'document-anchors'], ['plugins/templates', 'templates'], ['ui/attachments', 'attachments-ui'], ['ui/templates', 'templates-ui'], ['content-view', 'content-view'], ['ui/source', 'source-ui'], ['plugins/media', 'media'], ['plugins/formula', 'formula'], ['ui/media', 'media-ui'], ['ui/formula', 'formula-ui'], ['plugins/block-navigation', 'block-navigation'], ['plugins/text-layout', 'text-layout'], ['plugins/format-painter', 'format-painter'], ['plugins/code-blocks', 'code-blocks'], ['ui/text-layout', 'text-layout-ui'], ['ui/format-painter', 'format-painter-ui'], ['ui/code-blocks', 'code-blocks-ui']] as const) {
  const result = await build({
    stdin: { contents: `import * as feature from '@morfira-dev/wysiwyg/${entry}'; globalThis.__morfiraOptional = feature;`, resolveDir: process.cwd(), loader: 'ts' },
    bundle: true, minify: true, charset: 'utf8', write: false, format: 'esm', platform: 'browser',
    target: 'es2022', tsconfigRaw: { compilerOptions: {} }, logLevel: 'silent',
  });
  const buffer = result.outputFiles[0].contents;
  report[`${label}-standalone.js`] = { raw: buffer.length, gzip: gzipSync(buffer).length, brotli: brotliCompressSync(buffer).length };
  if (report[`${label}-standalone.js`].gzip > 150000) { console.error(`${label}: exceeds 150000 gzip JS byte budget`); failed = true; }
}
// Ready optional slices retain plugin and UI exports together; shared code counts once.
for (const [feature, ui] of [['table-columns', 'table-columns'], ['document-io', 'document-io'], ['attachments', 'attachments'], ['templates', 'templates'], ['media', 'media'], ['formula', 'formula'], ['text-layout', 'text-layout'], ['format-painter', 'format-painter'], ['code-blocks', 'code-blocks']] as const) {
  const result = await build({
    stdin: { contents: `import * as plugin from '@morfira-dev/wysiwyg/plugins/${feature}'; import * as ui from '@morfira-dev/wysiwyg/ui/${ui}'; globalThis.__morfiraOptionalReady = { plugin, ui };`, resolveDir: process.cwd(), loader: 'ts' },
    bundle: true, minify: true, charset: 'utf8', write: false, format: 'esm', platform: 'browser',
    target: 'es2022', tsconfigRaw: { compilerOptions: {} }, logLevel: 'silent',
  });
  const buffer = result.outputFiles[0].contents;
  report[`${feature}-with-ui.js`] = { raw: buffer.length, gzip: gzipSync(buffer).length, brotli: brotliCompressSync(buffer).length };
  if (report[`${feature}-with-ui.js`].gzip > 150000) { console.error(`${feature}: exceeds 150000 gzip JS byte budget`); failed = true; }
}
// Authoring UI styles remain separate from JavaScript and presets.
for (const feature of ['table-columns', 'document-io', 'attachments', 'templates', 'text-layout', 'format-painter', 'code-blocks', 'source']) {
  const buffer = await readFile(`packages/plugins/dist/ui/${feature}.css`);
  report[`${feature}-ui.css`] = { raw: buffer.length, gzip: gzipSync(buffer).length, brotli: brotliCompressSync(buffer).length };
  if (buffer.length > 3000) { console.error(`${feature}: exceeds 3000 raw CSS byte optional-UI budget`); failed = true; }
}
// Consumer profiles retain the actual public factories and bundle their shared JS once.
// Runtime feature flags are deliberately not used as a tree-shaking claim.
for (const profile of ['minimal', 'standard', 'extended']) {
  const preset = ({ minimal: 'createMinimalPreset', standard: 'createStandardPreset', extended: 'createExtendedPreset' } as Record<string, string>)[profile];
  const ui = ({ minimal: 'createEditorUI', standard: 'createStandardEditorUI', extended: 'createExtendedEditorUI' } as Record<string, string>)[profile];
  for (const variant of ['headless', 'ready', ...(profile !== 'minimal' ? ['table-properties-ready'] : []), ...(profile === 'standard' ? ['source-ready', 'authoring-tools-ready', 'search-highlights-ready', 'special-characters-ready', 'fullscreen-ready', 'preview-ready', 'save-state-ready', 'authoring-ready', 'print-ready', 'outline-ready', 'reading-ready', 'text-drop-ready', 'table-picker-ready', 'image-input-ready', 'table-picker-image-input-ready', 'fonts-ready', 'list-properties-ready', 'fonts-list-properties-ready', 'text-direction-ready', 'fonts-list-properties-text-direction-ready', 'contextual-ready', 'contextual-link-ready', 'contextual-image-ready', 'image-resize-ready', 'contextual-table-ready', 'fonts-list-properties-text-direction-contextual-ready'] : [])]) {
    const ready = variant !== 'headless';
    const withAuthoringTools = variant === 'authoring-tools-ready';
    const withSource = variant === 'source-ready';
    const withTextDrop = variant === 'text-drop-ready';
    const withPrint = variant === 'print-ready' || variant === 'reading-ready';
    const withOutline = variant === 'outline-ready' || variant === 'reading-ready';
    const withPreview = variant === 'preview-ready' || variant === 'authoring-ready';
    const withSaveState = variant === 'save-state-ready' || variant === 'authoring-ready';
    const withFullscreen = variant === 'fullscreen-ready';
    const withSpecialCharacters = variant === 'special-characters-ready';
    const withSearchHighlights = variant === 'search-highlights-ready';
    const withTableProperties = variant.includes('table-properties');
    const withTablePicker = variant.includes('table-picker');
    const withImageInput = variant.includes('image-input');
    const withFonts = variant.includes('fonts');
    const withListProperties = variant.includes('list-properties');
    const withTextDirection = variant.includes('text-direction');
    const withContextualTable = variant.includes('contextual-table');
    const withContextualImage = variant.includes('contextual-image');
    const withImageResize = variant.includes('image-resize');
    const withContextualLink = variant.includes('contextual-link');
    const withContextual = variant.includes('contextual') && !withContextualLink && !withContextualImage && !withContextualTable;
    const name = `profile-${profile}-${variant}`;
    let contents = `import { createEditor } from '@morfira-dev/wysiwyg'; import { ${preset} } from '@morfira-dev/wysiwyg/presets/${profile}'; ${ready ? `import { ${ui} } from '@morfira-dev/wysiwyg/ui/${profile === 'minimal' ? 'editor' : profile}';` : ''} ${withFonts ? "import { fonts } from '@morfira-dev/wysiwyg/plugins/fonts';" : ''} ${withListProperties ? "import { listProperties } from '@morfira-dev/wysiwyg/plugins/list-properties';" : ''} ${withTextDirection ? "import { textDirection } from '@morfira-dev/wysiwyg/plugins/text-direction';" : ''} ${withContextual ? "import { createContextualToolbar } from '@morfira-dev/wysiwyg/ui/contextual';" : ''} ${withContextualLink ? "import { createContextualLinkUI } from '@morfira-dev/wysiwyg/ui/contextual-link';" : ''} ${withContextualImage ? "import { createContextualImageUI } from '@morfira-dev/wysiwyg/ui/contextual-image';" : ''} ${withImageResize ? "import { createImageResizeUI } from '@morfira-dev/wysiwyg/ui/image-resize';" : ''} ${withContextualTable ? "import { createContextualTableUI } from '@morfira-dev/wysiwyg/ui/contextual-table';" : ''} globalThis.__morfiraProfile = { createEditor, ${preset}${ready ? `, ${ui}` : ''}${withFonts ? ', fonts' : ''}${withListProperties ? ', listProperties' : ''}${withTextDirection ? ', textDirection' : ''}${withContextual ? ', createContextualToolbar' : ''}${withContextualLink ? ', createContextualLinkUI' : ''}${withContextualImage ? ', createContextualImageUI' : ''}${withImageResize ? ', createImageResizeUI' : ''}${withContextualTable ? ', createContextualTableUI' : ''} };`;
    if (withTextDrop) contents += "import { textDrop } from '@morfira-dev/wysiwyg/plugins/text-drop'; globalThis.__morfiraTextDrop = textDrop;";
    if (withPrint) contents += "import { createPrintUI } from '@morfira-dev/wysiwyg/ui/print'; globalThis.__morfiraPrint = createPrintUI;";
    if (withOutline) contents += "import { createOutlineUI } from '@morfira-dev/wysiwyg/ui/outline'; globalThis.__morfiraOutline = createOutlineUI;";
    if (withPreview) contents += "import { createPreviewUI } from '@morfira-dev/wysiwyg/ui/preview'; globalThis.__morfiraPreview = createPreviewUI;";
    if (withSaveState) contents += "import { saveState } from '@morfira-dev/wysiwyg/plugins/save-state'; import { createSaveStateUI } from '@morfira-dev/wysiwyg/ui/save-state'; globalThis.__morfiraSaveState = { saveState, createSaveStateUI };";
    if (withFullscreen) contents += "import { createFullscreenUI } from '@morfira-dev/wysiwyg/ui/fullscreen'; globalThis.__morfiraFullscreen = createFullscreenUI;";
    if (withSpecialCharacters) contents += "import { createSpecialCharacterUI } from '@morfira-dev/wysiwyg/ui/special-characters'; globalThis.__morfiraSpecialCharacters = createSpecialCharacterUI;";
    if (withSearchHighlights) contents += "import { createSearchHighlights } from '@morfira-dev/wysiwyg/ui/search-highlights'; globalThis.__morfiraSearchHighlights = createSearchHighlights;";
    if (withTablePicker || withImageInput) {
      contents += `${withTablePicker ? "import { createTablePicker } from '@morfira-dev/wysiwyg/ui/table-picker';" : ''} ${withImageInput ? "import { imageInput } from '@morfira-dev/wysiwyg/plugins/image-input';" : ''} globalThis.__morfiraOptionalProfile = (host, toolbarHost, upload) => { const editor = createEditor(host, ${preset}({${withImageInput ? 'images: { upload }, plugins: [imageInput()]' : ''}})); const ui = ${ui}(toolbarHost, editor, {${withTablePicker ? 'table: { picker: createTablePicker }' : ''}}); return { editor, ui }; };`;
    }
    if (withTableProperties) {
      contents += `import { tableProperties } from '@morfira-dev/wysiwyg/plugins/table-properties'; import { createTablePropertiesForm } from '@morfira-dev/wysiwyg/ui/table-properties'; globalThis.__morfiraPropertiesProfile = (host, toolbarHost, propertiesHost) => { const editor = createEditor(host, ${preset}({ plugins: [tableProperties()] })); const ui = ${ui}(toolbarHost, editor); const properties = createTablePropertiesForm(propertiesHost, editor); return { editor, ui, properties }; };`;
    }
    if (withSource) {
      contents += `import { createSourceEditor } from '@morfira-dev/wysiwyg/ui/source'; globalThis.__morfiraSourceProfile = (host, toolbarHost, sourceHost) => { const editor = createEditor(host, ${preset}()); return { editor, ui: ${ui}(toolbarHost, editor), source: createSourceEditor(sourceHost, editor) }; };`;
    }
    if (withAuthoringTools) {
      contents += `import { blockNavigation } from '@morfira-dev/wysiwyg/plugins/block-navigation'; import { textLayout } from '@morfira-dev/wysiwyg/plugins/text-layout'; import { formatPainter } from '@morfira-dev/wysiwyg/plugins/format-painter'; import { codeBlocks } from '@morfira-dev/wysiwyg/plugins/code-blocks'; import { createTextLayoutUI } from '@morfira-dev/wysiwyg/ui/text-layout'; import { createFormatPainterUI } from '@morfira-dev/wysiwyg/ui/format-painter'; import { createCodeBlockForm, createCodeBlockView } from '@morfira-dev/wysiwyg/ui/code-blocks'; globalThis.__morfiraAuthoringTools = (host, toolbarHost, layoutHost, painterHost, codeHost, viewHost, highlight) => { const editor = createEditor(host, ${preset}({ plugins: [blockNavigation(), textLayout(), formatPainter(), codeBlocks()] })); return { editor, ui: ${ui}(toolbarHost, editor), layout: createTextLayoutUI(layoutHost, editor), painter: createFormatPainterUI(painterHost, editor), code: createCodeBlockForm(codeHost, editor), view: createCodeBlockView(viewHost, editor, { highlight }) }; };`;
    }
    const bundled = await build({
      stdin: { contents, resolveDir: process.cwd(), sourcefile: 'profile-consumer.ts', loader: 'ts' },
      bundle: true, treeShaking: true, minify: true, charset: 'utf8', write: false, metafile: true,
      tsconfigRaw: { compilerOptions: {} }, format: 'esm', platform: 'browser', target: 'es2022', logLevel: 'silent',
    });
    const inputs = Object.keys(bundled.metafile!.inputs);
    if (inputs.some((input) => /^packages\/[^/]+\/src\//.test(input))) throw new Error(`${name}: expected built public artifacts, not source aliases.`);
    if (inputs.some((input) => input.endsWith('.css'))) throw new Error(`${name}: JS factories must not import CSS.`);
    const javascript = bundled.outputFiles[0].contents;
    report[`${name}.js`] = { raw: javascript.length, gzip: gzipSync(javascript).length, brotli: brotliCompressSync(javascript).length };
    const styles = [
      '@morfira-dev/wysiwyg/style.css',
      ...(profile !== 'minimal' ? ['@morfira-dev/wysiwyg/plugins/tables.css'] : []),
      ...(ready ? ['@morfira-dev/wysiwyg/ui/editor.css'] : []),
      ...(withSource ? ['@morfira-dev/wysiwyg/ui/source.css'] : []),
      ...(withAuthoringTools ? ['@morfira-dev/wysiwyg/ui/text-layout.css', '@morfira-dev/wysiwyg/ui/format-painter.css', '@morfira-dev/wysiwyg/ui/code-blocks.css'] : []),
      ...(withSearchHighlights ? ['@morfira-dev/wysiwyg/ui/search-highlights.css'] : []),
      ...(withSpecialCharacters ? ['@morfira-dev/wysiwyg/ui/special-characters.css'] : []),
      ...(withFullscreen ? ['@morfira-dev/wysiwyg/ui/fullscreen.css'] : []),
      ...(withPrint ? ['@morfira-dev/wysiwyg/ui/print.css'] : []),
      ...(withOutline ? ['@morfira-dev/wysiwyg/ui/outline.css'] : []),
      ...(withPreview ? ['@morfira-dev/wysiwyg/ui/preview.css'] : []),
      ...(withSaveState ? ['@morfira-dev/wysiwyg/ui/save-state.css'] : []),
      ...(withTablePicker ? ['@morfira-dev/wysiwyg/ui/table-picker.css'] : []),
      ...(withContextualTable ? ['@morfira-dev/wysiwyg/ui/contextual-table.css'] : []),
      ...(withContextualImage ? ['@morfira-dev/wysiwyg/ui/contextual-image.css'] : []),
      ...(withImageResize ? ['@morfira-dev/wysiwyg/ui/image-resize.css'] : []),
      ...(withContextualLink ? ['@morfira-dev/wysiwyg/ui/contextual-link.css'] : []),
      ...(withContextual ? ['@morfira-dev/wysiwyg/ui/contextual.css'] : []),
      ...(ready && profile !== 'minimal' ? ['@morfira-dev/wysiwyg/ui/forms.css'] : []),
      ...(ready && profile === 'extended' ? ['@morfira-dev/wysiwyg/plugins/suggestions.css'] : []),
    ];
    const css = await Promise.all([...new Set(styles)].map((entry) => readFile(fileURLToPath(import.meta.resolve(entry)))));
    report[`${name}.css`] = css.reduce((size, buffer) => ({ raw: size.raw + buffer.length, gzip: size.gzip + gzipSync(buffer).length, brotli: size.brotli + brotliCompressSync(buffer).length }), { raw: 0, gzip: 0, brotli: 0 });
    if (profile !== 'minimal') {
      // The first real presets now establish these measured product-profile guards.
      const budget = profile === 'standard' ? 90000 : 110000;
      const javascriptSize = report[`${name}.js`];
      const stylesheetSize = report[`${name}.css`];
      if (javascriptSize.gzip > budget || stylesheetSize.raw > 20000) {
        console.error(`${name}: exceeds profile guard (${budget} gzip JS / 20000 raw CSS bytes).`);
        failed = true;
      }
      else console.log(`${name}: measured profile guard passed (${budget} gzip JS / 20000 raw CSS bytes).`);
    }
  }
}
// Include the schema codec retained by a real optional SDK consumer, not just
// the plugins-package chunks whose core imports stay external in distribution.
const sdkConsumer = await build({
  stdin: { contents: "import * as sdk from '@morfira-dev/wysiwyg/sdk'; globalThis.__morfiraSDK = sdk;", resolveDir: process.cwd(), loader: 'ts' },
  bundle: true, minify: true, charset: 'utf8', write: false, format: 'esm', platform: 'browser',
  target: 'es2022', tsconfigRaw: { compilerOptions: {} },
});
const sdkBuffer = sdkConsumer.outputFiles[0].contents;
report['sdk-standalone.js'] = { raw: sdkBuffer.length, gzip: gzipSync(sdkBuffer).length, brotli: brotliCompressSync(sdkBuffer).length };
if (report['sdk-standalone.js'].gzip > 150000) { console.error('sdk: exceeds 150000 gzip JS byte budget'); failed = true; }
const attachmentsCSS = await readFile('packages/plugins/dist/attachments.css');
report['attachments.css'] = { raw: attachmentsCSS.length, gzip: gzipSync(attachmentsCSS).length, brotli: brotliCompressSync(attachmentsCSS).length };
if (attachmentsCSS.length > 3000) throw new Error('Attachments exceed 3000 raw CSS bytes.');


console.table(Object.fromEntries(Object.entries(report).map(([key, sizes]) => [key, Object.fromEntries(Object.entries(sizes).map(([type, bytes]) => [type, `${(bytes / 1000).toFixed(2)} kB`]))])));

await writeFile('size-report.json', JSON.stringify(report, null, 2) + '\n');
if (failed) process.exitCode = 1;
