/** Opaque identity only; generated runtime DOM ids belong to the reader. */
export const validDocumentAnchorId = (value: unknown): value is string => {
  if (typeof value !== 'string' || value.length < 1 || value.length > 64
    || /[\s\u0000-\u001f\u007f-\u009f]/u.test(value)) return false;
  try { encodeURIComponent(value); return true; }
  catch { return false; }
};

export const documentAnchorFragment = (value: unknown): string | undefined =>
  validDocumentAnchorId(value) ? `#${encodeURIComponent(value)}` : undefined;

export const documentAnchorToken = (href: string): string | undefined => {
  if (!href.startsWith('#') || href.length > 769) return;
  try {
    const value = decodeURIComponent(href.slice(1));
    return validDocumentAnchorId(value) ? value : undefined;
  }
  catch { return undefined; }
};
