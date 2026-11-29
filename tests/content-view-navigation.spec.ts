import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/content-view.html');
  await expect.poll(() => page.evaluate(() => typeof window.createContentView)).toBe('function');
});

test('attachment links require explicit permission and retain canonical data without fetching files', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => { if (request.url().startsWith('https://files.example/')) requests.push(request.url()); });
  const result = await page.evaluate(async () => {
    const path = '/packages/plugins/dist/attachments.js';
    const { attachmentSchema } = await import(/* @vite-ignore */ path) as typeof import('@morfira-dev/wysiwyg/plugins/attachments');
    const html = '<p><span data-mw-node="mw:attachment" data-url="https://files.example/report.pdf" data-size="42" data-mime="application/pdf">Report.pdf</span> <span data-mw-node="mw:attachment" data-url="mailto:someone@example.com">Unsupported</span></p>';
    const first = document.querySelector<HTMLElement>('#content-host')!;
    const second = document.createElement('div');
    document.body.append(second);
    const inert = window.createContentView(first, { schema: attachmentSchema, value: html, links: 'navigate' });
    const linked = window.createContentView(second, { schema: attachmentSchema, value: html, attachments: 'navigate' });
    const a = linked.element.querySelector('a')!;
    const output = {
      inertLinks: inert.element.querySelectorAll('a').length,
      links: linked.element.querySelectorAll('a').length,
      href: a.getAttribute('href'), target: a.target, rel: a.rel,
      equal: JSON.stringify(inert.getJSON()) === JSON.stringify(linked.getJSON()),
      canonicalSpan: linked.getHTML().includes('<span data-mw-node="mw:attachment"'),
      fallback: linked.element.querySelector('span')?.textContent,
      resources: linked.element.querySelectorAll('img,iframe,object,embed').length,
    };
    inert.destroy();
    linked.destroy();
    return output;
  });
  expect(result).toEqual({ inertLinks: 0, links: 1, href: 'https://files.example/report.pdf', target: '_blank', rel: 'noopener noreferrer', equal: true, canonicalSpan: true, fallback: 'Unsupported', resources: 0 });
  expect(requests).toEqual([]);
});

test('logical heading links isolate readers, decode once and avoid global hash or imported DOM IDs', async ({ page }) => {
  const result = await page.evaluate(async () => {
    const path = '/packages/plugins/dist/document-anchors.js';
    const { documentAnchorSchema } = await import(/* @vite-ignore */ path) as typeof import('@morfira-dev/wysiwyg/plugins/document-anchors');
    const id = 'раздел-%';
    const source = `<h2 data-heading-id="${id}">Heading</h2><p><a href="#${encodeURIComponent(id)}">Jump</a></p><h3 data-heading-id="duplicate">One</h3><h3 data-heading-id="duplicate">Two</h3><p><a href="#duplicate">Ambiguous</a><a href="#missing">Missing</a><a href="#bad%">Malformed</a></p>`;
    const foreign = document.createElement('div');
    foreign.id = 'mw-content-heading-1';
    const otherHost = document.createElement('div');
    document.body.append(foreign, otherHost);
    const first = window.createContentView(document.querySelector<HTMLElement>('#content-host')!, { schema: documentAnchorSchema, value: source, internalLinks: 'navigate' });
    const second = window.createContentView(otherHost, { schema: documentAnchorSchema, value: source, internalLinks: 'navigate' });
    const a = first.element.querySelector('a')!;
    const heading = first.element.querySelector('h2')!;
    const otherHeading = second.element.querySelector('h2')!;
    const hash = location.hash;
    const base = document.createElement('base');
    base.href = 'https://foreign.example/wrong/';
    document.head.append(base);
    a.click();
    const destination = new URL(a.href);
    const focus = document.activeElement === heading;
    const modified = new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true });
    a.dispatchEvent(modified);
    const output = {
      focus, isolated: heading.id !== otherHeading.id && heading.id !== id && heading.id !== foreign.id,
      aria: a.getAttribute('aria-controls') === heading.id,
      sourceFragment: decodeURIComponent(destination.hash.slice(1)) === id,
      ownPage: destination.origin === location.origin && destination.pathname === location.pathname,
      hash: location.hash === hash, modified: modified.defaultPrevented,
      inert: [...first.element.querySelectorAll('a')].slice(1).every((link) => !link.hasAttribute('href')),
      duplicate: !first.navigateToHeading('duplicate'), missing: !first.navigateToHeading('missing'),
      canonical: first.getHTML().includes(`href="#${encodeURIComponent(id)}"`) && !first.getHTML().includes('id="mw-content-heading-'),
      secondNavigation: second.navigateToHeading(id) && document.activeElement === otherHeading,
      foreign: document.getElementById(foreign.id) === foreign,
    };
    base.remove();
    first.destroy();
    second.destroy();
    return output;
  });
  expect(Object.values(result).every(Boolean)).toBe(true);
});

