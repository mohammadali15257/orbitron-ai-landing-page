import React from 'react';

export default function CTA() {
  return (
    <section className="py-16 md:py-20 border-y border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Brainstorm. write. deliver.</h2>
          <button className="bg-blue-500 hover:bg-blue-600 transition-colors text-white font-semibold px-8 py-4 rounded-lg md:rounded-full shadow-lg shadow-blue-500/30 whitespace-nowrap text-sm">
            Get Started It's Free
          </button>
        </div>
      </div>
    </section>
  );
}
