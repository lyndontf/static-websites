// Bahasa Malaysia wording for the Genesis Life Care pages (genesiscare.com.my/ms/...). DRAFT: waiting for a native
// speaker on the team to check it (see docs/BAHASA-MALAYSIA.md).
//
// How it is used: src/lib/ms-translate.ts takes the English page exactly as the CMS holds it and swaps every text node
// and attribute whose whole text matches a key here. Keys are the English text as a visitor reads it (HTML entities
// decoded, spaces collapsed). Anything that is not a key stays as it is, which is right for names, phone numbers and
// addresses, and for Google reviews: reviews are quoted in the words their authors wrote, never translated.
// scripts/check-ms-coverage.mjs lists every English text on a BM page that has no entry here.
//
// Wording rules (LT, 31 Dec 2026): natural Malaysian Bahasa, not word for word; "nursing home" is kept beside
// "rumah jagaan" because that is what families search for. JKM: only Klang and Kajang are registered, the other three have
// applications pending, so no BM text says all five are registered.

import { GOOGLE_DATE_MS } from '@/lib/trust';

export const COMMON: Record<string, string> = {
  ...GOOGLE_DATE_MS,
  'Check it for yourself': 'Semak sendiri',
  'Read every review on Google': 'Baca setiap ulasan di Google',
  // Header, menus, footer
  'GENESIS LIFE CARE': 'GENESIS LIFE CARE',
  'Home': 'Utama',
  'Services': 'Perkhidmatan',
  'Locations': 'Lokasi',
  'For Families': 'Untuk Keluarga',
  'About': 'Tentang Kami',
  'Contact': 'Hubungi Kami',
  'Menu': 'Menu',
  'Close': 'Tutup',
  'For better care': 'Penjagaan lebih baik', // short on purpose: the logo line must fit beside the menu button on a phone
  'Admissions & Eligibility': 'Kemasukan & Kelayakan',
  'Admissions': 'Kemasukan',
  'Eligibility': 'Kelayakan',
  'Referrals & Partnerships': 'Rujukan & Kerjasama',
  'Referrals': 'Rujukan',
  'Partnerships': 'Kerjasama',
  'Fees & Care Packages': 'Yuran & Pakej Penjagaan',
  'Fees': 'Yuran',
  'Care Packages': 'Pakej Penjagaan',
  'Nursing Home Cost Guide': 'Panduan Kos Rumah Jagaan',
  'How to Choose a Nursing Home': 'Cara Memilih Rumah Jagaan',
  'Family Care App': 'Aplikasi Penjagaan Keluarga',
  'Reviews': 'Ulasan',
  'Our Story': 'Kisah Kami',
  'Our Team': 'Pasukan Kami',
  'About Us': 'Tentang Kami',
  'For Investors': 'Untuk Pelabur',
  'Blog': 'Blog',
  'New Locations': 'Lokasi Baharu',
  'New Locations — Register Interest': 'Lokasi Baharu — Daftar Minat',
  'Privacy Policy': 'Dasar Privasi',
  'Terms of Service': 'Terma Perkhidmatan',
  'Compassionate nursing home and senior care across Klang Valley and Johor Bahru.':
    'Rumah jagaan dan penjagaan warga emas yang penuh kasih sayang di seluruh Lembah Klang dan Johor Bahru.',
  'Our care records, medication and finance run on': 'Rekod penjagaan, ubat-ubatan dan kewangan kami dijalankan menerusi',
  'Life Care Systems nursing home software': 'perisian rumah jagaan Life Care Systems',

  // Services (menus and cards)
  'Palliative Care': 'Penjagaan Paliatif',
  'Post-Operative Care': 'Penjagaan Selepas Pembedahan',
  'Post-Operative Recovery': 'Pemulihan Selepas Pembedahan',
  'Post-Op Recovery': 'Pemulihan Selepas Pembedahan',
  'Stroke Rehabilitation': 'Pemulihan Strok',
  'Respite Care': 'Penjagaan Sementara (Respite)',
  'Elderly Day Care': 'Jagaan Harian Warga Emas',
  'Senior Day Care': 'Jagaan Harian Warga Emas',
  'Senior Daycare': 'Jagaan Harian Warga Emas',
  'Complex Care': 'Penjagaan Kompleks',
  'Home Care': 'Penjagaan di Rumah',
  'Clinical & Allied Health': 'Klinikal & Kesihatan Bersekutu',
  'AI-Assisted Care': 'Penjagaan Dibantu AI',
  'Dementia & Memory Care': 'Penjagaan Demensia & Ingatan',
  'Dementia Care': 'Penjagaan Demensia',
  'Memory Care': 'Penjagaan Ingatan',
  'Dementia': 'Demensia',
  'Nursing Home Care': 'Penjagaan Rumah Jagaan (Nursing Home)',
  '24/7 Nursing Care': 'Penjagaan Kejururawatan 24/7',
  '24/7 Nursing': 'Kejururawatan 24/7',
  'Rehab Services': 'Perkhidmatan Pemulihan',
  'Learn more →': 'Ketahui lebih lanjut →',
  'View Centre →': 'Lihat Pusat →',
  'View All Locations →': 'Lihat Semua Lokasi →',
  'Read More →': 'Baca Lagi →',
  'View All Posts': 'Lihat Semua Catatan',
  'Read all reviews →': 'Baca semua ulasan →',

  // Centres
  'Petaling Jaya': 'Petaling Jaya',
  'Klang': 'Klang',
  'Kajang': 'Kajang',
  'Puchong': 'Puchong',
  'Johor Bahru': 'Johor Bahru',
  'Choose a centre': 'Pilih pusat',
  'Select your nearest centre': 'Pilih pusat yang paling hampir dengan anda',
  'Nearest centre': 'Pusat terdekat',
  'Our Locations': 'Lokasi Kami',
  '5 centres across Malaysia': '5 pusat di seluruh Malaysia',
  'Conveniently located across Klang Valley and Johor Bahru.': 'Terletak strategik di Lembah Klang dan Johor Bahru.',
  'New Centre': 'Pusat Baharu',
  'Coming Soon': 'Akan Datang',
  "We're expanding to serve more families across Malaysia. Stay tuned for our next location.":
    'Kami sedang berkembang untuk melayani lebih ramai keluarga di seluruh Malaysia. Nantikan lokasi kami yang seterusnya.',
  'Register your interest →': 'Daftarkan minat anda →',

  // Enquiry, contact and call-back
  'Book a visit': 'Tempah lawatan',
  'Schedule a Visit': 'Jadualkan Lawatan',
  'Quick Enquiry': 'Pertanyaan Pantas',
  'Find the right care for your loved one': 'Cari penjagaan yang sesuai untuk insan tersayang anda',
  'Our care advisors will respond within 24 hours.': 'Kami akan membalas dalam masa 2 jam, 9 pagi hingga 6 petang. Mesej pada waktu lain akan dibalas pada keesokan paginya.',
  'Call us directly': 'Hubungi kami terus',
  'WhatsApp us': 'WhatsApp kami',
  'WhatsApp Us': 'WhatsApp Kami',
  'Ask us to call you back': 'Minta kami menelefon anda semula',
  'No obligations. 100% confidential.': 'Tanpa komitmen. 100% sulit.',
  '100% confidential · No obligations.': '100% sulit · Tanpa komitmen.',
  'No obligations': 'Tanpa komitmen',
  'Response within 24h': 'Balasan dalam masa 2 jam, 9 pagi hingga 6 petang',
  'Speak to our care advisors': 'Berbincang dengan penasihat penjagaan kami',
  'Speak to a care advisor': 'Berbincang dengan penasihat penjagaan',
  "Tell us a little about your situation and we'll be in touch.": 'Ceritakan sedikit tentang keadaan anda dan kami akan menghubungi anda.',
  'Your name': 'Nama anda',
  'Phone number': 'Nombor telefon',
  'Email': 'E-mel',
  'Phone': 'Telefon',
  'Address': 'Alamat',
  'Operating Hours': 'Waktu Operasi',
  'Need a place this week?': 'Perlukan tempat minggu ini?',
  'Need a place this week? Call': 'Perlukan tempat minggu ini? Hubungi',
  'Call': 'Hubungi',
  'or': 'atau',
  'Urgent cases can often be admitted within 24 to 48 hours.': 'Kes mendesak selalunya boleh diterima masuk dalam tempoh 24 hingga 48 jam.',
  'We reply within 2 hours, 9 am to 6 pm': 'Kami membalas dalam masa 2 jam, 9 pagi hingga 6 petang',
  'We reply within 2 hours, 9 am to 6 pm. Messages at other times get a reply the next morning.':
    'Kami membalas dalam masa 2 jam, 9 pagi hingga 6 petang. Mesej pada waktu lain akan dibalas pada keesokan paginya.',
  'Reply within 2 hours, 9 am to 6 pm': 'Balasan dalam masa 2 jam, 9 pagi hingga 6 petang',
  'Get Started': 'Mulakan',
  'Ready to take the next step?': 'Bersedia untuk langkah seterusnya?',
  'Contact us today to speak to our care advisors. Our advisors speak with dozens of families every week and can help find the perfect care solution.':
    'Hubungi kami hari ini untuk berbincang dengan penasihat penjagaan kami. Setiap minggu penasihat kami berbual dengan berpuluh-puluh keluarga dan boleh membantu anda mencari penjagaan yang paling sesuai.',

  // Steps and costs (src/lib/decision-blocks.ts)
  'What happens next': 'Apa yang berlaku seterusnya',
  'We talk': 'Kita berbual',
  'You visit': 'Anda melawat',
  'You decide': 'Anda membuat keputusan',
  'See the centre and meet the team': 'Lihat pusat dan kenali pasukan kami',
  'A written, itemised quote, in your own time': 'Sebut harga bertulis terperinci, anda boleh memutuskan dengan tenang',
  'Clear costs': 'Kos yang jelas',
  'What you pay, and what it covers': 'Apa yang anda bayar, dan apa yang termasuk',
  'No hidden fees. You get a written, itemised quote before you decide.':
    'Tiada caj tersembunyi. Anda menerima sebut harga bertulis yang terperinci sebelum membuat keputusan.',
  'Calculate your cost': 'Kira kos anda',
  'Calculate Your Cost': 'Kira Kos Anda',
  'See all fees': 'Lihat semua yuran',
  'See fees': 'Lihat yuran',
  'The calculator is free and needs no sign-up. It gives an estimate; the final price is confirmed after an assessment.':
    'Kalkulator ini percuma dan tidak perlu mendaftar. Ia memberi anggaran; harga akhir disahkan selepas penilaian.',
  'Included in every package': 'Termasuk dalam setiap pakej',
  'Billed separately, always itemised': 'Dibilkan berasingan, sentiasa terperinci',
  'Room and 24-hour nursing': 'Bilik dan kejururawatan 24 jam',
  'Three meals a day plus snacks': 'Tiga hidangan sehari serta snek',
  'Medication management': 'Pengurusan ubat-ubatan',
  'Daily activities': 'Aktiviti harian',
  'Housekeeping and laundry': 'Kebersihan dan dobi',
  'Updates through our family care app': 'Perkembangan terkini melalui aplikasi penjagaan keluarga kami',
  'Consumables such as diapers and feeding formula': 'Barang pakai buang seperti lampin dan susu formula',
  'Specialist medications': 'Ubat-ubatan pakar',
  'Doctor and specialist visits': 'Lawatan doktor dan pakar',
  'Physiotherapy and therapy sessions': 'Sesi fisioterapi dan terapi',
  'Free Tool': 'Alat Percuma',
  'Nursing home cost calculator': 'Kalkulator kos rumah jagaan',
  'Get an instant personalised estimate based on the care your loved one needs':
    'Dapatkan anggaran peribadi serta-merta berdasarkan penjagaan yang diperlukan oleh insan tersayang anda',
  'select a centre, room type, care level, and add-on services to see the full monthly cost breakdown.':
    'pilih pusat, jenis bilik, tahap penjagaan dan perkhidmatan tambahan untuk melihat pecahan penuh kos bulanan.',
  'No sign-up required. Estimates are indicative': 'Tidak perlu mendaftar. Anggaran hanyalah panduan',
  'final pricing confirmed after assessment.': 'harga akhir disahkan selepas penilaian.',
  'Accommodation, three meals a day plus snacks, 24-hour nursing, medication management, daily activities, housekeeping and laundry, and updates through our family care app.':
    'Penginapan, tiga hidangan sehari serta snek, kejururawatan 24 jam, pengurusan ubat-ubatan, aktiviti harian, kebersihan dan dobi, serta perkembangan terkini melalui aplikasi penjagaan keluarga kami.',
  'Consumables such as diapers and feeding formula, specialist medications, doctor and specialist visits, and physiotherapy and therapy sessions.':
    'Barang pakai buang seperti lampin dan susu formula, ubat-ubatan pakar, lawatan doktor dan pakar, serta sesi fisioterapi dan terapi.',

  'From RM 2,500 a month': 'Bermula RM 2,500 sebulan',
  '10:24 AM': '10:24 pagi',
  'Our Services': 'Perkhidmatan Kami',

  // Ratings and small labels
  'Families Served': 'Keluarga Dilayani',
  'Care Centres': 'Pusat Penjagaan',
  'Professional Care': 'Penjagaan Profesional',
  'Years Experience': 'Tahun Pengalaman',
  'Care Staff': 'Kakitangan Penjagaan',
  'Care Team': 'Pasukan Penjagaan',
  'Bed Capacity': 'Kapasiti Katil',
  'Established': 'Ditubuhkan',
  'Google Review': 'Ulasan Google',
  'What families say': 'Apa kata keluarga',
  'What Families Say': 'Apa Kata Keluarga',
  'Words from Google reviews of our centres': 'Petikan daripada ulasan Google tentang pusat kami (dalam bahasa asal penulis)',
  'online': 'dalam talian',
  'Genesis Life Care Team': 'Pasukan Genesis Life Care',
  'Type a message': 'Taip mesej',
  'Send message': 'Hantar mesej',
  'Open WhatsApp chat': 'Buka sembang WhatsApp',
  'Close video': 'Tutup video',
  'Play virtual tour': 'Main lawatan maya',
  'Virtual Tour': 'Lawatan Maya',
  'Original Centre': 'Pusat Asal',
  'Flagship Centre': 'Pusat Utama',
  'Newest Centre': 'Pusat Terbaharu',
  'Modern Facility': 'Kemudahan Moden',
  'Southern KV': 'Selatan Lembah Klang',
  'Southern Region': 'Wilayah Selatan',
  'Explore': 'Terokai',
  'Location': 'Lokasi',

  // Team roles
  'Doctor': 'Doktor',
  'Director': 'Pengarah',
  'Chief of Operations': 'Ketua Operasi',
  'Centre Manager': 'Pengurus Pusat',
  'Assistant Manager': 'Penolong Pengurus',
  'Trainer, Genesis Training Academy': 'Jurulatih, Genesis Training Academy',
  'Doctor In-Charge': 'Doktor Bertugas',
  'Operations Manager': 'Pengurus Operasi',
  'Nurse Manager': 'Pengurus Jururawat',
  'Head of Physio & Rehab': 'Ketua Fisioterapi & Pemulihan',
  'Resident Psychologist': 'Pakar Psikologi Pusat',
  'Registered Dietician': 'Pakar Diet Berdaftar',
  'Senior Physiotherapist': 'Ahli Fisioterapi Kanan',
  'Supervisor': 'Penyelia',
  'Senior Therapist': 'Ahli Terapi Kanan',
  'Oversees medical care across all Genesis centres.': 'Menyelia penjagaan perubatan di semua pusat Genesis.',
  'Ensures consistent care standards across all facilities.': 'Memastikan standard penjagaan yang konsisten di semua kemudahan.',
  'Leads nursing teams and clinical care protocols.': 'Mengetuai pasukan jururawat dan protokol penjagaan klinikal.',
  'Designs rehabilitation programmes for stroke and mobility recovery.': 'Merangka program pemulihan strok dan pergerakan.',
  "Supports residents' mental health and emotional wellbeing.": 'Menyokong kesihatan mental dan kesejahteraan emosi penghuni.',
  'Creates personalised nutrition plans for diverse dietary needs.': 'Menyediakan pelan pemakanan peribadi untuk pelbagai keperluan diet.',
  'Specialises in stroke recovery and mobility rehabilitation.': 'Pakar dalam pemulihan strok dan pergerakan.',
  'Coordinates daily care operations and staff scheduling.': 'Menyelaras operasi penjagaan harian dan jadual kakitangan.',
  'Leads therapeutic activities and patient engagement programmes.': 'Mengetuai aktiviti terapeutik dan program penglibatan pesakit.',
};

