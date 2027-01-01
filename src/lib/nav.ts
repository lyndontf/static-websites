import { MenuItem } from './supabase';

// The centre site's menu (English, with Chinese and Malay words in LABELS). One list for every page: Header.tsx draws it on
// the pages written in code, lib/centre-menu.ts puts it in the pages that carry their own header.
//
// "Our Care" is in the order families ask for it, not a matter of taste: enquiries in LCS by type of care, January to
// December 2026 (nursing 1,964, after surgery 540, dementia 439, stroke 309, palliative 148), then page visits,
// October to December 2026, for the services with few recorded enquiries (home care, day care, respite).
export const centreNavEN: MenuItem[] = [
  {
    label: 'Our Care',
    url: '/our-services',
    type: 'page',
    children: [
      { label: 'Nursing Care', url: '/our-services#elderly-nursing-care', type: 'page' },
      { label: 'After Surgery & Short Stays', url: '/post-op-care-malaysia', type: 'page' },
      { label: 'Dementia & Memory Care', url: '/dementia-care', type: 'page' },
      { label: 'Stroke Rehabilitation', url: '/stroke-rehabilitation-centre', type: 'page' },
      { label: 'Palliative Care', url: '/palliative-care-malaysia', type: 'page' },
      { label: 'Home Care', url: '/home-care', type: 'page' },
      { label: 'Elderly Day Care', url: '/elderly-day-care', type: 'page' },
      { label: 'Respite Care', url: '/respite-care-in-malaysia', type: 'page' },
      { label: 'See all services', url: '/our-services', type: 'page' },
    ],
  },
  {
    label: 'Locations',
    url: '/our-locations',
    type: 'page',
    children: [
      { label: 'Petaling Jaya', url: '/nursing-home-in-petaling-jaya', type: 'page' },
      { label: 'Klang', url: '/nursing-home-in-klang', type: 'page' },
      { label: 'Kajang', url: '/nursing-home-kajang', type: 'page' },
      { label: 'Puchong', url: '/nursing-home-in-puchong', type: 'page' },
      { label: 'Johor Bahru', url: '/nursing-home-in-johor-bahru', type: 'page' },
      { label: 'New Locations — Register Interest', url: '/register-interest', type: 'page' },
      { label: 'See all locations', url: '/our-locations', type: 'page' },
    ],
  },
  { label: 'Fees', url: '/pricing', type: 'page' },
  {
    label: 'For Families',
    url: '/admissions',
    type: 'page',
    children: [
      { label: 'Admissions & Eligibility', url: '/admissions', type: 'page' },
      { label: 'Cost Calculator', url: '/cost-calculator', type: 'page' },
      { label: 'Nursing Home Cost Guide', url: '/nursing-home-cost-malaysia', type: 'page' },
      { label: 'Home Care vs. Nursing Home Cost', url: '/nursing-home-vs-home-care-cost', type: 'page' },
      { label: 'How to Choose a Nursing Home', url: '/how-to-choose-a-nursing-home-malaysia', type: 'page' },
      { label: 'Family Care App', url: '/family-app', type: 'page' },
      { label: 'Reviews', url: '/reviews', type: 'page' },
      { label: 'Referrals & Partnerships', url: '/referrals', type: 'page' },
    ],
  },
  { label: 'About', url: '/about-us', type: 'page' },
];

/** The gold button at the end of the menu. */
export const BOOK = { label: 'Book a visit', url: '/booking' };

const items = (label: string) => centreNavEN.find((i) => i.label === label)?.children || [];

// The footer: the menu's own lists, plus pages the menu leaves out. Search engines follow these links, so a page is moved to
// `more` rather than dropped.
export const centreFooter: { label: string; items: MenuItem[]; more?: MenuItem[] }[] = [
  {
    label: 'Our Care',
    items: items('Our Care'),
    more: [
      { label: 'Complex Care', url: '/complex-care', type: 'page' },
      { label: 'Clinical & Allied Health', url: '/clinical-services', type: 'page' },
      { label: 'AI-Assisted Care', url: '/ai-powered-care', type: 'page' },
    ],
  },
  { label: 'Our Centres', items: items('Locations') },
  {
    label: 'For Families',
    items: [{ label: 'Fees & Care Packages', url: '/pricing', type: 'page' }, ...items('For Families').filter((i) => i.url !== '/referrals'), { label: 'Blog', url: '/blog', type: 'page' }],
  },
  {
    label: 'About Us',
    items: [
      { label: 'About Genesis', url: '/about-us', type: 'page' },
      { label: 'Our Team', url: '/our-team', type: 'page' },
      { label: 'Careers', url: '/careers', type: 'page' },
      { label: 'Contact', url: '/contact', type: 'page' },
    ],
    more: [
      { label: 'Our Story', url: '/our-story', type: 'page' },
      { label: 'Gallery', url: '/our-gallery', type: 'page' },
      { label: 'Our Ecosystem', url: '/our-ecosystem', type: 'page' },
      { label: 'Referrals & Partnerships', url: '/referrals', type: 'page' },
      { label: 'For Investors', url: '/for-investors', type: 'page' },
    ],
  },
];

