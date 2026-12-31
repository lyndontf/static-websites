// The Google Ads conversion actions each site reports, used by ConversionEvents (src/components/ConversionEvents.tsx).
// Only a site listed here sends a conversion to Google Ads, and only once its cms_site_settings.google_ads_id is set
// (the layout configures that tag). These ids are public: Google puts them in the page.
export type AdsConversions = {
  /** submit-website-form form_type -> send_to of the conversion action */
  forms: Record<string, string>;
  /** send_to for a tap on a WhatsApp or phone link */
  contactClick?: string;
  /** send_to for a tap on a WhatsApp link only (phone taps are not counted) */
  whatsappClick?: string;
  /** send_to for a tap on a phone link only (WhatsApp taps are counted elsewhere) */
  phoneClick?: string;
};

export const ADS_CONVERSIONS: Record<string, AdsConversions> = {
  // Care home site: "Website phone tap" in the Genesis Life Care Google Ads account (765-562-0199), a secondary action
  // (reported, not used for bidding). Its WhatsApp taps are sent by the script in the site layout, so only phone taps are listed here.
  centre: {
    forms: {},
    phoneClick: 'AW-837607499/-6_8CLD6htkdEMvAs48D',
  },
  // Life Care Systems: actions in the Genesis Flex Google Ads account (977-204-8143).
  lcs: {
    forms: {
      test_account: 'AW-16832888724/3oT9COi5xMEdEJT_xdo-',
      contact: 'AW-16832888724/JIwxCLfEw8EdEJT_xdo-',
    },
    contactClick: 'AW-16832888724/yeMvCMK6xMEdEJT_xdo-',
  },
  // Maid and caregiver agency: "Agency WhatsApp click" in the Genesis Life Care Google Ads account (765-562-0199).
  // It counts employers and workers alike, so it is a separate action from the care home "WhatsApp Click".
  'glc-hire': {
    forms: {},
    whatsappClick: 'AW-837607499/ZvO8CNi72sIdEMvAs48D',
  },
};