export const HOME: Record<string, string> = {
  'Better care starts here': 'Penjagaan yang lebih baik bermula di sini',
  'Nursing home & elderly care': 'Rumah jagaan (nursing home) & penjagaan warga emas',
  'centres in Malaysia': 'di seluruh Malaysia',
  'Genesis Life Care nursing home': 'Rumah jagaan Genesis Life Care',
  'Genesis Life Care Centre Petaling Jaya': 'Genesis Life Care Centre Petaling Jaya',
  'Our Services': 'Perkhidmatan Kami',
  'Comprehensive care for every need': 'Penjagaan menyeluruh untuk setiap keperluan',
  'From long-term residential nursing to specialised memory care, we have the right support for your family.':
    'Daripada penjagaan kejururawatan jangka panjang hingga penjagaan ingatan khusus, kami ada sokongan yang sesuai untuk keluarga anda.',
  '24/7 professional nursing in a warm, homelike environment with personalised care plans.':
    'Kejururawatan profesional 24/7 dalam suasana mesra seperti di rumah, dengan pelan penjagaan peribadi.',
  "Specialised programmes for Alzheimer's, dementia and Parkinson's in a safe, structured setting.":
    "Program khusus untuk Alzheimer, demensia dan Parkinson dalam persekitaran yang selamat dan tersusun.",
  'Short-term rehabilitation after surgery with physiotherapy and full medical supervision.':
    'Pemulihan jangka pendek selepas pembedahan dengan fisioterapi dan pemantauan perubatan sepenuhnya.',
  'Comprehensive recovery with physiotherapy, occupational therapy and 24-hour nursing support.':
    'Pemulihan menyeluruh dengan fisioterapi, terapi cara kerja dan sokongan kejururawatan 24 jam.',
  'Daytime programmes with meals, activities and supervision — ideal while families are at work.':
    'Program waktu siang dengan hidangan, aktiviti dan penyeliaan — sesuai ketika keluarga bekerja.',
  'Short-term stays from days to weeks — a well-deserved break for family caregivers.':
    'Penginapan jangka pendek selama beberapa hari hingga minggu — rehat yang wajar untuk penjaga dalam keluarga.',
  'Take a Look Inside': 'Jenguk Ke Dalam',
  'Virtual tour of our centres': 'Lawatan maya ke pusat-pusat kami',
  'Choose a centre to walk through its rooms, care spaces and communal areas — then explore short clips of the services and daily life at Genesis.':
    'Pilih satu pusat untuk meninjau bilik, ruang penjagaan dan kawasan bersama — kemudian tonton klip pendek tentang perkhidmatan dan kehidupan harian di Genesis.',
  'Petaling Jaya centre': 'Pusat Petaling Jaya',
  'Klang centre': 'Pusat Klang',
  'Kajang centre': 'Pusat Kajang',
  'Puchong centre': 'Pusat Puchong',
  'Johor Bahru centre': 'Pusat Johor Bahru',
  'More from Genesis': 'Lagi daripada Genesis',
  'Rehab services': 'Perkhidmatan pemulihan',
  'Rehab Services in Genesis': 'Perkhidmatan Pemulihan di Genesis',
  'Physiotherapy and mobility exercises that help residents regain strength and independence.':
    'Fisioterapi dan senaman pergerakan yang membantu penghuni mendapatkan semula kekuatan dan kebebasan.',
  'Dietetics': 'Dietetik',
  'Dietetics in Genesis': 'Dietetik di Genesis',
  "Meal plans and nutrition support tailored to each resident's dietary needs.":
    'Pelan hidangan dan sokongan pemakanan yang disesuaikan dengan keperluan diet setiap penghuni.',
  'Dementia care': 'Penjagaan demensia',
  'Dementia Care in Genesis': 'Penjagaan Demensia di Genesis',
  'Structured daily routines and specialised support for residents living with dementia.':
    'Rutin harian yang tersusun dan sokongan khusus untuk penghuni yang hidup dengan demensia.',
  'Activity sessions': 'Sesi aktiviti',
  'Activity Sessions in Genesis': 'Sesi Aktiviti di Genesis',
  'Group activities and cognitive exercises that keep residents engaged and active.':
    'Aktiviti berkumpulan dan latihan kognitif yang memastikan penghuni sentiasa aktif dan terlibat.',
  'Why Choose Us': 'Mengapa Pilih Kami',
  'Why families trust Genesis Life Care': 'Mengapa keluarga mempercayai Genesis Life Care',
  'Since 2018, we have combined medical expertise with genuine compassion. Every family receives personalised attention from our dedicated team of nurses and caregivers.':
    'Sejak 2018, kami menggabungkan kepakaran perubatan dengan kasih sayang yang tulen. Setiap keluarga menerima perhatian peribadi daripada pasukan jururawat dan penjaga kami yang berdedikasi.',
  'Affordable & quality care.': 'Penjagaan berkualiti pada harga berpatutan.',
  'Competitive rates with transparent pricing across all centres.': 'Kadar yang berdaya saing dengan harga telus di semua pusat.',
  'Personalised care plans.': 'Pelan penjagaan peribadi.',
  "Every resident's plan is reviewed regularly with family members.": 'Pelan setiap penghuni disemak secara berkala bersama ahli keluarga.',
  'Registered with JKM.': 'Pusat Klang dan Kajang berdaftar dengan JKM.',
  'An AGECOPE member.': 'Ahli AGECOPE.',
  'Family visiting a resident at Genesis Life Care': 'Keluarga melawat penghuni di Genesis Life Care',
  'Innovation in Aged Care': 'Inovasi dalam Penjagaan Warga Emas',
  'AI-assisted care, backed by our nurses': 'Penjagaan dibantu AI, disokong oleh jururawat kami',
  'Our proprietary platform harnesses AI to deliver safer, more comprehensive and more affordable care — a new standard for what families can expect from a nursing home.':
    'Platform milik kami menggunakan AI untuk menyampaikan penjagaan yang lebih selamat, lebih menyeluruh dan lebih berpatutan — standard baharu tentang apa yang boleh diharapkan keluarga daripada sebuah rumah jagaan.',
  'Genesis AI care dashboard': 'Papan pemuka penjagaan AI Genesis',
  'Smart vitals monitoring': 'Pemantauan tanda vital pintar',
  'AI alerts detect early warning signs so our nurses can intervene before issues escalate.':
    'Amaran AI mengesan tanda awal supaya jururawat kami boleh bertindak sebelum masalah menjadi serius.',
  'Fall risk assessment': 'Penilaian risiko jatuh',
  'Machine learning predicts and helps prevent falls — a leading cause of injury in elderly care.':
    'Pembelajaran mesin meramal dan membantu mencegah kejatuhan — punca utama kecederaan dalam penjagaan warga emas.',
  'AI-assisted care planning': 'Perancangan penjagaan dibantu AI',
  'Our platform helps the clinical team build and optimise personalised care plans.':
    'Platform kami membantu pasukan klinikal menyusun dan memperbaik pelan penjagaan peribadi.',
  'Transparent cost management': 'Pengurusan kos yang telus',
  'Tech-driven efficiency means better care at lower cost — pricing from RM 2,500/month.':
    'Kecekapan berasaskan teknologi bermakna penjagaan yang lebih baik pada kos yang lebih rendah — harga bermula RM 2,500 sebulan.',
  'In-Home Care': 'Penjagaan di Rumah',
  'Prefer care at home? Hire a Genesis caregiver': 'Lebih suka penjagaan di rumah? Dapatkan penjaga Genesis',
  'Not everyone needs a residential centre. Our trained, background-checked caregivers provide one-on-one care at home — or, through our licensed agency':
    'Tidak semua orang memerlukan pusat jagaan kediaman. Penjaga kami yang terlatih dan disahkan latar belakangnya memberi penjagaan satu lawan satu di rumah — atau, menerusi agensi berlesen kami',
  'Agensi Pekerjaan Genesis Life Care': 'Agensi Pekerjaan Genesis Life Care',
  ', we bring domestic helpers from the Philippines & Indonesia and train them in long-term elderly care. Flexible hours, fully managed by Genesis.':
    ', kami membawa masuk pembantu rumah dari Filipina & Indonesia dan melatih mereka dalam penjagaan warga emas jangka panjang. Waktu yang fleksibel, diuruskan sepenuhnya oleh Genesis.',
  'Hire a freelancer': 'Dapatkan penjaga bebas',
  'Domestic helper': 'Pembantu rumah',
  'Training services': 'Perkhidmatan latihan',
  'Tell us your needs': 'Beritahu keperluan anda',
  'Share the care level, schedule and any medical requirements.': 'Kongsikan tahap penjagaan, jadual dan sebarang keperluan perubatan.',
  'Choose the option that fits': 'Pilih pilihan yang sesuai',
  'Use the toggle above to pick a freelance caregiver, an agency domestic helper, or training services — the panel on the right updates to match.':
    'Gunakan suis di atas untuk memilih penjaga bebas, pembantu rumah melalui agensi, atau perkhidmatan latihan — panel di sebelah kanan akan berubah mengikutnya.',
  'We match a caregiver': 'Kami padankan penjaga',
  'Vetted, trained and matched to your language and care needs.': 'Disaring, terlatih dan dipadankan dengan bahasa dan keperluan penjagaan anda.',
  'Care begins — fully supported': 'Penjagaan bermula — dengan sokongan penuh',
  'Ongoing supervision and a replacement guarantee from our team.': 'Penyeliaan berterusan dan jaminan penggantian daripada pasukan kami.',
  'Freelance Caregivers': 'Penjaga Bebas',
  'Independent, registered caregivers': 'Penjaga bebas yang berdaftar',
  'From the caregiversmalaysia.com directory.': 'Daripada direktori caregiversmalaysia.com.',
  'Enquire Now': 'Bertanya Sekarang',
  'Load More →': 'Muat Lagi →',
  'Domestic Helpers': 'Pembantu Rumah',
  'Trained & ready to place': 'Terlatih & sedia ditempatkan',
  'Sourced & trained by Agensi Pekerjaan Genesis Life Care. We handle permits and documentation.':
    'Dicari dan dilatih oleh Agensi Pekerjaan Genesis Life Care. Kami uruskan permit dan dokumen.',
  'Licensed by KDN · Agensi Pekerjaan Genesis Life Care': 'Berlesen KDN · Agensi Pekerjaan Genesis Life Care',
  'Training Services': 'Perkhidmatan Latihan',
  'Train your own caregiver or helper': 'Latih penjaga atau pembantu anda sendiri',
  'Already have a helper or family member? Enrol them in our professional care training, run by Genesis nurses.':
    'Sudah ada pembantu atau ahli keluarga yang menjaga? Daftarkan mereka dalam latihan penjagaan profesional kami, yang dikendalikan oleh jururawat Genesis.',
  'Elderly & dementia care.': 'Penjagaan warga emas & demensia.',
  'Daily living, safety, behaviour and communication.': 'Aktiviti harian, keselamatan, tingkah laku dan komunikasi.',
  'Clinical basics.': 'Asas klinikal.',
  'Vitals, medication routines, wound & mobility support.': 'Tanda vital, rutin ubat, penjagaan luka & bantuan pergerakan.',
  'Certificate on completion.': 'Sijil selepas tamat.',
  'Hands-on assessment at a Genesis centre.': 'Penilaian amali di pusat Genesis.',
  '2–4 wks': '2–4 minggu',
  'Programme length': 'Tempoh program',
  'Hands-on': 'Amali',
  'At our centres': 'Di pusat kami',
  'Enquire About Training': 'Tanya tentang Latihan',
  'Common Questions': 'Soalan Lazim',
  'Frequently asked questions': 'Soalan yang kerap ditanya',
  'How much does a nursing home cost in Malaysia?': 'Berapakah kos rumah jagaan (nursing home) di Malaysia?',
  'Packages start from RM 2,500 per month. Rates vary by centre and level of care. All pricing is transparent with no hidden charges — contact us for a personalised quote.':
    'Pakej bermula daripada RM 2,500 sebulan. Kadar berbeza mengikut pusat dan tahap penjagaan. Semua harga adalah telus tanpa caj tersembunyi — hubungi kami untuk sebut harga peribadi.',
  'Where are Genesis Life Care centres located?': 'Di manakah pusat Genesis Life Care terletak?',
  'We have 5 centres: Petaling Jaya, Klang, Kajang and Puchong in the Klang Valley, plus Johor Bahru in the south — all easily accessible.':
    'Kami ada 5 pusat: Petaling Jaya, Klang, Kajang dan Puchong di Lembah Klang, serta Johor Bahru di selatan — semuanya mudah dituju.',
  'What types of care do you provide?': 'Apakah jenis penjagaan yang anda sediakan?',
  '24/7 nursing home care, dementia and memory care, stroke rehabilitation, post-operative recovery, palliative care and short-term respite care — each with a personalised care plan.':
    'Penjagaan rumah jagaan 24/7, penjagaan demensia dan ingatan, pemulihan strok, pemulihan selepas pembedahan, penjagaan paliatif dan penjagaan sementara jangka pendek — masing-masing dengan pelan penjagaan peribadi.',
  'Is Genesis Life Care registered with JKM?': 'Adakah Genesis Life Care berdaftar dengan JKM?',
  'Yes — all centres are registered with JKM (Jabatan Kebajikan Masyarakat) and we are an AGECOPE member.':
    'Pusat kami di Klang dan Kajang berdaftar dengan Jabatan Kebajikan Masyarakat (JKM). Permohonan untuk pusat Petaling Jaya, Puchong dan Johor Bahru sedang diproses. Kami juga ahli AGECOPE.',
  'Can I visit a centre before deciding?': 'Bolehkah saya melawat pusat sebelum membuat keputusan?',
  'Absolutely. Book a visit and speak to our care advisors at any of our 5 centres — our advisors will walk you through the facilities and care programmes.':
    'Sudah tentu. Tempah lawatan dan berbincanglah dengan penasihat penjagaan kami di mana-mana daripada 5 pusat kami — penasihat kami akan membawa anda melihat kemudahan dan program penjagaan.',
  'Genesis Life Care resident with family': 'Penghuni Genesis Life Care bersama keluarga',
  'From Our Blog': 'Daripada Blog Kami',
  'Guides & resources for families': 'Panduan & sumber untuk keluarga',
  'Practical advice on choosing, affording and settling into elderly care in Malaysia.':
    'Nasihat praktikal tentang memilih, menampung kos dan menyesuaikan diri dengan penjagaan warga emas di Malaysia.',
  'Elderly Care Centres in Johor Bahru': 'Pusat Penjagaan Warga Emas di Johor Bahru',
  'A guide to elderly care centres in Johor Bahru for families seeking quality nursing home services in southern Malaysia.':
    'Panduan tentang pusat penjagaan warga emas di Johor Bahru untuk keluarga yang mencari perkhidmatan rumah jagaan berkualiti di selatan Malaysia.',
  'Nursing Homes in KL & Selangor (2027)': 'Rumah Jagaan di KL & Selangor (2027)',
  'A curated guide to nursing homes in Kuala Lumpur and Selangor for 2027, including ratings, services, and what makes each centre stand out.':
    'Panduan terpilih tentang rumah jagaan di Kuala Lumpur dan Selangor untuk 2027, termasuk penilaian, perkhidmatan dan apa yang menjadikan setiap pusat menonjol.',
  'Government Subsidies and Financial Assistance for Elderly Care in Malaysia': 'Subsidi Kerajaan dan Bantuan Kewangan untuk Penjagaan Warga Emas di Malaysia',
  'Caring for elderly parents can be expensive. This guide covers the government subsidies and financial assistance options available to Malaysian families.':
    'Menjaga ibu bapa yang lanjut usia boleh memakan belanja yang besar. Panduan ini merangkumi subsidi kerajaan dan pilihan bantuan kewangan yang tersedia untuk keluarga Malaysia.',
  'Genesis Life Care advisor': 'Penasihat Genesis Life Care',
  'Hi, this is the Genesis Life Care team — our assistant replies first and a team member follows.':
    'Hai, ini pasukan Genesis Life Care — pembantu kami akan membalas dahulu, kemudian seorang ahli pasukan akan menyusul.',
  'The Genesis Life Care team': 'Pasukan Genesis Life Care',
  'Genesis Life Care': 'Genesis Life Care',
};

