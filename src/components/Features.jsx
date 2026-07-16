import React from 'react';
import { motion } from 'framer-motion';

export default function Features() {
  return (
    <section className="py-24 bg-white" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Why orbitron?</h2>
          <p className="text-gray-500 max-w-md mt-4 md:mt-0 text-sm md:text-base leading-relaxed">
            With Orbitron, you can 10x your content output without compromising on quality. Don't waste any more time and energy on manual content creation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Left Large Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50/80 rounded-[2.5rem] p-8 md:p-12 flex flex-col justify-between border border-gray-100 group hover:shadow-lg transition-all duration-300"
          >
            <div className="mb-12">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 max-w-sm mx-auto group-hover:-translate-y-2 transition-transform duration-500 ease-out">
                <div className="text-xs font-bold mb-3 text-gray-700">Describe your product</div>
                <div className="bg-gray-50 border border-gray-100 rounded-lg p-4 text-xs text-gray-400 mb-6 h-24 shadow-inner flex items-start">
                  <span className="w-1 h-4 bg-blue-500 animate-pulse mr-1"></span> e.g. Write a advertising copy for...
                </div>
                <div className="text-xs font-bold mb-3 text-gray-700">Choose a tone</div>
                <div className="flex items-center gap-2 mb-6">
                  <button className="text-xs px-4 py-2 bg-white border border-blue-200 text-blue-600 rounded-lg flex items-center gap-1.5 shadow-sm font-semibold hover:bg-blue-50 transition-colors">
                    <span className="text-blue-500">✨</span> Luxury
                  </button>
                  <button className="text-xs px-4 py-2 bg-gray-50 border border-gray-100 text-gray-500 rounded-lg flex items-center gap-1.5 hover:bg-white hover:border-gray-200 transition-colors font-medium">
                    😊 Friendly
                  </button>
                </div>
                <button className="w-full bg-blue-500 text-white text-sm font-bold py-3 rounded-xl shadow-md hover:bg-blue-600 active:scale-95 transition-all">Generate Copy 🪄</button>
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-4 tracking-tight">Intelligent writing assistant</h3>
              <p className="text-gray-500 text-base leading-relaxed">With our intuitive interface and powerful features, you can easily edit, export or publish your AI-generated result.</p>
            </div>
          </motion.div>

          {/* Right Column Cards */}
          <div className="flex flex-col gap-6 md:gap-8">
            {/* Multilingual Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gray-50/80 rounded-[2.5rem] p-8 md:p-12 flex-1 border border-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <h3 className="text-3xl font-bold mb-4 tracking-tight">Multilingual</h3>
              <p className="text-gray-500 text-base mb-8 leading-relaxed">Ability to understand and generate content in different languages.</p>
              <div className="flex flex-wrap gap-3">
                {['English 🇺🇸', 'Français 🇫🇷', 'Indonesia 🇮🇩', 'Italia 🇮🇹', 'العربية 🇸🇦', 'Deutsch 🇩🇪', 'русский 🇷🇺', '한국어 🇰🇷', 'Português 🇵🇹', 'Melayu 🇲🇾', 'Română 🇷🇴'].map((lang, i) => (
                  <span key={i} className={`text-xs font-bold bg-white border border-gray-200 px-4 py-2 rounded-full shadow-sm cursor-pointer transition-all hover:scale-105 hover:border-blue-300 hover:text-blue-600 ${i === 0 ? 'ring-2 ring-blue-500 ring-offset-1 text-blue-600' : 'text-gray-700'}`}>{lang}</span>
                ))}
              </div>
            </motion.div>
            
            {/* Bottom Two Small Cards */}
            <div className="flex flex-col sm:flex-row gap-6 md:gap-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-blue-50 rounded-[2.5rem] p-8 md:p-10 flex-1 flex flex-col justify-center bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-100 hover:shadow-md hover:scale-[1.02] transition-transform duration-300"
              >
                <div className="text-4xl mb-4 transform hover:rotate-12 transition-transform w-fit cursor-pointer">👌</div>
                <div className="text-5xl md:text-6xl font-extrabold mb-2 text-gray-900 tracking-tight">70%</div>
                <div className="text-base font-bold text-gray-600 uppercase tracking-wider">Efficient</div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-blue-500 rounded-[2.5rem] p-8 md:p-10 flex-1 flex flex-col justify-center text-white bg-gradient-to-br from-blue-500 to-blue-600 shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700"></div>
                <div className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight relative z-10">4.8</div>
                <div className="flex -space-x-3 mb-6 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-gray-300 border-[3px] border-blue-500 flex items-center justify-center text-xs overflow-hidden shadow-sm hover:z-20 transition-transform hover:scale-110 cursor-pointer"><img src="https://i.pravatar.cc/100?img=1" alt="user" /></div>
                  <div className="w-12 h-12 rounded-full bg-gray-400 border-[3px] border-blue-500 flex items-center justify-center text-xs overflow-hidden shadow-sm hover:z-20 transition-transform hover:scale-110 cursor-pointer"><img src="https://i.pravatar.cc/100?img=2" alt="user" /></div>
                  <div className="w-12 h-12 rounded-full bg-gray-500 border-[3px] border-blue-500 flex items-center justify-center text-xs overflow-hidden shadow-sm hover:z-20 transition-transform hover:scale-110 cursor-pointer"><img src="https://i.pravatar.cc/100?img=3" alt="user" /></div>
                </div>
                <div className="text-sm font-medium text-blue-100 leading-snug relative z-10">Rating by more than 100K users globally</div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
