import React, { useState } from 'react';

export default function HowItWorks() {
  const [activeTool, setActiveTool] = useState('Social Media');
  const tools = ['Social', 'Blogs', 'SEO', 'E-Commerce', 'Website', 'Digital Ads', 'Social Media', 'Email', 'Business', 'Sales', 'Custom', 'Development'];
  
  const [isToneOpen, setIsToneOpen] = useState(false);
  const [selectedTone, setSelectedTone] = useState({ emoji: '😊', text: 'Friendly' });
  const tones = [
    { emoji: '😊', text: 'Friendly' },
    { emoji: '👔', text: 'Professional' },
    { emoji: '✨', text: 'Luxury' },
    { emoji: '🚀', text: 'Persuasive' }
  ];

  return (
    <section className="py-24 bg-white" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 tracking-tight">How it works</h2>

        <div className="space-y-8">
          {/* Step 1 */}
          <div className="flex flex-col md:flex-row items-center gap-12 bg-gray-50/50 rounded-[2.5rem] p-8 md:p-16 border border-gray-100 transition-all hover:shadow-md hover:bg-gray-50 duration-300">
            <div className="flex-1 order-2 md:order-1 w-full">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 max-w-md mx-auto relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-blue-600"></div>
                 <div className="flex flex-wrap gap-2.5 justify-center">
                    {tools.map((tag, i) => (
                      <button 
                        key={i} 
                        onClick={() => setActiveTool(tag)}
                        className={`text-xs font-medium px-4 py-2 rounded-full border transition-all duration-300 ${activeTool === tag ? 'border-blue-500 text-blue-600 bg-blue-50 shadow-sm scale-105' : 'border-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-900 cursor-pointer'}`}
                      >
                        {tag}
                      </button>
                    ))}
                 </div>
              </div>
            </div>
            <div className="flex-1 order-1 md:order-2">
              <h3 className="text-3xl font-bold mb-4">Select a writing tool</h3>
              <p className="text-gray-500 text-lg leading-relaxed">Choose from a wide array of AI tools to write social media ads, website, blog post</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col md:flex-row items-center gap-12 bg-gray-50/50 rounded-[2.5rem] p-8 md:p-16 border border-gray-100 transition-all hover:shadow-md hover:bg-gray-50 duration-300">
            <div className="flex-1">
              <h3 className="text-3xl font-bold mb-4">Fill in your product details</h3>
              <p className="text-gray-500 text-lg leading-relaxed">Explain with as many details as possible to the AI what you would like to write about</p>
            </div>
            <div className="flex-1 w-full">
               <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-6 max-w-md mx-auto relative">
                  <div>
                    <div className="text-xs font-bold text-gray-700 mb-2">Brand/Product name</div>
                    <input type="text" placeholder="e.g. Orbitron" className="h-10 px-3 bg-white border border-gray-200 rounded-lg w-full focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-700 mb-2">Describe your product</div>
                    <textarea placeholder="Write a short description..." className="h-24 p-3 bg-white border border-gray-200 rounded-lg w-full resize-none focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"></textarea>
                  </div>
                  <div className="flex justify-end relative">
                    <div className="absolute right-0 top-0 -mt-14 mr-4">
                      <div className="text-[10px] font-bold text-gray-500 mb-1">Choose a tone</div>
                      <div className="relative">
                        <button 
                          onClick={() => setIsToneOpen(!isToneOpen)}
                          className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-xs flex items-center gap-2 shadow-lg font-medium hover:border-blue-300 transition-colors"
                        >
                          <span className="text-base">{selectedTone.emoji}</span> {selectedTone.text} <span className="ml-2 text-gray-300">▼</span>
                        </button>
                        {isToneOpen && (
                          <div className="absolute top-full mt-1 right-0 bg-white border border-gray-100 shadow-xl rounded-lg w-36 overflow-hidden z-10 animate-fade-in-down">
                            {tones.map((tone, i) => (
                              <button 
                                key={i}
                                onClick={() => { setSelectedTone(tone); setIsToneOpen(false); }}
                                className="w-full text-left px-4 py-2 text-xs hover:bg-gray-50 flex items-center gap-2 transition-colors"
                              >
                                <span className="text-base">{tone.emoji}</span> {tone.text}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col md:flex-row items-center gap-12 bg-gray-50/50 rounded-[2.5rem] p-8 md:p-16 border border-gray-100 transition-all hover:shadow-md hover:bg-gray-50 duration-300">
            <div className="flex-1 order-2 md:order-1 w-full">
               <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 max-w-md mx-auto hover:shadow-lg transition-shadow duration-300">
                  <div className="flex justify-between items-start mb-6">
                     <div className="text-sm font-bold text-gray-800">50 copy</div>
                     <div className="space-y-2 bg-gray-50 p-3 rounded-lg border border-gray-100">
                        <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-2">Suggestions</div>
                        <div className="flex gap-2 mb-2">
                           <button className="text-[10px] font-medium bg-white border border-gray-200 px-3 py-1.5 rounded-md shadow-sm hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all">Make it friendly</button>
                           <button className="text-[10px] font-medium bg-white border border-gray-200 px-3 py-1.5 rounded-md shadow-sm hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all">Make it shorter</button>
                        </div>
                        <button className="text-[10px] font-medium bg-white border border-gray-200 px-3 py-1.5 rounded-md shadow-sm w-fit hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all">Improve the copy</button>
                     </div>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="h-2.5 bg-gray-100 rounded-full w-full relative overflow-hidden">
                      <div className="absolute top-0 left-0 h-full w-1/2 bg-gray-200 rounded-full animate-pulse"></div>
                    </div>
                    <div className="h-2.5 bg-gray-100 rounded-full w-5/6 relative overflow-hidden">
                      <div className="absolute top-0 left-0 h-full w-2/3 bg-gray-200 rounded-full animate-pulse" style={{animationDelay: '150ms'}}></div>
                    </div>
                    <div className="h-2.5 bg-gray-100 rounded-full w-4/6 relative overflow-hidden">
                      <div className="absolute top-0 left-0 h-full w-1/3 bg-gray-200 rounded-full animate-pulse" style={{animationDelay: '300ms'}}></div>
                    </div>
                  </div>
                  <button className="w-full bg-blue-500 hover:bg-blue-600 active:scale-95 transition-all text-white text-sm font-semibold py-3 rounded-lg shadow-md shadow-blue-500/30">Generate Copy 🪄</button>
               </div>
            </div>
            <div className="flex-1 order-1 md:order-2">
              <h3 className="text-3xl font-bold mb-4">Generate and improve existing copy</h3>
              <p className="text-gray-500 text-lg leading-relaxed">Our highly trained AI generate unique and human-like content in seconds</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
