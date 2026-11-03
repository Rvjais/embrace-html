/**
 * Real, named Delhi NCR localities not already covered by the existing 131
 * hand-crafted location pages (Delhi, South Delhi, Saket, Hauz Khas, Green
 * Park, Greater Kailash, Defence Colony, Vasant Kunj, Gurgaon, Noida).
 *
 * `tier` controls how honestly the generator frames travel/catchment:
 *   'vasant-kunj'   — genuinely near the Vasant Kunj centre (south/southwest/west Delhi)
 *   'malviya-nagar' — genuinely near the Malviya Nagar (Rainbow) centre (south Delhi core)
 *   'gurugram'      — genuinely near the Gurugram centre
 *   'far'           — real NCR locality, but no centre is a reasonable drive; the
 *                      page says so plainly and points to online sessions, exactly
 *                      as the existing adhd-assessment-in-noida.php already does
 *                      ("at our Delhi NCR centres or online").
 */
module.exports = [
  // --- South / Southwest Delhi, near Vasant Kunj ---
  { slug: 'vasant-vihar', name: 'Vasant Vihar', region: 'South Delhi', tier: 'vasant-kunj', note: 'just east of Vasant Kunj along Nelson Mandela Marg' },
  { slug: 'munirka', name: 'Munirka', region: 'South Delhi', tier: 'vasant-kunj', note: 'on the Magenta Line, a short ride from Vasant Kunj' },
  { slug: 'rk-puram', name: 'R.K. Puram', region: 'South Delhi', tier: 'vasant-kunj', note: 'along Outer Ring Road from Vasant Kunj' },
  { slug: 'safdarjung-enclave', name: 'Safdarjung Enclave', region: 'South Delhi', tier: 'vasant-kunj', note: 'between Vasant Kunj and south Delhi proper' },
  { slug: 'chanakyapuri', name: 'Chanakyapuri', region: 'South Delhi', tier: 'vasant-kunj', note: 'the diplomatic enclave, a drive up Sardar Patel Marg from Vasant Kunj' },
  { slug: 'moti-bagh', name: 'Moti Bagh', region: 'South Delhi', tier: 'vasant-kunj', note: 'close to the Ring Road, between Vasant Kunj and central Delhi' },
  { slug: 'sainik-farms', name: 'Sainik Farms', region: 'South Delhi', tier: 'malviya-nagar', note: 'close to Malviya Nagar and Saket' },
  { slug: 'chattarpur', name: 'Chattarpur', region: 'South Delhi', tier: 'vasant-kunj', note: 'on the Yellow Line, near Vasant Kunj and Mehrauli' },
  { slug: 'mehrauli', name: 'Mehrauli', region: 'South Delhi', tier: 'vasant-kunj', note: 'just south of Vasant Kunj' },

  // --- South Delhi core, near Malviya Nagar (Rainbow) ---
  { slug: 'kalkaji', name: 'Kalkaji', region: 'South Delhi', tier: 'malviya-nagar', note: 'on the Yellow Line, a short ride from Malviya Nagar' },
  { slug: 'nehru-place', name: 'Nehru Place', region: 'South Delhi', tier: 'malviya-nagar', note: 'close to Kalkaji and Malviya Nagar' },
  { slug: 'cr-park', name: 'Chittaranjan Park', region: 'South Delhi', tier: 'malviya-nagar', note: 'next to Greater Kailash, close to our Malviya Nagar centre' },
  { slug: 'alaknanda', name: 'Alaknanda', region: 'South Delhi', tier: 'malviya-nagar', note: 'between Kalkaji and Chattarpur, close to Malviya Nagar' },
  { slug: 'lajpat-nagar', name: 'Lajpat Nagar', region: 'South Delhi', tier: 'malviya-nagar', note: 'on the Violet and Pink Lines, near Greater Kailash' },
  { slug: 'east-of-kailash', name: 'East of Kailash', region: 'South Delhi', tier: 'malviya-nagar', note: 'between Greater Kailash and Lajpat Nagar' },
  { slug: 'jangpura', name: 'Jangpura', region: 'South Delhi', tier: 'malviya-nagar', note: 'on the Violet Line, close to Lajpat Nagar and Defence Colony' },
  { slug: 'panchsheel-park', name: 'Panchsheel Park', region: 'South Delhi', tier: 'malviya-nagar', note: 'adjoining Malviya Nagar and Hauz Khas' },
  { slug: 'sheikh-sarai', name: 'Sheikh Sarai', region: 'South Delhi', tier: 'malviya-nagar', note: 'next to Malviya Nagar itself' },

  // --- West Delhi, near Vasant Kunj ---
  { slug: 'janakpuri', name: 'Janakpuri', region: 'West Delhi', tier: 'vasant-kunj', note: 'on the Blue and Magenta Lines, a drive from Vasant Kunj' },
  { slug: 'rajouri-garden', name: 'Rajouri Garden', region: 'West Delhi', tier: 'vasant-kunj', note: 'on the Blue and Pink Lines, west of central Delhi' },
  { slug: 'punjabi-bagh', name: 'Punjabi Bagh', region: 'West Delhi', tier: 'vasant-kunj', note: 'on the Green Line, in west Delhi' },
  { slug: 'paschim-vihar', name: 'Paschim Vihar', region: 'West Delhi', tier: 'vasant-kunj', note: 'on the Blue Line, west Delhi' },
  { slug: 'vikaspuri', name: 'Vikaspuri', region: 'West Delhi', tier: 'vasant-kunj', note: 'near Janakpuri, west Delhi' },
  { slug: 'uttam-nagar', name: 'Uttam Nagar', region: 'West Delhi', tier: 'vasant-kunj', note: 'on the Blue and Magenta Lines, west Delhi' },
  { slug: 'dwarka', name: 'Dwarka', region: 'West Delhi', tier: 'vasant-kunj', note: 'on the Blue Line, a drive down Outer Ring Road from Vasant Kunj' },
  { slug: 'tilak-nagar', name: 'Tilak Nagar', region: 'West Delhi', tier: 'vasant-kunj', note: 'on the Blue Line, west Delhi' },

  // --- North / Central / East Delhi — a real journey either way; say so plainly ---
  { slug: 'pitampura', name: 'Pitampura', region: 'North Delhi', tier: 'far', note: '' },
  { slug: 'rohini', name: 'Rohini', region: 'North Delhi', tier: 'far', note: '' },
  { slug: 'model-town', name: 'Model Town', region: 'North Delhi', tier: 'far', note: '' },
  { slug: 'civil-lines', name: 'Civil Lines', region: 'North Delhi', tier: 'far', note: '' },
  { slug: 'ashok-vihar', name: 'Ashok Vihar', region: 'North Delhi', tier: 'far', note: '' },
  { slug: 'shalimar-bagh', name: 'Shalimar Bagh', region: 'North Delhi', tier: 'far', note: '' },
  { slug: 'karol-bagh', name: 'Karol Bagh', region: 'Central Delhi', tier: 'far', note: '' },
  { slug: 'patel-nagar', name: 'Patel Nagar', region: 'Central Delhi', tier: 'far', note: '' },
  { slug: 'connaught-place', name: 'Connaught Place', region: 'Central Delhi', tier: 'far', note: '' },
  { slug: 'mayur-vihar', name: 'Mayur Vihar', region: 'East Delhi', tier: 'far', note: '' },
  { slug: 'preet-vihar', name: 'Preet Vihar', region: 'East Delhi', tier: 'far', note: '' },
  { slug: 'laxmi-nagar', name: 'Laxmi Nagar', region: 'East Delhi', tier: 'far', note: '' },
  { slug: 'patparganj', name: 'Patparganj', region: 'East Delhi', tier: 'far', note: '' },
  { slug: 'shahdara', name: 'Shahdara', region: 'East Delhi', tier: 'far', note: '' },

  // --- Gurugram, near the Gurugram centre ---
  { slug: 'dlf-phase-1', name: 'DLF Phase 1', region: 'Gurugram', tier: 'gurugram', note: 'close to our Gurugram centre on Mehrauli-Gurgaon Road' },
  { slug: 'dlf-phase-2', name: 'DLF Phase 2', region: 'Gurugram', tier: 'gurugram', note: 'close to our Gurugram centre' },
  { slug: 'dlf-phase-3', name: 'DLF Phase 3', region: 'Gurugram', tier: 'gurugram', note: 'close to our Gurugram centre' },
  { slug: 'sushant-lok', name: 'Sushant Lok', region: 'Gurugram', tier: 'gurugram', note: 'close to our Gurugram centre' },
  { slug: 'sector-56-gurugram', name: 'Sector 56, Gurugram', region: 'Gurugram', tier: 'gurugram', note: 'along Golf Course Road from our Gurugram centre' },
  { slug: 'south-city-gurugram', name: 'South City, Gurugram', region: 'Gurugram', tier: 'gurugram', note: 'along Sohna Road from our Gurugram centre' },
  { slug: 'sohna-road', name: 'Sohna Road', region: 'Gurugram', tier: 'gurugram', note: 'a short drive from our Gurugram centre' },
  { slug: 'golf-course-road', name: 'Golf Course Road', region: 'Gurugram', tier: 'gurugram', note: 'a short drive from our Gurugram centre' },
  { slug: 'palam-vihar', name: 'Palam Vihar', region: 'Gurugram', tier: 'gurugram', note: 'on the Dwarka Expressway side of Gurugram' },

  // --- Noida, Ghaziabad, Faridabad — real NCR demand, genuinely far from every centre ---
  { slug: 'noida-sector-18', name: 'Noida Sector 18', region: 'Noida', tier: 'far', note: '' },
  { slug: 'noida-sector-62', name: 'Noida Sector 62', region: 'Noida', tier: 'far', note: '' },
  { slug: 'noida-sector-50', name: 'Noida Sector 50', region: 'Noida', tier: 'far', note: '' },
  { slug: 'greater-noida', name: 'Greater Noida', region: 'Noida', tier: 'far', note: '' },
  { slug: 'indirapuram', name: 'Indirapuram', region: 'Ghaziabad', tier: 'far', note: '' },
  { slug: 'vaishali-ghaziabad', name: 'Vaishali, Ghaziabad', region: 'Ghaziabad', tier: 'far', note: '' },
  { slug: 'faridabad-sector-15', name: 'Faridabad Sector 15', region: 'Faridabad', tier: 'far', note: '' },
];
