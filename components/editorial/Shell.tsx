'use client';

import { useRef } from 'react';
import { SiteFooter, SiteNav, useEditorialMotion } from './Chrome';

/** Page frame (nav, footer, scroll motion) around server-rendered content. */
export default function Shell({ children, lang }: { children: React.ReactNode; lang?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useEditorialMotion(root);
  return (
    <div ref={root} className="ed relative z-10 min-h-screen bg-[#EFECE6] text-[#161514]">
      <SiteNav />
      <main id="main" lang={lang}>{children}</main>
      <SiteFooter />
    </div>
  );
}
