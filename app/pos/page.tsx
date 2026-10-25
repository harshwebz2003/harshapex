import React from 'react';
import { Metadata } from 'next';
import PosClientView from './PosClientView';

export const metadata: Metadata = {
  title: 'Harsh Apex POS | Retail Billing Software Sri Lanka | Rs. 2,500/Month',
  description:
    'Simplify your retail billing with Harsh Apex POS. Modern POS software for Sri Lankan small businesses. Start your 7-day free trial.',
  keywords: [
    'Harsh Apex POS',
    'POS Software Sri Lanka',
    'Retail Billing Software Sri Lanka',
    'Point of Sale Sri Lanka',
    'Mobile POS system Sri Lanka',
    'Colombo POS system',
    'Mini Mart POS Sri Lanka',
    'Grocery POS Sri Lanka',
    'Thermal receipt printer POS',
    'Barcode billing software',
    'Cloud POS Rs 2500 month',
    'Sinhala POS software',
    'කඩේ POS සිස්ටම්',
    'POS machine price Sri Lanka',
    'retail stock management Sri Lanka',
    'pos.harshapex.com.lk',
  ],
  alternates: {
    canonical: 'https://harshapex.com.lk/pos',
  },
  openGraph: {
    title: 'Harsh Apex POS | Retail Billing Software Sri Lanka | Rs. 2,500/Month',
    description:
      'A modern POS experience built for Sri Lankan retail shops, mini marts and small businesses. 7-Day Free Trial. Fast billing, barcode scanning, thermal receipt printing, and real-time inventory.',
    url: 'https://harshapex.com.lk/pos',
    siteName: 'Harsh Apex Digital Solutions',
    images: [
      {
        url: 'https://harshapex.com.lk/images/harsh-apex-mobile-pos-ad.jpg',
        width: 1080,
        height: 1350,
        alt: 'Harsh Apex Mobile POS — කඩේ ගණන් දැන් ඔබේ අතේ! රු. 2,500/මාසයකට',
      },
    ],
    locale: 'en_US',
    alternateLocale: ['si_LK'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Harsh Apex POS | Retail Billing Software Sri Lanka | Rs. 2,500/Month',
    description:
      'Modern POS software for Sri Lankan retail shops and mini marts. Rs. 2,500/month with 7-Day Free Trial. Barcode scanning & thermal receipts.',
    images: ['https://harshapex.com.lk/images/harsh-apex-mobile-pos-ad.jpg'],
  },
  other: {
    'geo.region': 'LK-11, LK-31, LK-33',
    'geo.placename': 'Colombo, Western Province, Sri Lanka',
    'geo.position': '6.9271;79.8612',
    'ICBM': '6.9271, 79.8612',
    'DC.title': 'Harsh Apex POS - Retail Billing Software Sri Lanka',
    'DC.creator': 'Harsh Apex Digital Solutions',
    'DC.coverage': 'Sri Lanka, Colombo, Galle, Kandy, Matara, Islandwide',
  },
};

export default function PosPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://harshapex.com.lk',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'POS System',
            item: 'https://harshapex.com.lk/pos',
          },
        ],
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Harsh Apex POS',
        operatingSystem: 'Web Browser, Windows, macOS, Android, iOS',
        applicationCategory: 'BusinessApplication',
        description:
          'Modern cloud Point of Sale (POS) and retail billing software engineered for Sri Lankan retail shops, mini marts, and small businesses.',
        url: 'https://harshapex.com.lk/pos',
        author: {
          '@type': 'Organization',
          name: 'Harsh Apex Digital Solutions',
          url: 'https://harshapex.com.lk',
        },
        offers: {
          '@type': 'Offer',
          price: '2500',
          priceCurrency: 'LKR',
          priceValidUntil: '2028-12-31',
          availability: 'https://schema.org/InStock',
          eligibleDuration: {
            '@type': 'QuantitativeValue',
            value: 1,
            unitCode: 'MON',
          },
          seller: {
            '@type': 'Organization',
            name: 'Harsh Apex Digital Solutions',
          },
        },
        featureList: [
          'Fast Touch & Barcode Billing',
          'Inventory & Low Stock Alerts',
          'Daily Sales & Profit/Loss Reports',
          'Customer Management & CRM',
          'Thermal Receipt Printing (58mm/80mm)',
          'Multi-Device Mobile and PC Web Access',
          'WhatsApp Receipt Alerts',
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is Harsh Apex POS?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Harsh Apex POS is a modern, cloud-synchronized retail point of sale and billing platform built for Sri Lankan shops, mini marts, and small businesses. It handles fast barcode billing, inventory stock control, thermal receipt printing, daily sales reports, and customer records.',
            },
          },
          {
            '@type': 'Question',
            name: 'How much does it cost?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Harsh Apex POS costs Rs. 2,500 per month with no hidden maintenance fees. Every new business gets a 7-day free trial to test all features with zero upfront payment.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I use it on mobile?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Harsh Apex POS is fully responsive and accessible via any web browser on smartphones, tablets, iPads, laptops, and desktop computers without requiring special app store installations.',
            },
          },
          {
            '@type': 'Question',
            name: 'Does it support barcode scanning?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. It supports instant barcode scanning using standard USB and Bluetooth handheld barcode scanners, as well as fast manual SKU lookup and product search.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I print receipts?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Harsh Apex POS formats clean thermal receipts compatible with standard 58mm and 80mm ESC/POS thermal receipt printers via browser print, as well as full invoice formats.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is there a free trial?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes! We offer a full 7-day free trial with no credit card required. You get access to a private workspace to add products, test billing, and see how it works for your retail shop.',
            },
          },
          {
            '@type': 'Question',
            name: 'How do I get started?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Simply click "Start Free Trial" or message us on WhatsApp (+94 77 066 3154). We set up your store workspace within minutes so you can begin billing immediately.',
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PosClientView />
    </>
  );
}
