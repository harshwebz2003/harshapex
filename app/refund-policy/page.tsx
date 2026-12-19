import type { Metadata } from 'next';
import ReturnPolicyPage, { metadata as base } from '../return-policy/page';

export const metadata: Metadata = { ...base, title: 'Refund Policy | Harsh Apex Digital Solutions', alternates: { canonical: '/refund-policy' } };

export default ReturnPolicyPage;
