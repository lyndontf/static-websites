import { agencyWhatsAppUrl, AGENCY_PHONE_DISPLAY, AGENCY_PHONE_TEL, AGENCY_NAME } from '@/lib/agency';

// WhatsApp and phone to Agensi, for families who would rather talk than fill in a form.
// `about` is the pre-filled WhatsApp message, e.g. the maid's name.
export default function AgencyContact({ about = 'Hello, I found your site Caregivers Malaysia and would like to ask about a helper.', title = 'Prefer to talk? Reach Agensi directly' }) {
  return (
    <div className="agencycontact">
      <div className="agencycontact-h">{title}</div>
      <p className="agencycontact-p">{AGENCY_NAME} answers enquiries about maids and helpers.</p>
      <div className="agencycontact-btns">
        <a className="btn wa" href={agencyWhatsAppUrl(about)} target="_blank" rel="noopener noreferrer">WhatsApp {AGENCY_PHONE_DISPLAY}</a>
        <a className="btn" href={`tel:${AGENCY_PHONE_TEL}`}>Call</a>
      </div>
    </div>
  );
}
