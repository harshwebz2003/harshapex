'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/sections/Footer';
import WhatsAppButton from '@/components/sections/WhatsAppButton';

// Pre-filled WhatsApp URLs
const WA_PHONE = '94770663154';
const WA_TRIAL = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent('Hi Harsh Apex, I would like to start the 7-day free trial of Harsh Apex POS.')}`;
const WA_SUB = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent('Hi Harsh Apex, I would like to subscribe to Harsh Apex POS for Rs. 2,500 per month.')}`;
const WA_SUPPORT = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent('Hi Harsh Apex, I need more information about Harsh Apex POS.')}`;
const DEMO_URL = 'https://saas.harshapex.com.lk/login';

// Verified Mockup Products for interactive Cashier Preview
interface MockProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  barcode: string;
}

const mockProducts: MockProduct[] = [
  { id: '1', name: 'Munchee Super Cream Cracker 490g', category: 'Snacks', price: 420, stock: 48, barcode: '479202400121' },
  { id: '2', name: 'Highland Fresh Milk 1L', category: 'Beverages', price: 520, stock: 24, barcode: '479203500214' },
  { id: '3', name: 'Dilmah Ceylon Tea 100 Bags', category: 'Beverages', price: 850, stock: 15, barcode: '479101100342' },
  { id: '4', name: 'Anchor Salted Butter 227g', category: 'Groceries', price: 1150, stock: 12, barcode: '941400000512' },
  { id: '5', name: 'Sunlight Care Soap 100g', category: 'Personal', price: 180, stock: 65, barcode: '479100200891' },
  { id: '6', name: 'MD Mixed Fruit Jam 500g', category: 'Groceries', price: 680, stock: 30, barcode: '479100800623' },
];

const featuresList = [
  {
    icon: (
      <svg className="w-6 h-6 text-[#6DD5C4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Fast Billing & Instant Checkout',
    desc: 'Lightning-fast item lookup, quantity adjustments, and support for Cash, Card, and Bank Transfer tenders with zero checkout delays.',
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#B8C0FF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    title: 'Product & Inventory Management',
    desc: 'Keep accurate track of SKUs, barcodes, cost vs. selling prices, and receive real-time low-stock alerts before items run out.',
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#34D399]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Daily Sales & Profit Reports',
    desc: 'Understand your real profit with automated P&L calculations: Gross Sales minus Cost of Goods minus Expenses equals Net Profit.',
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#FFA35C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Customer Management & CRM',
    desc: 'Build customer loyalty with categorized tiers (VIP, Regular, New Lead), purchase history tracking, and contact directories.',
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#6DD5C4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Mobile & Tablet Friendly POS',
    desc: 'Run your billing counter from an iPad, Android tablet, smartphone, laptop, or desktop PC through any modern web browser.',
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#B8C0FF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
    title: 'Real-Time Business Dashboard',
    desc: 'Monitor today’s gross revenue, transaction counts, shift cash balances, and low-inventory warnings at a single glance.',
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#34D399]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
      </svg>
    ),
    title: 'Thermal Receipts & Invoices',
    desc: 'Print professional 58mm and 80mm thermal receipts directly to standard USB/Bluetooth receipt printers or generate full invoices.',
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#FFA35C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
      </svg>
    ),
    title: 'Barcode Scanner Ready',
    desc: 'Plug in any standard USB or Bluetooth handheld barcode scanner to immediately scan items into the cart without touching the keyboard.',
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#6DD5C4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    title: 'Secure Cloud Database Sync',
    desc: 'Powered by enterprise PostgreSQL with strict Row-Level Security, keeping your shop records safely backed up and isolated.',
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#25D366]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    title: 'WhatsApp Receipt Dispatch',
    desc: 'Save paper by triggering clean digital receipts and purchase confirmations directly to your customer’s WhatsApp phone number.',
  },
];

const howItWorksSteps = [
  {
    step: '01',
    title: 'Start your free trial',
    desc: 'Contact us on WhatsApp. We configure your private store workspace and provide instant login credentials with zero upfront payment.',
  },
  {
    step: '02',
    title: 'Set up your store & products',
    desc: 'Add your retail items, barcode numbers, cost prices, and selling prices easily via the intuitive product manager.',
  },
  {
    step: '03',
    title: 'Start billing and managing sales',
    desc: 'Ring up sales using barcode scanning or touch selection, collect cash or cards, and print clean thermal receipts immediately.',
  },
  {
    step: '04',
    title: 'Subscribe after trial',
    desc: 'Continue using uninterrupted for just Rs. 2,500 / month. No auto-deduction; pay securely via direct bank transfer or online.',
  },
];

const faqItems = [
  {
    q: 'What is Harsh Apex POS?',
    a: 'Harsh Apex POS is a modern, web-based retail point of sale and inventory management software built specifically for Sri Lankan retail shops, mini marts, and small businesses. It streamlines fast billing, barcode scanning, thermal receipt printing, daily sales reports, and customer CRM.',
  },
  {
    q: 'How much does it cost?',
    a: 'Harsh Apex POS costs exactly Rs. 2,500 per month. There are no hidden setup fees or forced annual lock-in contracts. You also receive a 7-day free trial to experience the full software before paying.',
  },
  {
    q: 'Can I use it on mobile?',
    a: 'Yes! Harsh Apex POS is engineered as a responsive web app. You can access it on any smartphone, iPad, Android tablet, laptop, or desktop PC using Google Chrome, Safari, or Microsoft Edge without downloading heavy desktop software.',
  },
  {
    q: 'Does it support barcode scanning?',
    a: 'Yes. It supports standard USB and Bluetooth handheld barcode scanners (plug-and-play), as well as manual SKU code searches and fast name lookups.',
  },
  {
    q: 'Can I print receipts?',
    a: 'Yes. The system formats receipts for 58mm and 80mm standard ESC/POS thermal receipt printers. When you complete a sale, you can print instantly or dispatch an electronic receipt to the customer’s WhatsApp.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes, every business gets a full 7-day free trial. You can test adding products, issuing receipts, and reviewing sales reports with zero credit card required.',
  },
  {
    q: 'How do I get started?',
    a: 'Getting started takes just 5 minutes. Click "Start Free Trial" or message us on WhatsApp (+94 77 066 3154). Our team will set up your store workspace and provide onboarding guidance immediately.',
  },
];

export default function PosClientView() {
  // Mock Cashier Cart State
  const [cart, setCart] = useState<{ id: string; name: string; price: number; qty: number }[]>([
    { id: '1', name: 'Munchee Super Cream Cracker 490g', price: 420, qty: 2 },
    { id: '2', name: 'Highland Fresh Milk 1L', price: 520, qty: 1 },
    { id: '3', name: 'Dilmah Ceylon Tea 100 Bags', price: 850, qty: 1 },
  ]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [tenderMethod, setTenderMethod] = useState<'CASH' | 'CARD' | 'BANK'>('CASH');

  const addToCart = (product: MockProduct) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.qty + delta;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as typeof prev
    );
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const filteredProducts =
    activeCategory === 'All'
      ? mockProducts
      : mockProducts.filter((p) => p.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="min-h-screen bg-[#0D0B1A] text-white selection:bg-[#6DD5C4]/30 selection:text-white relative overflow-x-hidden font-body">
      {/* Background Ambience */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-gradient-to-b from-[#6DD5C4]/12 via-[#B8C0FF]/6 to-transparent blur-[140px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-0 w-[550px] h-[550px] bg-[#6DD5C4]/8 blur-[180px] pointer-events-none -z-10" />

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/8 bg-[#0D0B1A]/85 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/logo.png"
              alt="Harsh Apex Logo"
              width={110}
              height={36}
              className="object-contain"
              priority
            />
          </Link>

          {/* Quick Nav Anchor Links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-mono tracking-wider uppercase text-[#E7D8FF]/70">
            <a href="#features" className="hover:text-[#6DD5C4] transition-colors">
              Features
            </a>
            <a href="#preview" className="hover:text-[#6DD5C4] transition-colors">
              Live Mockup
            </a>
            <a href="#how-it-works" className="hover:text-[#6DD5C4] transition-colors">
              How It Works
            </a>
            <a href="#pricing" className="hover:text-[#6DD5C4] transition-colors">
              Pricing
            </a>
            <a href="#faq" className="hover:text-[#6DD5C4] transition-colors">
              FAQ
            </a>
            <Link href="/" className="text-white/50 hover:text-white transition-colors">
              ← Main Site
            </Link>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            <a
              href={WA_TRIAL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#6DD5C4] via-[#B8C0FF] to-[#E7D8FF] text-[#0D0B1A] font-semibold text-xs font-mono uppercase tracking-wider shadow-[0_0_20px_rgba(109,213,196,0.35)] hover:shadow-[0_0_30px_rgba(109,213,196,0.55)] hover:scale-105 active:scale-95 transition-all"
            >
              Start Free Trial ↗
            </a>
          </div>
        </div>
      </header>

      {/* ========================================================== */}
      {/* 2. HERO SECTION */}
      {/* ========================================================== */}
      <section className="pt-12 sm:pt-20 pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#6DD5C4]/35 bg-[#6DD5C4]/10 mb-6 shadow-[0_0_20px_rgba(109,213,196,0.15)]">
            <span className="w-2 h-2 rounded-full bg-[#6DD5C4] animate-pulse" />
            <span className="text-[11px] sm:text-xs tracking-[0.25em] text-[#6DD5C4] font-mono font-bold uppercase">
              HARSH APEX POS
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight text-white mb-6 leading-[1.08]">
            Smart Billing.{' '}
            <span className="bg-gradient-to-r from-[#6DD5C4] via-[#B8C0FF] to-[#E7D8FF] bg-clip-text text-transparent">
              Simple Business.
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg md:text-xl text-[#E7D8FF]/80 max-w-2xl mx-auto leading-relaxed font-light mb-8">
            A modern POS experience built for Sri Lankan retail shops, mini marts and small businesses.
          </p>

          {/* Pricing & Offer Badges Bar */}
          <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-2 rounded-2xl bg-white/[0.03] border border-white/10 mb-8 backdrop-blur-md">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#6DD5C4]/15 border border-[#6DD5C4]/30 text-[#6DD5C4] font-mono text-xs sm:text-sm font-bold">
              <span>💳</span> Rs. 2,500 / month
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#B8C0FF]/15 border border-[#B8C0FF]/30 text-[#B8C0FF] font-mono text-xs sm:text-sm font-bold">
              <span>⚡</span> 7-Day Free Trial
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/[0.05] text-[#E7D8FF]/70 font-mono text-xs">
              <span>🔒</span> Zero Commitment
            </div>
          </div>

          {/* 3 Main Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={WA_TRIAL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#6DD5C4] via-[#B8C0FF] to-[#E7D8FF] text-[#0D0B1A] font-bold text-xs sm:text-sm uppercase tracking-wider font-mono shadow-[0_0_30px_rgba(109,213,196,0.35)] hover:shadow-[0_0_45px_rgba(109,213,196,0.6)] hover:scale-105 active:scale-95 transition-all text-center"
            >
              Start Free Trial ↗
            </a>
            <a
              href="#features"
              className="w-full sm:w-auto px-7 py-4 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-[#6DD5C4]/40 text-white font-semibold text-xs sm:text-sm uppercase tracking-wider font-mono transition-all text-center"
            >
              Explore Features ↓
            </a>
            <a
              href={WA_SUPPORT}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-4 rounded-full bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-[#25D366] font-semibold text-xs sm:text-sm uppercase tracking-wider font-mono transition-all text-center flex items-center justify-center gap-2"
            >
              <span>WhatsApp Us</span>
              <span>💬</span>
            </a>
          </div>
        </div>

        {/* ========================================================== */}
        {/* INTERACTIVE POS DASHBOARD & SMARTPHONE PREVIEW */}
        {/* ========================================================== */}
        <div id="preview" className="relative mt-8 sm:mt-12 scroll-mt-28">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#6DD5C4]/20 via-[#B8C0FF]/15 to-[#6DD5C4]/20 rounded-3xl blur-2xl opacity-60 pointer-events-none" />

          {/* Desktop Cashier Counter UI Mockup */}
          <div className="relative rounded-2xl sm:rounded-3xl border border-[#6DD5C4]/30 bg-[#120F26]/95 backdrop-blur-2xl shadow-2xl overflow-hidden">
            {/* Top Window Bar */}
            <div className="px-4 sm:px-6 py-3 border-b border-white/10 bg-white/[0.02] flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#FF5F56]/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E]/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-[#27C93F]/80 inline-block" />
                <span className="ml-3 text-white/70 font-semibold hidden sm:inline">
                  Harsh Apex POS — Apex Mart Counter 01
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#34D399]/15 text-[#34D399] border border-[#34D399]/30 text-[10px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
                  Cloud Online
                </span>
                <span className="text-white/40 hidden md:inline">Cashier: Nalinda</span>
              </div>
            </div>

            {/* Main Billing Workspace (Grid Layout) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
              {/* Left & Center: Catalog Search & Product Cards (7 Cols) */}
              <div className="lg:col-span-7 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between">
                <div>
                  {/* Search Bar / Barcode Input */}
                  <div className="relative mb-4">
                    <input
                      type="text"
                      readOnly
                      placeholder="🔍 Scan barcode with handheld scanner or search SKU / Item..."
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-xs sm:text-sm text-white placeholder-white/40 font-mono focus:outline-none"
                    />
                    <span className="absolute right-3 top-3 text-[10px] font-mono text-[#6DD5C4] px-2 py-0.5 rounded bg-[#6DD5C4]/10 border border-[#6DD5C4]/30 hidden sm:inline">
                      BARCODE READY
                    </span>
                  </div>

                  {/* Category Pills */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4 scrollbar-none">
                    {['All', 'Beverages', 'Snacks', 'Groceries', 'Personal'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all shrink-0 cursor-pointer ${
                          activeCategory === cat
                            ? 'bg-[#6DD5C4] text-[#0D0B1A] font-bold shadow-[0_0_15px_rgba(109,213,196,0.3)]'
                            : 'bg-white/[0.04] text-white/70 hover:bg-white/[0.08] hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {/* Products Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {filteredProducts.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => addToCart(p)}
                        className="p-3 sm:p-3.5 rounded-xl bg-white/[0.03] hover:bg-[#6DD5C4]/10 border border-white/10 hover:border-[#6DD5C4]/50 transition-all text-left group cursor-pointer flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between text-[10px] font-mono text-[#B8C0FF]/70 mb-1">
                            <span>#{p.barcode.slice(-4)}</span>
                            <span className="text-[#34D399] font-medium">Stock: {p.stock}</span>
                          </div>
                          <h4 className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#6DD5C4] transition-colors line-clamp-2 leading-tight">
                            {p.name}
                          </h4>
                        </div>
                        <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between">
                          <span className="font-mono text-xs sm:text-sm font-bold text-white">
                            Rs. {p.price.toLocaleString()}
                          </span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 group-hover:bg-[#6DD5C4] group-hover:text-[#0D0B1A] transition-colors">
                            + Add
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Subtext info bar */}
                <div className="mt-6 pt-4 border-t border-white/8 flex items-center justify-between text-[11px] font-mono text-white/50">
                  <span>💡 Tip: Click any product card above to test cart interaction</span>
                  <span className="text-[#6DD5C4]">Touch / Keyboard / Scanner</span>
                </div>
              </div>

              {/* Right: Active Cashier Order Cart & Billing Tender (5 Cols) */}
              <div className="lg:col-span-5 p-4 sm:p-6 bg-white/[0.01] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold font-display text-white">Current Order Bill</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#B8C0FF]/20 text-[#B8C0FF]">
                        #{cart.length} items
                      </span>
                    </div>
                    <button
                      onClick={() => setCart([])}
                      className="text-[11px] font-mono text-white/40 hover:text-rose-400 transition-colors cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>

                  {/* Cart Items List */}
                  <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="p-2.5 rounded-xl bg-white/[0.03] border border-white/8 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-white truncate">{item.name}</p>
                          <p className="text-[11px] font-mono text-white/50">
                            Rs. {item.price.toLocaleString()} each
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center border border-white/15 rounded-lg bg-black/30 font-mono">
                            <button
                              onClick={() => updateQty(item.id, -1)}
                              className="px-2 py-1 text-white/70 hover:text-white cursor-pointer"
                            >
                              -
                            </button>
                            <span className="px-1.5 py-1 text-white text-[11px] font-bold">{item.qty}</span>
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              className="px-2 py-1 text-white/70 hover:text-white cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                          <span className="font-mono font-bold text-white text-xs w-16 text-right">
                            Rs. {(item.price * item.qty).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tender Selector & Checkout Calculation */}
                <div className="mt-6 pt-4 border-t border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs text-white/70 font-mono">
                    <span>Subtotal:</span>
                    <span>Rs. {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-white/70 font-mono">
                    <span>Discount:</span>
                    <span className="text-[#34D399]">Rs. 0</span>
                  </div>
                  <div className="flex items-center justify-between text-base font-bold text-white font-mono pt-2 border-t border-white/10">
                    <span>Grand Total:</span>
                    <span className="text-[#6DD5C4] text-xl">Rs. {subtotal.toLocaleString()}</span>
                  </div>

                  {/* Payment Tender Selector */}
                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-wider text-white/50 block mb-1.5">
                      Select Payment Tender
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['CASH', 'CARD', 'BANK'] as const).map((method) => (
                        <button
                          key={method}
                          onClick={() => setTenderMethod(method)}
                          className={`py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                            tenderMethod === method
                              ? 'bg-[#6DD5C4]/25 border border-[#6DD5C4] text-[#6DD5C4]'
                              : 'bg-white/[0.04] border border-white/10 text-white/70 hover:bg-white/[0.08]'
                          }`}
                        >
                          {method === 'CASH' ? '💵 Cash' : method === 'CARD' ? '💳 Card' : '🏦 Bank'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Primary Billing Trigger */}
                  <a
                    href={WA_TRIAL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#6DD5C4] via-[#B8C0FF] to-[#E7D8FF] text-[#0D0B1A] font-bold text-xs sm:text-sm uppercase tracking-wider font-mono shadow-[0_0_25px_rgba(109,213,196,0.35)] hover:shadow-[0_0_35px_rgba(109,213,196,0.55)] transition-all flex items-center justify-center gap-2"
                  >
                    <span>Charge & Print Receipt</span>
                    <span>🖨️</span>
                  </a>

                  <p className="text-[10px] font-mono text-center text-white/50">
                    Supports 58mm/80mm Thermal Receipt Printers & WhatsApp e-receipts
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Smartphone Interface Floating Preview & Official Promo Poster */}
          <div className="mt-8 lg:mt-10 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#1A1630]/95 via-[#120F26]/98 to-[#0D0B1A] border-2 border-[#6DD5C4]/40 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-5">
              <a
                href="https://pos.harshapex.com.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="relative w-24 sm:w-28 shrink-0 aspect-[4/5] rounded-xl overflow-hidden border border-[#6DD5C4]/50 shadow-[0_0_20px_rgba(109,213,196,0.3)] hover:scale-105 transition-transform"
                title="Click poster to open pos.harshapex.com.lk"
              >
                <Image
                  src="/images/harsh-apex-mobile-pos-ad.jpg"
                  alt="Harsh Apex Mobile POS — කඩේ ගණන් දැන් ඔබේ අතේ!"
                  fill
                  className="object-cover object-top"
                />
              </a>
              <div>
                <span className="text-[10px] font-mono font-bold text-[#6DD5C4] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#6DD5C4]/15 border border-[#6DD5C4]/30">
                  SRI LANKAN RETAIL AD
                </span>
                <h4 className="text-base sm:text-xl font-bold font-display text-white mt-1">
                  කඩේ ගණන් දැන් ඔබේ අතේ!
                </h4>
                <p className="text-xs sm:text-sm text-[#E7D8FF]/75 font-light mt-0.5">
                  Harsh Apex Mobile POS — ඔබේ Phone එක දැන් POS එකක්. රු. 2,500/මාසයකට.
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-2.5">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-white/80">
                    Android &amp; iPhone
                  </span>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-white/80">
                    දින 7ක් Free Trial
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
              <a
                href="https://pos.harshapex.com.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-gradient-to-r from-[#6DD5C4] via-[#B8C0FF] to-[#E7D8FF] text-[#0D0B1A] font-bold text-xs uppercase tracking-wider font-mono shadow-[0_0_25px_rgba(109,213,196,0.35)] hover:shadow-[0_0_35px_rgba(109,213,196,0.55)] hover:scale-105 active:scale-95 transition-all text-center flex items-center justify-center gap-1.5"
              >
                <span>Launch POS App</span>
                <span>↗</span>
              </a>
              <a
                href="https://wa.me/94770663154?text=Hi%20Harsh%20Apex%2C%20I%20saw%20the%20Mobile%20POS%20poster%20and%20want%20to%20start%20the%20free%20trial."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-3.5 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 text-[#25D366] font-bold text-xs uppercase tracking-wider font-mono transition-all text-center"
              >
                Trial (077 066 3154) 💬
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================== */}
      {/* 3. FEATURES GRID */}
      {/* ========================================================== */}
      <section id="features" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto scroll-mt-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#6DD5C4]/30 bg-[#6DD5C4]/5 text-[#6DD5C4] text-[11px] font-mono font-semibold uppercase tracking-wider mb-4">
            <span>⚡</span> Verified POS Architecture
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold font-display text-white mb-4">
            Built for High-Speed Retail Operations
          </h2>
          <p className="text-sm sm:text-base text-[#E7D8FF]/75 font-light">
            Every feature is verified in our production codebase, engineered specifically for Sri Lankan shop owners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuresList.map((f, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-[#6DD5C4]/40 transition-all duration-300 group shadow-lg"
            >
              <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 font-display">
                {f.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#E7D8FF]/70 leading-relaxed font-light">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================== */}
      {/* 4. HOW IT WORKS */}
      {/* ========================================================== */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto scroll-mt-20">
        <div className="p-8 sm:p-12 md:p-16 rounded-3xl bg-gradient-to-b from-[#1A1630]/90 via-[#120F26]/95 to-[#0D0B1A] border border-[#B8C0FF]/20 relative overflow-hidden backdrop-blur-2xl">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#B8C0FF]/30 bg-[#B8C0FF]/10 text-[#B8C0FF] text-[11px] font-mono font-semibold uppercase tracking-wider mb-4">
              <span>🚀</span> Seamless Onboarding
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold font-display text-white mb-4">
              How It Works
            </h2>
            <p className="text-sm sm:text-base text-[#E7D8FF]/75 font-light">
              Get your shop billing in four simple, guided steps with dedicated Sri Lankan support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorksSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/8 relative flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-display font-extrabold text-[#6DD5C4]/40 font-mono mb-3 block">
                    {step.step}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 font-display">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#E7D8FF]/70 leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href={WA_TRIAL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#6DD5C4] to-[#B8C0FF] text-[#0D0B1A] font-bold text-xs sm:text-sm font-mono uppercase tracking-wider hover:scale-105 active:scale-95 transition-all shadow-[0_0_25px_rgba(109,213,196,0.3)]"
            >
              <span>Activate Step 1: Start 7-Day Free Trial</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================== */}
      {/* 5. PRICING SECTION */}
      {/* ========================================================== */}
      <section id="pricing" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto scroll-mt-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#6DD5C4]/30 bg-[#6DD5C4]/5 text-[#6DD5C4] text-[11px] font-mono font-semibold uppercase tracking-wider mb-4">
            <span>💎</span> Transparent Retail Pricing
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold font-display text-white mb-4">
            One Clear Plan. Zero Hidden Fees.
          </h2>
          <p className="text-sm sm:text-base text-[#E7D8FF]/75 font-light">
            Everything your shop needs to ring up sales and track profits without paying expensive software commissions.
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-[#1A1630] to-[#120F26] border-2 border-[#6DD5C4]/50 relative overflow-hidden shadow-[0_0_50px_rgba(109,213,196,0.15)]">
            {/* Top Badge */}
            <div className="flex items-center justify-between mb-6">
              <span className="px-3 py-1 rounded-full bg-[#6DD5C4]/20 text-[#6DD5C4] border border-[#6DD5C4]/40 text-xs font-mono font-bold uppercase tracking-wider">
                HARSH APEX POS SAAS
              </span>
              <span className="text-xs font-mono text-[#34D399] font-semibold">
                7-Day Free Trial
              </span>
            </div>

            {/* Price Heading */}
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-bold font-display text-white tracking-tight">
                  Rs. 2,500
                </span>
                <span className="text-sm font-mono text-[#E7D8FF]/60 uppercase">/ month</span>
              </div>
              <p className="text-xs text-[#E7D8FF]/70 mt-2 font-light">
                Full access to POS, Barcode Billing, Inventory, Reports & WhatsApp receipts.
              </p>
            </div>

            {/* Inclusions checklist */}
            <div className="space-y-3 pt-6 border-t border-white/10 mb-8 text-xs sm:text-sm text-white/90">
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-[#6DD5C4]/20 text-[#6DD5C4] flex items-center justify-center text-xs font-bold">✓</span>
                <span>Fast Touch & Barcode Billing Counter</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-[#6DD5C4]/20 text-[#6DD5C4] flex items-center justify-center text-xs font-bold">✓</span>
                <span>Unlimited Products & Barcode SKU Directory</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-[#6DD5C4]/20 text-[#6DD5C4] flex items-center justify-center text-xs font-bold">✓</span>
                <span>Real-Time Inventory & Low-Stock Alerts</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-[#6DD5C4]/20 text-[#6DD5C4] flex items-center justify-center text-xs font-bold">✓</span>
                <span>Daily Sales, Top Items & Profit (P&L) Reports</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-[#6DD5C4]/20 text-[#6DD5C4] flex items-center justify-center text-xs font-bold">✓</span>
                <span>Customer CRM & Purchase History Logs</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-[#6DD5C4]/20 text-[#6DD5C4] flex items-center justify-center text-xs font-bold">✓</span>
                <span>58mm & 80mm Thermal Receipt Layouts</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-[#6DD5C4]/20 text-[#6DD5C4] flex items-center justify-center text-xs font-bold">✓</span>
                <span>Accessible on Mobile, Tablet & Desktop PC</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-[#6DD5C4]/20 text-[#6DD5C4] flex items-center justify-center text-xs font-bold">✓</span>
                <span>Dedicated Sri Lankan WhatsApp Technical Support</span>
              </div>
            </div>

            {/* Honest Billing Workflow Note */}
            <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/8 text-[11px] text-white/60 font-mono mb-8 leading-relaxed">
              <strong>Honest Billing Policy:</strong> No automatic credit card deductions. Trial lasts 7 full days with zero obligation. Paid service starts after your trial ends and is subject to your explicit confirmation via WhatsApp or bank transfer.
            </div>

            {/* CTAs */}
            <div className="space-y-3">
              <a
                href={WA_TRIAL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-full bg-gradient-to-r from-[#6DD5C4] via-[#B8C0FF] to-[#E7D8FF] text-[#0D0B1A] font-bold text-xs sm:text-sm font-mono uppercase tracking-wider text-center shadow-[0_0_30px_rgba(109,213,196,0.35)] hover:shadow-[0_0_45px_rgba(109,213,196,0.6)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <span>Start 7-Day Free Trial</span>
                <span>⚡</span>
              </a>

              <a
                href={WA_SUB}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-[#6DD5C4]/40 text-[#6DD5C4] font-semibold text-xs sm:text-sm font-mono uppercase tracking-wider text-center transition-all flex items-center justify-center gap-2"
              >
                <span>Subscribe for Rs. 2,500/Month</span>
                <span>→</span>
              </a>

              <a
                href={DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-full bg-transparent hover:bg-white/[0.03] text-white/50 hover:text-white text-xs font-mono text-center transition-all block"
              >
                Already have an account? Login to SaaS Portal →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================== */}
      {/* 6. FAQ SECTION */}
      {/* ========================================================== */}
      <section id="faq" className="py-20 px-4 sm:px-6 max-w-4xl mx-auto scroll-mt-20">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/10 bg-white/[0.03] text-[#E7D8FF]/70 text-[11px] font-mono font-semibold uppercase tracking-wider mb-4">
            <span>❓</span> Common Questions
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold font-display text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[#E7D8FF]/75 font-light">
            Honest answers regarding Harsh Apex POS software and capabilities.
          </p>
        </div>

        <div className="space-y-3.5">
          {faqItems.map((item, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02]"
                >
                  <span className="font-semibold text-sm sm:text-base text-white font-display">
                    {item.q}
                  </span>
                  <span
                    className={`w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-xs font-mono text-[#6DD5C4] transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 bg-[#6DD5C4]/20' : ''
                    }`}
                  >
                    ▼
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#E7D8FF]/75 leading-relaxed font-light border-t border-white/5">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================== */}
      {/* 7. FINAL CTA & WHATSAPP SECTION */}
      {/* ========================================================== */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 md:p-16 rounded-3xl bg-gradient-to-r from-[#1A1630] via-[#120F26] to-[#0D0B1A] border border-[#6DD5C4]/40 relative overflow-hidden backdrop-blur-2xl shadow-[0_0_60px_rgba(109,213,196,0.15)] text-center">
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#6DD5C4]/15 border border-[#6DD5C4]/30 text-[#6DD5C4] text-[11px] font-mono font-semibold uppercase tracking-wider mb-4">
              <span>⚡</span> Get Started in 5 Minutes
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold font-display text-white mb-4">
              Ready to Upgrade Your Retail Billing?
            </h2>
            <p className="text-sm sm:text-base text-[#E7D8FF]/80 font-light mb-8 leading-relaxed">
              Start your 7-day free trial today. We will set up your product catalog and train your staff on how to ring up sales easily.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-8">
              <a
                href={WA_TRIAL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#6DD5C4] via-[#B8C0FF] to-[#E7D8FF] text-[#0D0B1A] font-bold text-xs sm:text-sm uppercase tracking-wider font-mono shadow-[0_0_30px_rgba(109,213,196,0.35)] hover:shadow-[0_0_45px_rgba(109,213,196,0.6)] hover:scale-105 active:scale-95 transition-all text-center"
              >
                Start 7-Day Free Trial ↗
              </a>
              <a
                href={WA_SUB}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-semibold text-xs sm:text-sm uppercase tracking-wider font-mono transition-all text-center"
              >
                Subscribe (Rs. 2,500/mo) →
              </a>
              <a
                href={WA_SUPPORT}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-[#25D366] font-semibold text-xs sm:text-sm uppercase tracking-wider font-mono transition-all text-center flex items-center justify-center gap-2"
              >
                <span>Ask Questions</span>
                <span>💬</span>
              </a>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-white/50">
              <a href="tel:+94770663154" className="hover:text-[#6DD5C4] transition-colors">
                📞 +94 77 066 3154
              </a>
              <span>•</span>
              <a href="mailto:chamilka.ch@gmail.com" className="hover:text-[#6DD5C4] transition-colors">
                ✉️ chamilka.ch@gmail.com
              </a>
              <span>•</span>
              <span className="text-[#6DD5C4]">Colombo & Islandwide Sri Lanka</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppButton />
    </div>
  );
}
