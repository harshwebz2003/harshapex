'use client';

import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/inter-tight';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EMAIL, PHONE, WA } from './data';
import { landingLinks } from './links';

gsap.registerPlugin(ScrollTrigger);

export const Arrow = ({ className = '' }: { className?: string }) => (
  <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

/** Button / link that gently follows the cursor (fine pointers only). */
export function Magnetic({ children, className = '', ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
    };
    const leave = () => { xTo(0); yTo(0); };
    el.addEventListener('mousemove', move);
    el.addEventListener('mouseleave', leave);
    return () => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave); };
  }, []);
  return <a ref={ref} className={`inline-flex will-change-transform ${className}`} {...rest}>{children}</a>;
}

/** Scroll animations: word reveals, image masks, parallax, fades. */
export function useEditorialMotion(scope: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!scope.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
        if (!el.dataset.splitDone) {
          const walk = (node: Node) => {
            Array.from(node.childNodes).forEach((c) => {
              if (c.nodeType === 3) {
                const frag = document.createDocumentFragment();
                (c.textContent || '').split(/(\s+)/).forEach((w) => {
                  if (!w) return;
                  if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
                  const o = document.createElement('span'); o.className = 'sw';
                  const i = document.createElement('span'); i.className = 'swi'; i.textContent = w;
                  o.appendChild(i); frag.appendChild(o);
                });
                c.replaceWith(frag);
              } else if (c.nodeType === 1 && !(c as HTMLElement).classList.contains('sw')) walk(c);
            });
          };
          walk(el);
          el.dataset.splitDone = '1';
        }
        gsap.from(el.querySelectorAll('.swi'), {
          yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.045,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-mask]').forEach((el) => {
        gsap.fromTo(el, { clipPath: 'inset(18% 8% 18% 8% round 28px)' }, {
          clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 35%', scrub: 0.6 },
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const amt = parseFloat(el.dataset.parallax || '10');
        gsap.fromTo(el, { yPercent: -amt }, {
          yPercent: amt, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-scrub]').forEach((el) => {
        const words: HTMLElement[] = [];
        const walk = (node: Node) => Array.from(node.childNodes).forEach((c) => {
          if (c.nodeType === 3) {
            const frag = document.createDocumentFragment();
            (c.textContent || '').split(/(\s+)/).forEach((w) => {
              if (!w) return;
              if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
              const sp = document.createElement('span'); sp.textContent = w; sp.style.opacity = '0.14'; words.push(sp); frag.appendChild(sp);
            });
            c.replaceWith(frag);
          } else if (c.nodeType === 1) walk(c);
        });
        walk(el);
        gsap.to(words, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
      });
      const hero = document.querySelector<HTMLElement>('[data-hero]');
      if (hero) {
        const img = hero.querySelector('[data-hero-img]');
        const copy = hero.querySelector('[data-hero-copy]');
        gsap.fromTo(img, { scale: 1.25, filter: 'brightness(0.2)' }, { scale: 1.08, filter: 'brightness(1)', duration: 2.4, ease: 'expo.out', delay: 0.3 });
        gsap.to(img, { yPercent: 18, scale: 1.18, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
        gsap.to(copy, { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { trigger: hero, start: '20% top', end: '80% top', scrub: true } });
      }
      gsap.utils.toArray<HTMLElement>('[data-fade]').forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
      });
    }, scope);
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { clearTimeout(t); ctx.revert(); };
  }, [scope]);
}

const links: [string, string][] = [
  ['Work', '/#work'],
  ['Services', '/#services'],
  ['Products', '/#products'],
  ['Studio', '/#studio'],
  ['Contact', '/#contact'],
];

