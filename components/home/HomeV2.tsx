'use client';

import '@fontsource-variable/jost';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const WA = 'https://wa.me/94770663154';
const wa = (t: string) => `${WA}?text=${encodeURIComponent(t)}`;

const clients = [
  { name: 'TONDEL.LK', logo: '/clients/tondel-logo.png', url: 'https://tondel.lk' },
  { name: 'Paintzone.lk', logo: '/clients/paintzone-logo.png', url: 'https://paintzone.lk' },
  { name: 'RD Computers', logo: '/clients/rdcomputers-logo.png', url: 'https://rdcomputers.lk' },
  { name: 'Sri Lanka Bike Rentals', logo: '/clients/slbr-logo.png', url: 'https://srilankabikerentals.lk' },
  { name: 'C.NET Holdings', logo: '/clients/cnet-logo.png', url: 'https://www.cnet-holdings.com', dark: true },
  { name: 'Petrocon Technical Works', logo: '/clients/petrocon-logo.png', url: 'https://www.petrocon.ae', dark: true },
  { name: 'Pak Arab Manpower Supply', logo: '/clients/pakarab-logo.png', url: 'https://pakarabmanpowersupply.ae', dark: true },
  { name: 'Anu Villa Unawatuna', url: 'https://www.msaanuvilla.com/' },
  { name: 'Tilnogz Photography', url: 'https://www.tilnogzphotography.com.lk/' },
  { name: 'Kekulama Eco Cabana', url: 'https://www.kekulamaecocabanagalle.com/' },
  { name: 'Neat Construction', url: 'https://www.neat-construction.com/' },
];

const work = [
  { name: 'TONDEL.LK', type: 'Electronics marketplace', img: '/clients/tondel.jpg', url: 'https://tondel.lk' },
  { name: 'Paintzone.lk', type: 'Paint & hardware store', img: '/clients/paintzone.jpg', url: 'https://paintzone.lk' },
  { name: 'Petrocon Technical Works', type: 'Oil & gas services · UAE', img: '/clients/petrocon.jpg', url: 'https://www.petrocon.ae' },
  { name: 'RD Computers', type: 'Computer store · Minuwangoda', img: '/clients/rdcomputers.jpg', url: 'https://rdcomputers.lk' },
  { name: 'Sri Lanka Bike Rentals', type: 'Rentals website + booking system', img: '/clients/slbr.jpg', url: 'https://srilankabikerentals.lk' },
  { name: 'Pak Arab Manpower Supply', type: 'Manpower supply · Abu Dhabi', img: '/clients/pakarab.jpg', url: 'https://pakarabmanpowersupply.ae' },
  { name: 'C.NET Holdings', type: 'Corporate holding company', img: '/clients/cnet.jpg', url: 'https://www.cnet-holdings.com' },
  { name: 'Anu Villa Unawatuna', type: 'Luxury villa', img: '/projects/Anu Villa Unawatuna.png', url: 'https://www.msaanuvilla.com/' },
  { name: 'Kekulama Eco Cabana', type: 'Eco cabana resort', img: '/projects/Kekulama Eco Cabana.jpg', url: 'https://www.kekulamaecocabanagalle.com/' },
  { name: 'Tilnogz Photography', type: 'Photography portfolio', img: '/projects/Tilnogz Photography.png', url: 'https://www.tilnogzphotography.com.lk/' },
];

const services = [
  { n: '01', t: 'Websites & E-Commerce', d: 'Fast, mobile-first business websites and online stores that look premium and turn visitors into WhatsApp enquiries and orders.', tags: ['Business sites', 'Online stores', 'SEO', 'WhatsApp & Maps'] },
  { n: '02', t: 'POS & Billing Systems', d: 'Billing, barcode scanning, thermal receipts, stock and daily sales reports — built around how your shop actually works.', tags: ['Barcode', 'Thermal print', 'Stock', 'Multi-branch'] },
  { n: '03', t: 'ERP & Business Systems', d: 'Inventory, staff, bookings, accounts and admin dashboards in one place, so you can run the business from your phone.', tags: ['Inventory', 'HR & payroll', 'Bookings', 'Reports'] },
  { n: '04', t: 'AI & WhatsApp Automation', d: 'Chatbots, order alerts and automatic customer messages that reply for you 24/7 and save hours every week.', tags: ['AI chatbot', 'Order alerts', 'CRM sync'] },
];

