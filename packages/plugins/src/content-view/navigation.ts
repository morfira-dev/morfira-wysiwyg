import type { HeadingNavigation, HeadingProjection } from './internal-types.js';

let nextHeadingIdentity = 0;

const validId = (id: unknown): id is string => {
  if (typeof id !== 'string' || !id.length || id.length > 64 || /[\s\u0000-\u001f\u007f-\u009f]/.test(id)) return false;
  try { encodeURIComponent(id); return true; }
  catch { return false; }
};

const ordinaryHeading = (heading: HTMLElement, boundary?: HTMLElement): boolean => {
  for (let node: HTMLElement | null = heading; node && node !== boundary; node = node.parentElement) {
    if (node.matches('[data-mw-node],pre,code,figure,figcaption,[hidden],[aria-hidden="true"]')
      || node.namespaceURI !== 'http://www.w3.org/1999/xhtml') return false;
  }
  return [...heading.querySelectorAll('*')].every((node) => node.namespaceURI === 'http://www.w3.org/1999/xhtml');
};

/** Per-view logical fragments; imported IDs never become DOM identity. */
export const createHeadingNavigation = (element: HTMLElement, enabled: boolean, owns: () => boolean): HeadingNavigation => {
  const owner = element.ownerDocument;
  let disposed = false;
  let current: HeadingProjection = { headings: new Map(), identities: new Map(), links: new Map() };
  const release = () => {
    for (const [link, entry] of current.links) {
      if (link.getAttribute('href') === entry.href) link.removeAttribute('href');
      const target = current.headings.get(entry.id);
      if (target && link.getAttribute('aria-controls') === current.identities.get(target)) link.removeAttribute('aria-controls');
    }
    for (const heading of current.headings.values()) {
      if (heading.id === current.identities.get(heading)) heading.removeAttribute('id');
      if (heading.getAttribute('tabindex') === '-1') heading.removeAttribute('tabindex');
    }
    current.headings.clear();
    current.identities.clear();
    current.links.clear();
  };
  const navigate = (id: string): boolean => {
    if (disposed || !enabled || !owns() || !validId(id)) return false;
    const target = current.headings.get(id);
    const matches = (): boolean => !!target && !disposed && owns() && current.headings.get(id) === target
      && element.contains(target) && target.getAttribute('data-heading-id') === id
      && target.id === current.identities.get(target) && ordinaryHeading(target, element);
    if (!target || !matches() || !target.isConnected || !target.getClientRects().length
      || target.closest('[hidden]') || owner.defaultView!.getComputedStyle(target).visibility === 'hidden') return false;
    target.scrollIntoView({ block: 'start' });
    if (!matches()) return false;
    // Application focus handlers may replace the viewer synchronously.
    target.focus({ preventScroll: true });
    return matches() && owner.activeElement === target;
  };
  const activate = (event: MouseEvent) => {
    const target = event.target;
    const link = target instanceof owner.defaultView!.Element ? target.closest('a') : null;
    const entry = link instanceof owner.defaultView!.HTMLAnchorElement ? current.links.get(link) : undefined;
    if (!link || !entry || event.defaultPrevented) return;
    event.preventDefault();
    if (event.type !== 'click' || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey
      || !element.contains(link) || link.getAttribute('href') !== entry.href) return;
    navigate(entry.id);
  };
  if (enabled) {
    element.addEventListener('click', activate);
    element.addEventListener('auxclick', activate);
  }
  return {
    prepare: (fragment, sources) => {
      const projection: HeadingProjection = { headings: new Map(), identities: new Map(), links: new Map() };
      if (!enabled) return projection;
      const candidates = new Map<string, HTMLElement[]>();
      const headings = [...fragment.querySelectorAll<HTMLElement>('h1,h2,h3,h4,h5,h6')].filter((heading) => ordinaryHeading(heading));
      if (headings.length > 500) throw new RangeError('Internal heading navigation supports at most 500 headings.');
      for (const heading of headings) {
        const id = heading.getAttribute('data-heading-id');
        if (!validId(id) || !ordinaryHeading(heading)) continue;
        const group = candidates.get(id) ?? [];
        group.push(heading);
        candidates.set(id, group);
      }
      for (const [id, headings] of candidates) {
        if (headings.length !== 1) continue;
        const heading = headings[0]!;
        let identity = '';
        for (let attempt = 0; attempt < 10000; attempt++) {
          identity = `mw-content-heading-${++nextHeadingIdentity}`;
          if (!owner.getElementById(identity)) break;
          identity = '';
        }
        if (!identity) throw new RangeError('Unable to allocate an owned heading identity.');
        heading.id = identity;
        heading.tabIndex = -1;
        projection.headings.set(id, heading);
        projection.identities.set(heading, identity);
      }
      for (const [link, fragment] of sources) {
        if (!ordinaryHeading(link) || fragment.length > 769) continue;
        let id: string;
        try { id = decodeURIComponent(fragment.slice(1)); }
        catch { continue; }
        if (!validId(id) || !projection.headings.has(id)) continue;
        let url: URL;
        try { url = new URL(owner.URL); }
        catch { continue; }
        if (!['http:', 'https:'].includes(url.protocol)) continue;
        url.hash = encodeURIComponent(id);
        link.href = url.href;
        link.setAttribute('aria-controls', projection.headings.get(id)!.id);
        projection.links.set(link, { id, href: url.href });
      }
      return projection;
    },
    commit: (projection) => { release(); current = projection; },
    navigate,
    destroy: () => {
      if (disposed) return;
      disposed = true;
      release();
      if (enabled) {
        element.removeEventListener('click', activate);
        element.removeEventListener('auxclick', activate);
      }
    },
  };
};
