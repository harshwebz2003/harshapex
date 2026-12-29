export const WA = 'https://wa.me/94770663154';
export const wa = (t: string) => `${WA}?text=${encodeURIComponent(t)}`;
export const EMAIL = 'chamilka.ch@gmail.com';
export const PHONE = '+94 77 066 3154';

const L = (k: string) => `/clients/logos/${k}.webp`;

/** Live client websites (linked) */
export const clients = [
  { name: 'TONDEL.LK', logo: L('tondel'), url: 'https://tondel.lk' },
  { name: 'Paintzone.lk', logo: L('paintzone'), url: 'https://paintzone.lk' },
  { name: 'RD Computers', logo: L('rdcomputers'), url: 'https://rdcomputers.lk' },
  { name: 'Sri Lanka Bike Rentals', logo: L('slbr'), url: 'https://srilankabikerentals.lk' },
  { name: 'C.NET Holdings', logo: L('cnet'), url: 'https://www.cnet-holdings.com' },
  { name: 'Petrocon Technical Works', logo: L('petrocon'), url: 'https://www.petrocon.ae' },
  { name: 'Pak Arab Manpower Supply', logo: L('pakarab'), url: 'https://pakarabmanpowersupply.ae' },
  { name: 'M.S.A Anu Villa', logo: L('anuvilla'), url: 'https://www.msaanuvilla.com/' },
  { name: 'Tilnogz Photography', logo: L('tilnogz'), url: 'https://www.tilnogzphotography.com.lk/' },
  { name: 'Kekulama Eco Cabana', logo: L('kekulama'), url: 'https://www.kekulamaecocabanagalle.com/' },
  { name: 'NEAT Construction', logo: L('neat'), url: 'https://www.neat-construction.com/' },
];

/** Other brands, websites & systems we have worked on */
export const brands = [
  { name: 'Five Season Salon', logo: L('fiveseason') },
  { name: 'Alami Villas', logo: L('alami') },
  { name: 'Ceylonya Foods', logo: L('ceylonya') },
  { name: 'BestPrices.lk', logo: L('bestprices') },
  { name: 'Madu Curtains', logo: L('madu') },
  { name: 'Handy Racks', logo: L('handyracks') },
  { name: 'Sanjeewa Distribution', logo: L('sanjeewa') },
  { name: 'C.NET Travel', logo: L('cnettravel') },
  { name: 'C.NET Engineering', logo: L('cneteng') },
  { name: 'Apple Vision', logo: L('applevision') },
];

/** Real client screenshots — portfolio case studies */
export const work = [
  { name: 'TONDEL.LK', type: 'E-commerce · Electronics marketplace', year: '2026', img: '/media/portfolio/tondel.webp', url: 'https://tondel.lk' },
  { name: 'Petrocon', type: 'Corporate · Oil & gas, UAE', year: '2026', img: '/media/portfolio/petrocon.webp', url: 'https://www.petrocon.ae' },
  { name: 'Paintzone.lk', type: 'E-commerce · Paint & hardware', year: '2026', img: '/media/portfolio/paintzone.webp', url: 'https://paintzone.lk' },
  { name: 'Sri Lanka Bike Rentals', type: 'Website + booking system', year: '2026', img: '/media/portfolio/sri-lanka-bike-rentals.webp', url: 'https://srilankabikerentals.lk' },
  { name: 'RD Computers', type: 'E-commerce · Computer store', year: '2026', img: '/media/portfolio/rd-computers.webp', url: 'https://rdcomputers.lk' },
  { name: 'Pak Arab Manpower', type: 'Corporate · Abu Dhabi', year: '2026', img: '/media/portfolio/pak-arab.webp', url: 'https://pakarabmanpowersupply.ae' },
  { name: 'C.NET Holdings', type: 'Corporate · Holding company', year: '2026', img: '/media/portfolio/cnet.webp', url: 'https://www.cnet-holdings.com' },
  { name: 'Anu Villa Unawatuna', type: 'Hospitality · Luxury villa', year: '2025', img: '/media/portfolio/anu-villa.webp', url: 'https://www.msaanuvilla.com/' },
  { name: 'Kekulama Eco Cabana', type: 'Hospitality · Eco resort', year: '2025', img: '/media/portfolio/kekulama.webp', url: 'https://www.kekulamaecocabanagalle.com/' },
  { name: 'Tilnogz Photography', type: 'Portfolio · Photography', year: '2025', img: '/media/portfolio/tilnogz.webp', url: 'https://www.tilnogzphotography.com.lk/' },
];

