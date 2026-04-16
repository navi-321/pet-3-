'use client';

import React, { useEffect, useState } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-white/85 backdrop-blur-lg shadow-soft-sm border-b border-navy-200/50'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <AppLogo
            size={32}
            text="PureBred"
            iconName="SunIcon"
            className="text-navy-800"
          />
        </div>

        {/* Nav links — desktop */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-navy-600">
          <a href="#stories" className="hover:text-teal-600 transition-colors">Stories</a>
          <a href="#why-goldens" className="hover:text-teal-600 transition-colors">Why Goldens</a>
          <a href="#custom-plan" className="hover:text-teal-600 transition-colors">Custom Plan</a>
        </nav>

        {/* CTA */}
        <a
          href="#custom-plan"
          className="inline-flex items-center gap-2 bg-teal-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-teal-700 transition-all duration-200 shadow-glow-teal"
        >
          Get Your Plan
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    </header>
  );
}
