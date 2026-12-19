'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { services } from './data';

gsap.registerPlugin(ScrollTrigger);

/** Cards placed in 3D space; scrolling flies the camera through them, ending on the showreel. */
const slots = [
  { x: -28, y: -14, z: 0, ry: 18 },
  { x: 26, y: 12, z: -900, ry: -16 },
  { x: -24, y: 16, z: -1800, ry: 14 },
  { x: 28, y: -12, z: -2700, ry: -18 },
  { x: -20, y: -8, z: -3600, ry: 16 },
];
const DEPTH = 4600;

export default function Gallery3D() {
  const root = useRef<HTMLElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const reel = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = root.current;
    const w = world.current;
    if (!el || !w) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const v = reel.current;
    if (v && !reduced) {
      v.src = window.innerWidth < 900 ? '/visuals/hero-reel-720.mp4' : '/visuals/hero-reel.mp4';
    }
    if (reduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.8,
          onEnter: () => v?.play().catch(() => {}), onEnterBack: () => v?.play().catch(() => {}),
          onLeaveBack: () => v?.pause(),
        },
      });
      tl.fromTo(w, { z: -400, rotateX: 8 }, { z: DEPTH, rotateX: 0, ease: 'none', duration: 1 }, 0)
        .fromTo('.g3-intro', { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.85, ease: 'power1.in', duration: 0.12 }, 0)
        .fromTo('.g3-reel', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, ease: 'power2.out', duration: 0.22 }, 0.76)
        .fromTo('.g3-reel-copy', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.1 }, 0.88);
      // fade each card in as it approaches, out as it passes the camera
      gsap.utils.toArray<HTMLElement>('.g3-card').forEach((c, i) => {
        const z = slots[i].z;
        const total = DEPTH + 400;
        const near = (400 - z - 1400) / total; // starts appearing
        const pass = (400 - z + 500) / total; // flies past
        tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.08 }, Math.max(0, near))
          .to(c, { opacity: 0, duration: 0.05 }, Math.min(0.95, pass));
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="g3-title" className="relative h-[520vh] bg-[#0e0d0c] text-[#EFECE6]">
      <div className="sticky top-0 h-[100svh] overflow-hidden [perspective:900px] sm:[perspective:1100px]">
        <div aria-hidden className="absolute inset-0 [background:radial-gradient(ellipse_at_center,rgba(29,111,224,.16)_0%,rgba(93,187,70,.06)_35%,transparent_70%)]" />
        <div aria-hidden className="absolute inset-0 opacity-60">
          <Image src="/media/backgrounds/01-hero-background.webp" alt="" fill loading="lazy" sizes="100vw" className="object-cover" />
        </div>
        <div aria-hidden className="ed-stars absolute inset-0 opacity-40" />

        <div className="g3-intro absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10 pointer-events-none">
          <p className="ed-sans text-[12px] uppercase tracking-[0.22em] text-white/60">Scroll to fly through</p>
          <h2 id="g3-title" className="ed-serif mt-4 text-[15vw] sm:text-[9vw] leading-[0.88] tracking-[-0.04em]">Five ways we <em>grow</em><br />your business</h2>
        </div>

        <div ref={world} className="absolute left-1/2 top-1/2 [transform-style:preserve-3d] will-change-transform [--gxs:0.35] sm:[--gxs:1]">
          {services.map((s, i) => {
            const p = slots[i];
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="g3-card absolute block w-[78vw] sm:w-[46vw] lg:w-[38vw] opacity-0"
                style={{ transform: `translate3d(calc(-50% + var(--gxs) * ${p.x}vw), calc(-50% + ${p.y}vh), ${p.z}px) rotateY(${p.ry}deg)` }}
                tabIndex={-1}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] shadow-[0_40px_120px_rgba(0,0,0,.6)] ring-1 ring-white/10">
                  <Image src={s.img} alt={s.t} fill loading="lazy" sizes="(max-width:640px) 80vw, 46vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute left-4 right-4 bottom-4 sm:left-6 sm:bottom-6 flex items-end justify-between gap-4">
                    <h3 className="ed-serif text-3xl sm:text-5xl leading-none">{s.t}</h3>
                    <span className="ed-sans text-[13px] text-white/70">{s.n}</span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        <div className="g3-reel absolute inset-0 opacity-0 z-20">
          <video ref={reel} className="absolute inset-0 h-full w-full object-cover" poster="/visuals/hero-studio.webp" muted loop playsInline preload="none" aria-hidden />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,13,12,.2)_0%,rgba(14,13,12,.15)_50%,rgba(14,13,12,.85)_100%)]" />
          <div className="g3-reel-copy absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 sm:px-10 pb-12 sm:pb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h3 className="ed-serif text-[14vw] sm:text-[8vw] leading-[0.85] tracking-[-0.04em]">Showreel <em>2026</em></h3>
            <p className="ed-sans max-w-sm text-white/75 text-[16px]">Websites, POS, ERP, AI automation and brand design — crafted in Galle for clients in Sri Lanka and the UAE.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
