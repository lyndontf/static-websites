// node caregivermalaysia/lib/problemText.test.mjs   (run from the repo root; imports a copy of problemText.js as an ES module)
import { copyFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'pt-'));
copyFileSync(join(here, 'problemText.js'), join(tmp, 'problemText.mjs'));
const { problemText } = await import(pathToFileURL(join(tmp, 'problemText.mjs')).href);

let failed = false;
const eq = (got, want, label) => {
  if (got !== want) { failed = true; console.log('FAIL', label, '\n  got :', got, '\n  want:', want); } else console.log('ok  ', label);
};

eq(problemText({ error: 'invalid', fields: { malaysia_state: 'required' } }), 'Please choose the state or area where you live.', 'state missing');
eq(problemText({ error: 'invalid', fields: { phone: 'not a Malaysian mobile', lives_in_malaysia: 'required' } }), 'Please give a Malaysian mobile number, for example 012-345 6789. Please tick that you live in Malaysia now.', 'two fields, in order');
eq(problemText({ error: 'invalid', fields: { email: 'invalid' } }), 'Please enter a valid email address.', 'bad email');
eq(problemText({ error: 'invalid', fields: { 'files.0.content_type': 'not allowed' } }), 'That file type is not allowed. The photo must be JPG, PNG or WebP.', 'wrong photo type');
eq(problemText({ error: 'invalid', fields: { 'files.0.size': 'too large' } }), 'The photo is too large. It can be up to 5 MB.', 'photo too large');
eq(problemText({ error: 'invalid', message: 'Please add a photo of yourself.' }), 'Please add a photo of yourself.', "the database's own sentence wins");
eq(problemText({ error: 'invalid', fields: { something_new: 'x' } }), null, 'unknown field -> generic text');
eq(problemText({ error: 'unavailable' }), null, 'server fault -> generic text');
eq(problemText(null), null, 'no answer -> generic text');
if (failed) process.exit(1);
