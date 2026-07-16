import React from 'react';

export default function LogoCloud() {
  const logos = [
    { name: 'TESLA', font: 'font-serif tracking-widest' },
    { name: 'DECATHLON', font: 'font-sans font-black tracking-tighter' },
    { name: 'P&G', font: 'font-serif italic text-2xl font-bold' },
    { name: 'SAMSUNG', font: 'font-sans font-bold tracking-widest' },
    { name: 'Forbes', font: 'font-serif font-bold text-2xl' },
    { name: 'IBM', font: 'font-sans font-black tracking-wide border-y-[3px] border-current leading-none py-1' },
    { name: 'Walmart', font: 'font-sans font-bold text-2xl' },
  ];

  return (
    <section className="py-12 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-wider mb-8">
          Trusted by 1,000+ teams globally at innovative companies
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {logos.map((logo, i) => (
            <div key={i} className={`text-xl text-gray-500 flex items-center justify-center ${logo.font}`}>
              {logo.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
