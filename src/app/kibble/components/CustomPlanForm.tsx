'use client';

import React, { useState } from 'react';

const foodBrands = [
  'Hill\'s Science Diet', 'Royal Canin', 'Purina Pro Plan', 'Blue Buffalo',
  'Wellness Core', 'Taste of the Wild', 'Orijen', 'Acana',
  'Homemade Fresh', 'Raw Diet', 'Freeze-Dried', 'Not Sure / Other'
];

const ageOptions = ['Puppy (under 1 year)', 'Adult (1-7 years)', 'Senior (7+ years)'];

const healthGoals = [
  'Weight Management',
  'Coat & Skin Health',
  'Joint & Mobility Support',
  'Allergy Relief',
  'Cancer Prevention',
  'Heart Health',
  'Digestive Health',
  'Overall Wellness'
];

export default function CustomPlanForm() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    dogName: '', ownerEmail: '', age: '', weight: '', foodBrand: '', healthGoal: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleNext = () => {
    if (step < 3) setStep(s => s + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <section id="custom-plan" className="py-22 md:py-28 px-6 bg-teal-50">
        <div className="max-w-xl mx-auto text-center">
          <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <h2 className="font-display text-4xl font-bold text-navy-900 mb-4">
            {formData.dogName ? `${formData.dogName}'s plan is on its way!` : "Your plan is on its way!"}
          </h2>
          <p className="text-navy-600 text-lg leading-relaxed mb-8">
            Check your inbox within 24 hours. We've analyzed your Golden's profile and will deliver a comprehensive wellness plan including nutrition, supplements, and exercise recommendations.
          </p>
          <div className="bg-white border border-navy-200 rounded-3xl p-6 text-left">
            <p className="text-xs uppercase tracking-widest font-semibold text-navy-500 mb-2">While you wait</p>
            <p className="text-sm text-navy-700">Download the free Golden Health Checklist — a quick guide to spotting potential health issues early and optimizing your dog's daily routine.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="custom-plan" className="py-22 md:py-28 px-6 bg-teal-50 relative overflow-hidden">
      {/* Bg blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-teal-200/30 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-coral-200/20 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Context */}
        <div className="lg:col-span-5">
          <span className="text-xs uppercase tracking-widest font-semibold text-teal-700 block mb-3">3 minutes. Zero commitment.</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-navy-900 leading-tight mb-5">
            Get your Golden's<br />
            <span className="text-teal-600">personalized wellness plan.</span>
          </h2>
          <p className="text-navy-600 text-base leading-relaxed mb-10">
            Tell us about your dog. We analyze age, weight, current diet, and health goals against our Golden Retriever-specific protocol library — then build a plan your vet will endorse.
          </p>

          {/* Trust indicators */}
          <div className="space-y-4">
            {[
              { icon: '🛡️', text: 'Cancer-preventive nutrition guidance included' },
              { icon: '🦴', text: 'Joint health protocols for Goldens of all ages' },
              { icon: '📋', text: 'Complete supplement stack + feeding schedule' },
              { icon: '✅', text: 'Veterinary nutritionist-reviewed format' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xl">{item.icon}</span>
                <p className="text-sm font-medium text-navy-700">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Multi-step form */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl shadow-soft-lg border border-navy-200 p-8 md:p-10">
            {/* Progress */}
            <div className="flex items-center gap-2 mb-10">
              {[0, 1, 2, 3].map(i => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                    i <= step ? 'bg-teal-600 text-white' : 'bg-navy-100 text-navy-400'
                  }`}>{i + 1}</div>
                  {i < 3 && <div className={`flex-1 h-0.5 w-8 transition-all duration-300 ${i < step ? 'bg-teal-600' : 'bg-navy-200'}`} />}
                </div>
              ))}
              <span className="ml-2 text-xs font-medium text-navy-400">{step + 1} of 4</span>
            </div>

            <form onSubmit={handleSubmit}>
              {step === 0 && (
                <div>
                  <h3 className="font-display text-2xl font-bold text-navy-900 mb-1">First, what's your Golden's name?</h3>
                  <p className="text-sm text-navy-500 mb-6">We build plans for individual dogs, not just breed templates.</p>
                  <input
                    className="form-input mb-4"
                    type="text"
                    placeholder="e.g., Sunny, Maple, Cooper..."
                    value={formData.dogName}
                    onChange={e => updateField('dogName', e.target.value)}
                    required
                    autoFocus
                  />
                  <input
                    className="form-input mb-6"
                    type="email"
                    placeholder="Your email — we'll send the plan here"
                    value={formData.ownerEmail}
                    onChange={e => updateField('ownerEmail', e.target.value)}
                    required
                  />
                  <button type="button" onClick={handleNext} disabled={!formData.dogName || !formData.ownerEmail} className="w-full bg-teal-600 text-white py-4 rounded-2xl font-bold text-base hover:bg-teal-700 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-glow-teal hover:-translate-y-0.5">
                    Continue — tell us about {formData.dogName || 'your dog'} →
                  </button>
                </div>
              )}

              {step === 1 && (
                <div>
                  <h3 className="font-display text-2xl font-bold text-navy-900 mb-1">How old is {formData.dogName}?</h3>
                  <p className="text-sm text-navy-500 mb-6">Nutritional needs shift significantly between life stages.</p>
                  <div className="grid grid-cols-1 gap-3 mb-6">
                    {ageOptions.map(opt => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => { updateField('age', opt); handleNext(); }}
                        className={`w-full text-left px-5 py-4 rounded-2xl border-2 font-medium text-sm transition-all duration-200 ${
                          formData.age === opt
                            ? 'border-teal-500 bg-teal-50 text-teal-700' :'border-navy-200 text-navy-700 hover:border-teal-300 hover:bg-teal-50/50'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h3 className="font-display text-2xl font-bold text-navy-900 mb-1">What's {formData.dogName}'s current weight?</h3>
                  <p className="text-sm text-navy-500 mb-6">This helps us calculate ideal portion sizes and caloric needs.</p>
                  <div className="flex gap-3 mb-6">
                    <input
                      className="form-input flex-1"
                      type="number"
                      placeholder="e.g., 68"
                      min="20"
                      max="150"
                      value={formData.weight}
                      onChange={e => updateField('weight', e.target.value)}
                      required
                    />
                    <div className="flex items-center px-5 bg-navy-100 rounded-2xl text-sm font-medium text-navy-600 border border-navy-200">lbs</div>
                  </div>
                  <button type="button" onClick={handleNext} disabled={!formData.weight} className="w-full bg-teal-600 text-white py-4 rounded-2xl font-bold text-base hover:bg-teal-700 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-glow-teal hover:-translate-y-0.5">
                    Almost done →
                  </button>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h3 className="font-display text-2xl font-bold text-navy-900 mb-1">What are you feeding {formData.dogName} now?</h3>
                  <p className="text-sm text-navy-500 mb-6">We'll identify gaps and recommend improvements to your current diet.</p>
                  <div className="grid grid-cols-2 gap-2.5 mb-6">
                    {foodBrands.map(brand => (
                      <button
                        key={brand}
                        type="button"
                        onClick={() => updateField('foodBrand', brand)}
                        className={`text-left px-4 py-3 rounded-xl border-2 font-medium text-xs transition-all duration-200 ${
                          formData.foodBrand === brand
                            ? 'border-teal-500 bg-teal-50 text-teal-700' :'border-navy-200 text-navy-700 hover:border-teal-300 hover:bg-teal-50/50'
                        }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                  <button
                    type="submit"
                    disabled={!formData.foodBrand}
                    className="w-full bg-teal-600 text-white py-4 rounded-2xl font-bold text-base hover:bg-teal-700 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-glow-teal hover:-translate-y-0.5"
                  >
                    Build {formData.dogName}'s Custom Plan →
                  </button>
                  <p className="text-center text-xs text-navy-400 mt-3">No spam. Your personalized plan arrives within 24 hours.</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
