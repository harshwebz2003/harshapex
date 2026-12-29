import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '@/components/editorial/Chrome';
import Shell from '@/components/editorial/Shell';
import { PHONE, wa } from '@/components/editorial/data';
import { pageMeta } from '@/components/editorial/meta';
import WhatsAppButton from '@/components/sections/WhatsAppButton';

const SITE = 'https://www.harshapex.com.lk';
const TITLE = 'වෙබ් අඩවි සහ POS පද්ධති නිර්මාණය, ගාල්ල | Harsh Apex';
const DESC = 'ශ්‍රී ලංකාවේ ව්‍යාපාර සඳහා වෙබ් අඩවි, ඔන්ලයින් ෂොප්, සිංහල බිල් සහිත POS, ERP සහ WhatsApp ස්වයංක්‍රීයකරණය. නොමිලේ මිල ගණන් විමසන්න.';

const base = pageMeta(TITLE, DESC, '/si');
export const metadata: Metadata = {
  ...base,
  alternates: { canonical: '/si', languages: { 'en-LK': '/', 'si-LK': '/si', 'x-default': '/' } },
  openGraph: { ...base.openGraph, locale: 'si_LK' },
};

const services: [string, string, string][] = [
  ['ව්‍යාපාරික වෙබ් අඩවි', 'දුරකථනයෙන් පහසුවෙන් බලන්න පුළුවන්, WhatsApp සහ Google Maps සම්බන්ධ කළ වෙබ් අඩවි.', '/services/web-design-sri-lanka'],
  ['ඔන්ලයින් ෂොප්', 'භාණ්ඩ ලැයිස්තුව, කාඩ් ගෙවීම්, WhatsApp ඇණවුම් සහ ඔබටම පාලනය කළ හැකි admin panel එකක්.', '/services/ecommerce-website-sri-lanka'],
  ['POS සහ බිල් කිරීමේ පද්ධති', 'බාර්කෝඩ්, තොග පාලනය, ණය ගිණුම් සහ සිංහල හෝ ඉංග්‍රීසි බිල්පත්. අන්තර්ජාලය නැතිවත් වැඩ කරන TILLVORA POS ද ඇත.', '/services/pos-system-sri-lanka'],
  ['ERP මෘදුකාංග', 'තොග, මිලදී ගැනීම්, සේවකයන්, වැටුප් සහ ලාභ අලාභ වාර්තා එකම තැනකින්.', '/services/erp-software-sri-lanka'],
  ['WhatsApp සහ AI ස්වයංක්‍රීයකරණය', 'පාරිභෝගිකයන් නිතර අහන ප්‍රශ්නවලට ස්වයංක්‍රීය පිළිතුරු, ඇණවුම් සහ ගෙවීම් දැනුම්දීම්.', '/services/whatsapp-automation-sri-lanka'],
  ['හෝටල් සහ විලා වෙබ් අඩවි', 'කාමර, ඡායාරූප සහ සෘජු වෙන්කිරීම් විමසීම් සහිත සංචාරක වෙබ් අඩවි.', '/services/hotel-website-design-sri-lanka'],
];

const faqs = [
  { q: 'වෙබ් අඩවියක් හදන්න කීයක් යනවාද?', a: 'පිටු ගණන, ඔන්ලයින් විකුණනවාද, වෙන්කිරීම් හෝ admin panel අවශ්‍යද යන දේ අනුව මිල වෙනස් වේ. WhatsApp හරහා කෙටි කතාබහකින් පසු නොමිලේ මිල ගණන් ලබා දෙනවා.' },
  { q: 'වෙබ් අඩවියක් හදන්න කොච්චර කල් යනවාද?', a: 'බොහෝ ව්‍යාපාරික වෙබ් අඩවි සති 1ත් 3ත් අතර කාලයකින් සූදානම් කරනවා. POS සහ ERP සඳහා කාලය අවශ්‍ය පහසුකම් අනුව වෙනස් වේ.' },
  { q: 'අන්තර්ජාලය නැතිව වැඩ කරන POS එකක් තියෙනවාද?', a: 'ඔව්. TILLVORA POS, Windows 10 සහ 11 පරිගණකවල අන්තර්ජාලය නැතිව වැඩ කරනවා. සිංහල සහ ඉංග්‍රීසි බිල්පත් මුද්‍රණය කළ හැකියි.' },
  { q: 'Harsh Apex තියෙන්නේ කොහෙද?', a: `අපි ගාල්ලේ. ශ්‍රී ලංකාව පුරා සහ එක්සත් අරාබි එමීර් රාජ්‍යයේ පාරිභෝගිකයන් සමඟ වැඩ කරනවා. WhatsApp: ${PHONE}` },
  { q: 'වෙබ් අඩවිය මටම update කරන්න පුළුවන්ද?', a: 'ඔව්. Admin panel එකකින් කේත ලිවීමක් නැතිව භාණ්ඩ, ඡායාරූප සහ විස්තර වෙනස් කළ හැකියි.' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': `${SITE}/si#webpage`, url: `${SITE}/si`, name: TITLE, description: DESC, inLanguage: 'si', isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${SITE}/#organization` } },
    { '@type': 'FAQPage', inLanguage: 'si', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ],
};

const h2 = 'text-3xl sm:text-5xl font-semibold leading-[1.3]';

export default function SinhalaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Shell lang="si">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 pt-32 sm:pt-44 pb-24 sm:pb-36">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.3] max-w-5xl">ඔබේ ව්‍යාපාරයට වෙබ් අඩවි සහ POS පද්ධති</h1>
          <p className="mt-8 max-w-2xl text-[18px] leading-[1.8] text-[#3d3a36]">Harsh Apex Digital Solutions ගාල්ලේ පිහිටි වෙබ් අඩවි සහ මෘදුකාංග නිර්මාණ ආයතනයක්. අපි ශ්‍රී ලංකාවේ ව්‍යාපාර සඳහා වෙබ් අඩවි, ඔන්ලයින් ෂොප්, POS, ERP සහ WhatsApp ස්වයංක්‍රීයකරණය නිර්මාණය කරනවා. ඔබ කතා කරන්නේ සෘජුවම නිර්මාණකරු සමඟයි.</p>
          <a href={wa('ආයුබෝවන් Harsh Apex, මට මිල ගණන් දැනගන්න අවශ්‍යයි.')} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#161514] text-[#EFECE6] px-7 py-4 text-[15px]">WhatsApp කරන්න <Arrow /></a>

          <section className="mt-24" aria-labelledby="si-services">
            <h2 id="si-services" className={h2}>අපේ සේවා</h2>
            <ul className="mt-8 border-t border-[#161514]/15">
              {services.map(([t, d, h]) => (
                <li key={h} className="border-b border-[#161514]/15">
                  <Link href={h} className="grid lg:grid-cols-12 gap-3 lg:gap-10 py-7"><h3 className="lg:col-span-5 text-xl sm:text-2xl font-medium leading-[1.5]">{t}</h3><p className="lg:col-span-7 leading-[1.8] text-[#3d3a36]">{d}</p></Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-24" aria-labelledby="si-faq">
            <h2 id="si-faq" className={h2}>නිතර අහන ප්‍රශ්න</h2>
            <div className="mt-8 max-w-4xl">
              {faqs.map((f) => <div key={f.q} className="border-t border-[#161514]/15 py-7"><h3 className="text-xl sm:text-2xl font-medium leading-[1.5]">{f.q}</h3><p className="mt-3 leading-[1.8] text-[#3d3a36]">{f.a}</p></div>)}
            </div>
          </section>
        </div>
      </Shell>
      <WhatsAppButton />
    </>
  );
}
