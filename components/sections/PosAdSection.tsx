'use client';

import React from 'react';
import Image from 'next/image';

const POS_URL = 'https://pos.harshapex.com.lk';
const WA_PHONE_URL = 'https://wa.me/94770663154?text=' + encodeURIComponent('Hi Harsh Apex, I would like to start the 7-day free trial of Harsh Apex Mobile POS.');

export default function PosAdSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="relative rounded-3xl sm:rounded-[36px] bg-gradient-to-r from-[#1A1630]/95 via-[#120F26]/98 to-[#0D0B1A] border-2 border-[#6DD5C4]/40 p-6 sm:p-10 md:p-14 overflow-hidden backdrop-blur-2xl shadow-[0_0_60px_rgba(109,213,196,0.12)]">
        {/* Glow ambient effects */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6DD5C4]/12 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#B8C0FF]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          {/* Left Column: Authentic Promotional Poster (Clickable link to pos.harshapex.com.lk) */}
          <div className="lg:col-span-5 flex justify-center">
            <a
              href={POS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group block relative w-full max-w-[380px] sm:max-w-[420px] rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-[#6DD5C4]/50 shadow-[0_15px_45px_rgba(0,0,0,0.6),0_0_35px_rgba(109,213,196,0.3)] hover:shadow-[0_20px_60px_rgba(109,213,196,0.5)] transition-all duration-500 hover:scale-[1.02]"
              title="Click poster to launch Harsh Apex POS at pos.harshapex.com.lk"
            >
              <div className="relative aspect-[4/5] w-full bg-[#0D0B1A]">
                <Image
                  src="/images/harsh-apex-mobile-pos-ad.jpg"
                  alt="Harsh Apex Mobile POS — කඩේ ගණන් දැන් ඔබේ අතේ! රු. 2,500/මාසයකට • දින 7ක් Free Trial"
                  fill
                  sizes="(max-width: 640px) 380px, 420px"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  priority
                />
              </div>

              {/* Hover Overlay with Call-to-action */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-center">
                <span className="px-5 py-3 rounded-full bg-gradient-to-r from-[#6DD5C4] via-[#B8C0FF] to-[#E7D8FF] text-[#0D0B1A] font-bold text-xs uppercase tracking-wider font-mono shadow-[0_0_30px_rgba(109,213,196,0.6)]">
                  Launch POS App (pos.harshapex.com.lk) ↗
                </span>
              </div>
            </a>
          </div>

          {/* Right Column: Sinhala & English Ad Information */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
            {/* Ad Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#6DD5C4]/40 bg-[#6DD5C4]/10 text-[#6DD5C4] text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider mb-4 mx-auto lg:mx-0 w-fit">
              <span className="w-2 h-2 rounded-full bg-[#6DD5C4] animate-pulse" />
              <span>OFFICIAL SPONSORED PROMO • SRI LANKAN RETAIL</span>
            </div>

            {/* Sinhala Primary Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-3 font-display leading-tight">
              කඩේ ගණන් දැන් ඔබේ අතේ!
            </h2>

            {/* English Secondary Headline */}
            <p className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-[#6DD5C4] via-[#B8C0FF] to-[#E7D8FF] bg-clip-text text-transparent mb-4 font-display">
              HARSH APEX MOBILE POS — ඔබේ Phone එක දැන් POS එකක්
            </p>

            {/* Subtitle / Description */}
            <p className="text-sm sm:text-base text-[#E7D8FF]/80 leading-relaxed font-light mb-6 max-w-xl mx-auto lg:mx-0">
              සිල්ලර කඩ, Mini Marts සහ ඕනෑම වෙළඳසැලක බිල්පත් ගැසීම, භාණ්ඩ තොග (Stock) පාලනය, සහ දෛනික ලාභ පාඩු වාර්තා (Sales Reports) ඔබේ ස්මාර්ට් ජංගම දුරකථනයෙන්ම පහසුවෙන් සිදුකරගන්න.
            </p>

            {/* Feature Highlights Row */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mb-8 max-w-lg mx-auto lg:mx-0">
              <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 text-center">
                <span className="text-xl sm:text-2xl block mb-1">🧾</span>
                <span className="text-xs sm:text-sm font-bold text-white block">බිල්පත්</span>
                <span className="text-[10px] text-white/50 font-mono">Fast Billing</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 text-center">
                <span className="text-xl sm:text-2xl block mb-1">📦</span>
                <span className="text-xs sm:text-sm font-bold text-white block">Stock</span>
                <span className="text-[10px] text-white/50 font-mono">Real-Time</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 text-center">
                <span className="text-xl sm:text-2xl block mb-1">📊</span>
                <span className="text-xs sm:text-sm font-bold text-white block">Sales Reports</span>
                <span className="text-[10px] text-white/50 font-mono">Daily Profits</span>
              </div>
            </div>

            {/* Pricing Tag Bar */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-3 p-2 rounded-2xl bg-white/[0.03] border border-white/10 mb-8 w-fit mx-auto lg:mx-0">
              <span className="px-3.5 py-1.5 rounded-xl bg-[#6DD5C4]/20 text-[#6DD5C4] font-mono text-sm sm:text-base font-extrabold">
                රු. 2,500 / මාසයකට
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-[#B8C0FF]/20 text-[#B8C0FF] font-mono text-xs sm:text-sm font-bold">
                ⚡ දින 7ක් FREE TRIAL
              </span>
              <span className="px-3 py-1.5 text-white/60 font-mono text-xs hidden sm:inline">
                Android &amp; iPhone • Offline POS
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <a
                href={POS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#6DD5C4] via-[#B8C0FF] to-[#E7D8FF] text-[#0D0B1A] font-bold text-xs sm:text-sm uppercase tracking-wider font-mono shadow-[0_0_35px_rgba(109,213,196,0.4)] hover:shadow-[0_0_50px_rgba(109,213,196,0.65)] hover:scale-105 active:scale-95 transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Launch POS App (pos.harshapex.com.lk)</span>
                <span>↗</span>
              </a>

              <a
                href={WA_PHONE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/50 text-[#25D366] font-bold text-xs sm:text-sm uppercase tracking-wider font-mono transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>අදම Trial එක ඉල්ලන්න (077 066 3154)</span>
                <span>💬</span>
              </a>

              <a
                href="/pos"
                className="w-full sm:w-auto px-6 py-4 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-semibold text-xs sm:text-sm uppercase tracking-wider font-mono transition-all text-center"
              >
                View Details (/pos) →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