test('replacement revokes old heading links and invalid input preserves the accepted projection', async ({ page }) => {
  const result = await page.evaluate(async () => {
    const path = '/packages/plugins/dist/document-anchors.js';
    const { documentAnchorSchema } = await import(/* @vite-ignore */ path) as typeof import('@morfira-dev/wysiwyg/plugins/document-anchors');
    const source = '<h2 data-heading-id="section">Accepted</h2><p><a href="#section">Jump</a></p>';
    const viewer = window.createContentView(document.querySelector<HTMLElement>('#content-host')!, { schema: documentAnchorSchema, value: source, internalLinks: 'navigate' });
    const oldLink = viewer.element.querySelector('a')!;
    const oldHeading = viewer.element.querySelector('h2')!;
    const before = viewer.getHTML();
    let rejected = false;
    try { viewer.setHTML('<h2 data-heading-id="many">Many</h2>'.repeat(501)); }
    catch { rejected = true; }
    const retained = viewer.getHTML() === before && viewer.element.querySelector('h2') === oldHeading && viewer.navigateToHeading('section');
    viewer.setHTML(source.replace('Accepted', 'Replacement'));
    const hash = location.hash;
    oldLink.click();
    const revoked = !oldLink.hasAttribute('href') && !oldLink.hasAttribute('aria-controls') && !oldHeading.id && location.hash === hash;
    const current = viewer.element.querySelector('a')!;
    viewer.destroy();
    let destroyed = false;
    try { viewer.navigateToHeading('section'); } catch { destroyed = true; }
    return { rejected, retained, revoked, destroyed, cleared: !current.hasAttribute('href') };
  });
  expect(result).toEqual({ rejected: true, retained: true, revoked: true, destroyed: true, cleared: true });
});

test('semantic or hidden targets stay ineligible and focus callbacks cannot navigate replacement data', async ({ page }) => {
  const result = await page.evaluate(async () => {
    const path = '/packages/plugins/dist/document-anchors.js';
    const { documentAnchorSchema } = await import(/* @vite-ignore */ path) as typeof import('@morfira-dev/wysiwyg/plugins/document-anchors');
    const schema = [...documentAnchorSchema, { name: 'app:protected', kind: 'block', tag: 'blockquote' } as const];
    const view = window.createContentView(document.querySelector<HTMLElement>('#content-host')!, {
      schema, internalLinks: 'navigate', value: '<blockquote data-mw-node="app:protected"><h2 data-heading-id="protected">Owned</h2></blockquote><h2 data-heading-id="visible">Visible</h2><p><a href="#protected">Owned link</a><a href="#visible">Visible link</a></p>',
    });
    const semantic = !view.navigateToHeading('protected') && !view.element.querySelector('a')!.hasAttribute('href');
    const target = view.element.querySelectorAll('h2')[1]!;
    target.hidden = true;
    const hidden = !view.navigateToHeading('visible');
    target.hidden = false;
    target.setAttribute('aria-hidden', 'true');
    const ariaHidden = !view.navigateToHeading('visible');
    target.removeAttribute('aria-hidden');
    let invoked = false;
    target.addEventListener('focus', () => { invoked = true; view.setHTML('<p>External replacement</p>'); }, { once: true });
    const refused = !view.navigateToHeading('visible');
    const replaced = view.element.textContent === 'External replacement';
    view.destroy();
    return { semantic, hidden, ariaHidden, invoked, refused, replaced };
  });
  expect(result).toEqual({ semantic: true, hidden: true, ariaHidden: true, invoked: true, refused: true, replaced: true });
});
