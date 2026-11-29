import type { DocumentNode, EditorDocument } from '@morfira-dev/wysiwyg-core';
import type { DocumentTemplate } from './types.js';
import type { TemplateResourceCount } from './internal-types.js';

const record = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value)
  && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
const keys = (value: Record<string, unknown>, expected: readonly string[]): void => {
  if (Object.keys(value).some((key) => !expected.includes(key))) throw new TypeError('Unknown template data field.');
};
const text = (input: unknown, maximum: number, count: TemplateResourceCount): string => {
  if (typeof input !== 'string' || input.length > maximum) throw new TypeError('Template text is outside its bounds.');
  count.text += input.length;
  if (count.text > 1000000) throw new RangeError('Template catalogue text limit exceeded.');
  return input;
};
const node = (input: unknown, count: TemplateResourceCount, depth: number): DocumentNode => {
  if (!record(input) || depth > 32 || ++count.nodes > 20000) throw new RangeError('Template catalogue node/depth limit exceeded.');
  if (input.type === 'text') {
    keys(input, ['type', 'text']);
    return { type: 'text', text: text(input.text, 1000000, count) };
  }
  if (input.type !== 'element' || !record(input.attributes) || !Array.isArray(input.children)
    || input.children.length > 20000 || Object.keys(input.attributes).length > 40) throw new TypeError('Expected template element data.');
  keys(input, ['type', 'tag', 'attributes', 'children']);
  const tag = text(input.tag, 32, count) as Extract<DocumentNode, { type: 'element' }>['tag'];
  const attributes = Object.fromEntries(Object.entries(input.attributes).map(([name, value]) => [text(name, 128, count), text(value, 20000, count)]));
  return { type: 'element', tag, attributes, children: input.children.map((child) => node(child, count, depth + 1)) };
};

/** Resource preflight and detached snapshot; semantic validation stays instance-owned. */
export const snapshotCatalogue = (input: unknown): readonly DocumentTemplate[] => {
  if (!Array.isArray(input) || !input.length || input.length > 32) throw new RangeError('Template catalogue needs 1–32 entries.');
  const count: TemplateResourceCount = { nodes: 0, text: 0 };
  const ids = new Set<string>();
  return input.map((entry) => {
    if (!record(entry)) throw new TypeError('Expected a template entry.');
    keys(entry, ['id', 'label', 'document']);
    const id = text(entry.id, 64, count);
    const label = text(entry.label, 160, count);
    if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(id) || ids.has(id) || !label.trim()
      || /[\u0000-\u001f\u007f-\u009f]/.test(label)) throw new TypeError('Template IDs and labels must be unique bounded literal text.');
    ids.add(id);
    if (!record(entry.document) || entry.document.version !== 1 || !Array.isArray(entry.document.children)
      || entry.document.children.length > 20000) throw new TypeError('Expected schema-v1 template JSON.');
    keys(entry.document, ['version', 'children']);
    const document: EditorDocument = { version: 1, children: entry.document.children.map((child) => node(child, count, 1)) };
    return { id, label, document };
  });
};
