// Maid profiles on this site are placement candidates of Agensi Pekerjaan Genesis Life Care, not self-employed caregivers.
// Every published "Domestic Maid" profile comes from the agency's candidate pool (it carries an agency reference number);
// caregivers who list themselves sign up as "Home Elder Care". Cards and profiles label the maids with the agency and its
// licence, and the site claims no checks of any kind (Lyndon, 4 Dec 2026).
import { kindOf } from './carerPool.mjs';

export const AGENCY_NAME = 'Agensi Pekerjaan Genesis Life Care';
export const AGENCY_LICENCE = 'JTKSM Licence B No. 1681';
export const AGENCY_LABEL = `Available through ${AGENCY_NAME} (${AGENCY_LICENCE})`;

export function isAgencyListing(c) {
  return kindOf(c) === 'maid';
}

// Agensi's public WhatsApp and phone, as shown on agency.genesiscare.com.my.
export const AGENCY_PHONE_DISPLAY = '+60 19-325 0457';
export const AGENCY_PHONE_TEL = '+60193250457';
export function agencyWhatsAppUrl(text) {
  return `https://wa.me/60193250457?text=${encodeURIComponent(text)}`;
}