const products = [
  { t: 'Smart Business Suite', s: 'POS, stock, CRM, finance reports and WhatsApp alerts in one system.', live: 'https://saas.harshapex.com.lk/login' },
  { t: 'Device & iPhone POS', s: 'IMEI tracking, trade-ins, warranty cards and repair job sheets for phone shops.' },
  { t: 'Service & Laundry System', s: 'Order intake, pickup & delivery, WhatsApp status alerts and loyalty points.' },
];

const steps = [
  { t: 'Talk', d: 'A quick call or WhatsApp chat about your business, goals and budget.' },
  { t: 'Design', d: 'We design your homepage first so you see the look before we build.' },
  { t: 'Build', d: 'Clean, fast code — tested on phones, tablets and desktops.' },
  { t: 'Launch & support', d: 'Domain, hosting, Google setup, and support after going live.' },
];

const faqs = [
  { q: 'How much does a website cost?', a: 'Every project is different, so we quote after understanding what you need. Contact us on WhatsApp for a free quote — it usually takes one short chat.' },
  { q: 'How long does it take?', a: 'Most business websites are ready in 1–3 weeks. Systems like POS or ERP depend on the features you need.' },
  { q: 'Do you help with domain and hosting?', a: 'Yes. We register your domain, set up hosting, email and Google Business/Search Console for you.' },
  { q: 'Can I update the website myself?', a: 'Yes — we can add an admin panel so you can change products, prices, photos and text without coding.' },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('is-in'), io.unobserve(e.target))),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const links = [
    ['Work', '#work'],
    ['Services', '#services'],
    ['Products', '#products'],
    ['About', '#about'],
    ['FAQ', '#faq'],
  ];
  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6">
      <nav
        className={`mx-auto max-w-6xl flex items-center justify-between rounded-full bg-white/90 backdrop-blur-md border border-black/5 pl-2 pr-2 py-2 transition-shadow ${
          scrolled ? 'shadow-[0_8px_30px_rgba(0,0,0,0.08)]' : ''
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 pl-1" aria-label="Harsh Apex home">
          <Image src="/logo.png" alt="Harsh Apex logo" width={40} height={40} className="h-9 w-9 rounded-full" priority />
          <span className="font-semibold tracking-tight text-[17px]">Harsh Apex</span>
        </Link>
        <ul className="hidden md:flex items-center gap-7 text-[14px] text-neutral-600">
          {links.map(([l, h]) => (
            <li key={h}>
              <a href={h} className="hover:text-black transition-colors">{l}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#contact" className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#111] text-white text-[14px] px-5 py-2.5 hover:bg-[#1D6FE0] transition-colors">
            Start a project <Arrow />
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden h-10 w-10 rounded-full border border-black/10 flex items-center justify-center"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className="relative block w-4 h-3">
              <span className={`absolute left-0 right-0 h-[1.5px] bg-black transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 right-0 h-[1.5px] bg-black transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </nav>
      {open && (
        <div className="md:hidden mx-auto max-w-6xl mt-2 rounded-3xl bg-white border border-black/5 shadow-xl p-3">
          {links.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block px-4 py-3 rounded-2xl text-lg hover:bg-neutral-100">{l}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#111] text-white py-3.5">
            Start a project <Arrow />
          </a>
        </div>
      )}
    </header>
  );
}

function SectionHead({ k, title, sub, light }: { k: string; title: React.ReactNode; sub?: string; light?: boolean }) {
  return (
    <div data-reveal className="max-w-2xl">
      <p className={`inline-flex items-center gap-2 text-[13px] font-medium ${light ? 'text-white/60' : 'text-neutral-500'}`}>
        <span className="h-1.5 w-1.5 rounded-full bg-[#5DBB46]" /> {k}
      </p>
      <h2 className={`mt-3 text-[2.1rem] leading-[1.08] sm:text-5xl font-medium tracking-[-0.03em] ${light ? 'text-white' : ''}`}>{title}</h2>
      {sub && <p className={`mt-4 text-[17px] leading-relaxed ${light ? 'text-white/60' : 'text-neutral-600'}`}>{sub}</p>}
    </div>
  );
}

