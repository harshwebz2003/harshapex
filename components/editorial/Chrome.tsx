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

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ${solid && !open ? 'bg-[#EFECE6]/85 backdrop-blur-md' : ''}`}>
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 h-16 sm:h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3" aria-label="Harsh Apex — home">
            <Image src="/logo.png" alt="" width={40} height={40} className="h-9 w-9 rounded-full" priority />
            <span className={`ed-sans text-[15px] font-medium tracking-tight ${open ? 'text-[#EFECE6]' : ''}`}>Harsh Apex<span className="hidden sm:inline opacity-50"> — Digital Solutions</span></span>
          </Link>
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-9 ed-sans text-[14px]">
            {links.map(([l, h]) => (
              <a key={h} href={h} className="ed-link">{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Magnetic href="/#contact" className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#161514] text-[#EFECE6] px-5 py-2.5 ed-sans text-[14px] hover:bg-[#3a3734] transition-colors">
              Start a project <Arrow />
            </Magnetic>
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className={`lg:hidden h-11 w-11 rounded-full flex items-center justify-center border ${open ? 'border-white/30' : 'border-black/15'}`}
            >
              <span className="relative block w-4 h-2.5">
                <span className={`absolute left-0 right-0 h-[1.5px] transition-all ${open ? 'bg-white top-1 rotate-45' : 'bg-black top-0'}`} />
                <span className={`absolute left-0 right-0 h-[1.5px] transition-all ${open ? 'bg-white top-1 -rotate-45' : 'bg-black top-2.5'}`} />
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
  return (
    <footer className="bg-[#161514] text-[#EFECE6] overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 pt-20 sm:pt-28">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-6">
            <p className="ed-sans text-sm text-white/50">Have a project in mind?</p>
            <a href={`mailto:${EMAIL}`} className="ed-serif block mt-3 text-[9vw] md:text-[4.2vw] leading-none hover:italic transition-all break-all">{EMAIL}</a>
            <Magnetic href={WA} target="_blank" rel="noopener noreferrer" className="mt-8 items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 ed-sans text-[15px] hover:bg-[#EFECE6] hover:text-[#161514] transition-colors">
              WhatsApp {PHONE} <Arrow />
            </Magnetic>
          </div>
          <div className="md:col-span-3 ed-sans">
            <p className="text-white/40 text-sm mb-4">Studio</p>
            {links.map(([l, h]) => <a key={h} href={h} className="block py-1.5 text-white/80 hover:text-white">{l}</a>)}
          </div>
          <div className="md:col-span-3 ed-sans">
            <p className="text-white/40 text-sm mb-4">Legal</p>
            {[
              ['Privacy Policy', '/privacy-policy'],
              ['Terms & Conditions', '/terms-and-conditions'],
              ['Refund Policy', '/refund-policy'],
              ['Return Policy', '/return-policy'],
            ].map(([l, h]) => <Link key={h} href={h} className="block py-1.5 text-white/80 hover:text-white">{l}</Link>)}
            <p className="mt-6 text-white/40 text-sm">Galle, Sri Lanka</p>
          </div>
        </div>
        <div aria-hidden className="ed-serif mt-20 sm:mt-28 text-[23vw] leading-[0.78] tracking-[-0.04em] whitespace-nowrap select-none text-center">
          Harsh <span className="italic">Apex</span>
        </div>
        <div className="flex flex-col sm:flex-row justify-between gap-2 py-6 border-t border-white/10 ed-sans text-[13px] text-white/40">
          <span>© {new Date().getFullYear()} Harsh Apex Digital Solutions</span>
          <span>Designed & built in Galle, Sri Lanka</span>
        </div>
      </div>
    </footer>
  );
}
