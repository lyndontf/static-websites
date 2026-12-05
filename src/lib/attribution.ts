// Where a website enquiry came from (lyndontf/lcs#974). The first landing page of a visit that carries UTM tags or a
// campaign code (?c=GK2610-WEB) is remembered for the visit, so a form filled in on a later page still carries them.
// LCS reads cms_forms.metadata: host (which website), path, lang, centre ("Which centre?"), code, utm, referrer.
//
// Privacy (static-websites#8 rebuilt, lcs#172): the tags live only in this tab's sessionStorage (first-party, no cookie, gone when the
// tab closes) and leave the browser only inside a form the visitor chooses to send, or as a short "Ref:" in a WhatsApp message they
// see and send themselves. The privacy notice covers that ("The page and any campaign code that brought you to the form"). The ad
// click ids (gclid, fbclid) identify an ad click to Google / Meta, which the notice lists only under "Accept", so a form carries them
// only when the visitor pressed Accept on the cookie bar.

const KEY = 'lcs_attr';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];
const CLICK_IDS = ['gclid', 'fbclid'];
/** The cookie bar's choice (src/components/AnalyticsNotice.tsx). */
const CHOICE_KEY = 'lcs_analytics_choice';
/** An LCS campaign code, e.g. GK2610-WEB or GKLG2610-WB: the same shape LCS finds in a WhatsApp message (marketing.code_in). */
const CODE_RE = /^[A-Z]{2,5}[0-9]{4}-[A-Z]{2,3}[0-9]{0,2}$/;

type Attribution = { utm?: Record<string, string>; code?: string; landing?: string; referrer?: string };

function read(): Attribution {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || '{}') as Attribution;
  } catch {
    return {};
  }
}

/** Call on every page view; keeps the first tagged landing of the visit. */
export function captureAttribution(): void {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const q = new URLSearchParams(window.location.search);
    const utm: Record<string, string> = {};
    for (const k of UTM_KEYS) {
      const v = q.get(k);
      if (v) utm[k] = v.slice(0, 200);
    }
    // An LCS campaign code put in utm_campaign counts as the visit's code, so it routes the enquiry like ?c= does.
    const campaign = (utm.utm_campaign || '').trim().toUpperCase();
    const code = (q.get('c') || q.get('code') || (CODE_RE.test(campaign) ? campaign : '')).slice(0, 40);
    if (!Object.keys(utm).length && !code) return;
    const a: Attribution = { utm: Object.keys(utm).length ? utm : undefined, code: code || undefined,
                             landing: window.location.pathname, referrer: document.referrer || undefined };
    sessionStorage.setItem(KEY, JSON.stringify(a));
  } catch {
    // storage blocked: the form still works, without attribution
  }
}

function accepted(): boolean {
  try {
    return localStorage.getItem(CHOICE_KEY) === 'yes';
  } catch {
    return false;
  }
}

/** The visit's UTM tags as a form sends them: the ad click ids only after Accept. */
function formUtm(utm: Record<string, string> | undefined): Record<string, string> | undefined {
  if (!utm) return undefined;
  const ok = accepted();
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(utm)) if (ok || !CLICK_IDS.includes(k)) out[k] = v;
  return Object.keys(out).length ? out : undefined;
}

/** The metadata a form submission carries. */
export function formMetadata(extra: {
  lang?: string;
  centre?: string;
  /** Maids in Malaysia (lcs#1836): what the employer asked for. LCS adds these to the enquiry note. */
  service?: string;
  area?: string;
  household?: string;
  nationality?: string;
  /** the unticked "follow-up updates" box: true only when the visitor ticked it */
  marketing_consent?: boolean;
} = {}): Record<string, unknown> {
  const a = read();
  return {
    host: typeof window !== 'undefined' ? window.location.hostname : undefined,
    path: typeof window !== 'undefined' ? window.location.pathname : undefined,
    lang: extra.lang,
    centre: extra.centre || undefined,
    service: extra.service || undefined,
    area: extra.area || undefined,
    household: extra.household || undefined,
    nationality: extra.nationality || undefined,
    marketing_consent: extra.marketing_consent === undefined ? undefined : String(extra.marketing_consent),
    code: a.code,
    utm: formUtm(a.utm),
    landing: a.landing,
    referrer: a.referrer ?? (typeof document !== 'undefined' ? document.referrer || undefined : undefined),
  };
}

