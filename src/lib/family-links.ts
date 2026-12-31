// Links from the Life Care Systems site to the company's other products (LT, 1 Jan 2027). They are separate
// products: do not say they connect to Life Care Systems. Only that site's pages carry the markers looked for here.
const GFLEX = '<a href="https://www.gflex.com.my" rel="noopener">G-Flex</a>';
const GONE = '<a href="https://g-one.com.my" rel="noopener">G-One</a>';

const FOOTER = {
  en: `Also from Genesis Flex: ${GFLEX} for staff medical benefits, ${GONE} for childcare and classes.`,
  ms: `Turut daripada Genesis Flex: ${GFLEX} untuk faedah perubatan staf, ${GONE} untuk jagaan kanak-kanak dan kelas.`,
};
const MUTED = '<p class="lcs2-muted" style="max-width:760px;margin-top:12px;">';
const PAGE: Record<string, [string, string]> = {
  '/about': [
    'Life Care Systems is run by Genesis Flex Sdn Bhd, Klang, Selangor.</p>',
    `${MUTED}The same company makes ${GFLEX}, for staff medical benefits and panel clinic claims, and ${GONE}, for childcare, class and activity businesses. Each is a separate product.</p>`,
  ],
  '/modules-people': [
    'Pay figures are visible only to the people your plan and roles allow.</p>',
    `${MUTED}Looking for staff medical benefits too? ${GFLEX}, a separate product from the same company, handles medical benefits and panel clinic claims.</p>`,
  ],
};

export function addFamilyLinks(html: string, pathname: string): string {
  if (!html.includes('lcs2-footer-bottom')) return html;
  const lang = html.includes('Life Care Systems oleh Genesis Flex') ? 'ms' : 'en';
  const page = PAGE[pathname.replace(/^\/lcs(?=\/)|\/$/g, '')];
  const out = page ? html.replace(page[0], (m) => m + page[1]) : html;
  return out.replace('<div class="lcs2-footer-bottom">', (m) => `<p class="lcs2-footer-family" style="margin:20px 0 0;font-size:14px;">${FOOTER[lang]}</p>${m}`);
}
