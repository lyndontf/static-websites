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

// Matching a WhatsApp chat to its ad click (Google Ads: bid on booked visits). A WhatsApp tap cannot carry the click id into the chat, so a
// visitor who pressed Accept and arrived with a gclid gets a short visit code, shown in the same "Ref:" they already see ("Ref: GK..., k7f3").
// The code and the click id are saved together in LCS (submit-website-form, form_type wa_click); LCS reads the code when the chat arrives and
// stamps the click id on the enquiry. Nothing about the family leaves LCS. Declined or no click id: no code, the message is unchanged.
const TOKEN_KEY = 'lcs_wa_token';
const TOKEN_CHARS = 'abcdefghjkmnpqrstuvwxyz23456789'; // no 0 o 1 l i
const TOKEN_RE = /^[a-z2-9]{4}$/;

function registerVisitToken(token: string, gclid: string): void {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url || typeof fetch !== 'function') return;
  try {
    void fetch(`${url}/functions/v1/submit-website-form`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ form_type: 'wa_click', token, gclid }),
      keepalive: true,
    }).then((r) => {
      // 409: another visit drew the same code (LCS then uses it for neither). Forget it, so the next link gets a fresh one.
      if (r && r.status === 409) sessionStorage.removeItem(TOKEN_KEY);
    }).catch(() => undefined);
  } catch {
    // the message simply goes without a code
  }
}

/** This visit's WhatsApp code, or undefined (declined cookies, no gclid, storage blocked). Made and saved once per visit. */
export function visitToken(): string | undefined {
  if (typeof window === 'undefined' || !accepted()) return undefined;
  try {
    const gclid = read().utm?.gclid;
    if (!gclid) return undefined;
    const have = sessionStorage.getItem(TOKEN_KEY);
    if (have && TOKEN_RE.test(have)) return have;
    const bytes = new Uint8Array(4);
    crypto.getRandomValues(bytes);
    const token = Array.from(bytes, (b) => TOKEN_CHARS[b % TOKEN_CHARS.length]).join('');
    sessionStorage.setItem(TOKEN_KEY, token);
    registerVisitToken(token, gclid);
    return token;
  } catch {
    return undefined;
  }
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
  const parts = [campaignRef(), visitToken()].filter((r): r is string => !!r && !text.toLowerCase().includes(r.toLowerCase()));
  if (!parts.length) return text;
  const ref = parts.join(', ');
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

/** True when this visit came from a paid ad (a click id, or UTM medium ppc / cpc / paid). Only then do plain WhatsApp links get text. */
export function isAdVisit(): boolean {
  const u = read().utm;
  if (!u) return false;
  return !!u.gclid || /^(ppc|cpc|paid|paidsearch)$/i.test(u.utm_medium || '');
}

/**
 * A plain wa.me / api.whatsapp.com link (no pre-filled text, so it opens an empty chat and nothing can carry the visit's Ref) with
 * the given text added, else null. Links that already have text are left to whatsAppHrefWithCampaign.
 */
export function plainWhatsAppHrefWithText(href: string, text: string): string | null {
  if (!WA_LINK.test(href) || !text) return null;
  const hash = href.indexOf('#');
  const base = hash < 0 ? href : href.slice(0, hash);
  const q = base.indexOf('?');
  if (q >= 0 && /(^|&)text=/.test(base.slice(q + 1))) return null;
  return `${base}${q < 0 ? '?' : '&'}text=${encodeURIComponent(text)}${hash < 0 ? '' : href.slice(hash)}`;
}
