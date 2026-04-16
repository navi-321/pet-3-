'use client';

import React, { useState, useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface Testimonial {
  id: number;
  ownerName: string;
  dogName: string;
  location: string;
  result: string;
  dietPlan: string;
  duration: string;
  dogAge: string;
  issue: string;
  mealBreakdown: string[];
  supplements: string[];
  vetNote: string;
  rating: number;
  dogPhoto: string;
  ownerPhoto: string;
  tag: string;
  tagColor: string;
}

const testimonials: Testimonial[] = [
{
  id: 1,
  ownerName: 'Rebecca Torres',
  dogName: 'Sunny',
  location: 'San Diego, CA',
  result: "Sunny's chronic ear infections completely cleared up",
  dietPlan: 'Grain-Free + Omega Enrichment',
  duration: '10 weeks',
  dogAge: '4 years',
  issue: 'Recurring ear infections, itchy skin',
  mealBreakdown: ['Wild-caught salmon (primary protein)', 'Sweet potato & pumpkin (fiber)', 'Coconut oil (skin health)', 'Blueberries & spinach (antioxidants)'],
  supplements: ['Omega-3 fish oil (3000mg/day)', 'Probiotic blend', 'Quercetin (allergy support)'],
  vetNote: 'Zero ear infections in 3 months post diet change. Skin cytology normal.',
  rating: 5,
  dogPhoto: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=200&h=200&fit=crop",
  ownerPhoto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
  tag: 'Allergies',
  tagColor: 'bg-teal-100 text-teal-700'
},
{
  id: 2,
  ownerName: 'Michael Chen',
  dogName: 'Maple',
  location: 'Toronto, ON',
  result: 'Maple lost 18 lbs and regained her puppy energy',
  dietPlan: 'Weight Management + Portion Control',
  duration: '6 months',
  dogAge: '7 years',
  issue: 'Obesity, low energy, joint strain',
  mealBreakdown: ['Lean turkey & chicken breast', 'Green beans & carrots (filler)', 'Pumpkin puree (satiety)', 'Small frequent meals (3x/day)'],
  supplements: ['Glucosamine & chondroitin', 'L-carnitine (metabolism)', 'Green-lipped mussel'],
  vetNote: 'Body condition score improved from 8/9 to 5/9. Energy levels markedly increased.',
  rating: 5,
  dogPhoto: "https://images.unsplash.com/photo-1612536050381-7116d407f50d?w=200&h=200&fit=crop",
  ownerPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
  tag: 'Weight Loss',
  tagColor: 'bg-coral-100 text-coral-700'
},
{
  id: 3,
  ownerName: 'Jennifer Walsh',
  dogName: 'Cooper',
  location: 'Austin, TX',
  result: "Cooper's coat went from dull to show-quality shine",
  dietPlan: 'Coat Optimization Protocol',
  duration: '12 weeks',
  dogAge: '3 years',
  issue: 'Dry, brittle coat despite premium food',
  mealBreakdown: ['Salmon & sardine rotation', 'Egg yolks (biotin source)', 'Ground flaxseed', 'Bone broth hydration'],
  supplements: ['Biotin complex', 'Zinc methionine', 'Vitamin E'],
  vetNote: 'Trichoscopy showed improved hair shaft quality. Owner reports strangers complimenting coat.',
  rating: 5,
  dogPhoto: "https://images.unsplash.com/photo-1591769225440-811ad7d6eca6?w=200&h=200&fit=crop",
  ownerPhoto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
  tag: 'Coat Health',
  tagColor: 'bg-teal-50 text-teal-600'
},
{
  id: 4,
  ownerName: 'David Park',
  dogName: 'Biscuit',
  location: 'Denver, CO',
  result: 'Biscuit is hiking again at 10 — no more stiffness',
  dietPlan: 'Senior Joint Support + Anti-Inflammatory',
  duration: '4 months',
  dogAge: '10 years',
  issue: 'Hip stiffness, difficulty with stairs',
  mealBreakdown: ['Turkey & duck (novel proteins)', 'Turmeric golden paste', 'Bone broth daily', 'Leafy greens (antioxidants)'],
  supplements: ['UC-II collagen', 'Green-lipped mussel', 'Fish oil (high EPA)', 'CBD hemp extract'],
  vetNote: 'Significant improvement in range of motion. Owner reports stairs are "no problem now."',
  rating: 5,
  dogPhoto: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&h=200&fit=crop",
  ownerPhoto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
  tag: 'Senior Care',
  tagColor: 'bg-navy-100 text-navy-700'
},
{
  id: 5,
  ownerName: 'Amanda Foster',
  dogName: 'Honey',
  location: 'Seattle, WA',
  result: 'Honey beat the odds — thriving 2 years post-surgery',
  dietPlan: 'Post-Cancer Recovery Protocol',
  duration: '2 years ongoing',
  dogAge: '6 years',
  issue: 'Mast cell tumor recovery, preventive nutrition',
  mealBreakdown: ['Organic chicken & turkey', 'Cruciferous vegetables daily', 'Blueberries (anthocyanins)', 'Limited grains (low glycemic)'],
  supplements: ['Medicinal mushroom blend', 'Curcumin extract', 'Omega-3s (high dose)', 'SAMe (liver support)'],
  vetNote: 'No recurrence at 24-month check. Bloodwork optimal. Oncologist impressed with condition.',
  rating: 5,
  dogPhoto: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=200&h=200&fit=crop",
  ownerPhoto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop",
  tag: 'Cancer Prevention',
  tagColor: 'bg-coral-50 text-coral-600'
},
{
  id: 6,
  ownerName: 'Robert Hayes',
  dogName: 'Milo',
  location: 'Boston, MA',
  result: 'Puppy digestive issues solved in 3 weeks',
  dietPlan: 'Gentle Digestion + Microbiome Support',
  duration: '8 weeks',
  dogAge: '5 months',
  issue: 'Chronic diarrhea, food sensitivity',
  mealBreakdown: ['Boiled chicken (lean)', 'White rice (easily digestible)', 'Canned pumpkin', 'Small frequent meals'],
  supplements: ['Veterinary probiotic', 'Digestive enzymes', 'Slippery elm'],
  vetNote: 'Stool normalized within 3 weeks. Successfully transitioned to regular diet by week 8.',
  rating: 5,
  dogPhoto: "https://images.unsplash.com/photo-1591853012624-636f345ee0d2?w=200&h=200&fit=crop",
  ownerPhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
  tag: 'Puppy Health',
  tagColor: 'bg-teal-100 text-teal-700'
}];


function TestimonialCard({ t, index }: {t: Testimonial;index: number;}) {
  const [open, setOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {if (entry.isIntersecting) entry.target.classList.add('visible');},
      { threshold: 0.12 }
    );
    if (cardRef.current) obs.observe(cardRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`reveal bg-white border border-navy-200 rounded-4xl overflow-hidden shadow-soft-sm hover:shadow-soft-md transition-all duration-300 cursor-pointer reveal-delay-${index % 4 + 1}`}
      onClick={() => setOpen(!open)}>
      
      {/* Card header */}
      <div className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 shadow-soft-sm">
            <AppImage src={t.dogPhoto} alt={`${t.dogName} the Golden Retriever`} width={64} height={64} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${t.tagColor}`}>{t.tag}</span>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) =>
                <svg key={i} width="11" height="11" viewBox="0 0 24 24" className="fill-coral-500"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                )}
              </div>
            </div>
            <h3 className="font-display font-bold text-navy-900 text-lg leading-tight">{t.dogName}</h3>
            <p className="text-[12px] text-navy-500 font-medium">{t.ownerName} · {t.location}</p>
          </div>
        </div>

        {/* Result quote */}
        <p className="text-sm font-semibold text-navy-800 leading-snug mb-3">
          "{t.result}"
        </p>

        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-navy-500 bg-navy-100 px-2.5 py-1 rounded-full">{t.dietPlan}</span>
          <button className="text-teal-600 text-xs font-semibold flex items-center gap-1 hover:text-teal-700 transition-colors">
            {open ? 'Less' : 'Full breakdown'}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}><path d="M6 9l6 6 6-6" /></svg>
          </button>
        </div>
      </div>

      {/* Expandable detail */}
      <div className={`testimonial-detail ${open ? 'open' : ''}`}>
        <div className="px-6 pb-6 border-t border-navy-200 pt-4 space-y-4">
          {/* Dog info strip */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-mint rounded-xl p-3 text-center">
              <p className="text-[10px] uppercase tracking-wide text-navy-500 font-semibold mb-0.5">Age</p>
              <p className="text-sm font-bold text-navy-800">{t.dogAge}</p>
            </div>
            <div className="bg-mint rounded-xl p-3 text-center">
              <p className="text-[10px] uppercase tracking-wide text-navy-500 font-semibold mb-0.5">Duration</p>
              <p className="text-sm font-bold text-navy-800">{t.duration}</p>
            </div>
            <div className="bg-mint rounded-xl p-3 text-center">
              <p className="text-[10px] uppercase tracking-wide text-navy-500 font-semibold mb-0.5">Issue</p>
              <p className="text-[11px] font-bold text-navy-800 leading-tight">{t.issue.split(',')[0]}</p>
            </div>
          </div>

          {/* Meal breakdown */}
          <div>
            <p className="text-[11px] uppercase tracking-wider font-semibold text-navy-500 mb-2">Meal Breakdown</p>
            <ul className="space-y-1.5">
              {t.mealBreakdown.map((m, i) =>
              <li key={i} className="flex items-start gap-2 text-xs text-navy-700">
                  <span className="text-teal-600 mt-0.5">◆</span>
                  {m}
                </li>
              )}
            </ul>
          </div>

          {/* Supplements */}
          <div>
            <p className="text-[11px] uppercase tracking-wider font-semibold text-navy-500 mb-2">Supplement Stack</p>
            <div className="flex flex-wrap gap-1.5">
              {t.supplements.map((s, i) =>
              <span key={i} className="text-[11px] bg-teal-50 text-teal-700 font-medium px-2.5 py-1 rounded-full">{s}</span>
              )}
            </div>
          </div>

          {/* Vet note */}
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-3">
            <p className="text-[10px] uppercase tracking-wider font-semibold text-teal-700 mb-1">Vet Note</p>
            <p className="text-xs text-navy-700 leading-relaxed italic">{t.vetNote}</p>
          </div>

          {/* Owner info */}
          <div className="flex items-center gap-3 pt-1">
            <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-soft-sm flex-shrink-0">
              <AppImage src={t.ownerPhoto} alt={`${t.ownerName} Golden owner`} width={32} height={32} className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-xs font-semibold text-navy-800">{t.ownerName}</p>
              <p className="text-[11px] text-navy-500">{t.location}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// CTA insert card
function CtaInsert() {
  return (
    <div className="bg-teal-600 rounded-4xl p-6 flex flex-col justify-between shadow-glow-teal">
      <div>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-200 mb-3 block">Your turn</span>
        <h3 className="font-display text-2xl font-bold text-white leading-tight mb-2">
          What does YOUR Golden need?
        </h3>
        <p className="text-sm text-teal-100 leading-relaxed">
          Get a personalized plan based on your dog's age, weight, and health goals — not a one-size-fits-all approach.
        </p>
      </div>
      <a
        href="#custom-plan"
        className="mt-5 inline-flex items-center justify-center gap-2 bg-white text-teal-700 px-5 py-3 rounded-2xl text-sm font-bold hover:bg-teal-50 transition-all duration-200 hover:-translate-y-0.5">
        
        Create My Golden's Plan
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
      </a>
    </div>
  );
}

export default function TestimonialMosaic() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Build rows of 3, insert CTA after every 3rd
  const rows: React.ReactNode[] = [];
  for (let i = 0; i < testimonials.length; i += 3) {
    const chunk = testimonials.slice(i, i + 3);
    rows.push(
      <div key={`row-${i}`} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {chunk.map((t, j) =>
        <TestimonialCard key={t.id} t={t} index={j} />
        )}
        {chunk.length < 3 && <CtaInsert />}
      </div>
    );
    if (chunk.length === 3) {
      rows.push(
        <div key={`cta-${i}`} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-2">
            <div className="reveal bg-white border border-navy-200 rounded-4xl p-6 flex flex-col md:flex-row items-center gap-5 shadow-soft-sm">
              <div className="flex-1">
                <p className="text-xs uppercase tracking-widest font-semibold text-coral-600 mb-1">Join 15,000+ families</p>
                <h3 className="font-display text-2xl font-bold text-navy-900 mb-1">Your Golden deserves this too.</h3>
                <p className="text-sm text-navy-500">Tell us about your dog. We'll build a customized wellness plan.</p>
              </div>
              <a href="#custom-plan" className="flex-shrink-0 bg-teal-600 text-white px-6 py-3 rounded-2xl text-sm font-bold hover:bg-teal-700 transition-all shadow-glow-teal hover:-translate-y-0.5 whitespace-nowrap">
                Get Your Custom Plan →
              </a>
            </div>
          </div>
          <div className="reveal reveal-delay-2">
            <div className="bg-navy-900 rounded-4xl p-5 h-full flex flex-col justify-between shadow-soft-md">
              <p className="text-teal-400 font-display text-4xl font-bold">87%</p>
              <p className="text-navy-400 text-sm font-medium leading-relaxed mt-2">of owners report improved energy and vitality within 45 days.</p>
            </div>
          </div>
        </div>
      );
    }
  }

  return (
    <section id="stories" ref={sectionRef} className="py-22 md:py-28 px-6 bg-mint">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-14 reveal">
          <span className="text-xs uppercase tracking-widest font-semibold text-teal-600 block mb-2">Real Goldens. Real Results.</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-navy-900 leading-tight">
              Success stories from<br />
              <span className="text-teal-600">the Golden community.</span>
            </h2>
            <p className="text-sm text-navy-500 max-w-xs md:text-right">Click any card to see the full meal breakdown, supplement stack, and vet notes.</p>
          </div>
        </div>

        <div className="space-y-5">{rows}</div>
      </div>
    </section>
  );
}
