'use client';

import React, { useState, useEffect } from 'react';

export default function StickyMobileBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`sticky-bar transition-transform duration-300 ${visible ? 'translate-y-0' : 'translate-y-full'}`}>
      <a
        href="#custom-plan"
        className="flex-1 bg-teal-600 text-white text-center py-3.5 rounded-xl font-bold text-sm shadow-glow-teal"
      >
        Get Your Golden's Custom Plan →
      </a>
    </div>
  );
}
