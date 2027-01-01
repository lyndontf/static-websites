// The fact line on caregiver cards (Lyndon, 4 Nov 2026): every published profile is listed, and a blank field says
// so rather than disappearing. The public view returns null for a blank; the card decides what to show.
// The blank phrases use non-breaking spaces so a phone-width line breaks between fields, not inside one.
export function carerFactsLine(c) {
  const languages = (Array.isArray(c.languages) ? c.languages : [])
    .map((l) => (typeof l === 'string' ? l : l?.name))
    .filter((l) => l && !/^others?$/i.test(l));
  return [
    `Age:\u00a0${c.age || 'Not\u00a0specified'}`,
    c.marital_status || 'Marital\u00a0status:\u00a0Not\u00a0specified',
    languages.length ? languages.join(', ') : 'Languages:\u00a0Not\u00a0specified',
  ].join(' · ');
}
