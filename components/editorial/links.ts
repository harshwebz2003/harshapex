/** Homepage service id → its detail page */
export const serviceHref: Record<string, string> = {
  ecommerce: '/services/ecommerce-website-sri-lanka', pos: '/services/pos-system-sri-lanka', erp: '/services/erp-software-sri-lanka',
  ai: '/services/whatsapp-automation-sri-lanka', brand: '/services/logo-design-sri-lanka',
};
/** Service pages for menus and footer (kept apart from landing.ts so its text stays out of the browser bundle) */
export const landingLinks: [string, string][] = [
  ['Web design in Sri Lanka', '/services/web-design-sri-lanka'],
  ['Web design in Galle', '/services/web-design-galle'],
  ['E-commerce websites', '/services/ecommerce-website-sri-lanka'],
  ['POS systems', '/services/pos-system-sri-lanka'],
  ['ERP software', '/services/erp-software-sri-lanka'],
  ['WhatsApp & AI automation', '/services/whatsapp-automation-sri-lanka'],
  ['Hotel & villa websites', '/services/hotel-website-design-sri-lanka'],
  ['Web design for the UAE', '/services/web-design-uae'],
  ['Logo & branding', '/services/logo-design-sri-lanka'],
];
