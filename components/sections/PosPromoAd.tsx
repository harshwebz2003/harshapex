'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const POS_URL = 'https://pos.harshapex.com.lk';
const WA_PHONE_URL = 'https://wa.me/94770663154?text=' + encodeURIComponent('Hi Harsh Apex, I saw the Mobile POS ad and would like to start the 7-day free trial.');

export default function PosPromoAd() {
  const [isOpen, setIsOpen] = useState(true);
  const [isDismissed, setIsDismissed] = useState(false);

  // Auto-display after 1 second if not dismissed in current session
  useEffect(() => {
    const dismissed = sessionStorage.getItem('harsh_pos_ad_dismissed');
    if (dismissed === 'true') {
      setIsDismissed(true);
      setIsOpen(false);
    }
  }, []);

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(false);
    setIsDismissed(true);
    sessionStorage.setItem('harsh_pos_ad_dismissed', 'true');
  };

  const handleOpen = () => {
    setIsOpen(true);
    setIsDismissed(false);
  };

  return (
    <>
      {/* Floating minimized trigger button when closed */}
      {!isOpen && (
        <button
          onClick={handleOpen}
          aria-label="Open POS Special Offer Ad"
          className="fixed bottom-5 left-5 sm:bottom-[30px] sm:left-[30px] z-[950] group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#120F26]/95 hover:bg-[#1A1630] border border-[#6DD5C4]/50 shadow-[0_0_25px_rgba(109,213,196,0.35)] hover:shadow-[0_0_35px_rgba(109,213,196,0.55)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-xl"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6DD5C4] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#6DD5C4]" />
          </span>
          <span className="text-xs font-mono font-bold text-white tracking-wider flex items-center gap-1.5">
            <span>📱 Mobile POS Ad</span>
            <span className="text-[#6DD5C4] font-semibold">(රු. 2,500)</span>
          </span>
        </button>
      )}

      {/* Floating Interactive Ad Card */}
      {isOpen && (
        <div
          role="complementary"
          aria-label="Harsh Apex Mobile POS Promotional Offer"
          className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-[950] w-[calc(100vw-32px)] max-w-[340px] sm:max-w-[360px] animate-in fade-in slide-in-from-bottom-5 duration-300"
        >
          <div className="relative rounded-2xl sm:rounded-3xl border-2 border-[#6DD5C4]/60 bg-[#0D0B1A]/95 p-3.5 sm:p-4 shadow-[0_12px_45px_rgba(0,0,0,0.8),0_0_30px_rgba(109,213,196,0.25)] backdrop-blur-2xl overflow-hidden group">
            {/* Top Glowing Ambient Accents */}
            <div className="absolute top-0 right-0 w-36 h-36 bg-[#6DD5C4]/15 rounded-full blur-2xl pointer-events-none" />

            {/* Ad Header Bar */}
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/10 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-[#6DD5C4]/20 border border-[#6DD5C4]/40 text-[#6DD5C4] text-[10px] font-bold uppercase tracking-wider">
                  🔥 SPECIAL AD
                </span>
                <span className="text-white/60 text-[11px] font-semibold hidden xs:inline">
                  Mobile POS
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={handleClose}
                  aria-label="Close Ad"
                  className="w-7 h-7 rounded-full bg-white/[0.06] hover:bg-white/[0.15] text-white/70 hover:text-white flex items-center justify-center text-xs transition-colors cursor-pointer"
                  title="Close advertisement"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Poster Image Preview (Clickable link directly to POS URL) */}
            <a
              href={POS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Click poster to open Harsh Apex POS at pos.harshapex.com.lk"
              className="block relative rounded-xl overflow-hidden border border-white/15 hover:border-[#6DD5C4] transition-all duration-300 shadow-lg group/img"
            >
              <div className="relative aspect-[4/5] w-full bg-[#120F26]">
                <Image
                  src="/images/harsh-apex-mobile-pos-ad.jpg"
                  alt="Harsh Apex Mobile POS — කඩේ ගණන් දැන් ඔබේ අතේ! රු. 2,500/මාසයකට • දින 7ක් Free Trial"
                  fill
                  sizes="(max-width: 640px) 320px, 360px"
                  className="object-cover object-top group-hover/img:scale-[1.03] transition-transform duration-500"
                  priority
                />
                {/* Click hint overlay badge */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 group-hover/img:opacity-100 transition-opacity flex flex-col justify-end p-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6DD5C4] text-[#0D0B1A] font-bold text-[11px] font-mono uppercase tracking-wider w-fit shadow-md">
                    <span>Click to Open POS App</span>
                    <span>↗</span>
                  </span>
                </div>
              </div>
            </a>

            {/* Sinhala Copy & Details */}
            <div className="mt-3 text-center">
              <h4 className="text-sm font-bold text-white leading-snug font-display">
                කඩේ ගණන් දැන් ඔබේ අතේ!
              </h4>
              <p className="text-[11px] text-[#E7D8FF]/75 font-light mt-0.5">
                ඔබේ Phone එක දැන් POS එකක් • රු. 2,500/මාසයකට
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px]">
              <a
                href={POS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#6DD5C4] via-[#B8C0FF] to-[#E7D8FF] text-[#0D0B1A] font-bold text-center uppercase tracking-wider shadow-[0_0_15px_rgba(109,213,196,0.3)] hover:shadow-[0_0_25px_rgba(109,213,196,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-1"
              >
                <span>Open POS</span>
                <span>↗</span>
              </a>

              <a
                href={WA_PHONE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 text-[#25D366] font-bold text-center uppercase tracking-wider transition-all flex items-center justify-center gap-1"
              >
                <span>Trial WhatsApp</span>
                <span>💬</span>
              </a>
            </div>

            {/* Direct Link Attribution */}
            <div className="mt-2 text-center">
              <a
                href={POS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-mono text-[#6DD5C4]/80 hover:text-[#6DD5C4] hover:underline"
              >
                pos.harshapex.com.lk
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
