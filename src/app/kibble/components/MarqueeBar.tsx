import React from 'react';

const items = [
  'Joint Health Support',
  '•',
  'Shiny Coat Protocols',
  '•',
  'Weight Management Plans',
  '•',
  'Senior Golden Care',
  '•',
  'Puppy Development Guide',
  '•',
  'Cancer Prevention Nutrition',
  '•',
  'Hip Dysplasia Awareness',
  '•',
  'Heart Health Optimization',
  '•',
  'Allergen-Free Recipes',
  '•',
  'Energy Level Balancing',
  '•',
];

export default function MarqueeBar() {
  const doubled = [...items, ...items];
  return (
    <div className="bg-navy-900 text-teal-100 py-4 border-y border-navy-700 overflow-hidden whitespace-nowrap relative z-20">
      <div className="inline-flex animate-marquee gap-0">
        {doubled?.map((item, i) => (
          <span key={i} className="inline-block px-8 text-sm font-medium uppercase tracking-wide">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
