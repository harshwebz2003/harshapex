/** Search landing pages: one page per real customer question. Keep every claim true and in line with data.ts. */
export type Landing = {
  slug: string; label: string; title: string; description: string; h1: [string, string];
  answer: string; img: string; alt: string; serviceType: string; area: string[];
  includes: [string, string][];
  sections: { h: string; p: string[] }[];
  table?: { caption: string; head: string[]; rows: string[][] };
  work: string[]; product?: string; faqs: { q: string; a: string }[]; related: string[]; ask: string;
};

const LK = ['Sri Lanka'];

export const landings: Landing[] = [
  {
    slug: 'web-design-sri-lanka', label: 'Web design in Sri Lanka',
    title: 'Web Design Company in Sri Lanka | Harsh Apex',
    description: 'Custom, mobile-first business websites for companies in Sri Lanka, hand-coded with SEO, WhatsApp and Google Maps built in. Most are ready in 1–3 weeks. Free quote.',
    h1: ['Web design in', 'Sri Lanka'],
    answer: 'Harsh Apex Digital Solutions is a web design company in Galle that builds custom business websites for companies across Sri Lanka. Each site is hand-coded, made for phones first, and set up with WhatsApp, Google Maps and on-page SEO. Most business websites are ready in 1–3 weeks, and pricing is quoted per project.',
    img: '/media/services/01-websites-ecommerce.webp', alt: 'Business website design by Harsh Apex', serviceType: 'Web design', area: LK,
    includes: [
      ['Design made for your business', 'We design the homepage first and you approve the look before we build the rest.'],
      ['Mobile-first pages', 'Every page is tested on phones, tablets and desktops.'],
      ['Enquiries by WhatsApp', 'Contact buttons and forms open a WhatsApp chat with you.'],
      ['Search setup', 'Page titles, descriptions, structured data, a sitemap and Google Search Console.'],
      ['Domain, hosting and email', 'We register the domain and set up hosting and business email.'],
      ['Admin panel, if you need one', 'Change your own text, photos and products without coding.'],
    ],
    sections: [
      { h: 'What should a business website include?', p: ['A visitor should be able to tell what you sell, where you are and how to contact you without scrolling far. For most Sri Lankan businesses that means a clear homepage, a page for each main service, real photos, a map, and a WhatsApp button on every page.', 'Separate service pages matter for search too. Google and AI assistants can only recommend you for a service if a page on your site explains it.'] },
      { h: 'Custom website or template?', p: ['A template is quicker to start and suits a very simple site. A custom site suits you when your brand needs to look different from competitors, when speed on mobile data matters, or when you will later need bookings, a shop or a dashboard. We only build custom-coded sites, so if a template is all you need, we will tell you.'] },
    ],
    work: ['https://www.cnet-holdings.com', 'https://www.petrocon.ae', 'https://www.tilnogzphotography.com.lk/'],
    faqs: [
      { q: 'How much does a website cost in Sri Lanka?', a: 'It depends on the number of pages, whether you sell online, and features such as bookings or an admin panel. Harsh Apex quotes each project after a short WhatsApp chat, and the quote is free.' },
      { q: 'How long does it take to build a website?', a: 'Most business websites are ready in 1–3 weeks. Having your logo, photos and text ready is the biggest time saver.' },
      { q: 'Will my website appear on Google?', a: 'We submit the site to Google Search Console and set up the on-page SEO. No one can guarantee a ranking position, because that also depends on competition, content and reviews.' },
      { q: 'Can you redesign my existing website?', a: 'Yes. We review the current site, keep the content and page addresses that already work, and rebuild the design and code around them.' },
    ],
    related: ['web-design-galle', 'ecommerce-website-sri-lanka', 'hotel-website-design-sri-lanka'], ask: 'a business website',
  },
  {
    slug: 'web-design-galle', label: 'Web design in Galle',
    title: 'Web Design in Galle, Sri Lanka | Harsh Apex',
    description: 'Web designer based in Galle, building websites for villas, shops, salons and services in Galle, Unawatuna and the south coast. Talk directly to the founder on WhatsApp.',
    h1: ['Web design in', 'Galle'],
    answer: 'Harsh Apex is a web design studio based in Galle, Sri Lanka. Founder Chamilka Harshan designs and builds websites, online stores and POS systems for businesses in Galle, Unawatuna and the wider Southern Province. You deal directly with the person building your site, in Sinhala or English.',
    img: '/media/services/07-web-design-alternate.webp', alt: 'Website by a Galle web design studio on desktop and phone', serviceType: 'Web design', area: ['Galle', 'Southern Province'],
    includes: [
      ['A local studio', 'We are in Galle and know the south coast’s mix of tourism and local trade.'],
      ['Direct founder support', 'No account managers. You message the designer and developer.'],
      ['Sinhala and English', 'We can plan the project, and write the site, in either language.'],
      ['Google Business Profile', 'We connect your website with your profile and map location.'],
    ],
    sections: [
      { h: 'Which Galle businesses do we build for?', p: ['Our live work around Galle includes M.S.A Anu Villa in Unawatuna, a luxury villa, and Kekulama Eco Cabana, an eco resort. We also build for shops, salons, restaurants, photographers and construction companies.', 'A villa needs photos, rooms and direct booking enquiries. A shop needs products, stock and billing. We plan each site around how the customer actually buys.'] },
      { h: 'How do local customers find you online?', p: ['For searches such as “salon near me” or “villa in Unawatuna”, Google relies heavily on your Google Business Profile: the right category, correct address, recent photos and genuine reviews. Your website supports it by repeating the same name, address and phone number and by explaining each service in detail.'] },
    ],
    work: ['https://www.msaanuvilla.com/', 'https://www.kekulamaecocabanagalle.com/', 'https://www.tilnogzphotography.com.lk/'],
    faqs: [
      { q: 'Who is a web designer in Galle?', a: 'Harsh Apex Digital Solutions is a web design and software studio based in Galle, founded by designer and developer Chamilka Harshan. Contact: WhatsApp +94 77 066 3154.' },
      { q: 'Do you only work with businesses in Galle?', a: 'No. We are based in Galle and work with clients across Sri Lanka and in the UAE.' },
      { q: 'Can you make a website in Sinhala?', a: 'Yes. We can build a site in Sinhala, English or both.' },
    ],
    related: ['hotel-website-design-sri-lanka', 'pos-system-sri-lanka', 'web-design-sri-lanka'], ask: 'a website for my business in Galle',
  },
  {
    slug: 'ecommerce-website-sri-lanka', label: 'E-commerce websites',
    title: 'E-Commerce Website Development Sri Lanka | Harsh Apex',
    description: 'Online stores for Sri Lankan retailers: product catalogue, cart, payment gateway, WhatsApp orders and an admin panel. See live stores we built, then get a free quote.',
    h1: ['E-commerce websites in', 'Sri Lanka'],
    answer: 'Harsh Apex builds online stores for retailers in Sri Lanka, with a product catalogue, cart, payment gateway, WhatsApp ordering and an admin panel for managing products. Live stores we built include TONDEL.LK for electronics, Paintzone.lk for paint and hardware, and RD Computers for computers.',
    img: '/media/portfolio/tondel.webp', alt: 'TONDEL.LK online electronics store built by Harsh Apex', serviceType: 'E-commerce website development', area: LK,
    includes: [
      ['Product catalogue', 'Categories, search, photos and prices that load quickly on a phone.'],
      ['Local payments', 'Payment gateway integration, along with the payment methods your customers already use.'],
      ['WhatsApp orders', 'Let customers ask about, or order, a product in one tap.'],
      ['Admin panel', 'Add products and change prices or photos yourself.'],
      ['Product SEO', 'Clean page addresses and descriptions so products can be found in search.'],
      ['POS connection', 'We also build POS systems, so shop and website can be planned together.'],
    ],
    sections: [
      { h: 'What do you need before starting an online store?', p: ['Prepare a product list with names, prices and photos, your delivery areas and charges, and your return policy. A payment gateway normally asks for business registration and bank details, so apply early: approval is outside the web developer’s control.'] },
      { h: 'Online store or Facebook page?', p: ['A Facebook page is good for reaching people. A store of your own is better for being found on Google, showing hundreds of products in order and taking orders while you are closed. Many shops use both, with posts that link to the product page.'] },
    ],
    work: ['https://tondel.lk', 'https://paintzone.lk', 'https://rdcomputers.lk'],
    faqs: [
      { q: 'How much does an e-commerce website cost in Sri Lanka?', a: 'The main factors are the number of products, payment and delivery options, and whether it must connect to a POS. Harsh Apex gives a free quote after a short WhatsApp chat.' },
      { q: 'Can customers pay by card?', a: 'Yes, once your business has an approved payment gateway account. We handle the technical integration.' },
      { q: 'Can I manage the products myself?', a: 'Yes. The admin panel lets you change products, photos and text without coding.' },
    ],
    related: ['pos-system-sri-lanka', 'web-design-sri-lanka', 'whatsapp-automation-sri-lanka'], ask: 'an online store',
  },
  {
    slug: 'pos-system-sri-lanka', label: 'POS systems',
    title: 'POS System & Billing Software Sri Lanka | Harsh Apex',
    description: 'POS and billing systems for shops in Sri Lanka: barcode, thermal receipts, stock and credit. Choose offline TILLVORA POS or a custom multi-branch system.',
    h1: ['POS systems for', 'Sri Lankan shops'],
    answer: 'Harsh Apex supplies POS and billing software for shops in Sri Lanka in two forms. TILLVORA POS is a ready-made offline system for a Windows computer, with Sinhala and English receipts. For several branches or special workflows, we build a custom POS with shared stock and offline/online sync.',
    img: '/media/services/02-pos-billing.webp', alt: 'POS billing system with barcode scanner and receipt printer', serviceType: 'POS system development', area: LK,
    includes: [
      ['Fast billing', 'Barcode scanning and thermal receipt printing.'],
      ['Stock control', 'Know what sold and what needs reordering.'],
      ['Customer credit', 'Record credit sales and what each customer owes.'],
      ['Sinhala receipts', 'TILLVORA POS prints receipts in Sinhala or English.'],
      ['Sell by weight', 'Useful for groceries and other loose goods.'],
      ['Profit reports', 'See sales and profit, not only the cash in the drawer.'],
    ],
    sections: [
      { h: 'Which POS is right for your shop?', p: ['If you have one shop and want billing to continue when the internet is down, an offline POS is usually the simpler choice. If you need to see several branches from your phone, you need an online system that shares stock between them.'] },
      { h: 'What hardware do you need?', p: ['TILLVORA POS runs on Windows 10 or 11. A typical counter also has a barcode scanner and a thermal receipt printer. Send us the model numbers of anything you already own and we will tell you whether it can be used.'] },
    ],
    table: {
      caption: 'TILLVORA POS compared with a custom POS', head: ['', 'TILLVORA POS', 'Custom POS'],
      rows: [
        ['Best for', 'Single shops', 'Several branches or special workflows'],
        ['Works offline', 'Yes', 'Yes, with sync when built in'],
        ['Shared stock between branches', 'No', 'Yes'],
        ['Runs on', 'Windows 10 and 11', 'PC, tablet and phone'],
        ['Getting started', 'Ready-made, try the demo', 'Designed and built for you'],
      ],
    },
    work: ['https://srilankabikerentals.lk', 'https://rdcomputers.lk', 'https://tondel.lk'], product: 'TILLVORA POS',
    faqs: [
      { q: 'Is there a POS system that works without internet in Sri Lanka?', a: 'Yes. TILLVORA POS by Harsh Apex runs offline on a Windows 10 or 11 computer and includes billing, stock, customer credit and profit reports.' },
      { q: 'Can the POS print Sinhala bills?', a: 'Yes. TILLVORA POS prints receipts in Sinhala and English.' },
      { q: 'Do you have a POS for mobile phone shops?', a: 'Yes. Our Device & iPhone POS covers IMEI and serial tracking, trade-ins, warranty cards and repair job sheets.' },
      { q: 'Can I try the POS before buying?', a: 'Yes. There is a free TILLVORA POS demo at pos.harshapex.com.lk/demo.' },
    ],
    related: ['erp-software-sri-lanka', 'ecommerce-website-sri-lanka', 'whatsapp-automation-sri-lanka'], ask: 'a POS system for my shop',
  },
  {
    slug: 'erp-software-sri-lanka', label: 'ERP software',
    title: 'ERP Software Development in Sri Lanka | Harsh Apex',
    description: 'Custom ERP and business software in Sri Lanka: inventory, purchasing, HR and payroll, bookings and profit & loss reports in one dashboard, built around your work.',
    h1: ['ERP software in', 'Sri Lanka'],
    answer: 'Harsh Apex develops custom ERP software for small and medium businesses in Sri Lanka. One system brings together inventory, purchasing, staff, payroll, bookings and profit-and-loss reports, so owners can check the business from a phone or computer. We build around your existing process and quote per project.',
    img: '/media/services/03-erp-business-software.webp', alt: 'ERP dashboard with inventory and finance reports', serviceType: 'ERP software development', area: LK,
    includes: [
      ['Inventory and purchasing', 'Suppliers, purchase orders and stock levels.'],
      ['HR and payroll', 'Staff records and salary calculations.'],
      ['Bookings', 'Reservations, availability and customer records.'],
      ['Accounting reports', 'Income, expenses and profit and loss.'],
      ['User roles', 'Staff see only the parts they need.'],
      ['Multi-branch', 'Compare branches in one dashboard.'],
    ],
    sections: [
      { h: 'Do you need an ERP or just a POS?', p: ['A POS handles the sale at the counter. An ERP also covers what happens around it: buying, staff, expenses and accounts. If your main problem is billing and stock in one shop, start with a POS. If you copy the same figures between several notebooks or spreadsheets, an ERP will save more time.'] },
      { h: 'How do we introduce a new system?', p: ['Start with the part that causes the most trouble, usually stock or billing, and use it before adding the next. Staff learn one thing at a time and mistakes are found early.'] },
    ],
    work: ['https://srilankabikerentals.lk', 'https://www.cnet-holdings.com', 'https://paintzone.lk'], product: 'Smart Business Suite',
    faqs: [
      { q: 'How much does ERP software cost in Sri Lanka?', a: 'Cost depends on the modules, number of users and branches, and any data to be moved. We quote after understanding your process, and the quote is free.' },
      { q: 'Can I use the ERP on my phone?', a: 'Yes. Our web-based systems work in the browser on phones, tablets and computers.' },
      { q: 'Can you connect the ERP to my website?', a: 'Yes. For Sri Lanka Bike Rentals we built both the website and the booking system.' },
    ],
    related: ['pos-system-sri-lanka', 'whatsapp-automation-sri-lanka', 'web-design-sri-lanka'], ask: 'ERP or business software',
  },
  {
    slug: 'whatsapp-automation-sri-lanka', label: 'WhatsApp & AI automation',
    title: 'WhatsApp Automation & AI Chatbots Sri Lanka | Harsh Apex',
    description: 'AI chatbots and WhatsApp automation for Sri Lankan businesses: answer common questions, send order and payment alerts, and sync leads to your CRM. Free quote.',
    h1: ['WhatsApp automation and', 'AI chatbots'],
    answer: 'Harsh Apex sets up WhatsApp automation and AI chatbots for businesses in Sri Lanka. The assistant answers common questions at any hour, sends order and payment alerts, and saves enquiries to a CRM. Conversations that need a person are passed to you or your staff.',
    img: '/media/services/04-ai-whatsapp-automation.webp', alt: 'AI chatbot replying to customers on WhatsApp', serviceType: 'WhatsApp automation and AI chatbot development', area: LK,
    includes: [
      ['Common questions', 'Opening hours, location, services and availability.'],
      ['Order and payment alerts', 'Automatic updates when something changes.'],
      ['CRM sync', 'Keep each enquiry and its history in one place.'],
      ['Workflows', 'Connect WhatsApp with your website, POS or booking system.'],
    ],
    sections: [
      { h: 'What can a WhatsApp chatbot do well?', p: ['It is good at questions you answer every day in the same way. It is less suited to complaints, negotiation or anything unusual, so we agree beforehand when the chat should go to a person.'] },
      { h: 'What do you need to start?', p: ['A business phone number and a list of the questions customers ask most often, with your correct answers. WhatsApp also has rules for automated and promotional messages: customers should have agreed to hear from you.'] },
    ],
    work: ['https://tondel.lk', 'https://srilankabikerentals.lk', 'https://rdcomputers.lk'], product: 'Smart Business Suite',
    faqs: [
      { q: 'Can the chatbot reply in Sinhala?', a: 'AI chatbots can understand and reply in Sinhala and English. We test the replies with your own questions before it goes live.' },
      { q: 'Can I still reply to customers myself?', a: 'Yes. The setup includes passing a chat to you or your staff.' },
      { q: 'Does WhatsApp charge for automated messages?', a: 'WhatsApp’s business platform can charge for some message types, separately from our fee. We explain what applies to you before you decide.' },
    ],
    related: ['ecommerce-website-sri-lanka', 'erp-software-sri-lanka', 'pos-system-sri-lanka'], ask: 'WhatsApp automation',
  },
  {
    slug: 'hotel-website-design-sri-lanka', label: 'Hotel & villa websites',
    title: 'Hotel & Villa Website Design Sri Lanka | Harsh Apex',
    description: 'Websites for hotels, villas, guesthouses and tour businesses in Sri Lanka, with direct booking enquiries by WhatsApp. See live villa and eco resort sites we built.',
    h1: ['Hotel and villa websites in', 'Sri Lanka'],
    answer: 'Harsh Apex designs websites for hotels, villas, guesthouses and tourism businesses in Sri Lanka. The sites show rooms, photos, location and nearby attractions, and send direct booking enquiries to WhatsApp. Live examples include M.S.A Anu Villa in Unawatuna, Kekulama Eco Cabana in Galle and Sri Lanka Bike Rentals.',
    img: '/media/portfolio/anu-villa.webp', alt: 'Anu Villa Unawatuna website designed by Harsh Apex', serviceType: 'Hotel website design', area: LK,
    includes: [
      ['Rooms and galleries', 'Large photos that still load quickly on hotel Wi-Fi and mobile data.'],
      ['Direct enquiries', 'Dates and guest numbers sent straight to your WhatsApp.'],
      ['Booking systems', 'Availability and reservations when enquiries are not enough.'],
      ['Location and attractions', 'Maps, directions and things to do nearby.'],
      ['Search setup', 'Pages written for how travellers search for your area.'],
    ],
    sections: [
      { h: 'Why have a website if you are on booking sites?', p: ['Booking sites bring you new guests, but they charge commission and show your competitors beside you. Many travellers look up a property by name before they book. Your own website gives them somewhere to check you are genuine and to contact you directly.'] },
      { h: 'What do travellers look for first?', p: ['Real photos of the rooms, the exact location, what is included, and a quick way to ask a question. Good photography helps more than any design effect, so we recommend sorting out photos before the build begins.'] },
    ],
    work: ['https://www.msaanuvilla.com/', 'https://www.kekulamaecocabanagalle.com/', 'https://srilankabikerentals.lk'],
    faqs: [
      { q: 'Can guests book directly on the website?', a: 'Yes. You can start with WhatsApp enquiries, or have a booking system with availability and reservations.' },
      { q: 'Can the website be in more than one language?', a: 'Yes. Pages can be added for the languages your guests use.' },
      { q: 'How long does a villa website take?', a: 'Most business websites are ready in 1–3 weeks once photos and details are available. A booking system adds time.' },
    ],
    related: ['web-design-galle', 'whatsapp-automation-sri-lanka', 'web-design-sri-lanka'], ask: 'a website for my hotel or villa',
  },
  {
    slug: 'web-design-uae', label: 'Web design for the UAE',
    title: 'Web Design for UAE Companies | Harsh Apex',
    description: 'Corporate websites for companies in Abu Dhabi and across the UAE, built remotely from Sri Lanka. See live sites for oil and gas and manpower firms. Free quote.',
    h1: ['Web design for', 'UAE companies'],
    answer: 'Harsh Apex builds corporate websites for companies in the United Arab Emirates, working remotely from Sri Lanka by WhatsApp, email and video call. Live UAE projects include Petrocon Technical Works, an oil and gas services company, and Pak Arab Manpower Supply in Abu Dhabi.',
    img: '/media/portfolio/petrocon.webp', alt: 'Petrocon Technical Works UAE website by Harsh Apex', serviceType: 'Web design', area: ['United Arab Emirates'],
    includes: [
      ['Company profile pages', 'Services, sectors, projects and certifications set out clearly.'],
      ['Enquiry forms', 'Quote requests by WhatsApp or email.'],
      ['Remote process', 'You approve the homepage design before development starts.'],
      ['.ae domains', 'We connect your .ae or .com domain, hosting and business email.'],
    ],
    sections: [
      { h: 'What does a UAE contractor’s website need?', p: ['Procurement teams check a supplier before they call. They look for the services offered, sectors served, past projects, certifications and full company contact details. We organise the site so those answers are quick to find.'] },
      { h: 'How does working remotely go?', p: ['The time difference between Sri Lanka and the UAE is one and a half hours, so working days overlap. We agree the content and pages, you approve the homepage, and you review the finished site on a private link before launch.'] },
    ],
    work: ['https://www.petrocon.ae', 'https://pakarabmanpowersupply.ae', 'https://www.cnet-holdings.com'],
    faqs: [
      { q: 'Do you have an office in the UAE?', a: 'No. We are based in Galle, Sri Lanka, and work with UAE clients remotely.' },
      { q: 'Have you built websites for UAE companies?', a: 'Yes. Live examples are petrocon.ae and pakarabmanpowersupply.ae.' },
      { q: 'Can you use our existing .ae domain?', a: 'Yes. You keep ownership of the domain and we connect it to the new website.' },
    ],
    related: ['web-design-sri-lanka', 'erp-software-sri-lanka', 'whatsapp-automation-sri-lanka'], ask: 'a website for my UAE company',
  },
  {
    slug: 'logo-design-sri-lanka', label: 'Logo & branding',
    title: 'Logo Design & Branding in Sri Lanka | Harsh Apex',
    description: 'Logo design and branding for Sri Lankan businesses: logo, colours, typography, social media and print, by the same studio that can build your website.',
    h1: ['Logo design and branding in', 'Sri Lanka'],
    answer: 'Harsh Apex designs logos and brand identities for businesses in Sri Lanka. A branding project can cover the logo, colours, typography, brand guidelines, social media designs and print. Because the same studio also builds websites, your brand looks the same on your sign, your posts and your site.',
    img: '/media/services/05-branding-graphic-design.webp', alt: 'Logo and brand identity design by Harsh Apex', serviceType: 'Logo design and branding', area: LK,
    includes: [
      ['Logo and identity', 'A mark that stays readable on a sign, a bill and a phone screen.'],
      ['Brand guidelines', 'Colours, fonts and simple rules for using them.'],
      ['Social media design', 'Post and cover designs in one consistent style.'],
      ['Print', 'Business cards, letterheads and other printed items.'],
    ],
    sections: [
      { h: 'What makes a logo work?', p: ['It should be easy to recognise at a small size, work in one colour, and not look like a competitor’s. Before choosing, look at it as a profile picture and on a printed bill, not only on a large screen.'] },
      { h: 'Logo only, or full branding?', p: ['A new small business can often start with a logo, two or three colours and a font. Full guidelines become useful when several people, such as staff, printers and social media designers, use the brand.'] },
    ],
    work: ['https://tondel.lk', 'https://paintzone.lk', 'https://www.petrocon.ae'],
    faqs: [
      { q: 'How much does a logo cost in Sri Lanka?', a: 'It depends on whether you need a logo alone or a full identity. Tell us what you need on WhatsApp for a free quote.' },
      { q: 'Can you design the logo and website together?', a: 'Yes, and it works well: colours and fonts are chosen once and used on both.' },
    ],
    related: ['web-design-sri-lanka', 'ecommerce-website-sri-lanka', 'web-design-galle'], ask: 'a logo or branding',
  },
];

export const landingBySlug = (s: string) => landings.find((l) => l.slug === s);
