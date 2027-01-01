import { agencyWhatsAppUrl } from '@/lib/agency';

// WhatsApp to Agensi; stacks above the Facebook button (.wafab in globals.css).
export default function WhatsAppFab() {
  return (
    <a href={agencyWhatsAppUrl('Hello, I found Caregivers Malaysia and would like to ask about a helper or caregiver.')} target="_blank" rel="noopener noreferrer" className="wafab" aria-label="WhatsApp Agensi">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.200 1 2.100 1.300 2.4 1.500.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.900.9c.3.1.5.2.5.3.1.2.1.8-.1 1.400Z"/></svg>
    </a>
  );
}
