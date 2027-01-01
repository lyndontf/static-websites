import test from 'node:test';
import assert from 'node:assert/strict';
import { kindOf, isCompleteProfile, buildCarouselPool, filterByKind, alternateKinds, withDefaultRate, DEFAULT_CAREGIVER_HOURLY_RATE } from './carerPool.mjs';

const maid = (o = {}) => ({ id: 'm', full_name: 'Ana', profile_photo_url: 'https://x/a.jpg', job_category: 'Domestic Maid', hourly_rate_min: 15, years_experience: 3, created_at: '2026-10-01', ...o });
const carer = (o = {}) => ({ id: 'c', full_name: 'Siti', profile_photo_url: 'https://x/s.jpg', job_category: 'Home Elder Care', monthly_salary: 2500, skills: [{ area: 'Bathing', experienced: true }], created_at: '2026-10-02', ...o });

test('kinds', () => {
  assert.equal(kindOf({ job_category: 'Home Elder Care' }), 'caregiver');
  assert.equal(kindOf({ job_category: 'Domestic Maid' }), 'maid');
  assert.equal(kindOf({ job_category: 'Driver' }), 'other');
  assert.equal(kindOf(null), 'other');
});

test('a complete profile passes', () => {
  assert.equal(isCompleteProfile(maid()), true);
  assert.equal(isCompleteProfile(carer()), true);
});

test('each missing piece fails it', () => {
  assert.equal(isCompleteProfile(maid({ profile_photo_url: '' })), false);
  assert.equal(isCompleteProfile(maid({ profile_photo_url: null })), false);
  assert.equal(isCompleteProfile(maid({ profile_photo_url: 'not-a-url' })), false);
  assert.equal(isCompleteProfile(maid({ full_name: '  ' })), false);
  assert.equal(isCompleteProfile(maid({ job_category: 'Driver' })), false);
  assert.equal(isCompleteProfile(maid({ hourly_rate_min: null })), false);
  assert.equal(isCompleteProfile(maid({ hourly_rate_min: 0 })), false);
  assert.equal(isCompleteProfile(maid({ years_experience: null })), false);
  assert.equal(isCompleteProfile(null), false);
});

test('work history can be years, experience abroad or a done skill', () => {
  assert.equal(isCompleteProfile(maid({ years_experience: null, experience: { Singapore: '2 years' } })), true);
  assert.equal(isCompleteProfile(maid({ years_experience: null, skills: [{ area: 'Cooking', experienced: true }] })), true);
  assert.equal(isCompleteProfile(maid({ years_experience: null, skills: [{ area: 'Cooking', experienced: false }] })), false);
  assert.equal(isCompleteProfile(maid({ years_experience: null, experience: {} })), false);
});

test('the pool keeps only complete profiles, caps each kind, newest first', () => {
  const rows = [
    maid({ id: 'm1', created_at: '2026-10-05' }), maid({ id: 'm2', created_at: '2026-10-04' }), maid({ id: 'm3', created_at: '2026-10-03' }),
    carer({ id: 'c1', created_at: '2026-10-06' }),
    carer({ id: 'c2', profile_photo_url: '', created_at: '2026-10-07' }),
  ];
  const pool = buildCarouselPool(rows, 2);
  assert.deepEqual(pool.map((c) => c.id), ['c1', 'm1', 'm2']); // c1 first, then m1, then the maids carry on
  assert.deepEqual(buildCarouselPool(null), []);
});

test('the toggle filters by kind', () => {
  const list = [maid({ id: 'm1' }), carer({ id: 'c1' })];
  assert.deepEqual(filterByKind(list, 'all').map((c) => c.id), ['c1', 'm1']);
  assert.deepEqual(filterByKind(list, 'maid').map((c) => c.id), ['m1']);
  assert.deepEqual(filterByKind(list, 'caregiver').map((c) => c.id), ['c1']);
});

test('kinds alternate, caregiver first, and the longer kind carries on', () => {
  const list = [maid({ id: 'm1' }), maid({ id: 'm2' }), maid({ id: 'm3' }), carer({ id: 'c1' }), carer({ id: 'c2' })];
  assert.deepEqual(alternateKinds(list).map((c) => c.id), ['c1', 'm1', 'c2', 'm2', 'm3']);
  assert.deepEqual(filterByKind(list, 'all').map((c) => c.id), ['c1', 'm1', 'c2', 'm2', 'm3']);
  assert.deepEqual(alternateKinds([maid({ id: 'm1' }), maid({ id: 'm2' })]).map((c) => c.id), ['m1', 'm2']);
  assert.deepEqual(alternateKinds([]), []);
});

test('the order within a kind is kept (nearest or newest stays first)', () => {
  const list = [carer({ id: 'c2' }), maid({ id: 'm2' }), carer({ id: 'c1' }), maid({ id: 'm1' })];
  assert.deepEqual(alternateKinds(list).map((c) => c.id), ['c2', 'm2', 'c1', 'm1']);
});

test('a caregiver with no rate is shown at RM25 an hour, flagged as the standard rate', () => {
  const noRate = carer({ monthly_salary: null, hourly_rate_min: null, monthly_rate_min: null });
  const shown = withDefaultRate(noRate);
  assert.equal(shown.hourly_rate_min, 25);
  assert.equal(shown.hourly_rate_max, null);
  assert.equal(shown.rate_is_default, true);
  assert.equal(noRate.hourly_rate_min, null, 'the original row is not changed');
  assert.equal(DEFAULT_CAREGIVER_HOURLY_RATE, 25);
});

test('a rate the caregiver set is never replaced', () => {
  assert.equal(withDefaultRate(carer({ hourly_rate_min: 18 })).hourly_rate_min, 18);
  assert.equal(withDefaultRate(carer({ hourly_rate_min: 18 })).rate_is_default, undefined);
  assert.equal(withDefaultRate(carer({ monthly_salary: null, monthly_rate_min: 2800 })).hourly_rate_min, undefined);
  assert.equal(withDefaultRate(carer({ monthly_salary: 2500 })).rate_is_default, undefined);
});

test('maids and other kinds get no default rate', () => {
  assert.equal(withDefaultRate(maid({ hourly_rate_min: null })).rate_is_default, undefined);
  assert.equal(withDefaultRate({ job_category: 'Driver' }).rate_is_default, undefined);
  assert.equal(withDefaultRate(null), null);
});

test('a caregiver without a rate is complete if the rest is there; without work history it is still not', () => {
  assert.equal(isCompleteProfile(carer({ monthly_salary: null })), true);
  assert.equal(isCompleteProfile(carer({ monthly_salary: null, skills: [], years_experience: null })), false);
  assert.equal(isCompleteProfile(carer({ monthly_salary: null, profile_photo_url: null })), false);
  assert.equal(isCompleteProfile(maid({ hourly_rate_min: null })), false);
});

test('the carousel pool carries the default rate for a caregiver with none', () => {
  const pool = buildCarouselPool([carer({ id: 'c1', monthly_salary: null }), maid({ id: 'm1' })]);
  assert.equal(pool.find((c) => c.id === 'c1').hourly_rate_min, 25);
  assert.equal(pool.find((c) => c.id === 'm1').rate_is_default, undefined);
});