export function SiteNav({ overDark = false }: { overDark?: boolean }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const light = open || (overDark && !solid);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > (overDark ? window.innerHeight * 0.85 : 40));
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [overDark]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ${light ? 'text-[#EFECE6]' : 'text-[#161514]'} ${solid && !open ? 'bg-[#EFECE6]/85 backdrop-blur-md' : ''}`}>
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 h-16 sm:h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3" aria-label="Harsh Apex — home">
            <Image src="/logo.png" alt="" width={40} height={40} className="h-9 w-9 rounded-full" priority />
            <span className="ed-sans text-[15px] font-medium tracking-tight">Harsh Apex<span className="hidden sm:inline opacity-50"> — Digital Solutions</span></span>
          </Link>
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-9 ed-sans text-[14px]">
            {links.map(([l, h]) => (
              <a key={h} href={h} className="ed-link">{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <Magnetic href="/#contact" className={`items-center gap-2 rounded-full px-5 py-2.5 ed-sans text-[14px] transition-colors ${light ? 'bg-[#EFECE6] text-[#161514] hover:bg-white' : 'bg-[#161514] text-[#EFECE6] hover:bg-[#3a3734]'}`}>
                Start a project <Arrow />
              </Magnetic>
            </span>
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className={`lg:hidden h-11 w-11 rounded-full flex items-center justify-center border ${light ? 'border-white/30' : 'border-black/15'}`}
            >
              <span className="relative block w-4 h-2.5">
                <span className={`absolute left-0 right-0 h-[1.5px] transition-all ${light ? 'bg-white' : 'bg-black'} ${open ? 'top-1 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 right-0 h-[1.5px] transition-all ${light ? 'bg-white' : 'bg-black'} ${open ? 'top-1 -rotate-45' : 'top-2.5'}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[55] bg-[#161514] text-[#EFECE6] transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${open ? '[clip-path:inset(0_0_0_0)]' : '[clip-path:inset(0_0_100%_0)] pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div className="h-full flex flex-col justify-between px-5 sm:px-10 pt-28 pb-10">
          <ul className="space-y-1">
            {links.map(([l, h], i) => (
              <li key={h} className="overflow-hidden">
                <a
                  href={h}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className={`ed-serif block text-[16vw] sm:text-7xl leading-[1.02] transition-transform duration-700 ${open ? 'translate-y-0' : 'translate-y-full'}`}
                  style={{ transitionDelay: open ? `${120 + i * 60}ms` : '0ms' }}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <div className="ed-sans text-sm text-white/60 space-y-1">
            <a href={`mailto:${EMAIL}`} tabIndex={open ? 0 : -1} className="block text-white">{EMAIL}</a>
            <a href={WA} tabIndex={open ? 0 : -1} className="block">{PHONE} · WhatsApp</a>
          </div>
        </div>
      </div>
    </>
  );
}

export function SiteFooter() {
  const ref = useRef<HTMLElement>(null);
  const [time, setTime] = useState('');
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Colombo', hour: '2-digit', minute: '2-digit' }));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.ft-letter', {
        yPercent: 105, rotate: 6, duration: 1.3, ease: 'expo.out', stagger: 0.05,
        scrollTrigger: { trigger: '.ft-word', start: 'top 92%' },
      });
      gsap.from('.ft-col', { y: 50, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 75%' } });
      gsap.fromTo('.ft-line', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 30%', scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);
  const word = 'Harsh Apex'.split('');
  return (
    <footer ref={ref} className="relative bg-[#0e0d0c] text-[#EFECE6] overflow-hidden" aria-label="Footer">
      {/* brand glow from the logo colours */}
      <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/2 -translate-x-1/2 h-[60vh] w-[110vw] rounded-[50%] opacity-40 blur-[120px] [background:radial-gradient(ellipse_at_center,#1D6FE0_0%,#5DBB46_45%,transparent_72%)] ft-glow" />

      {/* marquee band */}
      <Link href="/#contact" className="group relative block border-y border-white/10 py-6 sm:py-8 overflow-hidden" aria-label="Start a project with Harsh Apex">
        <Image src="/media/backgrounds/03-wide-banner-alternate.webp" alt="" fill loading="lazy" sizes="100vw" className="object-cover opacity-50 pointer-events-none" />
        <div className="relative flex w-max animate-marquee motion-reduce:animate-none group-hover:[animation-play-state:paused]">
          {[0, 1].map((k) => (
            <div key={k} aria-hidden={k === 1} className="flex shrink-0 items-center">
              {["Let's build something great", 'Websites', 'POS', 'ERP', 'AI automation', 'Branding'].map((t, i) => (
                <span key={t + k} className="flex items-center ed-serif text-5xl sm:text-7xl whitespace-nowrap">
                  <span className={i === 0 ? 'italic' : ''}>{t}</span>
                  <span className="mx-8 sm:mx-12 inline-block h-3 w-3 sm:h-4 sm:w-4 rounded-full bg-gradient-to-br from-[#5DBB46] to-[#1D6FE0]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </Link>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10 pt-16 sm:pt-24">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="ft-col md:col-span-6">
            <div className="flex items-center gap-4">
              <Image src="/logo.png" alt="Harsh Apex logo" width={56} height={56} className="h-14 w-14 rounded-full ring-1 ring-white/20" />
              <div className="ed-sans leading-tight">
                <div className="font-medium">Harsh Apex</div>
                <div className="text-white/50 text-sm">Digital Solutions</div>
              </div>
            </div>
            <p className="ed-sans text-sm text-white/50 mt-10">Have a project in mind?</p>
            <a href={`mailto:${EMAIL}`} className="ed-serif block mt-2 text-[8.5vw] md:text-[3.8vw] leading-none hover:italic transition-all break-all">{EMAIL}</a>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic href={WA} target="_blank" rel="noopener noreferrer" className="items-center gap-2 rounded-full bg-[#EFECE6] text-[#161514] px-6 py-3.5 ed-sans text-[15px] hover:bg-white transition-colors">
                WhatsApp {PHONE} <Arrow />
              </Magnetic>
            </div>
          </div>
          <div className="ft-col md:col-span-2 ed-sans">
            <p className="text-white/40 text-sm mb-4">Studio</p>
            {links.map(([l, h]) => <a key={h} href={h} className="block py-1.5 text-white/80 hover:text-white ed-link w-fit">{l}</a>)}
          </div>
          <div className="ft-col md:col-span-2 ed-sans">
            <p className="text-white/40 text-sm mb-4">Legal</p>
            {[
              ['Privacy', '/privacy-policy'],
              ['Terms', '/terms-and-conditions'],
              ['Refunds', '/refund-policy'],
              ['Returns', '/return-policy'],
            ].map(([l, h]) => <Link key={h} href={h} className="block py-1.5 text-white/80 hover:text-white ed-link w-fit">{l}</Link>)}
          </div>
          <div className="ft-col md:col-span-2 ed-sans flex md:flex-col justify-between md:items-end gap-6">
            <div className="md:text-right">
              <p className="text-white/40 text-sm mb-4">Galle, Sri Lanka</p>
              <p className="ed-serif text-4xl tabular-nums" suppressHydrationWarning>{time || '—'}</p>
              <p className="text-white/40 text-xs mt-1">Local time (GMT+5:30)</p>
            </div>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group relative h-24 w-24 shrink-0 rounded-full"
              aria-label="Back to top"
            >
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_14s_linear_infinite] motion-reduce:animate-none" aria-hidden>
                <defs><path id="ftc" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
                <text className="fill-white/70 text-[10.5px] tracking-[3px] uppercase" style={{ fontFamily: 'Inter Tight Variable, sans-serif' }}>
                  <textPath href="#ftc">Back to top • Harsh Apex • </textPath>
                </text>
              </svg>
              <span className="absolute inset-[30%] rounded-full bg-gradient-to-br from-[#5DBB46] to-[#1D6FE0] flex items-center justify-center text-white group-hover:scale-110 transition-transform">↑</span>
            </button>
          </div>
        </div>

        <nav aria-label="Services" className="ed-sans mt-14">
          <p className="text-white/40 text-sm mb-3">Services</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-1">
            {landingLinks.map(([l, h]) => <li key={h}><Link href={h} prefetch={false} className="inline-block py-1.5 text-white/80 hover:text-white ed-link">{l}</Link></li>)}
            <li><Link href="/si" lang="si" prefetch={false} className="inline-block py-1.5 text-white/80 hover:text-white ed-link">සිංහල</Link></li>
          </ul>
        </nav>

        <div className="ft-line mt-16 h-px w-full bg-white/20 origin-left" />

        <div aria-hidden className="ft-word ed-serif mt-6 sm:mt-10 text-[17.5vw] leading-[0.85] tracking-[-0.045em] whitespace-nowrap select-none text-center overflow-y-clip overflow-x-visible pb-[0.08em] pr-[0.06em]">
          {word.map((c, i) => (
            <span key={i} className={`ft-letter inline-block ${i >= 6 ? 'italic bg-gradient-to-r from-[#5DBB46] via-[#7cc7a0] to-[#1D6FE0] bg-clip-text text-transparent pr-[0.08em] -mr-[0.06em]' : ''}`}>
              {c === ' ' ? '\u00A0' : c}
            </span>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-2 py-6 border-t border-white/10 ed-sans text-[13px] text-white/40">
          <span>© {new Date().getFullYear()} Harsh Apex Digital Solutions. All rights reserved.</span>
          <span>Designed & hand-coded in Galle, Sri Lanka</span>
        </div>
      </div>
    </footer>
  );
}

/** Circular "View" label that follows the cursor over [data-cursor] areas (desktop). */
export function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches) return;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });
    const move = (e: MouseEvent) => {
      xTo(e.clientX); yTo(e.clientY);
      const over = (e.target as HTMLElement).closest('[data-cursor]');
      el.dataset.on = over ? '1' : '';
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return (
    <div ref={ref} aria-hidden className="ed-cursor pointer-events-none fixed left-0 top-0 z-[70] hidden md:block">
      <div className="ed-cursor-dot -translate-x-1/2 -translate-y-1/2 h-24 w-24 rounded-full bg-[#EFECE6] text-[#161514] flex items-center justify-center ed-sans text-[13px] gap-1">View <Arrow /></div>
    </div>
  );
}
