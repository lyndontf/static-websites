// Public by design: the Supabase URL and the publishable key ship in every page. Defaults here so a build does not depend on
// project settings being present (the Vercel project had none when deployed from Git, 1 Jan 2027). Env vars still win.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://hztfeqfnvwzkaeiwldmd.supabase.co';
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_r4UeiN3FX2oPnvlfHW0yAw_VscApwZL';
