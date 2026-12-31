// The copyright line in CMS pages and footers is typed text ("© 2026 ..."). It is shown with the current year in Malaysia,
// so no page has to be edited each January. It also covers the page's own translation list, whose keys repeat the line.
const TYPED_YEAR = /(©|&copy;)(\s*)20\d\d(?!\d|\s*[-–])/g;

export function withCopyrightYear<T>(value: T, now = new Date()): T {
  if (value == null) return value;
  const json = JSON.stringify(value);
  if (!json.includes('©') && !json.includes('&copy;')) return value;
  const year = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Kuala_Lumpur', year: 'numeric' }).format(now);
  return JSON.parse(json.replace(TYPED_YEAR, `$1$2${year}`)) as T;
}
