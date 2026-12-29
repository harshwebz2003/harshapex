import type { Landing } from './landing';
import { serviceHref } from './links';
import { faqs, products, services, work, EMAIL } from './data';

const SITE = 'https://www.harshapex.com.lk';
const OG = `${SITE}/media/social/01-og-harsh-apex.png`;
const TITLE = 'Web Design, POS & ERP Software in Galle, Sri Lanka | Harsh Apex';
const DESC =
  'Harsh Apex builds websites, online stores, POS and billing systems, ERP software and WhatsApp automation for businesses in Sri Lanka and the UAE. Free quote.';
const ORG_ID = `${SITE}/#organization`;
export const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['ProfessionalService', 'LocalBusiness'],
      '@id': ORG_ID,
      name: 'Harsh Apex Digital Solutions',
      alternateName: 'Harsh Apex',
      url: SITE,
      logo: `${SITE}/logo.png`,
      image: OG,
      description: DESC,
      email: EMAIL,
      telephone: '+94770663154',
      priceRange: 'Contact for prices',
      address: { '@type': 'PostalAddress', addressLocality: 'Galle', addressRegion: 'Southern Province', addressCountry: 'LK' },
      geo: { '@type': 'GeoCoordinates', latitude: 6.0329, longitude: 80.2168 },
      areaServed: [
        { '@type': 'Country', name: 'Sri Lanka' },
        { '@type': 'Country', name: 'United Arab Emirates' },
      ],
      founder: { '@id': `${SITE}/#founder` },
      contactPoint: {
        '@type': 'ContactPoint', contactType: 'sales', telephone: '+94770663154', email: EMAIL,
        availableLanguage: ['English', 'Sinhala'], areaServed: ['LK', 'AE'],
      },
      sameAs: ['https://www.fiverr.com/harshwebz'],
      knowsAbout: ['Web design', 'E-commerce development', 'Next.js', 'POS systems', 'ERP software', 'AI chatbots', 'WhatsApp automation', 'Branding', 'SEO'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Digital services',
        itemListElement: [
          ...services.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.t, description: s.d, url: `${SITE}${serviceHref[s.id]}`, serviceType: s.t, provider: { '@id': ORG_ID }, areaServed: ['LK', 'AE'] },
          })),
          ...products.map((p) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'SoftwareApplication', name: p.t, description: p.s, applicationCategory: 'BusinessApplication', operatingSystem: p.os ?? 'Web, Windows, Android, iOS', ...(p.site ? { url: p.site } : {}) },
          })),
        ],
      },
    },
    {
      '@type': 'Person',
      '@id': `${SITE}/#founder`,
      name: 'Chamilka Harshan',
      jobTitle: 'Founder, designer & developer',
      image: `${SITE}/images/owner.jpg`,
      worksFor: { '@id': ORG_ID },
      sameAs: ['https://www.fiverr.com/harshwebz'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: SITE,
      name: 'Harsh Apex Digital Solutions',
      inLanguage: 'en',
      publisher: { '@id': ORG_ID },
    },
  ],
};

export const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE}/#webpage`,
      url: SITE,
      name: TITLE,
      description: DESC,
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': ORG_ID },
      primaryImageOfPage: { '@type': 'ImageObject', url: OG, width: 1200, height: 630 },
      inLanguage: 'en',
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE}/#portfolio`,
      name: 'Client websites built by Harsh Apex',
      itemListElement: work.map((w, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'WebSite', name: w.name, url: w.url, description: w.type, creator: { '@id': ORG_ID } },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE}/#faq`,
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

export const landingJsonLd = (l: Landing) => {
  const url = `${SITE}/services/${l.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: l.title, description: l.description, inLanguage: 'en', isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${url}#service` }, breadcrumb: { '@id': `${url}#breadcrumb` }, primaryImageOfPage: `${SITE}${l.img}` },
      { '@type': 'Service', '@id': `${url}#service`, name: l.label, serviceType: l.serviceType, description: l.answer, url, image: `${SITE}${l.img}`, provider: { '@id': ORG_ID }, areaServed: l.area.map((name) => ({ '@type': 'Place', name })) },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [['Home', SITE], ['Services', `${SITE}/services`], [l.label, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
      },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: l.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
};
