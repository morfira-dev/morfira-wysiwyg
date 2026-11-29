export interface HeadingProjection {
  readonly headings: Map<string, HTMLElement>;
  readonly identities: Map<HTMLElement, string>;
  readonly links: Map<HTMLAnchorElement, { readonly id: string; readonly href: string }>;
}

export interface HeadingNavigation {
  prepare(fragment: DocumentFragment, links: ReadonlyMap<HTMLAnchorElement, string>): HeadingProjection;
  commit(projection: HeadingProjection): void;
  navigate(id: string): boolean;
  destroy(): void;
}