// Every menu and footer label in the other languages. `ms` (Malay) is filled in with the /ms pages; until then English shows.
export const LABELS: Record<string, { zh: string; ms?: string }> = {
  'Our Care': { zh: '护理服务', ms: 'Penjagaan Kami' },
  'Fees': { zh: '收费', ms: 'Yuran' },
  'About': { zh: '关于我们', ms: 'Tentang Kami' },
  'Nursing Care': { zh: '长者护理', ms: 'Penjagaan Kejururawatan' },
  'After Surgery & Short Stays': { zh: '术后护理与短期入住', ms: 'Selepas Pembedahan & Penginapan Jangka Pendek' },
  'See all services': { zh: '查看全部服务', ms: 'Lihat semua perkhidmatan' },
  'See all locations': { zh: '查看全部分院', ms: 'Lihat semua lokasi' },
  'Cost Calculator': { zh: '费用计算器', ms: 'Kalkulator Kos' },
  'How to Choose a Nursing Home': { zh: '如何选择养老院', ms: 'Cara Memilih Rumah Jagaan' },
  'Book a visit': { zh: '预约参观', ms: 'Tempah lawatan' },
  'Home': { zh: '首页', ms: 'Utama' },
  'Locations': { zh: '分院', ms: 'Lokasi' },
  'For Families': { zh: '家属专区', ms: 'Untuk Keluarga' },
  'Petaling Jaya': { zh: '八打灵再也', ms: 'Petaling Jaya' },
  'Klang': { zh: '巴生', ms: 'Klang' },
  'Kajang': { zh: '加影', ms: 'Kajang' },
  'Puchong': { zh: '蒲种', ms: 'Puchong' },
  'Johor Bahru': { zh: '新山', ms: 'Johor Bahru' },
  'New Locations — Register Interest': { zh: '新分院 — 登记兴趣', ms: 'Lokasi Baharu — Daftar Minat' },
  'Admissions & Eligibility': { zh: '入住与资格', ms: 'Kemasukan & Kelayakan' },
  'Referrals & Partnerships': { zh: '转介与合作', ms: 'Rujukan & Kerjasama' },
  'Fees & Care Packages': { zh: '收费与配套', ms: 'Yuran & Pakej Penjagaan' },
  'Nursing Home Cost Guide': { zh: '养老院收费指南', ms: 'Panduan Kos Rumah Jagaan' },
  'Home Care vs. Nursing Home Cost': { zh: '居家护理与养老院费用比较', ms: 'Kos Penjagaan di Rumah berbanding Rumah Jagaan' },
  'Family Care App': { zh: '家属关怀应用', ms: 'Aplikasi Penjagaan Keluarga' },
  'Reviews': { zh: '评价', ms: 'Ulasan' },
  'Book a Free Visit': { zh: '预约参观', ms: 'Tempah Lawatan Percuma' },
  'Call': { zh: '致电', ms: 'Hubungi' },
  'Services': { zh: '服务', ms: 'Perkhidmatan' },
  'Contact': { zh: '联系方式', ms: 'Hubungi Kami' },
  'About Us': { zh: '关于我们', ms: 'Tentang Kami' },
  'Our Story': { zh: '我们的故事', ms: 'Kisah Kami' },
  'For Investors': { zh: '投资者关系', ms: 'Untuk Pelabur' },
  'Privacy Policy': { zh: '隐私政策', ms: 'Dasar Privasi' },
  'Terms of Service': { zh: '服务条款', ms: 'Terma Perkhidmatan' },
  'Dementia & Memory Care': { zh: '痴呆症与记忆护理', ms: 'Penjagaan Demensia & Ingatan' },
  'Stroke Rehabilitation': { zh: '中风康复', ms: 'Pemulihan Strok' },
  'Palliative Care': { zh: '缓和医疗', ms: 'Penjagaan Paliatif' },
  'Post-Operative Care': { zh: '术后护理', ms: 'Penjagaan Selepas Pembedahan' },
  'Respite Care': { zh: '喘息护理', ms: 'Penjagaan Sementara' },
  'Elderly Day Care': { zh: '老年人日间护理', ms: 'Jagaan Harian Warga Emas' },
  'Complex Care': { zh: '复杂护理', ms: 'Penjagaan Kompleks' },
  'Home Care': { zh: '居家护理', ms: 'Penjagaan di Rumah' },
  'Clinical & Allied Health': { zh: '临床与专职医疗服务', ms: 'Klinikal & Kesihatan Bersekutu' },
  'AI-Assisted Care': { zh: 'AI辅助护理', ms: 'Penjagaan Dibantu AI' },
  'Our Centres': { zh: '我们的中心', ms: 'Pusat Kami' },
  'More': { zh: '更多', ms: 'Lagi' },
  'Come and see a centre': { zh: '欢迎前来参观', ms: 'Datang dan lihat sebuah pusat' },
  'WhatsApp us': { zh: 'WhatsApp联系我们', ms: 'WhatsApp kami' },
  'Nursing home and senior care across Klang Valley and Johor Bahru.': { zh: '巴生谷与新山的养老院及长者护理服务。', ms: 'Rumah jagaan dan penjagaan warga emas di Lembah Klang dan Johor Bahru.' },
  'All rights reserved.': { zh: '版权所有。', ms: 'Hak cipta terpelihara.' },
  'Our care records, medication and finance run on': { zh: '我们的护理记录、用药与财务均使用', ms: 'Rekod penjagaan, ubat dan kewangan kami dijalankan menggunakan' },
  'Life Care Systems nursing home software': { zh: 'Life Care Systems 养老院管理软件', ms: 'perisian rumah jagaan Life Care Systems' },
  'About Genesis': { zh: '关于 Genesis', ms: 'Tentang Genesis' },
  'Our Team': { zh: '我们的团队', ms: 'Pasukan Kami' },
  'Careers': { zh: '招聘', ms: 'Kerjaya' },
  'Gallery': { zh: '照片集', ms: 'Galeri' },
  'Blog': { zh: '博客', ms: 'Blog' },
  'Our Ecosystem': { zh: '我们的生态圈', ms: 'Ekosistem Kami' },
  'For better care': { zh: '为了更好的护理', ms: 'Penjagaan lebih baik' },
};
