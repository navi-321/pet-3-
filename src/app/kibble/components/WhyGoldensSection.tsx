'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const differentiators = [
{
  title: 'Cancer Prevention Focus',
  body: 'Golden Retrievers have a 60% lifetime cancer risk — the highest of any breed. Our protocols prioritize antioxidant-rich foods and inflammation reduction from day one.',
  icon: '🛡️',
  span: 'col-span-1 md:col-span-2',
  bg: 'bg-teal-100',
  rows: 'row-span-2'
},
{
  title: 'Hip & Joint Longevity',
  body: 'With 22% of Goldens affected by hip dysplasia, early joint support is critical. Our plans include targeted supplements and weight management strategies.',
  icon: '🦴',
  span: 'col-span-1',
  bg: 'bg-coral-100',
  rows: 'row-span-2'
},
{
  title: 'Coat Quality From Within',
  body: 'That signature golden coat requires more than shampoo — omega balance and biotin make the difference between dull and radiant.',
  icon: '✨',
  span: 'col-span-1',
  bg: 'bg-teal-50',
  rows: ''
},
{
  title: 'Heart Health Priority',
  body: 'Subvalvular aortic stenosis affects 1 in 8 Goldens. Heart-supportive nutrition is woven into every meal plan we create.',
  icon: '❤️',
  span: 'col-span-1',
  bg: 'bg-navy-50 border border-navy-200',
  rows: ''
}];


export default function WhyGoldensSection() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {if (e.isIntersecting) e.target.classList.add('visible');}),
      { threshold: 0.1 }
    );
    refs.current.forEach((r) => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="why-goldens" className="py-22 md:py-28 px-6 bg-navy-900 relative overflow-hidden">
      {/* Atmospheric */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-teal-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-coral-500/10 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div ref={(el) => {refs.current[0] = el;}} className="reveal mb-14">
          <span className="text-xs uppercase tracking-widest font-semibold text-teal-400 block mb-3">Why generic plans fail Goldens</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight max-w-2xl">
            Golden Retrievers deserve<br />
            <span className="text-teal-400">breed-specific care.</span>
          </h2>
        </div>

        {/* Asymmetric bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {/* Large card */}
          <div ref={(el) => {refs.current[1] = el;}} className="reveal md:col-span-2 bg-navy-800/50 border border-navy-700 rounded-4xl p-8 flex flex-col justify-between min-h-[280px] relative overflow-hidden">
            <div className="absolute top-6 right-6 text-4xl opacity-30">🛡️</div>
            <div>
              <span className="text-xs font-semibold bg-coral-500/20 text-coral-400 px-3 py-1.5 rounded-full mb-5 inline-block">Critical — Cancer Prevention</span>
              <h3 className="font-display text-2xl font-bold text-white mb-3 leading-tight">The 60% Cancer Risk: Nutrition as Prevention</h3>
              <p className="text-sm text-navy-300 leading-relaxed">Golden Retrievers face a 60% lifetime risk of cancer — the highest rate of any dog breed. While genetics play a role, research shows that antioxidant-rich diets, omega-3 balance, and maintaining lean body mass can significantly reduce risk. Every PureBred plan prioritizes cancer-preventive nutrition from day one.</p>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center gap-2 bg-teal-500/20 rounded-full px-4 py-2">
                <span className="text-teal-400 font-bold text-lg">60%</span>
                <span className="text-navy-400 text-xs">lifetime cancer risk</span>
              </div>
            </div>
          </div>

          {/* Stat card */}
          <div ref={(el) => {refs.current[2] = el;}} className="reveal reveal-delay-1 bg-teal-500 rounded-4xl p-7 flex flex-col justify-between min-h-[280px]">
            <span className="text-5xl">🦴</span>
            <div>
              <h3 className="font-display text-xl font-bold text-white mb-2 leading-tight">Hip & Joint Support</h3>
              <p className="text-sm text-teal-100 leading-relaxed">22% of Goldens develop hip dysplasia. Early intervention with targeted nutrition can delay onset by years.</p>
            </div>
          </div>

          {/* Coat card */}
          <div ref={(el) => {refs.current[3] = el;}} className="reveal reveal-delay-2 bg-coral-500 rounded-4xl p-7 flex flex-col justify-between min-h-[200px]">
            <span className="text-4xl">✨</span>
            <div>
              <h3 className="font-display text-xl font-bold text-white mb-2">Coat That Shines</h3>
              <p className="text-sm text-coral-100 leading-relaxed">The right omega balance transforms dull coats into the signature golden glow.</p>
            </div>
          </div>

          {/* Heart card */}
          <div ref={(el) => {refs.current[4] = el;}} className="reveal reveal-delay-2 bg-navy-800/50 border border-navy-700 rounded-4xl p-7 flex flex-col justify-between min-h-[200px]">
            <span className="text-4xl">❤️</span>
            <div>
              <h3 className="font-display text-xl font-bold text-white mb-2">Heart Health First</h3>
              <p className="text-sm text-navy-400 leading-relaxed">SAS affects 1 in 8 Goldens. Heart-supportive nutrition in every meal.</p>
            </div>
          </div>

          {/* Photo card */}
          <div ref={(el) => {refs.current[5] = el;}} className="reveal reveal-delay-3 md:col-span-1 relative rounded-4xl overflow-hidden min-h-[200px]">
            <AppImage
              src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&h=400&fit=crop"
              alt="Golden Retriever with vibrant coat looking healthy and energetic"
              fill
              className="object-cover" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="text-white font-display font-bold text-lg leading-tight">"Preventive care changed everything for my Goldens."</p>
              <p className="text-navy-300 text-xs mt-1">— Dr. Sarah Mitchell, Veterinary Nutritionist</p>
            </div>
          </div>
        </div>

        {/* Bottom CTA strip */}
        <div ref={(el) => {refs.current[6] = el;}} className="reveal bg-navy-800/50 border border-navy-700 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-navy-300 text-sm font-medium max-w-xl">
            Every PureBred plan accounts for cancer prevention, joint health, coat quality, and heart support. Build your Golden's personalized protocol in under 3 minutes.
          </p>
          <a href="#custom-plan" className="flex-shrink-0 bg-teal-500 text-white px-6 py-3 rounded-2xl text-sm font-semibold hover:bg-teal-400 transition-all hover:-translate-y-0.5 whitespace-nowrap">
            Build My Golden's Plan →
          </a>
        </div>
      </div>
    </section>
  );
}
