import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Lisa Monica',
      title: 'Marketing Director',
      quote: 'As a marketing agency, we rely on compelling copy to drive results for our clients. This AI copywriting plugin has become an invaluable tool in our arsenal. It consistently produces persuasive, on-brand content that captivates our audience.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 2,
      name: 'James Carter',
      title: 'SEO Specialist',
      quote: 'Orbitron has completely changed how we approach SEO. The generated content is not only fast but surprisingly accurate and human-like. Our engagement rates have skyrocketed since we implemented it into our workflow.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 3,
      name: 'Sarah Jenkins',
      title: 'E-commerce Owner',
      quote: 'Writing product descriptions for hundreds of items used to take weeks. With Orbitron, we generated SEO-optimized, highly converting copy for our entire catalog in just a few days. Absolutely a game-changer.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 max-w-sm tracking-tight leading-tight">What people are saying</h2>
        
        <div className="relative">
          {/* Background shape */}
          <div className="absolute right-0 bottom-0 top-20 left-10 md:left-40 bg-gray-50/80 rounded-l-[4rem] rounded-r-[2rem] -z-10 border border-gray-100"></div>
          
          <div className="flex flex-col md:flex-row items-center gap-12">
             <div className="w-full md:w-5/12 flex justify-center md:justify-start">
                <div className="rounded-b-[2rem] overflow-hidden w-full max-w-sm relative aspect-[4/5] bg-gray-200">
                  <AnimatePresence mode="wait">
                    <motion.img 
                      key={currentIndex}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      src={testimonials[currentIndex].image} 
                      alt={testimonials[currentIndex].name} 
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </AnimatePresence>
                </div>
             </div>
             <div className="w-full md:w-7/12 py-10 pr-8">
                <div className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center text-3xl font-serif mb-8 leading-none pt-2 shadow-lg shadow-blue-500/20">"</div>
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="min-h-[220px] md:min-h-[160px]"
                  >
                    <p className="text-xl md:text-2xl text-gray-500 font-medium leading-relaxed mb-8">
                      {testimonials[currentIndex].quote}
                    </p>
                    <div className="font-bold text-gray-900 mb-8">{testimonials[currentIndex].name} - <span className="text-gray-500 font-medium">{testimonials[currentIndex].title}</span></div>
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center gap-4">
                  <button onClick={handlePrev} className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors focus:outline-none">
                     <ArrowLeft className="w-5 h-5" />
                  </button>
                  <button onClick={handleNext} className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30 focus:outline-none">
                     <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
