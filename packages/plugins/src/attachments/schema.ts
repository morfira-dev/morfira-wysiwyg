import type { SchemaNodeSpec } from '@morfira-dev/wysiwyg-core';
export const attachmentSchema: readonly SchemaNodeSpec[] = Object.freeze([Object.freeze({
  name: 'mw:attachment', kind: 'inline', tag: 'span',
  attributes: Object.freeze({
    'data-url': Object.freeze({ type: 'url', required: true }),
    'data-size': Object.freeze({ type: 'integer', min: 0, max: 1000000000000 }),
    'data-mime': Object.freeze({ type: 'text', maxLength: 128, singleLine: true }),
  }),
  content: Object.freeze({ type: 'text', minLength: 1, maxLength: 256, singleLine: true }),
} satisfies SchemaNodeSpec)]);
