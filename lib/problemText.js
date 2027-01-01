// What to tell a person when the submit-website-form function refuses the sign-up.
//
// The function answers 400 with either { error: 'invalid', fields: { malaysia_state: 'required', ... } } (it names each field it did not accept) or
// { error: 'invalid', message: '...' } (one plain sentence from the database rule, e.g. "Please add a photo of yourself."). This turns those into
// sentences a person can act on. It returns null when it has nothing specific; the caller then shows its generic "Something went wrong".

const FIELD_TEXT = {
  name: 'Please enter your full name.',
  email: 'Please enter a valid email address.',
  phone: 'Please give a Malaysian mobile number, for example 012-345 6789.',
  lives_in_malaysia: 'Please tick that you live in Malaysia now.',
  malaysia_state: 'Please choose the state or area where you live.',
  photo_path: 'Your photo could not be used. Please choose it again.',
  files: 'Please add your photo.',
};

export function problemText(out) {
  if (!out || typeof out !== 'object') return null;
  if (typeof out.message === 'string' && out.message) return out.message;
  if (!out.fields || typeof out.fields !== 'object') return null;
  const seen = new Set();
  const parts = [];
  for (const k of Object.keys(out.fields)) {
    let t;
    if (k.startsWith('files.')) {
      if (k.endsWith('.content_type')) t = 'That file type is not allowed. The photo must be JPG, PNG or WebP.';
      else if (k.endsWith('.size')) t = 'The photo is too large. It can be up to 5 MB.';
      else t = FIELD_TEXT.files;
    } else {
      t = FIELD_TEXT[k];
    }
    if (t && !seen.has(t)) {
      seen.add(t);
      parts.push(t);
    }
  }
  return parts.length ? parts.join(' ') : null;
}
