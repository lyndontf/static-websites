// Curated list of Malaysian towns/cities used by the location picker on caregiver
// profiles and job postings. Kept as a flat, filterable list (not grouped by state)
// so caregiver `preferred_locations` and job `location` values are drawn from the
// same vocabulary — that's what makes location-based matching between the two
// possible later, rather than free-text strings that never quite line up.
export const MALAYSIA_LOCATIONS = [
  // Klang Valley / Selangor / KL
  'Kuala Lumpur', 'Petaling Jaya', 'Shah Alam', 'Subang Jaya', 'Puchong', 'Klang',
  'Kajang', 'Cheras', 'Ampang', 'Selayang', 'Rawang', 'Semenyih', 'Sungai Buloh',
  'Cyberjaya', 'Putrajaya', 'Kepong', 'Setapak', 'Bangi', 'Balakong', 'Bandar Sunway',
  'Damansara', 'Gombak', 'Sepang', 'Banting', 'Kuala Selangor',
  // Johor
  'Johor Bahru', 'Skudai', 'Kulai', 'Batu Pahat', 'Muar', 'Kluang', 'Segamat', 'Pontian',
  // Penang
  'George Town', 'Bayan Lepas', 'Butterworth', 'Bukit Mertajam', 'Nibong Tebal',
  // Perak
  'Ipoh', 'Taiping', 'Sitiawan', 'Teluk Intan', 'Kampar',
  // Negeri Sembilan
  'Seremban', 'Port Dickson', 'Nilai',
  // Melaka
  'Melaka City', 'Alor Gajah', 'Jasin',
  // Pahang
  'Kuantan', 'Temerloh', 'Bentong', 'Cameron Highlands',
  // Terengganu
  'Kuala Terengganu', 'Kemaman', 'Dungun',
  // Kelantan
  'Kota Bharu', 'Pasir Mas',
  // Kedah
  'Alor Setar', 'Sungai Petani', 'Kulim', 'Langkawi',
  // Perlis
  'Kangar',
  // Sarawak
  'Kuching', 'Miri', 'Sibu', 'Bintulu', 'Limbang',
  // Sabah
  'Kota Kinabalu', 'Sandakan', 'Tawau', 'Lahad Datu', 'Keningau',
  // Federal territory
  'Labuan',
];
