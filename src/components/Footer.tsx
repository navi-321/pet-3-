import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-navy-200 bg-mint py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo + links */}
        <div className="flex items-center gap-8 flex-wrap justify-center md:justify-start">
          <AppLogo size={28} text="PureBred" iconName="SunIcon" className="text-navy-800" />
          <a href="#stories" className="text-sm font-medium text-navy-500 hover:text-teal-600 transition-colors">Stories</a>
          <a href="#why-goldens" className="text-sm font-medium text-navy-500 hover:text-teal-600 transition-colors">Why Goldens</a>
          <a href="#custom-plan" className="text-sm font-medium text-navy-500 hover:text-teal-600 transition-colors">Custom Plan</a>
          <a href="#" className="text-sm font-medium text-navy-500 hover:text-teal-600 transition-colors">Privacy</a>
          <a href="#" className="text-sm font-medium text-navy-500 hover:text-teal-600 transition-colors">Terms</a>
        </div>
        {/* Copyright */}
        <p className="text-sm text-navy-400 font-medium">© 2026 PureBred. All rights reserved.</p>
      </div>
    </footer>
  );
}
