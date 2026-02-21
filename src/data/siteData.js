// ============================================================
//  Karabo M Welding — Site-wide content data
// ============================================================

export const BUSINESS = {
  name: 'Karabo M Welding',
  owner: 'Karabo M',
  phone: '+27 000 000 0000',        // ← replace with real number
  whatsapp: '27000000000',          // ← replace with real number (no + or spaces)
  email: 'karabo@karabowelding.co.za', // ← replace with real email
  location: 'Johannesburg, South Africa',
  tagline: 'Built Tough. Built Right.',
  established: '2015',
  serviceAreas: [
    'Soweto', 'Sandton', 'Midrand', 'Centurion', 'Tembisa',
    'Randburg', 'Roodepoort', 'Germiston', 'Ekurhuleni',
    'East Rand', 'West Rand', 'Pretoria South',
  ],
};

export const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hi Karabo, I found your welding website and would like a free quote.'
);

export const WHATSAPP_URL = `https://wa.me/${BUSINESS.whatsapp}?text=${WHATSAPP_MESSAGE}`;

export const SERVICES = [
  {
    id: 'gates',
    icon: '🚪',
    title: 'Gate Fabrication',
    short: 'Custom sliding & swing gates built to spec.',
    description:
      'We design and weld custom sliding, swing, and automated gates for residential and commercial properties across Johannesburg. Every gate is built to last with precision welding and a premium finish.',
    features: ['Sliding gates', 'Swing gates', 'Automated gate ready', 'Custom designs'],
  },
  {
    id: 'burglar-bars',
    icon: '🔒',
    title: 'Burglar Bars',
    short: 'Secure your home without compromising style.',
    description:
      'Professionally fabricated burglar bars that keep your family safe. We offer flat bar, diamond, and decorative designs — powder-coated in any colour.',
    features: ['Window bars', 'Door guards', 'Decorative options', 'Powder-coat finish'],
  },
  {
    id: 'carports',
    icon: '🚗',
    title: 'Carport Welding',
    short: 'Durable steel carports that protect your vehicle.',
    description:
      'Strong, weather-resistant steel carports welded on-site or pre-fabricated. Single, double, or triple bay — we accommodate any size and roofing choice.',
    features: ['Single & double bay', 'IBR / Chromadek roofing', 'On-site welding', 'Rust-treated'],
  },
  {
    id: 'structural',
    icon: '🏗️',
    title: 'Structural Welding',
    short: 'Heavy-duty structural steel for any project.',
    description:
      'From building frames to industrial installations, we deliver certified structural welding with precision. We work with mild steel, stainless, and galvanised materials.',
    features: ['Building frames', 'Steel columns', 'Staircase frames', 'Industrial fit-outs'],
  },
  {
    id: 'repairs',
    icon: '🔧',
    title: 'Welding Repairs',
    short: 'Fast, reliable repairs on-site or at your location.',
    description:
      'Broken gate? Cracked frame? We offer fast mobile welding repairs throughout Johannesburg. No job too small — we come to you.',
    features: ['Mobile service', 'Same-day repairs', 'Gate repairs', 'Trailer & farm equipment'],
  },
  {
    id: 'custom',
    icon: '⚙️',
    title: 'Custom Metal Work',
    short: 'Braai stands, staircase railings, signage & more.',
    description:
      'Have a unique vision? We fabricate custom metalwork — braai stands, staircase railings, garden furniture, security enclosures, and artistic installations.',
    features: ['Braai stands', 'Staircase railings', 'Metal furniture', 'Artistic fabrication'],
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Thabo Nkosi',
    location: 'Soweto',
    rating: 5,
    text: 'Karabo did an excellent job on our driveway gate. Solid workmanship, fair price, and finished on time. Highly recommend!',
    service: 'Gate Fabrication',
  },
  {
    id: 2,
    name: 'Priya Moodley',
    location: 'Midrand',
    rating: 5,
    text: 'We needed burglar bars for the whole house urgently. Karabo responded on WhatsApp within minutes and completed the job the next day. Professional and affordable.',
    service: 'Burglar Bars',
  },
  {
    id: 3,
    name: 'Johan van der Berg',
    location: 'Randburg',
    rating: 5,
    text: 'The carport he built is outstanding quality — strong, neat welds and a great finish. My neighbour has already asked for his number!',
    service: 'Carport Welding',
  },
  {
    id: 4,
    name: 'Lindiwe Dlamini',
    location: 'Sandton',
    rating: 5,
    text: 'Karabo fabricated custom staircase railings for our home. The result was better than anything we saw in showrooms. True artisan.',
    service: 'Custom Metal Work',
  },
];

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const STATS = [
  { value: '10+', label: 'Years Experience' },
  { value: '500+', label: 'Projects Completed' },
  { value: '100%', label: 'Satisfaction Rate' },
  { value: '24h', label: 'Quote Turnaround' },
];