/** Service chapters — custom generated visuals */
export const services = [
  {
    n: '01', id: 'ecommerce', t: 'Websites & E-Commerce', img: '/media/services/01-websites-ecommerce.webp',
    d: 'Fast, mobile-first business websites and online stores that look premium and turn visitors into WhatsApp enquiries and orders.',
    tags: ['Business websites', 'Online stores', 'Payment gateways', 'SEO & Google'],
  },
  {
    n: '02', id: 'pos', t: 'POS & Billing Systems', img: '/media/services/02-pos-billing.webp',
    d: 'Billing, barcode scanning, thermal receipts, stock and daily sales reports — on PC, tablet and phone, built around how your shop works.',
    tags: ['Barcode & thermal print', 'Stock control', 'Multi-branch', 'Offline / online sync'],
  },
  {
    n: '03', id: 'erp', t: 'ERP & Business Software', img: '/media/services/03-erp-business-software.webp',
    d: 'Inventory, staff, payroll, bookings, purchasing and profit & loss in one dashboard — so you can run the business from anywhere.',
    tags: ['Inventory', 'HR & payroll', 'Bookings', 'Accounting reports'],
  },
  {
    n: '04', id: 'ai', t: 'AI & WhatsApp Automation', img: '/media/services/04-ai-whatsapp-automation.webp',
    d: 'AI chatbots, automatic order and payment alerts, and CRM sync that answer customers 24/7 and save hours every week.',
    tags: ['AI chatbots', 'WhatsApp alerts', 'CRM sync', 'Workflows'],
  },
  {
    n: '05', id: 'brand', t: 'Branding & Graphic Design', img: '/media/services/05-branding-graphic-design.webp',
    d: 'Logos, colour systems, typography and social media design that give your business one confident, consistent identity.',
    tags: ['Logo & identity', 'Brand guidelines', 'Social media', 'Print'],
  },
];

export const products: { t: string; img: string; s: string; live?: string; site?: string; alt?: string; os?: string }[] = [
  { t: 'TILLVORA POS', img: '/media/products/00-tillvora-pos.webp', alt: 'TILLVORA POS on a shop computer, with a receipt printer and barcode scanner', s: 'Offline billing and stock software for shops in Sri Lanka. Sinhala and English receipts, selling by weight, customer credit and profit reports on your own Windows computer.', site: 'https://pos.harshapex.com.lk/', live: 'https://pos.harshapex.com.lk/demo', os: 'Windows 10, Windows 11' },
  { t: 'Smart Business Suite', img: '/media/products/01-smart-business-suite.webp', s: 'POS & billing, real-time multi-branch stock, CRM, automated finance & P&L reports, AI chatbot and WhatsApp notifications.', live: 'https://saas.harshapex.com.lk/login' },
  { t: 'Device & iPhone POS', img: '/media/products/02-device-iphone-pos.webp', s: 'IMEI & serial tracking, battery-health logging, trade-ins & buyback, warranty cards and technician repair job sheets.' },
  { t: 'Service & Laundry System', img: '/media/products/03-service-laundry-system.webp', s: 'Order intake, pickup & delivery scheduling, WhatsApp status alerts, garment tagging, driver settlements and loyalty points.' },
];

export const steps = [
  { t: 'Discover', d: 'A call or WhatsApp chat about your business, customers, goals and budget.' },
  { t: 'Design', d: 'We design your homepage or main screens first, so you approve the look before we build.' },
  { t: 'Develop', d: 'Clean, hand-written code — tested on phones, tablets and desktops for speed.' },
  { t: 'Launch & care', d: 'Domain, hosting, Google setup and ongoing support directly from the founder.' },
];

export const faqs = [
  { q: 'What does Harsh Apex Digital Solutions do?', a: 'Harsh Apex is a web design and software studio in Galle, Sri Lanka. We build business websites and online stores, POS and billing systems, ERP business software, AI and WhatsApp automation, and branding for businesses in Sri Lanka and the UAE.' },
  { q: 'Where is Harsh Apex located?', a: `We are based in Galle, Sri Lanka, and work with clients across Sri Lanka and in the UAE. Reach us on WhatsApp at ${PHONE} or by email at ${EMAIL}.` },
  { q: 'How much does a website or system cost?', a: 'Every project is different, so we quote after understanding what you need. Contact us on WhatsApp for a free quote — it usually takes one short chat.' },
  { q: 'How long does a project take?', a: 'Most business websites are ready in 1–3 weeks. POS, ERP and custom systems depend on the features you need.' },
  { q: 'Do you handle domain, hosting and email?', a: 'Yes. We register your domain, set up hosting and business email, and connect Google Business Profile and Search Console.' },
  { q: 'Can I update the website myself?', a: 'Yes — we can add an admin panel so you can change products, photos and text without any coding.' },
  { q: 'Do you work with clients outside Sri Lanka?', a: 'Yes. We build for clients in Sri Lanka and the UAE, working remotely over WhatsApp, email and video calls.' },
];
