import type { EditorDocument } from '@morfira-dev/wysiwyg-core';

export interface DocumentTemplate {
  readonly id: string;
  readonly label: string;
  readonly document: EditorDocument;
}
export interface TemplatesOptions {
  readonly catalogue: readonly DocumentTemplate[];
}
export interface TemplateSummary {
  readonly id: string;
  readonly label: string;
}
export interface TemplateCommands {
  list(): readonly TemplateSummary[];
  get(id: string): DocumentTemplate;
  insert(id: string): boolean;
  replace(id: string): boolean;
}
