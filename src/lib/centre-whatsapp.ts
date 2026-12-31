// Which WhatsApp number a genesiscare.com.my page uses.
//
// Lyndon, 5 Dec 2026: "Centre's own WhatsApp". A page that belongs to one centre (its town pages, its location card) sends
// WhatsApp to that centre's own number: no Casper, no STOP automation there. Group pages (home, services, pricing, blog, legal,
// careers, general CTAs) keep the central line 019-325 0457, where Casper answers first. Phone (tel:) links are not affected.
//
// The numbers are each centre's marketing number in LCS (centre.marketing_phone_no) and match src/data/centres.ts;
// scripts/test-link-events.mjs fails if the two drift apart. This file imports nothing so that test can load it on its own.

/** The group's central WhatsApp line (Casper answers first). */
export const CENTRAL_WHATSAPP = '60193250457';

export type CentreKey = 'klang' | 'petaling-jaya' | 'puchong' | 'kajang' | 'johor-bahru';

/** Each centre's own WhatsApp (digits with country code) and its name for the chat card. */
export const CENTRE_WHATSAPP: Record<CentreKey, { digits: string; en: string; zh: string }> = {
  klang: { digits: '60123210457', en: 'Klang', zh: '巴生' },
  'petaling-jaya': { digits: '60192950457', en: 'Petaling Jaya', zh: '八打灵再也' },
  puchong: { digits: '60197590457', en: 'Puchong', zh: '蒲种' },
  kajang: { digits: '60193340457', en: 'Kajang', zh: '加影' },
  'johor-bahru': { digits: '60192820457', en: 'Johor Bahru', zh: '新山' },
};

/** The message a visitor's WhatsApp opens with, in the language of the page they are reading. */
export function defaultWhatsAppMessage(lang: 'en' | 'zh' | 'ms', centre?: CentreKey | null): string {
  // Bahasa Malaysia: words such as "saya", "ingin" and "maklumat" are how LCS recognises a BM enquiry (cms_form_to_enquiry).
  if (lang === 'ms') {
    return centre
      ? `Helo, saya ingin mendapatkan maklumat tentang yuran dan kemasukan di Genesis Life Care ${CENTRE_WHATSAPP[centre].en}.`
      : 'Helo, saya ingin mendapatkan maklumat tentang penjagaan dan yuran di Genesis Life Care.';
  }
  if (lang !== 'zh') return 'Hello, I have a question about Genesis Life Care.';
  return centre
    ? `您好，我想了解Genesis Life Care${CENTRE_WHATSAPP[centre].zh}中心的收费和入住安排。`
    : '您好，我想了解Genesis Life Care的护理服务和收费。';
}

// A town page of a centre: nursing-home-in-<town> (Kajang's is nursing-home-kajang), dementia-care-in-, old-folks-home-in-,
// stroke-rehabilitation-in-, with or without /zh/ in front.
const CENTRE_PAGE =
  /^\/(?:(?:zh|ms)\/)?(?:nursing-home-in|nursing-home|dementia-care-in|old-folks-home-in|stroke-rehabilitation-in|elderly-care-in)-(klang|petaling-jaya|puchong|kajang|johor-bahru)\/?$/;

// elderly-care-in-<area> pages for an area without a centre name the one nearest centre they promote ("Genesis Life Care
// Puchong is the nearest Genesis centre to Bukit Jalil"). Subang Jaya (two centres) and Selangor (four) are not one centre's.
const NEAREST_CENTRE: Record<string, CentreKey> = {
  bangsar: 'petaling-jaya',
  damansara: 'petaling-jaya',
  'bukit-jalil': 'puchong',
  cheras: 'kajang',
  'shah-alam': 'klang',
  johor: 'johor-bahru',
};
const AREA_PAGE = /^\/(?:(?:zh|ms)\/)?elderly-care-in-([a-z-]+?)\/?$/;

/** The centre a page belongs to, from its path ("/zh/dementia-care-in-klang" -> "klang"), or null for a group page. */
export function centreForPath(pathname: string | null | undefined): CentreKey | null {
  const p = (pathname || '').split(/[?#]/)[0];
  const m = CENTRE_PAGE.exec(p);
  if (m) return m[1] as CentreKey;
  const a = AREA_PAGE.exec(p);
  return a && Object.prototype.hasOwnProperty.call(NEAREST_CENTRE, a[1]) ? NEAREST_CENTRE[a[1]] : null;
}

/** The WhatsApp number for a page: its centre's own number, else the central line. */
export function whatsAppForPath(pathname: string | null | undefined): string {
  const c = centreForPath(pathname);
  return c ? CENTRE_WHATSAPP[c].digits : CENTRAL_WHATSAPP;
}

/**
 * wa.me digits for a centre's phone as written on the page ("+6012 321 0457" -> "60123210457"). Only a Malaysian mobile
 * (01x) can take WhatsApp: a landline (03-..., 07-...) or anything unreadable falls back to the central line.
 */
export function whatsAppDigits(phone: string | null | undefined): string {
  let d = (phone || '').replace(/\D/g, '');
  if (d.startsWith('0')) d = `6${d}`;
  return /^601\d{8,9}$/.test(d) ? d : CENTRAL_WHATSAPP;
}
