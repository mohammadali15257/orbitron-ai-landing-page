import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState('Resume');
  const tabs = ['Resume', 'Resources', 'Premium Services'];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-8">
          <h2 className="text-4xl md:text-5xl font-bold max-w-md tracking-tight leading-tight">Generate copy quickly and easily</h2>
          <div className="max-w-md md:mt-2">
            <p className="text-gray-500 mb-6 text-lg leading-relaxed">
              Our AI generator is designed to streamline the copywriting process, allowing you to generate high-quality content with just a few clicks.
            </p>
            <button className="bg-blue-500 hover:bg-blue-600 transition-colors text-white font-medium px-8 py-3.5 rounded-full shadow-lg shadow-blue-500/30 active:scale-95 duration-200">
              Install Plugin
            </button>
          </div>
        </div>
        
        {/* Fake Dashboard Image/UI */}
        <div className="relative mx-auto rounded-2xl shadow-2xl border border-gray-200 overflow-hidden bg-gray-50 aspect-[16/10] md:aspect-[16/8] group">
          {/* Mac window header */}
          <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-2">
             <button className="w-3 h-3 rounded-full bg-red-400 hover:bg-red-500 transition-colors"></button>
             <button className="w-3 h-3 rounded-full bg-yellow-400 hover:bg-yellow-500 transition-colors"></button>
             <button className="w-3 h-3 rounded-full bg-green-400 hover:bg-green-500 transition-colors"></button>
             <div className="mx-auto text-xs text-gray-500 font-medium">Drafts - Pix Resume - Resume Builder Website -</div>
          </div>
          {/* Mock content */}
          <div className="p-6 h-full flex flex-col md:flex-row gap-6">
             <div className="w-1/4 bg-white rounded-xl border border-gray-200 p-5 hidden md:block shadow-sm">
               <div className="flex items-center gap-2 mb-6 hover:opacity-80 cursor-pointer transition-opacity">
                 <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold shadow-md">O</div>
                 <span className="font-bold text-sm">orbitron.ai</span>
               </div>
               <div className="space-y-2">
                 {['Dashboard', 'Templates', 'My Resumes', 'Cover Letters', 'Settings'].map((item, i) => (
                   <button key={i} className={`flex items-center gap-3 w-full text-left px-3 py-2 rounded-lg transition-colors text-sm font-medium ${i === 2 ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'text-gray-600 hover:bg-gray-50'}`}>
                     <div className={`w-4 h-4 rounded ${i === 2 ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                     {item}
                   </button>
                 ))}
               </div>
             </div>
             <div className="flex-1 bg-white rounded-xl border border-gray-200 p-8 shadow-sm flex flex-col relative overflow-hidden">
                {/* Header nav */}
                <div className="flex flex-col md:flex-row justify-between items-center border-b border-gray-100 pb-4 mb-8 gap-4">
                  <div className="text-xl font-bold text-blue-500 cursor-pointer">Pix Resume</div>
                  <div className="flex flex-wrap gap-4 text-xs font-medium text-gray-500">
                    {tabs.map((tab, i) => (
                      <button 
                        key={i} 
                        onClick={() => setActiveTab(tab)}
                        className={`transition-colors ${activeTab === tab ? 'text-blue-500 font-bold border-b-2 border-blue-500' : 'hover:text-gray-900'}`}
                      >
                        {tab} {activeTab !== tab && '▼'}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button className="text-xs font-bold px-4 py-2 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">Login</button>
                    <button className="text-xs font-bold px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 shadow-sm transition-colors active:scale-95">Register</button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-4xl font-extrabold max-w-sm mb-4 leading-tight">{activeTab === 'Resume' ? 'Create a Job-Ready Resume in Minutes' : `Explore ${activeTab} Tools`}</div>
                    <p className="text-gray-500 text-sm max-w-xs mb-8">
                      {activeTab === 'Resume' ? 'Create your resume easily with our free builder and professional templates.' : `Discover AI-powered ${activeTab.toLowerCase()} to boost your career.`}
                    </p>
                    <button className="bg-blue-500 text-white px-6 py-2.5 rounded-full font-medium w-fit text-sm shadow-md hover:bg-blue-600 active:scale-95 transition-all">
                      {activeTab === 'Resume' ? 'Build My Resume' : 'Get Started'}
                    </button>
                  </motion.div>
                </AnimatePresence>
                
                {/* Floating mock elements with hover animations */}
                <motion.div 
                  whileHover={{ y: -10, rotate: -2 }}
                  className="absolute bottom-4 right-10 w-48 h-64 bg-white shadow-2xl rounded-lg border border-gray-100 rotate-[-5deg] z-10 flex flex-col p-4 cursor-pointer transition-transform duration-300"
                >
                  <div className="w-full h-20 bg-blue-50 rounded mb-2 overflow-hidden relative">
                    <div className="absolute top-2 left-2 w-8 h-8 rounded-full bg-blue-200"></div>
                  </div>
                  <div className="h-2 w-3/4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-2 w-1/2 bg-gray-200 rounded mb-6"></div>
                  <div className="space-y-2 mt-auto">
                    <div className="h-2 w-full bg-gray-100 rounded"></div>
                    <div className="h-2 w-full bg-gray-100 rounded"></div>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -10, rotate: 12 }}
                  className="absolute top-1/4 right-40 w-40 h-56 bg-white shadow-xl rounded-lg border border-gray-100 rotate-[10deg] flex flex-col p-4 cursor-pointer transition-transform duration-300 hidden md:flex"
                >
                   <div className="h-3 w-1/2 bg-gray-300 rounded mb-4"></div>
                   <div className="space-y-3">
                    <div className="h-2 w-full bg-gray-100 rounded"></div>
                    <div className="h-2 w-full bg-gray-100 rounded"></div>
                    <div className="h-2 w-5/6 bg-gray-100 rounded"></div>
                    <div className="h-2 w-4/6 bg-gray-100 rounded"></div>
                  </div>
                  <div className="mt-auto h-6 w-full bg-blue-50 rounded border border-blue-100"></div>
                </motion.div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