export const KLANG: Record<string, string> = {
  'Nursing Home in Klang': 'Rumah Jagaan (Nursing Home) di Klang',
  'I sent my mum here for 2 months after her hip operation, they take care of my mum very well.':
    'I sent my mum here for 2 months after her hip operation, they take care of my mum very well.',
  'From RM 2,500 a month': 'Bermula RM 2,500 sebulan',
  ', meals and laundry included.': ', termasuk hidangan dan dobi.',
  'About This Centre': 'Tentang Pusat Ini',
  'Where It All Began — Our Klang Centre': 'Di Sinilah Segalanya Bermula — Pusat Klang Kami',
  'Genesis Life Care Klang is where our journey started in 2018. As our original centre, it holds a special place in the Genesis family and continues to care for families across the Klang Valley.':
    'Genesis Life Care Klang ialah tempat perjalanan kami bermula pada 2018. Sebagai pusat asal kami, ia mempunyai tempat istimewa dalam keluarga Genesis dan terus menjaga keluarga di seluruh Lembah Klang.',
  'Strategically located near': 'Terletak strategik berhampiran',
  'Tengku Ampuan Rahimah Hospital': 'Hospital Tengku Ampuan Rahimah',
  'and other major medical facilities, our Klang centre provides families with peace of mind knowing that emergency medical services are just minutes away.':
    'dan kemudahan perubatan utama yang lain, pusat Klang kami memberi ketenangan kepada keluarga kerana perkhidmatan perubatan kecemasan hanya beberapa minit jauhnya.',
  'Many families know us as an old folks home in Klang. See daily routines, meals and visiting hours on our':
    'Ramai keluarga mengenali kami sebagai rumah orang tua di Klang. Lihat rutin harian, hidangan dan waktu melawat di halaman',
  'old folks home in Klang': 'rumah orang tua di Klang',
  'page.': 'kami.',
  'Led by': 'Diketuai oleh',
  'Dr. Phang Sue Ling': 'Dr. Phang Sue Ling',
  ', our Chief of Operations, the Klang centre has a doctor who visits weekly to review every resident, professional nursing care around the clock, and dietician-supervised nutrition programmes.':
    ', Ketua Operasi kami, pusat Klang mempunyai doktor yang melawat setiap minggu untuk menyemak setiap penghuni, penjagaan kejururawatan profesional sepanjang masa, dan program pemakanan di bawah penyeliaan pakar diet.',
  'Weekly Doctor Visits': 'Lawatan Doktor Mingguan',
  'Near Hospitals': 'Dekat dengan Hospital',
  'Quality Dining': 'Hidangan Berkualiti',
  'Care Services at Klang Centre': 'Perkhidmatan Penjagaan di Pusat Klang',
  "We offer a comprehensive range of care services at this centre, tailored to each resident's needs.":
    'Kami menawarkan pelbagai perkhidmatan penjagaan yang menyeluruh di pusat ini, disesuaikan dengan keperluan setiap penghuni.',
  'Round-the-clock professional nursing care with personalised care plans for every resident.':
    'Penjagaan kejururawatan profesional sepanjang masa dengan pelan penjagaan peribadi untuk setiap penghuni.',
  'Psychologist-led dementia care programmes with structured cognitive stimulation activities.':
    'Program penjagaan demensia yang diketuai pakar psikologi, dengan aktiviti rangsangan kognitif yang tersusun.',
  'Comprehensive physio and occupational therapy to help stroke survivors regain independence.':
    'Fisioterapi dan terapi cara kerja menyeluruh untuk membantu mangsa strok kembali berdikari.',
  'Palliative and hospice-style comfort care, focused on dignity and family support.':
    'Penjagaan keselesaan paliatif dan gaya hospis, berfokuskan maruah dan sokongan kepada keluarga.',
  'Short-term rehabilitation after surgery — get back on your feet with expert care.':
    'Pemulihan jangka pendek selepas pembedahan — pulih dan kembali berdiri dengan penjagaan pakar.',
  'Daytime care programmes with social activities, meals, and supervision for seniors who live at home.':
    'Program penjagaan waktu siang dengan aktiviti sosial, hidangan dan penyeliaan untuk warga emas yang tinggal di rumah.',
  'Our Facility': 'Kemudahan Kami',
  'Our Klang centre is designed for comfort, safety, and a home-like atmosphere.':
    'Pusat Klang kami direka untuk keselesaan, keselamatan dan suasana seperti di rumah.',
  'Genesis Life Care Centre Klang building exterior': 'Bahagian luar bangunan Genesis Life Care Centre Klang',
  'Genesis Life Care Centre Klang building': 'Bangunan Genesis Life Care Centre Klang',
  'Genesis Life Care Centre Klang exterior': 'Bahagian luar Genesis Life Care Centre Klang',
  'Rehabilitation area': 'Kawasan pemulihan',
  'Comfortable living space': 'Ruang kediaman yang selesa',
  'Common area': 'Kawasan bersama',
  'Care facilities': 'Kemudahan penjagaan',
  'Dining area': 'Ruang makan',
  'See It For Yourself': 'Lihat Sendiri',
  'Virtual Tour of Klang': 'Lawatan Maya ke Klang',
  'Meet the People Behind the Care': 'Kenali Insan di Sebalik Penjagaan',
  'A multidisciplinary team of medical professionals, therapists, and caregivers who work together every day to care for your loved one.':
    'Pasukan pelbagai disiplin yang terdiri daripada profesional perubatan, ahli terapi dan penjaga yang bekerjasama setiap hari untuk menjaga insan tersayang anda.',
  'Head of Physio': 'Ketua Fisioterapi',
  'Rehab': 'Pemulihan',
  'Find Us': 'Cari Kami',
  'Location & Contact': 'Lokasi & Hubungan',
  'Genesis Life Care Centre Klang map': 'Peta Genesis Life Care Centre Klang',
  'Get Directions on Google Maps →': 'Dapatkan arah di Google Maps →',
  'Visits: 9:00 AM – 6:00 PM daily · Nursing care: 24/7': 'Waktu melawat: 9:00 pagi – 6:00 petang setiap hari · Kejururawatan: 24/7',
  'Our Other Centres': 'Pusat Kami yang Lain',
  'Not in Klang? We have 4 more locations across Malaysia.': 'Bukan di Klang? Kami ada 4 lagi lokasi di seluruh Malaysia.',
  'Frequently Asked Questions': 'Soalan Lazim',
  'What are the visiting hours at Genesis Life Care Klang?': 'Bilakah waktu melawat di Genesis Life Care Klang?',
  'Families are welcome to visit between 9:00 AM and 6:00 PM daily. Nursing care at the centre operates 24/7.':
    'Keluarga dialu-alukan melawat antara 9:00 pagi dan 6:00 petang setiap hari. Penjagaan kejururawatan di pusat ini beroperasi 24/7.',
  'How much does care cost at the Klang centre?': 'Berapakah kos penjagaan di pusat Klang?',
  'Rates start from RM 2,500/month and depend on room type and the level of care assistance required. Use our cost calculator above for an instant personalised estimate. See our':
    'Kadar bermula RM 2,500 sebulan dan bergantung pada jenis bilik serta tahap bantuan penjagaan yang diperlukan. Gunakan kalkulator kos di atas untuk anggaran peribadi serta-merta. Lihat juga',
  'nursing home fees and packages': 'yuran dan pakej rumah jagaan kami',
  'Does a doctor visit the Klang centre?': 'Adakah doktor melawat pusat Klang?',
  'Yes. A doctor visits the Klang centre weekly to review every resident, nurses are on duty 24/7, and is located minutes from Tengku Ampuan Rahimah Hospital.':
    'Ya. Doktor melawat pusat Klang setiap minggu untuk menyemak setiap penghuni, jururawat bertugas 24/7, dan pusat ini hanya beberapa minit dari Hospital Tengku Ampuan Rahimah.',
  'How do I book a tour of the Klang centre?': 'Bagaimanakah cara menempah lawatan ke pusat Klang?',
  'A resident with her daughter and granddaughter at a Genesis Life Care centre': 'Seorang penghuni bersama anak perempuan dan cucunya di sebuah pusat Genesis Life Care',
  'Ready to Visit Our Klang Centre?': 'Sedia untuk Melawat Pusat Klang Kami?',
  'Book a visit to our Klang facility. See our care spaces, meet the team, and learn about our programmes — no obligations.':
    'Tempah lawatan ke pusat Klang kami. Lihat ruang penjagaan, kenali pasukan kami dan ketahui program kami — tanpa komitmen.',
  'Hi, this is the Genesis Life Care Centre Klang team.': 'Hai, ini pasukan Genesis Life Care Centre Klang.',
};

