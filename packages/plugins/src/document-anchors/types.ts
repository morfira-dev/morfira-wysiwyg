export interface DocumentAnchorEntry {
  readonly heading: HTMLHeadingElement;
  readonly title: string;
  readonly level: number;
  readonly id?: string;
  readonly duplicate: boolean;
}

export interface DocumentAnchorCommands {
  list(): readonly DocumentAnchorEntry[];
  set(heading: HTMLHeadingElement, id: string): boolean;
  remove(heading: HTMLHeadingElement): boolean;
  getLink(heading: HTMLHeadingElement): string | undefined;
  insertLink(id: string, label?: string): boolean;
  navigate(id: string): boolean;
}
