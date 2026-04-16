'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const avatarPhotos = [
  { src: "https://images.unsplash.com/photo-1633722715463-d30ce4b325f7?w=200&h=200&fit=crop", alt: 'Golden Retriever playing fetch', style: { top: '8%', left: '5%' } },
  { src: "https://images.unsplash.com/photo-1612536050381-7116d407f50d?w=200&h=200&fit=crop", alt: 'Golden with golden coat', style: { top: '18%', left: '18%' } },
  { src: "https://images.unsplash.com/photo-1591769225440-811ad7d6eca6?w=200&h=200&fit=crop", alt: 'Golden Retriever portrait', style: { top: '5%', right: '12%' } },
  { src: "https://images.unsplash.com/photo-1591853012624-636f345ee0d2?w=200&h=200&fit=crop", alt: 'Two Goldens together', style: { top: '22%', right: '4%' } },
  { src: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=200&h=200&fit=crop", alt: 'Happy Golden outdoors', style: { bottom: '22%', left: '3%' } },
  { src: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&h=200&fit=crop", alt: 'Golden at the beach', style: { bottom: '10%', left: '16%' } },
  { src: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=200&h=200&fit=crop", alt: 'Golden puppy smiling', style: { bottom: '15%', right: '5%' } },
  { src: "https://images.unsplash.com/photo-1583511655857-d19b40a7a534?w=200&h=200&fit=crop", alt: 'Golden with family', style: { bottom: '28%', right: '18%' } }
];

const sizes = [44, 52, 40, 56, 48, 44, 52, 40];

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY, currentTarget } = e;
      const el = currentTarget as HTMLElement;
      const rect = el.getBoundingClientRect();
      const xPct = (clientX - rect.left) / rect.width - 0.5;
      const yPct = (clientY - rect.top) / rect.height - 0.5;
      const floaters = heroRef.current.querySelectorAll<HTMLElement>('.avatar-orbit');
      floaters.forEach((f, i) => {
        const depth = 0.5 + i % 3 * 0.3;
        f.style.transform = `translate(${xPct * 18 * depth}px, ${yPct * 14 * depth}px)`;
      });
    };
    const hero = heroRef.current;
    if (hero) hero.addEventListener('mousemove', handleMouseMove);
    return () => {if (hero) hero.removeEventListener('mousemove', handleMouseMove);};
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-mint noise pt-28 pb-20">
      
      {/* Atmospheric blobs - teal and coral tones */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-teal-200/30 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-coral-200/25 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[300px] h-[300px] rounded-full bg-teal-300/20 blur-[80px] pointer-events-none" />

      {/* Avatar constellation */}
      {avatarPhotos.map((av, i) =>
      <div
        key={i}
        className="avatar-orbit hidden lg:block transition-transform duration-[600ms] ease-out"
        style={{
          ...av.style,
          width: sizes[i],
          height: sizes[i],
          position: 'absolute'
        }}>
        
          <AppImage
          src={av.src}
          alt={av.alt}
          width={sizes[i]}
          height={sizes[i]}
          className="w-full h-full object-cover" />
        
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left: Copy */}
        <div className="lg:col-span-6 flex flex-col gap-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 self-start bg-teal-50 border border-teal-200 rounded-full px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
            </span>
            <span className="text-xs font-semibold text-teal-700 tracking-wide uppercase">Golden-Specific Nutrition</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-navy-900 leading-[0.98] tracking-tight">
            Help your Golden live<br />
            <span className="text-teal-600">their best life.</span>
          </h1>

          {/* Sub */}
          <p className="text-lg font-normal text-navy-600 leading-relaxed max-w-lg">
            Personalized wellness plans crafted for Golden Retrievers — from puppyhood through senior years. Nutrition, exercise, and preventive care tailored to their unique needs.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <a
              href="#custom-plan"
              className="inline-flex items-center justify-center gap-2 bg-teal-600 text-white px-7 py-4 rounded-2xl text-base font-semibold hover:bg-teal-700 transition-all duration-200 shadow-glow-teal hover:shadow-[0_0_36px_rgba(13,148,136,0.35)] hover:-translate-y-0.5">
              
              Create Your Dog's Wellness Plan
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </a>
            <button
              id="open-pdf-modal"
              className="inline-flex items-center justify-center gap-2 border-2 border-navy-200 text-navy-700 px-7 py-4 rounded-2xl text-base font-semibold hover:border-teal-400 hover:bg-teal-50/50 transition-all duration-200">
              
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
              Free Health Checklist
            </button>
          </div>

          {/* Social proof row */}
          <div className="flex items-center gap-5 pt-4 border-t border-navy-200 mt-4">
            <div className="flex -space-x-2.5">
              {avatarPhotos.slice(0, 5).map((av, i) =>
              <div key={i} className="w-9 h-9 rounded-full border-2 border-white overflow-hidden shadow-soft-sm">
                  <AppImage src={av.src} alt={av.alt} width={36} height={36} className="w-full h-full object-cover" />
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) =>
                <svg key={s} width="14" height="14" viewBox="0 0 24 24" className="fill-coral-500" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                )}
                <span className="text-sm font-bold text-navy-800 ml-1">4.8</span>
              </div>
              <p className="text-xs text-navy-500 font-medium mt-0.5">18,000+ Golden families thriving together</p>
            </div>
          </div>
        </div>

        {/* Right: Floating rating card + hero image */}
        <div className="lg:col-span-6 relative h-[520px] hidden lg:flex items-center justify-center">
          {/* Main hero image */}
          <div className="relative w-[340px] h-[440px] rounded-5xl overflow-hidden shadow-soft-xl">
            <AppImage
              src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=680&h=880&fit=crop"
              alt="Happy Golden Retriever with a healthy golden coat"
              fill
              className="object-cover"
              priority />
            
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-navy-800">Energy levels improved</p>
                  <p className="text-[11px] text-navy-500">After 8 weeks on personalized nutrition plan</p>
                </div>
              </div>
            </div>
          </div>

          {/* Floating review score card */}
          <div className="animate-float absolute -left-8 top-12 glass rounded-3xl p-5 w-52 shadow-soft-lg border border-teal-200">
            <div className="text-5xl font-display font-bold text-teal-600 leading-none mb-1">4.8</div>
            <div className="flex items-center gap-0.5 mb-2">
              {[1, 2, 3, 4, 5].map((s) =>
              <svg key={s} width="12" height="12" viewBox="0 0 24 24" className="fill-coral-500" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              )}
            </div>
            <p className="text-[11px] font-medium text-navy-600 leading-tight">18,000+ Golden families thriving together</p>
          </div>

          {/* Floating stat card */}
          <div className="animate-float-alt absolute -right-4 bottom-24 glass rounded-3xl p-4 w-44 shadow-soft-lg border border-coral-200">
            <div className="text-3xl font-display font-bold text-coral-600 leading-none">87%</div>
            <p className="text-[11px] font-medium text-navy-600 mt-1 leading-tight">report increased vitality within 45 days</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="text-[10px] uppercase tracking-widest font-semibold text-navy-500">Scroll</span>
        <div className="w-5 h-8 border border-navy-300 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-navy-400 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