/** Texts that follow a pattern (phone numbers, ratings, the copyright line). Tried when no key above matches. */
export const PATTERNS: [RegExp, (m: RegExpExecArray) => string][] = [
  [/^Google [Rr]ating (\d\.\d) \((\d+) reviews?\)$/, (m) => `Penilaian Google ${m[1]} (${m[2]} ulasan)`],
  [/^Google Rating · (\d+) Reviews?$/, (m) => `Penilaian Google · ${m[1]} ulasan`],
  [/^Original Centre · Google rating (\d\.\d) \((\d+) reviews?\)$/, (m) => `Pusat Asal · Penilaian Google ${m[1]} (${m[2]} ulasan)`],
  [/^(\d\.\d) from (\d+) Google reviews$/, (m) => `${m[1]} daripada ${m[2]} ulasan Google`],
  [/^Call (\+[\d\- ]+)$/, (m) => `Hubungi ${m[1]}`],
  [/^Need a place this week\? Call$/, () => 'Perlukan tempat minggu ini? Hubungi'],
  [/^Call us at (\+[\d\- ]+), message us on WhatsApp, or fill in the enquiry form on this page\. Our care advisors will arrange a no-obligation visit to the facility\.$/,
    (m) => `Hubungi kami di ${m[1]}, hantar mesej melalui WhatsApp, atau isi borang pertanyaan di halaman ini. Penasihat penjagaan kami akan mengaturkan lawatan ke pusat tanpa sebarang komitmen.`],
  [/^© (\d{4}) (.+ Sdn Bhd\.) All rights reserved\.$/, (m) => `© ${m[1]} ${m[2]} Hak cipta terpelihara.`],
  [/^(\d+)\+? beds?$/, (m) => `${m[0].replace(/ beds?$/, '')} katil`],
];

/** Texts that stay exactly as they are on a BM page (names, quotes, figures); the coverage check skips them. */
export const KEEP: RegExp[] = [
  /^[“"].*[”"]?$/, // Google reviews: the author's own words
  /^[\d+.,\-–/ %★✓✕·x]+$/, // figures, ratings, stars, phone numbers
  /^\+?\d[\d\- ]+$/,
  /^[A-Z]{1,3}$/, // initials in the review avatars
  /@/, // e-mail addresses
  /^\d+(\.\d)? ★$/,
  /(Jalan|Jln|Lot \d|Level \d|Taman|Selangor|Johor)\b.*\d{5}/, // street addresses
  /^(Dr\.? )?[A-Z][a-zA-Z'’.]+( [A-Za-z'’.]+){0,4}(, [A-Z][A-Za-z ]+)?$/, // people (reviewers, staff), checked by hand
];
