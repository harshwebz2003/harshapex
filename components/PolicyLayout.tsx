'use client';

import React, { useRef } from 'react';
import { SiteFooter, SiteNav, useEditorialMotion } from '@/components/editorial/Chrome';
import { EMAIL, WA } from '@/components/editorial/data';

interface PolicyLayoutProps {
  title: string;
  subtitle: string;
  badge: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export default function PolicyLayout({ title, subtitle, badge, lastUpdated, children }: PolicyLayoutProps) {
  const root = useRef<HTMLDivElement>(null);
  useEditorialMotion(root);
  return (
    <div ref={root} className="ed relative z-10 min-h-screen bg-[#EFECE6] text-[#161514]">
      <SiteNav />
      <main id="main" className="mx-auto max-w-[1440px] px-5 sm:px-10 pt-32 sm:pt-44 pb-24">
        <p className="ed-sans text-[12px] uppercase tracking-[0.18em] text-[#6b665f] flex items-center gap-3">
          <span className="h-px w-8 bg-[#161514]/40" /> {badge}
        </p>
        <h1 data-split className="ed-serif mt-6 text-[13vw] sm:text-8xl lg:text-[7.5vw] leading-[0.9] tracking-[-0.035em] max-w-6xl">{title}</h1>
        <div className="mt-10 grid lg:grid-cols-12 gap-10 border-t border-[#161514]/15 pt-8">
          <div className="lg:col-span-4 ed-sans text-[14px] text-[#6b665f] space-y-1">
            <p>Last updated: {lastUpdated}</p>
            <p>Harsh Apex Digital Solutions</p>
          </div>
          <p className="lg:col-span-7 lg:col-start-6 ed-sans text-[18px] leading-relaxed text-[#3d3a36]">{subtitle}</p>
        </div>
        <div className="mt-16 grid lg:grid-cols-12">
          <article className="ed-prose lg:col-span-7 lg:col-start-6 ed-sans">{children}</article>
        </div>
        <div className="mt-20 grid lg:grid-cols-12">
          <div className="lg:col-span-7 lg:col-start-6 rounded-[6px] bg-[#D9D3C7] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="ed-serif text-3xl">Questions about our policies?</h2>
              <p className="ed-sans text-[#3d3a36] mt-1 text-[15px]">We&apos;re happy to clarify anything.</p>
            </div>
            <div className="flex gap-3 ed-sans text-[14px] shrink-0">
              <a href={`mailto:${EMAIL}`} className="rounded-full bg-[#161514] text-[#EFECE6] px-5 py-3 hover:bg-[#3a3734]">Email us</a>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#161514]/25 px-5 py-3 hover:border-[#161514]">WhatsApp</a>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
