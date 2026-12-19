'use client';

import Image from 'next/image';

type Client = { name: string; logo?: string; url: string; dark?: boolean };

const clients: Client[] = [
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

function LogoTile({ c }: { c: Client }) {
  return (
    <a
      href={c.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={c.name}
      title={c.name}
      className={`group shrink-0 h-[72px] sm:h-20 min-w-[150px] px-5 sm:px-6 flex items-center justify-center rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(109,213,196,0.18)] ${
        c.logo
          ? c.dark
            ? 'bg-[#1c2333] border-white/10 hover:border-[#6DD5C4]/40'
            : 'bg-white border-white/60 hover:border-[#6DD5C4]'
          : 'bg-white/[0.04] border-[#B8C0FF]/15 hover:border-[#6DD5C4]/40'
      }`}
    >
      {c.logo ? (
        <Image
          src={c.logo}
          alt={`${c.name} logo`}
          width={220}
          height={64}
          className="h-11 sm:h-12 w-auto object-contain opacity-90 group-hover:opacity-100 transition-opacity"
        />
      ) : (
        <span className="text-sm sm:text-base font-semibold tracking-tight text-[#E7D8FF]/80 group-hover:text-white whitespace-nowrap font-display">
          {c.name}
        </span>
      )}
    </a>
  );
}

export default function TrustedBy() {
  return (
    <section id="trusted" className="py-16 sm:py-20 bg-transparent border-y border-[#B8C0FF]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 sm:mb-10 text-center">
        <p className="text-xs tracking-[0.4em] uppercase text-[#6DD5C4]/80">Trusted by real businesses</p>
        <p className="mt-2 text-sm text-[#E7D8FF]/50">Live client websites in Sri Lanka &amp; the UAE — tap a logo to visit</p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#0D0B1A] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#0D0B1A] to-transparent z-10 pointer-events-none" />
        <div className="flex gap-4 sm:gap-6 overflow-hidden py-2">
          {[0, 1].map((k) => (
            <div key={k} aria-hidden={k === 1} className="flex gap-4 sm:gap-6 shrink-0 animate-marquee hover:[animation-play-state:paused]">
              {clients.map((c) => (
                <LogoTile key={`${k}-${c.name}`} c={c} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
