import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 rounded-full border-[3px] border-blue-500 border-r-transparent animate-spin-slow"></div>
              <span className="font-bold text-lg tracking-tight">orbitron.ai</span>
            </div>
            <p className="text-xs text-gray-500 mb-6 leading-relaxed max-w-xs">
              Automatically generate blog articles, website copy, landing pages & digital ads for your business in seconds.
            </p>
            <div className="flex gap-2">
              <a href="#" className="w-8 h-8 rounded bg-blue-100 flex items-center justify-center text-blue-500 hover:bg-blue-500 hover:text-white transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded bg-blue-100 flex items-center justify-center text-blue-500 hover:bg-blue-500 hover:text-white transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded bg-blue-100 flex items-center justify-center text-blue-500 hover:bg-blue-500 hover:text-white transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded bg-blue-100 flex items-center justify-center text-blue-500 hover:bg-blue-500 hover:text-white transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-xs mb-6 text-gray-900">Orbitron</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-xs text-gray-500 hover:text-gray-900 transition-colors font-medium">Install</a></li>
              <li><a href="#" className="text-xs text-gray-500 hover:text-gray-900 transition-colors font-medium">Watch Demo</a></li>
              <li><a href="#" className="text-xs text-gray-500 hover:text-gray-900 transition-colors font-medium">Features</a></li>
              <li><a href="#" className="text-xs text-gray-500 hover:text-gray-900 transition-colors font-medium">Pricing</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-xs mb-6 text-gray-900">Info</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-xs text-gray-500 hover:text-gray-900 transition-colors font-medium">Contact Us</a></li>
              <li><a href="#" className="text-xs text-gray-500 hover:text-gray-900 transition-colors font-medium">Roadmap</a></li>
              <li><a href="#" className="text-xs text-gray-500 hover:text-gray-900 transition-colors font-medium">Become an Affiliate</a></li>
              <li><a href="#" className="text-xs text-gray-500 hover:text-gray-900 transition-colors font-medium">FAQ</a></li>
            </ul>
          </div>
          
          <div className="col-span-1">
            <h4 className="font-bold text-xs mb-6 text-gray-900">Subscribe</h4>
            <p className="text-xs text-gray-500 mb-4 font-medium leading-relaxed">Join our newsletter to stay up to date on features and releases.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Enter your email" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500 bg-gray-50" />
              <button className="bg-blue-500 text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-blue-600 transition-colors shadow-sm">Subscribe</button>
            </div>
            <p className="text-[10px] text-gray-400 mt-4 font-medium">
              By subscribing you agree to with our <a href="#" className="underline hover:text-gray-600 transition-colors">Privacy Policy</a>
            </p>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-100 gap-4">
           <div className="flex gap-6">
             <a href="#" className="text-[10px] font-bold text-gray-400 hover:text-gray-900 transition-colors">Privacy Policy</a>
             <a href="#" className="text-[10px] font-bold text-gray-400 hover:text-gray-900 transition-colors">Terms of Service</a>
             <a href="#" className="text-[10px] font-bold text-gray-400 hover:text-gray-900 transition-colors">Cookies Settings</a>
           </div>
           <div className="text-[10px] font-bold text-gray-400">
             2022 Orbitron. All right reserved.
           </div>
        </div>
      </div>
    </footer>
  );
}
