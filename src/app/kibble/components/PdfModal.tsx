'use client';

import React, { useState, useEffect } from 'react';

export default function PdfModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const btn = document.getElementById('open-pdf-modal');
    const handler = () => setOpen(true);
    btn?.addEventListener('click', handler);
    return () => btn?.removeEventListener('click', handler);
  }, []);

  // Also expose trigger via custom event
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener('open-pdf-modal', handler);
    return () => window.removeEventListener('open-pdf-modal', handler);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Backend integration point: send email to mailing list
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`modal-overlay ${open ? 'open' : ''}`}
        onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
      >
        <div className="modal-box">
          {/* Close */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-navy-100 flex items-center justify-center hover:bg-navy-200 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>

          {!submitted ? (
            <>
              {/* PDF visual */}
              <div className="w-14 h-14 bg-teal-100 rounded-2xl flex items-center justify-center mb-5">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
              </div>

              <h2 className="font-display text-2xl font-bold text-navy-900 mb-2">The Golden Retriever Health Checklist</h2>
              <p className="text-sm text-navy-600 leading-relaxed mb-1">
                A comprehensive 3-page guide covering the 12 most important health screenings for Golden Retrievers — including early warning signs of cancer, hip dysplasia detection, and heart health monitoring.
              </p>
              <ul className="space-y-2 mb-6 mt-4">
                {[
                  'Monthly at-home health checks',
                  'Nutrition for cancer prevention',
                  'Joint health warning signs',
                  'Questions to ask your vet',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-navy-700">
                    <span className="text-teal-600">✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <form onSubmit={handleSubmit}>
                <input
                  type="email"
                  className="form-input mb-3"
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-teal-600 text-white py-3.5 rounded-2xl font-bold text-sm hover:bg-teal-700 transition-all shadow-glow-teal"
                >
                  Send Me the Free Checklist →
                </button>
                <p className="text-center text-[11px] text-navy-400 mt-2.5">No spam. Unsubscribe any time.</p>
              </form>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="w-14 h-14 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-bold text-navy-900 mb-2">Check your inbox!</h3>
              <p className="text-sm text-navy-600 leading-relaxed">The Golden Retriever Health Checklist is on its way. While you wait, explore our custom wellness plans below.</p>
              <button
                onClick={() => setOpen(false)}
                className="mt-5 bg-teal-600 text-white px-6 py-3 rounded-2xl text-sm font-bold hover:bg-teal-700 transition-all"
              >
                See Custom Plans →
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
