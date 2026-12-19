'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Arrow, CursorLabel, Magnetic, SiteFooter, SiteNav, useEditorialMotion } from './Chrome';
import { brands, clients, EMAIL, faqs, PHONE, products, services, steps, WA, wa, work } from './data';

function Label({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`ed-sans text-[12px] uppercase tracking-[0.18em] flex items-center gap-3 ${light ? 'text-white/50' : 'text-[#6b665f]'}`}>
      <span className={`h-px w-8 ${light ? 'bg-white/40' : 'bg-[#161514]/40'}`} /> {children}
    </p>
  );
}

function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    v.src = window.innerWidth < 900 ? '/visuals/hero-reel-720.mp4' : '/visuals/hero-reel.mp4';
    v.play().catch(() => {});
  }, []);
  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover object-[60%_50%] opacity-0 transition-opacity duration-[1.5s]"
      poster="/visuals/hero-studio.webp"
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      onPlaying={(e) => (e.currentTarget.style.opacity = '1')}
    />
  );
}

export default function EditorialHome() {
  const root = useRef<HTMLDivElement>(null);
  useEditorialMotion(root);
  const [form, setForm] = useState({ name: '', business: '', need: 'Website', msg: '' });

  return (
    <div ref={root} className="ed relative z-10 bg-[#EFECE6] text-[#161514]">
      <SiteNav overDark />
      <CursorLabel />
      <div aria-hidden className="ed-grain" />

      <main id="main">
        {/* ——— HERO (cinematic, full-bleed) ——— */}
        <section data-hero className="relative h-[100svh] min-h-[600px] overflow-hidden bg-[#0e0d0c] text-[#EFECE6]" aria-labelledby="hero-title">
          <div data-hero-img className="absolute inset-0 will-change-transform">
            <Image src="/visuals/hero-studio.webp" alt="Harsh Apex website design on a desktop monitor and phone in a sunlit stone studio" fill priority sizes="100vw" className="object-cover object-[60%_50%]" />
            <HeroVideo />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,13,12,.55)_0%,rgba(14,13,12,.1)_35%,rgba(14,13,12,.35)_60%,rgba(14,13,12,.92)_100%)]" />
          <div className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,.55)_100%)]" />
          <div data-hero-copy className="relative h-full mx-auto max-w-[1440px] px-5 sm:px-10 flex flex-col justify-end pb-10 sm:pb-14">
            <div className="flex items-center justify-between ed-sans text-[12px] uppercase tracking-[0.18em] text-white/70">
              <span className="flex items-center gap-3"><span className="h-px w-8 bg-white/50" />Web design & software studio</span>
              <span className="hidden sm:inline">Galle, Sri Lanka — 6.03° N</span>
            </div>
            <h1 id="hero-title" data-split className="ed-serif mt-5 text-[15vw] sm:text-[12.5vw] lg:text-[11vw] leading-[0.86] tracking-[-0.04em]">
              Digital craft <br />for <em>ambitious</em> brands.
            </h1>
            <div className="mt-8 sm:mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-t border-white/20 pt-6">
              <p className="ed-sans max-w-xl text-[16px] sm:text-[18px] leading-relaxed text-white/80">
                Premium websites, online stores, POS, ERP and AI automation — designed and built for businesses that want to look world-class.
              </p>
              <div className="flex flex-wrap gap-3">
                <Magnetic href="#contact" className="items-center gap-2 rounded-full bg-[#EFECE6] text-[#161514] px-7 py-4 ed-sans text-[15px] hover:bg-white transition-colors">
                  Start a project <Arrow />
                </Magnetic>
                <Magnetic href="#work" className="items-center gap-2 rounded-full border border-white/35 px-7 py-4 ed-sans text-[15px] hover:border-white transition-colors">
                  View our work
                </Magnetic>
              </div>
            </div>
          </div>
        </section>

        {/* ——— CLIENTS (real client logos) ——— */}
        <section aria-labelledby="clients-title" className="py-20 sm:py-28 overflow-hidden">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 mb-10 sm:mb-14 grid lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <Label>Trusted by</Label>
              <h2 id="clients-title" data-split className="ed-serif mt-5 text-5xl sm:text-7xl leading-[0.95] tracking-[-0.03em]">Brands that <em>build</em> with us</h2>
            </div>
            <p data-fade className="lg:col-span-4 lg:col-start-9 ed-sans text-[15px] text-[#6b665f]">Businesses across Sri Lanka and the UAE. Top row: live client websites — tap a logo to visit.</p>
          </div>
          {[
            { list: clients, rev: false },
            { list: brands, rev: true },
          ].map(({ list, rev }, row) => (
            <div key={row} className={`relative ${row ? 'mt-3 sm:mt-4' : ''}`}>
              <div className="absolute inset-y-0 left-0 w-12 sm:w-40 bg-gradient-to-r from-[#EFECE6] to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-12 sm:w-40 bg-gradient-to-l from-[#EFECE6] to-transparent z-10 pointer-events-none" />
              <div className="flex gap-3 sm:gap-4 overflow-hidden">
                {[0, 1].map((k) => (
                  <div key={k} aria-hidden={k === 1} className={`flex gap-3 sm:gap-4 shrink-0 ${rev ? 'animate-marquee-reverse' : 'animate-marquee'} hover:[animation-play-state:paused] motion-reduce:animate-none`}>
                    {list.map((c) => {
                      const inner = (
                        <Image src={c.logo} alt={`${c.name} logo`} width={220} height={120} loading="lazy"
                          className="max-h-[68px] sm:max-h-[80px] max-w-[150px] sm:max-w-[170px] w-auto h-auto object-contain md:grayscale md:opacity-80 md:group-hover:grayscale-0 md:group-hover:opacity-100 transition-[filter,opacity] duration-500" />
                      );
                      const cls = 'group shrink-0 h-[110px] sm:h-[128px] w-[200px] sm:w-[232px] rounded-[4px] bg-white flex items-center justify-center p-4 transition-transform duration-500 hover:-translate-y-1';
                      return 'url' in c ? (
                        <a key={c.name + k} href={(c as { url: string }).url} target="_blank" rel="noopener noreferrer" title={`${c.name} — visit website`} tabIndex={k ? -1 : undefined} className={cls}>{inner}</a>
                      ) : (
                        <div key={c.name + k} title={c.name} className={cls}>{inner}</div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* ——— STATEMENT ——— */}
        <section className="mx-auto max-w-[1440px] px-5 sm:px-10 py-16 sm:py-28" aria-label="Studio statement">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-3"><Label>The studio</Label></div>
            <div className="lg:col-span-9">
              <p data-scrub className="ed-serif text-[9vw] sm:text-6xl lg:text-[5.2vw] leading-[1.02] tracking-[-0.025em]">
                We are a small, senior studio. We hand-code every website and system — <em>no templates</em> — so your business looks premium and works beautifully.
              </p>
              <div data-fade className="mt-14 grid grid-cols-3 gap-6 border-t border-[#161514]/15 pt-8 max-w-3xl">
                {[['25+', 'Projects delivered'], ['2+', 'Years building'], ['LK · UAE', 'Clients served']].map(([n, l]) => (
                  <div key={l}>
                    <div className="ed-serif text-4xl sm:text-6xl tracking-tight">{n}</div>
                    <div className="ed-sans text-[13px] text-[#6b665f] mt-2">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ——— SERVICES (chapters with custom visuals) ——— */}
        <section id="services" className="scroll-mt-20 pt-10 sm:pt-16" aria-labelledby="services-title">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <Label>Capabilities</Label>
              <h2 id="services-title" data-split className="ed-serif mt-5 text-[13vw] sm:text-8xl lg:text-[8vw] leading-[0.9] tracking-[-0.035em]">What we <em>make</em></h2>
            </div>
            <Magnetic href={wa('Hello Harsh Apex, I would like a price quote.')} target="_blank" rel="noopener noreferrer" className="self-start lg:self-auto items-center gap-2 rounded-full border border-[#161514]/25 px-6 py-3.5 ed-sans text-[14px] hover:bg-[#161514] hover:text-[#EFECE6] transition-colors">
              Contact for prices <Arrow />
            </Magnetic>
          </div>

          <div className="mt-16 sm:mt-24 space-y-24 sm:space-y-40">
            {services.map((s, i) => {
              const flip = i % 2 === 1;
              return (
                <article key={s.id} id={s.id} className="mx-auto max-w-[1440px] px-3 sm:px-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-24">
                  <div className={`lg:col-span-7 ${flip ? 'lg:order-2 lg:col-start-6' : ''}`}>
                    <div data-mask className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-[#d9d4cb]">
                      <div data-parallax="6" className="absolute inset-[-8%_0]">
                        <Image src={s.img} alt={`${s.t} — Harsh Apex`} fill loading="lazy" sizes="(max-width:1024px) 100vw, 58vw" className="object-cover" />
                      </div>
                    </div>
                  </div>
                  <div className={`px-2 sm:px-0 lg:col-span-4 ${flip ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-9'}`}>
                    <div className="ed-sans text-[13px] text-[#6b665f]">{s.n} / 05</div>
                    <h3 data-split className="ed-serif mt-4 text-5xl sm:text-6xl leading-[0.95] tracking-[-0.025em]">{s.t}</h3>
                    <p data-fade className="ed-sans mt-6 text-[17px] leading-relaxed text-[#3d3a36]">{s.d}</p>
                    <ul data-fade className="mt-7 ed-sans text-[15px] divide-y divide-[#161514]/12 border-y border-[#161514]/12">
                      {s.tags.map((t) => <li key={t} className="py-3 flex justify-between">{t}<span className="text-[#6b665f]">+</span></li>)}
                    </ul>
                    <a href={wa(`Hello Harsh Apex, I'm interested in ${s.t}.`)} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 ed-sans text-[15px] ed-link">
                      Enquire on WhatsApp <Arrow />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ——— WORK (real client screenshots) ——— */}
        <section id="work" className="scroll-mt-20 mt-28 sm:mt-44 bg-[#161514] text-[#EFECE6] py-20 sm:py-32" aria-labelledby="work-title">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
            <div className="grid lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <Label light>Selected work · 2025—2026</Label>
                <h2 id="work-title" data-split className="ed-serif mt-5 text-[13vw] sm:text-8xl lg:text-[8vw] leading-[0.9] tracking-[-0.035em]">Live on the <em>web</em></h2>
              </div>
              <p data-fade className="lg:col-span-4 ed-sans text-white/60 text-[16px] leading-relaxed">Every project is live on the client&apos;s own domain. Real screenshots, real businesses — click any project to visit.</p>
            </div>

            <div className="mt-16 sm:mt-24 grid grid-cols-12 gap-x-4 sm:gap-x-6 gap-y-14 sm:gap-y-24">
              {work.map((w, i) => {
                const layout = [
                  'col-span-12',
                  'col-span-12 sm:col-span-7',
                  'col-span-12 sm:col-span-5 sm:mt-40',
                  'col-span-12 sm:col-span-5',
                  'col-span-12 sm:col-span-7 sm:mt-24',
                ][i % 5];
                return (
                  <a key={w.url} href={w.url} target="_blank" rel="noopener noreferrer" data-cursor className={`group block ${layout}`} aria-label={`${w.name} — visit live site`}>
                    <div data-mask className={`relative overflow-hidden rounded-[4px] bg-[#2a2826] ${i % 5 === 0 ? 'aspect-[16/8]' : 'aspect-[4/3]'}`}>
                      <Image src={w.img} alt={`${w.name} website designed by Harsh Apex`} fill loading="lazy" sizes={i % 5 === 0 ? '100vw' : '(max-width:640px) 100vw, 55vw'} className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.05]" />
                      <span className="md:hidden absolute right-4 top-4 h-12 w-12 rounded-full bg-[#EFECE6] text-[#161514] flex items-center justify-center"><Arrow /></span>
                    </div>
                    <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-white/15 pb-4">
                      <h3 className="ed-serif text-3xl sm:text-4xl">{w.name}</h3>
                      <span className="ed-sans text-[13px] text-white/50 whitespace-nowrap">{w.year}</span>
                    </div>
                    <p className="ed-sans text-[14px] text-white/55 mt-3 flex justify-between gap-4"><span>{w.type}</span><span className="hidden sm:inline">{new URL(w.url).hostname.replace('www.', '')}</span></p>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* ——— PRODUCTS ——— */}
        <section id="products" className="scroll-mt-20 mx-auto max-w-[1440px] px-5 sm:px-10 py-24 sm:py-36" aria-labelledby="products-title">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <Label>Ready-made software</Label>
              <h2 id="products-title" data-split className="ed-serif mt-5 text-6xl sm:text-7xl leading-[0.92] tracking-[-0.03em]">Systems that run your <em>shop</em></h2>
              <p data-fade className="ed-sans mt-6 text-[#3d3a36] text-[16px] leading-relaxed">Battle-tested platforms we customise, install and support for your business.</p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6 divide-y divide-[#161514]/15 border-y border-[#161514]/15">
              {products.map((p, i) => (
                <div key={p.t} data-fade className="py-8 sm:py-10 grid sm:grid-cols-12 gap-4 group">
                  <div className="sm:col-span-1 ed-sans text-[13px] text-[#6b665f] pt-2">0{i + 1}</div>
                  <div className="sm:col-span-11">
                    <h3 className="ed-serif text-4xl sm:text-5xl tracking-[-0.02em] group-hover:italic transition-all">{p.t}</h3>
                    <p className="ed-sans mt-3 text-[#3d3a36] leading-relaxed max-w-xl">{p.s}</p>
                    <div className="mt-6 flex flex-wrap gap-3 ed-sans text-[14px]">
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#161514] text-[#EFECE6] px-5 py-2.5 hover:bg-[#3a3734]">Live demo <Arrow /></a>
                      )}
                      <a href={wa(`Hello Harsh Apex, I'd like details and prices for the ${p.t}.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#161514]/25 px-5 py-2.5 hover:border-[#161514]">Contact for prices</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ——— STUDIO / FOUNDER ——— */}
        <section id="studio" className="scroll-mt-20 mx-auto max-w-[1440px] px-5 sm:px-10 pb-24 sm:pb-36" aria-labelledby="studio-title">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div data-mask className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-[#d9d4cb] max-w-md">
                <div data-parallax="6" className="absolute inset-[-8%_0]">
                  <Image src="/images/owner.jpg" alt="Chamilka Harshan, founder of Harsh Apex" fill loading="lazy" sizes="(max-width:1024px) 100vw, 38vw" className="object-cover" />
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Label>Founder</Label>
              <h2 id="studio-title" data-split className="ed-serif mt-5 text-6xl sm:text-7xl leading-[0.92] tracking-[-0.03em]">Chamilka <em>Harshan</em></h2>
              <p data-fade className="ed-sans mt-7 text-[17px] leading-relaxed text-[#3d3a36]">
                Designer & developer, founder of Harsh Apex Digital Solutions. I work directly with every client — from the first sketch to launch day and long after — combining premium design with solid engineering.
              </p>
              <div data-fade className="mt-10 grid grid-cols-2 gap-6 border-t border-[#161514]/15 pt-8">
                {[['100%', 'Custom-coded'], ['Direct', 'Founder support']].map(([n, l]) => (
                  <div key={l}><div className="ed-serif text-5xl">{n}</div><div className="ed-sans text-[13px] text-[#6b665f] mt-2">{l}</div></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ——— PROCESS ——— */}
        <section className="border-t border-[#161514]/15" aria-labelledby="process-title">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 py-24 sm:py-32">
            <Label>Process</Label>
            <h2 id="process-title" data-split className="ed-serif mt-5 text-6xl sm:text-7xl tracking-[-0.03em]">How we <em>work</em></h2>
            <ol className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
              {steps.map((s, i) => (
                <li key={s.t} data-fade className="border-t border-[#161514] pt-6">
                  <span className="ed-sans text-[13px] text-[#6b665f]">0{i + 1}</span>
                  <h3 className="ed-serif text-4xl mt-6">{s.t}</h3>
                  <p className="ed-sans mt-3 text-[#3d3a36] leading-relaxed">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ——— FAQ ——— */}
        <section id="faq" className="scroll-mt-20 border-t border-[#161514]/15" aria-labelledby="faq-title">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 py-24 sm:py-32 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <Label>FAQ</Label>
              <h2 id="faq-title" data-split className="ed-serif mt-5 text-6xl sm:text-7xl tracking-[-0.03em]">Good <em>questions</em></h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6 border-t border-[#161514]/15">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-[#161514]/15 py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 ed-serif text-2xl sm:text-3xl">
                    {f.q}
                    <span className="shrink-0 h-10 w-10 rounded-full border border-[#161514]/25 flex items-center justify-center ed-sans text-xl transition-transform duration-500 group-open:rotate-45" aria-hidden>+</span>
                  </summary>
                  <p className="ed-sans mt-4 text-[#3d3a36] leading-relaxed max-w-2xl">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ——— CONTACT ——— */}
        <section id="contact" className="scroll-mt-20 px-3 sm:px-6 pb-3 sm:pb-6" aria-labelledby="contact-title">
          <div className="mx-auto max-w-[1440px] rounded-[6px] bg-[#D9D3C7] px-5 sm:px-12 py-16 sm:py-24 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6">
              <Label>Contact</Label>
              <h2 id="contact-title" data-split className="ed-serif mt-5 text-[14vw] sm:text-8xl lg:text-[7vw] leading-[0.88] tracking-[-0.035em]">Let&apos;s build <em>together</em></h2>
              <p data-fade className="ed-sans mt-7 text-[17px] text-[#3d3a36] max-w-md">Tell us about your business — we&apos;ll reply on WhatsApp with ideas and a free quote. Contact us for prices.</p>
              <div data-fade className="mt-10 ed-sans text-[15px] space-y-2">
                <a href={WA} target="_blank" rel="noopener noreferrer" className="block ed-link w-fit">{PHONE} · WhatsApp</a>
                <a href={`mailto:${EMAIL}`} className="block ed-link w-fit">{EMAIL}</a>
                <p className="text-[#6b665f]">Galle, Sri Lanka</p>
              </div>
            </div>
            <form
              className="lg:col-span-5 lg:col-start-8 ed-sans space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                window.open(wa(`Hello Harsh Apex!\nName: ${form.name}\nBusiness: ${form.business}\nNeed: ${form.need}\n${form.msg}`), '_blank');
              }}
            >
              {[
                ['name', 'Your name', true],
                ['business', 'Business name', false],
              ].map(([k, l, req]) => (
                <label key={k as string} className="block">
                  <span className="text-[13px] text-[#6b665f]">{l as string}{req ? ' *' : ''}</span>
                  <input required={!!req} value={form[k as 'name']} onChange={(e) => setForm({ ...form, [k as string]: e.target.value })}
                    className="mt-1 w-full bg-transparent border-b border-[#161514]/30 py-3 text-lg outline-none focus:border-[#161514]" />
                </label>
              ))}
              <label className="block">
                <span className="text-[13px] text-[#6b665f]">I need</span>
                <select value={form.need} onChange={(e) => setForm({ ...form, need: e.target.value })} className="mt-1 w-full bg-transparent border-b border-[#161514]/30 py-3 text-lg outline-none focus:border-[#161514]">
                  {['Website', 'Online store', 'POS / Billing system', 'ERP / Business software', 'AI & WhatsApp automation', 'Branding & design', 'Other'].map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-[13px] text-[#6b665f]">Project details</span>
                <textarea rows={3} value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} className="mt-1 w-full bg-transparent border-b border-[#161514]/30 py-3 text-lg outline-none focus:border-[#161514] resize-none" />
              </label>
              <button type="submit" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#161514] text-[#EFECE6] px-8 py-4 text-[15px] hover:bg-[#3a3734] transition-colors">
                Send on WhatsApp <Arrow />
              </button>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
