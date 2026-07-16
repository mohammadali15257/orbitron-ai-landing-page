import React, { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 top-0 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full border-[3px] border-blue-500 border-r-transparent animate-spin-slow" style={{ animationDuration: '3s' }}></div>
            <span className="font-bold text-xl tracking-tight">orbitron.ai</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">How it Works</a>
            <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">Pricing</a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">Learn</a>
            <a href="#faq" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">FAQ</a>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <a href="#" className="text-sm font-medium text-blue-500 hover:text-blue-700 transition-colors">Sign In</a>
            <a href="#" className="text-sm font-medium border border-blue-500 text-blue-500 px-5 py-2 rounded-full hover:bg-blue-50 transition-colors">Start for free</a>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-black focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 shadow-lg absolute w-full left-0 animate-fade-in-down">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a href="#how-it-works" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-blue-500 hover:bg-gray-50 rounded-md transition-colors">How it Works</a>
            <a href="#pricing" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-blue-500 hover:bg-gray-50 rounded-md transition-colors">Pricing</a>
            <a href="#" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-blue-500 hover:bg-gray-50 rounded-md transition-colors">Learn</a>
            <a href="#faq" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-blue-500 hover:bg-gray-50 rounded-md transition-colors">FAQ</a>
            <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-3">
              <a href="#" className="text-center block text-base font-bold text-blue-500 py-3 rounded-lg hover:bg-blue-50">Sign In</a>
              <a href="#" className="text-center block text-base font-bold bg-blue-500 text-white py-3 rounded-full shadow-md">Start for free</a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