// Each centre's website code in LCS (lcs#977; marketing.standing_code, channel website). A WhatsApp message from a
// centre page carries it, so LCS routes the chat to that centre and counts it in the Front Door Report.
const CENTRE_WEB_CODES: Record<string, string> = {
  kajang: 'GKJG2610-WB',
  klang: 'GKLG2610-WB',
  'petaling-jaya': 'GPJS2610-WB',
  puchong: 'GTPP2610-WB',
  'johor-bahru': 'GHP2610-WB',
};

/** The code for a WhatsApp message from this page: the visit's campaign code (?c=), else the centre page's code. */
export function pageWhatsAppCode(): string | undefined {
  const a = read();
  if (a.code) return a.code.toUpperCase();
  if (typeof window === 'undefined') return undefined;
  const m = /old-folks-home-in-([a-z-]+)/.exec(window.location.pathname);
  return m ? CENTRE_WEB_CODES[m[1]] : undefined;
}

/** The visit's utm_campaign, cut to something short and readable for a WhatsApp message ("jan-klang-visits"), or undefined. */
export function campaignRef(): string | undefined {
  const c = read().utm?.utm_campaign;
  if (!c) return undefined;
  const ref = c.trim().replace(/[^A-Za-z0-9_.-]+/g, '-').replace(/-{2,}/g, '-').replace(/^[-.]+|[-.]+$/g, '').slice(0, 30);
  return ref || undefined;
}

/**
 * A WhatsApp message with the visit's campaign added, only when the visit came with a utm_campaign. Text that already has a
 * "Ref: CODE" keeps that code first (LCS routes the chat by the first code it finds) and gains ", campaign"; other text gains
 * " (Ref: campaign)". A campaign already in the text is not added again.
 */
export function withCampaignRef(text: string): string {
  const ref = campaignRef();
  if (!ref || text.toLowerCase().includes(ref.toLowerCase())) return text;
  const m = /Ref:\s*[^\s,)]+/i.exec(text);
  if (m) return text.slice(0, m.index + m[0].length) + `, ${ref}` + text.slice(m.index + m[0].length);
  return `${text} (Ref: ${ref})`;
}

const WA_LINK = /^(?:https?:)?\/\/(?:wa\.me|api\.whatsapp\.com)\//i;

/** For a wa.me / api.whatsapp.com link that has pre-filled text: the same link with the campaign added, else null (leave it). */
export function whatsAppHrefWithCampaign(href: string): string | null {
  if (!WA_LINK.test(href)) return null;
  const q = href.indexOf('?');
  if (q < 0) return null;
  const hash = href.indexOf('#', q);
  const query = href.slice(q + 1, hash < 0 ? undefined : hash);
  let changed = false;
  const parts = query.split('&').map((part) => {
    const eq = part.indexOf('=');
    if (changed || eq < 0 || part.slice(0, eq) !== 'text') return part;
    let text: string;
    try {
      text = decodeURIComponent(part.slice(eq + 1).replace(/\+/g, ' '));
    } catch {
      return part;
    }
    const next = text ? withCampaignRef(text) : text;
    if (next === text) return part;
    changed = true;
    // encodeURIComponent, not URLSearchParams: spaces stay %20, as every link on the sites writes them
    return `text=${encodeURIComponent(next)}`;
  });
  return changed ? href.slice(0, q + 1) + parts.join('&') + (hash < 0 ? '' : href.slice(hash)) : null;
}
