// Rules every page's JSON-LD must follow (lyndontf/lcs#3026). Used by test-jsonld-consistency.mjs (CI, built from the
// builders) and check-live-jsonld.mjs (a deployed page, run by hand after a release).
const SITEWIDE = (base) => new Set([`${base}/#organization`, `${base}/#website`, `${base}/#software`]);
const FORBIDDEN = /"@type":"(FAQPage|Question|HowTo|AggregateRating|Review|Offer|AggregateOffer)"|"aggregateRating"|"offers"|"review"/;
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/;

/** @param blocks parsed JSON-LD objects of one page  @returns list of problems (empty = fine) */
export function checkPageJsonLd(blocks, { base, locale = 'en', expectOrganization = true }) {
  const bad = [];
  const flat = blocks.flatMap((b) => (Array.isArray(b['@graph']) ? b['@graph'] : [b]));
  const orgs = flat.filter((b) => b['@type'] === 'Organization');
  if (expectOrganization && (orgs.length !== 1 || !orgs[0]['@id'])) bad.push(`expected exactly one Organization with an @id, found ${orgs.length}`);
  const ids = flat.map((b) => b['@id']).filter(Boolean);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dup.length) bad.push(`duplicate @id: ${[...new Set(dup)].join(', ')}`);
  const defined = new Set(ids); const wide = SITEWIDE(base);
  const walk = (v, path) => {
    if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${path}[${i}]`));
    if (v && typeof v === 'object') {
      const keys = Object.keys(v);
      if (keys.length === 1 && keys[0] === '@id' && !defined.has(v['@id']) && !wide.has(v['@id'])) bad.push(`${path} points at an @id that is defined nowhere: ${v['@id']}`);
      keys.forEach((k) => walk(v[k], `${path}.${k}`));
    }
  };
  flat.forEach((b, i) => walk(b, `${b['@type'] || 'block'}#${i}`));
  const text = JSON.stringify(flat);
  if (FORBIDDEN.test(text)) bad.push('contains FAQ, HowTo, rating, review or price markup, which this site does not use');
  for (const b of flat) {
    if (b['@type'] === 'BreadcrumbList') {
      const items = b.itemListElement || [];
      if (items.length < 2) bad.push('BreadcrumbList has fewer than 2 items');
      items.forEach((it, i) => { if (it.position !== i + 1) bad.push('BreadcrumbList positions are not 1..n'); if (i < items.length - 1 && !/^https?:\/\//.test(it.item || '')) bad.push(`BreadcrumbList item ${i + 1} has no absolute address`); });
      if (items.length && 'item' in items[items.length - 1]) bad.push('BreadcrumbList: the last item should be the page itself, without an address');
    }
    if (b['@type'] === 'BlogPosting') for (const k of ['datePublished', 'dateModified']) if (b[k] && !ISO.test(b[k])) bad.push(`BlogPosting.${k} is not plain ISO 8601: ${b[k]}`);
    if (b['@type'] === 'WebPage' && locale !== 'en' && b.inLanguage !== locale) bad.push(`WebPage.inLanguage is ${b.inLanguage}, page is ${locale}`);
    if (b['@type'] === 'Organization' && b.telephone && !/^\+\d{8,15}$/.test(b.telephone)) bad.push(`Organization.telephone is not in +60... form: ${b.telephone}`);
  }
  return bad;
}
