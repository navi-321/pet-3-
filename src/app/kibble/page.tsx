import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import MarqueeBar from './components/MarqueeBar';
import TestimonialMosaic from './components/TestimonialMosaic';
import WhyGoldensSection from './components/WhyGoldensSection';
import CustomPlanForm from './components/CustomPlanForm';
import PdfModal from './components/PdfModal';
import StickyMobileBar from './components/StickyMobileBar';

export default function PureBredPage() {
  return (
    <main className="min-h-screen bg-mint font-body">
      <Header />
      <HeroSection />
      <MarqueeBar />
      <TestimonialMosaic />
      <WhyGoldensSection />
      <CustomPlanForm />

      {/* Free PDF lead magnet section */}
      <section className="py-16 px-6 bg-mint border-t border-navy-200">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-teal-100 border border-teal-200 rounded-full px-4 py-2 mb-5">
            <span className="text-lg">📄</span>
            <span className="text-xs font-semibold text-teal-700 uppercase tracking-wide">Free Download</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mb-4 leading-tight">
            Want to improve your Golden's health?<br />
            <span className="text-teal-600">Start with the essentials.</span>
          </h2>
          <p className="text-navy-600 text-base leading-relaxed mb-8 max-w-xl mx-auto">
            The Golden Retriever Wellness Guide covers 15 proven strategies for optimal health — from cancer prevention nutrition to joint support protocols. Download your free copy today.
          </p>
          <button
            id="open-pdf-modal"
            className="inline-flex items-center gap-3 bg-navy-900 text-white px-8 py-4 rounded-2xl font-bold text-base hover:bg-navy-800 transition-all hover:-translate-y-0.5 shadow-soft-md"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download the Free Wellness Guide
          </button>
          <p className="text-xs text-navy-400 mt-3">Email only. No spam. Unsubscribe any time.</p>
        </div>
      </section>

      <Footer />
      <PdfModal />
      <StickyMobileBar />
    </main>
  );
}
