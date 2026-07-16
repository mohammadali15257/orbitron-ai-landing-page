import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-20 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-6">#Introducing</p>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6 max-w-4xl mx-auto leading-tight">
            The fastest way to write <br className="hidden md:block"/> copy for your <span className="text-blue-500">content</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-10">
            Enhance your writing with an AI-powered copywriter that incorporates GPT-4 technology to generate effective product listing copy in seconds.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="bg-blue-500 text-white px-8 py-3.5 rounded-full font-medium hover:bg-blue-600 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center shadow-lg shadow-blue-500/30">
              <span className="text-xl">⚡</span> Start for Free
            </button>
            <button className="text-gray-700 bg-white border border-gray-200 px-8 py-3.5 rounded-full font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center">
              <Play className="w-5 h-5 text-blue-500 fill-blue-500" /> Watch Video
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Badges */}
      <FloatingBadge text="Social Media" color="bg-yellow-400 text-yellow-900" className="top-24 left-[10%] md:left-[15%]" delay={0} />
      <FloatingBadge text="Email" color="bg-teal-400 text-teal-900" className="top-60 left-[5%] md:left-[22%]" delay={1} />
      <FloatingBadge text="Website" color="bg-purple-500 text-white" className="top-24 right-[10%] md:right-[15%]" delay={0.5} />
      <FloatingBadge text="Blog" color="bg-cyan-400 text-cyan-900" className="top-60 right-[5%] md:right-[22%]" delay={1.5} />
    </section>
  );
}

function FloatingBadge({ text, color, className, delay }) {
  return (
    <motion.div
      className={`absolute hidden md:flex items-center px-4 py-2 rounded-full text-sm font-semibold shadow-md ${color} ${className}`}
      animate={{ y: [0, -15, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {text}
    </motion.div>
  );
}
