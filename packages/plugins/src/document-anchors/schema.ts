import type { SchemaContribution } from '@morfira-dev/wysiwyg-core';

export const documentAnchorSchema: readonly SchemaContribution[] = Object.freeze(
  (['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const).map((tag) => Object.freeze({
    name: `document-anchors:${tag}`,
    kind: 'attributes' as const,
    tag,
    attributes: Object.freeze({
      'data-heading-id': Object.freeze({ type: 'text' as const, minLength: 1, maxLength: 64, singleLine: true }),
    }),
  })),
);
