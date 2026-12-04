// Brand-level EducationalOrganization JSON-LD for Genesis Training Academy (gta site).
// No HRD Corp or JPK wording here until Lyndon supplies the documents (gtacademy.com.my SEO map,
// claims decision of 2026-12-04, lcs#3586). Phone and address match the CMS company facts (lcs#3587).
const gtaOrgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Genesis Training Academy',
  url: 'https://gtacademy.com.my',
  logo: 'https://hztfeqfnvwzkaeiwldmd.supabase.co/storage/v1/object/public/sites/gta/logo-genesis/Genesis-Logo-Horizontal.png',
  image: 'https://hztfeqfnvwzkaeiwldmd.supabase.co/storage/v1/object/public/sites/gta/logo-genesis/Genesis-Logo-Horizontal.png',
  description:
    'Caregiver training academy in Malaysia, a member of the Genesis group of companies.',
  telephone: '+60 19-726 0457',
  email: 'careers@genesiscare.com.my',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '3, Jalan Istana, Kawasan 1',
    addressLocality: 'Klang',
    addressRegion: 'Selangor',
    postalCode: '41000',
    addressCountry: 'MY',
  },
};

export default function GtaOrgSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(gtaOrgJsonLd) }}
    />
  );
}
