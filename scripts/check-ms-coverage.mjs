// Lists English text still left on a Bahasa Malaysia page. Run with the dev server up:
//   node scripts/check-ms-coverage.mjs [slug] [base=http://centre.localhost:3000]
const slug = process.argv[2] || '';
const base = process.argv[3] || 'http://centre.localhost:3000';
const res = await fetch(`${base}/ms${slug && slug !== 'home' ? '/' + slug : ''}`);
if (!res.ok) { console.error(`HTTP ${res.status}`); process.exit(1); }
const html = (await res.text()).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '');
const texts = [...html.matchAll(/>([^<>]{3,})</g)].map((m) => m[1].replace(/\s+/g, ' ').trim());
const en = new Set(texts.filter((t) => /\b(the|and|our|with|for|your|you|care|book|home)\b/i.test(t)));
console.log([...en].join('\n') || 'No English text found.');
console.log(`\n${en.size} candidate lines (Google review quotes are expected).`);
