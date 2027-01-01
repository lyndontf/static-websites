import test from 'node:test';
import assert from 'node:assert/strict';
import { normaliseMyMobile, missingForCandidate } from './candidateRules.js';

test('Malaysian mobiles are stored as +601x', () => {
  for (const [inp, want] of [['012-345 6789', '+60123456789'], ['+60 12-345 6789', '+60123456789'], ['60123456789', '+60123456789'], ['0123456789', '+60123456789'], ['011-1234 5678', '+601112345678']]) {
    assert.equal(normaliseMyMobile(inp), want, inp);
  }
});

test('landlines, foreign numbers, wrong lengths and rubbish are refused', () => {
  for (const inp of ['03-1234 5678', '+65 9123 4567', '01234567', '0111234567', '', null, undefined, 'abc']) assert.equal(normaliseMyMobile(inp), null, String(inp));
});

test('a complete submission has nothing missing', () => {
  assert.deepEqual(missingForCandidate({ photo: 'x.jpg', phone: '012-345 6789', livesInMalaysia: true, state: 'Selangor' }), []);
});

test('each missing thing is named plainly', () => {
  assert.equal(missingForCandidate({}).length, 3);
  const m = missingForCandidate({ photo: 'x', phone: '03-1234 5678', livesInMalaysia: true, state: '' });
  assert.equal(m.length, 2);
  assert.match(m[0], /not a Malaysian mobile/);
  assert.match(m[1], /state or area/);
});