export default function HomeV2() {
  useReveal();
  const [form, setForm] = useState({ name: '', business: '', need: 'Website', msg: '' });

  return (
    <div className="hv2 relative z-10 bg-[#F3F3EF] text-[#111] min-h-screen">
      <Nav />

      {/* HERO */}
      <section className="px-3 sm:px-6 pt-24 sm:pt-28">
        <div className="mx-auto max-w-6xl rounded-[28px] sm:rounded-[40px] bg-white px-5 sm:px-12 pt-12 sm:pt-20 pb-6 sm:pb-10 overflow-hidden">
          <div className="max-w-4xl">
            <p data-reveal className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-3.5 py-1.5 text-[13px] text-neutral-600">
              <span className="h-2 w-2 rounded-full bg-[#5DBB46] animate-pulse" /> Web design & software studio · Galle, Sri Lanka
            </p>
            <h1 data-reveal className="mt-6 text-[2.75rem] leading-[1.02] sm:text-7xl lg:text-[88px] font-medium tracking-[-0.045em]">
              Websites & systems that <span className="text-[#1D6FE0]">grow</span> your <span className="text-[#5DBB46]">business.</span>
            </h1>
            <p data-reveal className="mt-6 max-w-xl text-[17px] sm:text-lg leading-relaxed text-neutral-600">
              Harsh Apex designs premium websites, online stores, POS and business systems for shops, hotels and companies in Sri Lanka and the UAE.
            </p>
            <div data-reveal className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111] text-white px-7 py-4 text-[15px] hover:bg-[#1D6FE0] transition-colors">
                Start a project <Arrow />
              </a>
              <a href="#work" className="inline-flex items-center justify-center gap-2 rounded-full border border-black/15 px-7 py-4 text-[15px] hover:border-black transition-colors">
                See our work
              </a>
            </div>
          </div>

          <div data-reveal className="mt-12 sm:mt-16 grid grid-cols-12 gap-3 sm:gap-4">
            <a href="https://tondel.lk" target="_blank" rel="noopener noreferrer" className="col-span-12 sm:col-span-7 group relative aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden bg-neutral-100">
              <Image src="/clients/tondel.jpg" alt="TONDEL.LK website by Harsh Apex" fill sizes="(max-width:640px) 100vw, 60vw" className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700" priority />
            </a>
            <div className="col-span-12 sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3 sm:gap-4">
              {[
                ['/clients/petrocon.jpg', 'https://www.petrocon.ae', 'Petrocon website'],
                ['/clients/paintzone.jpg', 'https://paintzone.lk', 'Paintzone.lk website'],
              ].map(([src, url, alt]) => (
                <a key={src} href={url} target="_blank" rel="noopener noreferrer" className="group relative aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden bg-neutral-100">
                  <Image src={src} alt={alt} fill sizes="(max-width:640px) 50vw, 40vw" className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-3 divide-x divide-black/10 border-t border-black/10 pt-6">
            {[
              ['25+', 'Projects delivered'],
              ['2+', 'Years building'],
              ['LK · UAE', 'Clients served'],
            ].map(([n, l]) => (
              <div key={l} className="px-2 sm:px-6 first:pl-0">
                <div className="text-2xl sm:text-4xl font-medium tracking-tight">{n}</div>
                <div className="text-[12px] sm:text-sm text-neutral-500 mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="py-14 sm:py-20 overflow-hidden" aria-label="Clients">
        <p className="text-center text-sm text-neutral-500 mb-8">Trusted by real businesses — tap a logo to visit their website</p>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 w-16 sm:w-40 bg-gradient-to-r from-[#F3F3EF] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 sm:w-40 bg-gradient-to-l from-[#F3F3EF] to-transparent z-10 pointer-events-none" />
          <div className="flex gap-4 overflow-hidden">
            {[0, 1].map((k) => (
              <div key={k} aria-hidden={k === 1} className="flex gap-4 shrink-0 animate-marquee hover:[animation-play-state:paused]">
                {clients.map((c) => (
                  <a
                    key={c.name + k}
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={c.name}
                    tabIndex={k === 1 ? -1 : undefined}
                    className={`shrink-0 h-20 min-w-[160px] px-6 rounded-2xl flex items-center justify-center border transition-transform hover:-translate-y-1 ${
                      c.logo ? (c.dark ? 'bg-[#1c2333] border-transparent' : 'bg-white border-black/5') : 'bg-white border-black/5'
                    }`}
                  >
                    {c.logo ? (
                      <Image src={c.logo} alt={`${c.name} logo`} width={220} height={64} className="h-12 w-auto object-contain" />
                    ) : (
                      <span className="text-[15px] font-semibold tracking-tight text-neutral-700 whitespace-nowrap">{c.name}</span>
                    )}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-3 sm:px-6 scroll-mt-24">
        <div className="mx-auto max-w-6xl">
          <div className="px-2 sm:px-0 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <SectionHead k="What we do" title={<>Everything your business needs online.</>} />
            <a data-reveal href={wa('Hello Harsh Apex, I would like a price quote.')} target="_blank" rel="noopener noreferrer" className="self-start lg:self-auto inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-3 text-[14px] hover:bg-[#111] hover:text-white transition-colors">
              Contact for prices <Arrow />
            </a>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 gap-3 sm:gap-4">
            {services.map((s) => (
              <div key={s.n} data-reveal className="group rounded-[28px] bg-white p-7 sm:p-9 flex flex-col min-h-[300px] hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] transition-shadow">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-neutral-400">{s.n}</span>
                  <span className="h-10 w-10 rounded-full bg-neutral-100 flex items-center justify-center group-hover:bg-[#5DBB46] group-hover:text-white transition-colors"><Arrow /></span>
                </div>
                <h3 className="mt-10 text-2xl sm:text-[28px] font-medium tracking-tight">{s.t}</h3>
                <p className="mt-3 text-neutral-600 leading-relaxed">{s.d}</p>
                <div className="mt-auto pt-6 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="text-[13px] rounded-full bg-neutral-100 px-3 py-1.5 text-neutral-600">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="px-3 sm:px-6 pt-24 sm:pt-32 scroll-mt-20">
        <div className="mx-auto max-w-6xl">
          <div className="px-2 sm:px-0">
            <SectionHead k="Selected work" title={<>Live websites we&apos;ve built for our clients.</>} sub="Every project below is live on the client's own domain. Click any card to visit." />
          </div>
          <div className="mt-10 grid sm:grid-cols-2 gap-x-4 gap-y-10">
            {work.map((w, i) => (
              <a key={w.url} data-reveal href={w.url} target="_blank" rel="noopener noreferrer" className={`group block ${i % 2 === 1 ? 'sm:mt-16' : ''}`}>
                <div className="relative aspect-[4/3] rounded-[24px] sm:rounded-[32px] overflow-hidden bg-white">
                  <Image src={w.img} alt={`${w.name} website`} fill sizes="(max-width:640px) 100vw, 50vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
                  <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-2 text-[13px] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                    Visit site <Arrow />
                  </span>
                </div>
                <div className="mt-4 px-1 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-medium tracking-tight">{w.name}</h3>
                    <p className="text-neutral-500 text-[15px]">{w.type}</p>
                  </div>
                  <span className="text-[13px] text-neutral-400 mt-1.5 whitespace-nowrap">{new URL(w.url).hostname.replace('www.', '')}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS (dark) */}
      <section id="products" className="px-3 sm:px-6 pt-24 sm:pt-32 scroll-mt-20">
        <div className="mx-auto max-w-6xl rounded-[28px] sm:rounded-[40px] bg-[#111] text-white px-5 sm:px-12 py-14 sm:py-20">
          <SectionHead light k="Ready-made systems" title={<>Software that runs your shop.</>} sub="Ready-to-use systems we customise for your business — set up fast, with training and support." />
          <div className="mt-10 grid md:grid-cols-3 gap-3 sm:gap-4">
            {products.map((p) => (
              <div key={p.t} data-reveal className="rounded-[24px] bg-white/[0.06] border border-white/10 p-7 flex flex-col min-h-[240px]">
                <h3 className="text-2xl font-medium tracking-tight">{p.t}</h3>
                <p className="mt-3 text-white/60 leading-relaxed">{p.s}</p>
                <div className="mt-auto pt-6 flex flex-wrap gap-2">
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-[#5DBB46] text-black px-4 py-2.5 text-[14px] font-medium">
                      Live demo <Arrow />
                    </a>
                  )}
                  <a href={wa(`Hello Harsh Apex, I'd like details and prices for the ${p.t}.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 text-[14px] hover:bg-white hover:text-black transition-colors">
                    Contact for prices
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-3 sm:px-6 pt-24 sm:pt-32 scroll-mt-20">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div data-reveal className="relative aspect-[4/5] max-w-md w-full rounded-[28px] sm:rounded-[36px] overflow-hidden bg-neutral-200">
            <Image src="/images/owner.jpg" alt="Chamilka Harshan, founder of Harsh Apex" fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
            <div className="absolute left-4 right-4 bottom-4 rounded-2xl bg-white/95 backdrop-blur p-4">
              <div className="font-medium">Chamilka Harshan</div>
              <div className="text-sm text-neutral-500">Founder · Designer & developer</div>
            </div>
          </div>
          <div className="px-2 sm:px-0">
            <SectionHead k="About us" title={<>A small studio that cares about the details.</>} />
            <p data-reveal className="mt-5 text-[17px] leading-relaxed text-neutral-600">
              Harsh Apex Digital Solutions is a web design and software studio in Galle. We hand-code every website and system — no slow templates — so your business looks professional, loads fast and is easy for customers to contact.
            </p>
            <p data-reveal className="mt-4 text-[17px] leading-relaxed text-neutral-600">
              You work directly with the person building your project, from the first design to launch day and after.
            </p>
            <div data-reveal className="mt-8 grid grid-cols-2 gap-3">
              {[
                ['100%', 'Custom-coded'],
                ['Direct', 'Founder support'],
              ].map(([n, l]) => (
                <div key={l} className="rounded-2xl bg-white p-5">
                  <div className="text-3xl font-medium tracking-tight">{n}</div>
                  <div className="text-sm text-neutral-500 mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-3 sm:px-6 pt-24 sm:pt-32">
        <div className="mx-auto max-w-6xl">
          <div className="px-2 sm:px-0">
            <SectionHead k="How we work" title={<>Simple, clear, four steps.</>} />
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {steps.map((s, i) => (
              <div key={s.t} data-reveal className="rounded-[24px] bg-white p-7">
                <div className="h-11 w-11 rounded-full bg-[#111] text-white flex items-center justify-center text-sm">0{i + 1}</div>
                <h3 className="mt-8 text-xl font-medium tracking-tight">{s.t}</h3>
                <p className="mt-2 text-neutral-600 leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-3 sm:px-6 pt-24 sm:pt-32 scroll-mt-20">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-16">
          <div className="px-2 sm:px-0">
            <SectionHead k="FAQ" title={<>Questions, answered.</>} />
          </div>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} data-reveal className="group rounded-2xl bg-white px-6 py-5 open:pb-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
                  {f.q}
                  <span className="h-8 w-8 shrink-0 rounded-full bg-neutral-100 flex items-center justify-center text-xl leading-none transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-neutral-600 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-3 sm:px-6 pt-24 sm:pt-32 scroll-mt-20">
        <div className="mx-auto max-w-6xl rounded-[28px] sm:rounded-[40px] bg-[#1D6FE0] text-white px-5 sm:px-12 py-14 sm:py-20 grid lg:grid-cols-2 gap-10">
          <div>
            <p className="text-white/70 text-sm">Let&apos;s talk</p>
            <h2 className="mt-3 text-[2.4rem] leading-[1.05] sm:text-6xl font-medium tracking-[-0.04em]">Have a project in mind?</h2>
            <p className="mt-5 text-white/75 text-lg max-w-md">Tell us about your business. We&apos;ll reply on WhatsApp with ideas and a price quote.</p>
            <div className="mt-8 space-y-3 text-[15px]">
              <a href={WA} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:underline">📞 +94 77 066 3154 (WhatsApp)</a>
              <a href="mailto:chamilka.ch@gmail.com" className="flex items-center gap-3 hover:underline">✉️ chamilka.ch@gmail.com</a>
              <p className="flex items-center gap-3">📍 Galle, Sri Lanka</p>
            </div>
          </div>
          <form
            className="rounded-[24px] bg-white text-[#111] p-6 sm:p-8 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              const t = `Hello Harsh Apex!\nName: ${form.name}\nBusiness: ${form.business}\nNeed: ${form.need}\n${form.msg}`;
              window.open(wa(t), '_blank');
            }}
          >
            <input required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl bg-neutral-100 px-4 py-3.5 outline-none focus:ring-2 focus:ring-[#1D6FE0]" />
            <input placeholder="Business name" value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} className="w-full rounded-xl bg-neutral-100 px-4 py-3.5 outline-none focus:ring-2 focus:ring-[#1D6FE0]" />
            <select value={form.need} onChange={(e) => setForm({ ...form, need: e.target.value })} className="w-full rounded-xl bg-neutral-100 px-4 py-3.5 outline-none focus:ring-2 focus:ring-[#1D6FE0]">
              {['Website', 'Online store', 'POS / Billing system', 'ERP / Business system', 'AI & WhatsApp automation', 'Other'].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <textarea rows={4} placeholder="Tell us a little about your project" value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} className="w-full rounded-xl bg-neutral-100 px-4 py-3.5 outline-none focus:ring-2 focus:ring-[#1D6FE0] resize-none" />
            <button type="submit" className="w-full rounded-full bg-[#111] text-white py-4 inline-flex items-center justify-center gap-2 hover:bg-[#5DBB46] hover:text-black transition-colors">
              Send on WhatsApp <Arrow />
            </button>
            <p className="text-center text-[13px] text-neutral-500">Contact us for prices — free quote, no obligation.</p>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-3 sm:px-6 pt-24 pb-3 sm:pb-6">
        <div className="mx-auto max-w-6xl rounded-[28px] sm:rounded-[40px] bg-[#111] text-white px-5 sm:px-12 pt-14 pb-8">
          <div className="grid md:grid-cols-[1.5fr_1fr_1fr] gap-10">
            <div>
              <div className="flex items-center gap-3">
                <Image src="/logo.png" alt="Harsh Apex logo" width={44} height={44} className="h-11 w-11 rounded-full" />
                <span className="text-xl font-medium">Harsh Apex Digital Solutions</span>
              </div>
              <a href="mailto:chamilka.ch@gmail.com" className="mt-6 block text-2xl sm:text-3xl tracking-tight hover:text-[#5DBB46] transition-colors">chamilka.ch@gmail.com</a>
              <p className="mt-2 text-white/50">+94 77 066 3154 · Galle, Sri Lanka</p>
            </div>
            <div>
              <p className="text-white/40 text-sm mb-3">Site</p>
              {['Work#work', 'Services#services', 'Products#products', 'About#about', 'Contact#contact'].map((x) => {
                const [l, h] = x.split('#');
                return <a key={h} href={`#${h}`} className="block py-1 text-white/80 hover:text-white">{l}</a>;
              })}
            </div>
            <div>
              <p className="text-white/40 text-sm mb-3">Legal</p>
              {[
                ['Privacy Policy', '/privacy-policy'],
                ['Terms & Conditions', '/terms-and-conditions'],
                ['Refund Policy', '/refund-policy'],
                ['Return Policy', '/return-policy'],
              ].map(([l, h]) => (
                <Link key={h} href={h} className="block py-1 text-white/80 hover:text-white">{l}</Link>
              ))}
            </div>
          </div>
          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-2 text-sm text-white/40">
            <span>© {new Date().getFullYear()} Harsh Apex Digital Solutions</span>
            <span>Designed & built in Galle 🇱🇰</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
