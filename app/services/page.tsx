import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '@/components/editorial/Chrome';
import Shell from '@/components/editorial/Shell';
import { landings } from '@/components/editorial/landing';
import { pageMeta } from '@/components/editorial/meta';

const SITE = 'https://www.harshapex.com.lk';
export const metadata: Metadata = pageMeta(
  'Web Design, POS & Software Services | Harsh Apex',
  'All Harsh Apex services: web design, online stores, POS and billing, ERP software, WhatsApp automation, hotel websites and branding in Sri Lanka and the UAE.',
  '/services',
);

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', '@id': `${SITE}/services#webpage`, url: `${SITE}/services`, name: 'Services', isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${SITE}/#organization` } },
    { '@type': 'ItemList', itemListElement: landings.map((l, i) => ({ '@type': 'ListItem', position: i + 1, name: l.label, url: `${SITE}/services/${l.slug}` })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/services` }] },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Shell>
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 pt-32 sm:pt-44 pb-24 sm:pb-36">
          <h1 className="ed-serif text-[13vw] sm:text-8xl lg:text-[7vw] leading-[0.92] tracking-[-0.035em]">Websites, POS and <em>business software</em></h1>
          <p className="ed-sans mt-8 max-w-2xl text-[18px] leading-relaxed text-[#3d3a36]">Harsh Apex is a design and software studio in Galle, Sri Lanka. Choose a service to see what is included, live examples and answers to common questions.</p>
          <ul className="mt-16 border-t border-[#161514]/15">
            {landings.map((l) => (
              <li key={l.slug} className="border-b border-[#161514]/15">
                <Link href={`/services/${l.slug}`} className="group grid lg:grid-cols-12 gap-3 lg:gap-10 py-8 items-baseline">
                  <h2 className="ed-serif text-3xl sm:text-5xl lg:col-span-6 group-hover:italic">{l.label}</h2>
                  <p className="ed-sans text-[#3d3a36] leading-relaxed lg:col-span-5">{l.description}</p>
                  <span className="hidden lg:block justify-self-end"><Arrow /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Shell>
    </>
  );
}
