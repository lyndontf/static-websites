import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_KEY } from './publicConfig';

// Unlike nhmy-directory (fully anon, session-less), this site has real caregiver
// logins — sessions must persist across page loads.
export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY,
  {
    auth: { persistSession: true, autoRefreshToken: true },
    // Everything this app touches (carer_profiles, qualifications, work history,
    // contact messages) lives in the `marketplace` schema, not `public`.
    db: { schema: 'marketplace' },
    // Same fix nhmy-directory needed: without this, Vercel's Data Cache can serve a
    // stale snapshot of public reads (e.g. the /caregivers list) across deploys/requests.
    global: { fetch: (input, init = {}) => fetch(input, { ...init, cache: 'no-store' }) },
  }
);

export const CARER_PUBLIC_VIEW = 'caregiver_public_profiles';

// Job postings were consolidated into the shared LCS `public.job_listings` table
// (alongside institutional employer job openings from the other Genesis sites) —
// see the job-listings-consolidation project. Always call
// `supabase.schema('public').from('job_listings')` / `.from(JOB_PUBLIC_VIEW)` for
// job queries, and always include `.eq('listing_kind', 'homecare')` on writes/reads
// scoped to this app's own postings, same reasoning as the public.users note above.
export const JOB_TABLE = 'job_listings';
export const JOB_PUBLIC_VIEW = 'job_listings_public';

// Caregiver biodata was consolidated into the shared LCS `public.users` table
// (see the caregiver-biodata-consolidation project) — everything the dashboard
// touches (users, caregiver_qualification, user_employment_history,
// marital_status, employee_document, provision_caregiver_user RPC, and the
// caregiver_public_profiles view) lives in `public`, not `marketplace`. Call
// `supabase.schema('public').from(...)` for those rather than spinning up a
// second client instance — two clients would each try to manage the same auth
// session independently (Supabase warns about "multiple GoTrueClient
// instances" and it's a real footgun for token-refresh races), whereas
// `.schema()` reuses the one client's session but targets a different schema
// per call.
