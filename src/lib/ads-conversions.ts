// The Google Ads conversion actions each site reports, used by ConversionEvents (src/components/ConversionEvents.tsx).
// Only a site listed here sends a conversion to Google Ads, and only once its cms_site_settings.google_ads_id is set
// (the layout configures that tag). These ids are public: Google puts them in the page.
export type AdsConversions = {
  /** submit-website-form form_type -> send_to of the conversion action */
  forms: Record<string, string>;
  /** send_to for a tap on a WhatsApp or phone link */
  contactClick?: string;
};

export const ADS_CONVERSIONS: Record<string, AdsConversions> = {
  // Life Care Systems: actions in the Genesis Flex Google Ads account (977-204-8143).
  lcs: {
    forms: {
      test_account: 'AW-16832888724/3oT9COi5xMEdEJT_xdo-',
      contact: 'AW-16832888724/JIwxCLfEw8EdEJT_xdo-',
    },
    contactClick: 'AW-16832888724/yeMvCMK6xMEdEJT_xdo-',
  },
};
