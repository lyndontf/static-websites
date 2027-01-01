// Which public profiles may appear in the home-page "Meet a caregiver" carousels, and in what shape. The same rule is kept
// in caregiversmalaysia/lib and nhmy-directory/lib (two separate apps), with the same tests.
//
// A card needs a real photo, a name, a known kind (caregiver or maid), a rate, and some work history (years, experience abroad
// or a skill the person has done). A profile missing any of these is never loaded into the section (Lyndon, 3 Nov 2026); it
// still shows on the full list.

export function kindOf(c) {
  const cat = String(c?.job_category || '');
  if (/care/i.test(cat)) return 'caregiver';
  if (/maid|helper|domestic/i.test(cat)) return 'maid';
  return 'other';
}

// A caregiver who has not set any rate is shown at RM25 an hour (Lyndon, 10 Nov 2026). Maids are not given one: their rate is a
// monthly salary they must state themselves. The rate is flagged so the cards can say it is a standard rate, not the carer's own.
export const DEFAULT_CAREGIVER_HOURLY_RATE = 25;

function statedRate(c) {
  return [c.hourly_rate_min, c.monthly_rate_min, c.monthly_salary].some((v) => v != null && Number(v) > 0);
}

export function withDefaultRate(c) {
  if (!c || kindOf(c) !== 'caregiver' || statedRate(c)) return c;
  return { ...c, hourly_rate_min: DEFAULT_CAREGIVER_HOURLY_RATE, hourly_rate_max: null, rate_is_default: true };
}

function hasRate(c) {
  return statedRate(withDefaultRate(c));
}

function hasWork(c) {
  if (Number(c.years_experience) > 0) return true;
  const abroad = c.experience && typeof c.experience === 'object' && !Array.isArray(c.experience)
    ? Object.values(c.experience).some((v) => v && String(v).trim()) : false;
  if (abroad) return true;
  return (Array.isArray(c.skills) ? c.skills : []).some((s) => s && s.area && s.experienced);
}

export function isCompleteProfile(c) {
  if (!c) return false;
  if (!String(c.full_name || '').trim()) return false;
  if (!/^https?:\/\//i.test(String(c.profile_photo_url || '').trim())) return false;
  if (kindOf(c) === 'other') return false;
  return hasRate(c) && hasWork(c);
}

/** One caregiver, one maid, one caregiver ... in the order given; when one kind runs out the other carries on. */
export function alternateKinds(list) {
  const carers = list.filter((c) => kindOf(c) === 'caregiver');
  const maids = list.filter((c) => kindOf(c) === 'maid');
  const rest = list.filter((c) => kindOf(c) === 'other');
  const out = [];
  for (let i = 0; i < Math.max(carers.length, maids.length); i++) {
    if (i < carers.length) out.push(carers[i]);
    if (i < maids.length) out.push(maids[i]);
  }
  return [...out, ...rest];
}

/** Complete profiles only, at most [perKind] of each kind, newest first within a kind, then alternating kinds. */
export function buildCarouselPool(rows, perKind = 12) {
  const done = (Array.isArray(rows) ? rows : []).filter(isCompleteProfile).map(withDefaultRate);
  const newest = (a, b) => String(b.created_at || '').localeCompare(String(a.created_at || ''));
  const take = (k) => done.filter((c) => kindOf(c) === k).sort(newest).slice(0, perKind);
  return alternateKinds([...take('caregiver'), ...take('maid')]);
}

/** The toggle: one kind on its own, or both alternating. */
export function filterByKind(list, kind) {
  return kind === 'caregiver' || kind === 'maid' ? list.filter((c) => kindOf(c) === kind) : alternateKinds(list);
}
