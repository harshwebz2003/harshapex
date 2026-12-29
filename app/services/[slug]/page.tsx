import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Arrow } from '@/components/editorial/Chrome';
import Shell from '@/components/editorial/Shell';
import { products, wa, work } from '@/components/editorial/data';
import { landingBySlug, landings } from '@/components/editorial/landing';
import { pageMeta } from '@/components/editorial/meta';
import { landingJsonLd } from '@/components/editorial/schema';
import WhatsAppButton from '@/components/sections/WhatsAppButton';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => landings.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = landingBySlug((await params).slug);
  return l ? pageMeta(l.title, l.description, `/services/${l.slug}`) : {};
}

const wrap = 'mx-auto max-w-[1440px] px-5 sm:px-10';
const h2 = 'ed-serif text-4xl sm:text-6xl leading-[0.98] tracking-[-0.025em]';

export default async function LandingPage({ params }: Props) {
  const l = landingBySlug((await params).slug);
  if (!l) notFound();
  const shown = l.work.map((u) => work.find((w) => w.url === u)).filter((w) => !!w);
  const product = products.find((p) => p.t === l.product);
  const related = l.related.map(landingBySlug).filter((r) => !!r);
  const ask = wa(`Hello Harsh Apex, I'm interested in ${l.ask}.`);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd(l)) }} />
      <Shell>
        <div className={`${wrap} pt-28 sm:pt-40`}>
          <nav aria-label="Breadcrumb" className="ed-sans text-[13px] text-[#6b665f]">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="ed-link">Home</Link></li><li aria-hidden>/</li>
              <li><Link href="/services" className="ed-link">Services</Link></li><li aria-hidden>/</li>
              <li aria-current="page">{l.label}</li>
            </ol>
          </nav>
          <h1 className="ed-serif mt-6 text-[13vw] sm:text-8xl lg:text-[7vw] leading-[0.92] tracking-[-0.035em] max-w-6xl">{l.h1[0]} <em>{l.h1[1]}</em></h1>
          <div className="mt-10 sm:mt-14 grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="ed-sans text-[18px] leading-relaxed text-[#3d3a36]">{l.answer}</p>
              <a href={ask} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#161514] text-[#EFECE6] px-7 py-4 ed-sans text-[15px] hover:bg-[#3a3734] transition-colors">Get a free quote on WhatsApp <Arrow /></a>
            </div>
            <div className="lg:col-span-7 relative aspect-[4/3] overflow-hidden rounded-[4px] bg-[#d9d4cb]">
              <Image src={l.img} alt={l.alt} fill priority sizes="(max-width:1024px) 100vw, 58vw" className="object-cover object-top" />
            </div>
          </div>
        </div>

        <section className={`${wrap} pt-24 sm:pt-36`} aria-labelledby="includes">
          <h2 id="includes" className={h2}>What is included</h2>
          <dl className="mt-10 grid sm:grid-cols-2 gap-x-12 ed-sans">
            {l.includes.map(([t, d]) => (
              <div key={t} className="border-t border-[#161514]/15 py-6">
                <dt className="text-[18px] font-medium">{t}</dt>
                <dd className="mt-2 text-[#3d3a36] leading-relaxed">{d}</dd>
              </div>
            ))}
          </dl>
        </section>

        {l.sections.map((s) => (
          <section key={s.h} className={`${wrap} pt-20 sm:pt-28 grid lg:grid-cols-12 gap-6 lg:gap-10`}>
            <h2 className={`${h2} lg:col-span-5`}>{s.h}</h2>
            <div className="lg:col-span-6 lg:col-start-7 ed-sans text-[17px] leading-relaxed text-[#3d3a36] space-y-5">{s.p.map((p) => <p key={p}>{p}</p>)}</div>
          </section>
        ))}

        {l.table && (
          <div className={`${wrap} pt-16`}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] ed-sans text-left text-[15px]">
                <caption className="text-left text-[#6b665f] pb-4">{l.table.caption}</caption>
                <thead><tr className="border-b border-[#161514]">{l.table.head.map((h, i) => (i ? <th key={h} scope="col" className="py-3 pr-6 font-medium">{h}</th> : <td key="corner" />))}</tr></thead>
                <tbody>{l.table.rows.map(([k, ...v]) => <tr key={k} className="border-b border-[#161514]/15"><th scope="row" className="py-4 pr-6 font-medium">{k}</th>{v.map((c, i) => <td key={i} className="py-4 pr-6 text-[#3d3a36]">{c}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </div>
        )}

        {product && (
          <section className={`${wrap} pt-20 sm:pt-28`} aria-labelledby="product">
            <div className="rounded-[6px] bg-[#D9D3C7] grid lg:grid-cols-2 gap-8 p-5 sm:p-10 items-center">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px]"><Image src={product.img} alt={product.alt ?? product.t} fill loading="lazy" sizes="(max-width:1024px) 100vw, 45vw" className="object-cover" /></div>
              <div>
                <h2 id="product" className={h2}>{product.t}</h2>
                <p className="ed-sans mt-5 text-[17px] leading-relaxed text-[#3d3a36]">{product.s}</p>
                <div className="mt-7 flex flex-wrap gap-3 ed-sans text-[14px]">
                  {product.site && <a href={product.site} className="rounded-full bg-[#161514] text-[#EFECE6] px-5 py-3">{product.t} website</a>}
                  {product.live && <a href={product.live} className="rounded-full border border-[#161514]/25 px-5 py-3">Try the live demo</a>}
                </div>
              </div>
            </div>
          </section>
        )}

        <section className={`${wrap} pt-24 sm:pt-36`} aria-labelledby="examples">
          <h2 id="examples" className={h2}>Live websites we built</h2>
          <ul className="mt-10 grid sm:grid-cols-3 gap-6">
            {shown.map((w) => (
              <li key={w.url}>
                <a href={w.url} target="_blank" rel="noopener noreferrer" className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-[#d9d4cb]"><Image src={w.img} alt={`${w.name} website by Harsh Apex`} fill loading="lazy" sizes="(max-width:640px) 100vw, 33vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" /></div>
                  <h3 className="ed-serif text-3xl mt-4">{w.name}</h3>
                  <p className="ed-sans text-[14px] text-[#6b665f] mt-1">{w.type}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${wrap} pt-24 sm:pt-36 grid lg:grid-cols-12 gap-10`} aria-labelledby="faq">
          <h2 id="faq" className={`${h2} lg:col-span-4`}>Common questions</h2>
          <div className="lg:col-span-7 lg:col-start-6">
            {l.faqs.map((f) => (
              <div key={f.q} className="border-t border-[#161514]/15 py-7">
                <h3 className="ed-serif text-2xl sm:text-3xl">{f.q}</h3>
                <p className="ed-sans mt-3 text-[#3d3a36] leading-relaxed max-w-2xl">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={`${wrap} py-24 sm:py-36`} aria-labelledby="related">
          <h2 id="related" className={h2}>Related services</h2>
          <ul className="mt-8 border-t border-[#161514]/15">
            {related.map((r) => <li key={r.slug} className="border-b border-[#161514]/15"><Link href={`/services/${r.slug}`} className="flex justify-between items-center py-5 ed-serif text-2xl sm:text-3xl hover:italic">{r.label} <Arrow /></Link></li>)}
          </ul>
        </section>
      </Shell>
      <WhatsAppButton />
    </>
  );
}
