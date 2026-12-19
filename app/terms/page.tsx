import type { Metadata } from 'next';
import TermsPage, { metadata as base } from '../terms-and-conditions/page';

// Duplicate of /terms-and-conditions: point search engines at the main URL.
export const metadata: Metadata = { ...base, alternates: { canonical: '/terms-and-conditions' }, robots: { index: false, follow: true } };

export default TermsPage;
