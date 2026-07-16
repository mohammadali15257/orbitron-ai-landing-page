import React, { useState } from 'react';
import { Check } from 'lucide-react';

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: 'Starter',
      desc: 'Start with 2,000 word limit',
      monthlyPrice: '0',
      yearlyPrice: '0',
      features: ['1 language', '2 copywriting tools', 'Unlimited projects'],
      buttonText: 'Start for Free',
      highlighted: false
    },
    {
      name: 'Growth',
      desc: 'Up to 20,000 word limit',
      monthlyPrice: '15',
      yearlyPrice: '12',
      features: ['25+ languages', 'All copywriting tools', 'Unlimited projects'],
      buttonText: 'Try Now',
      highlighted: true
    },
    {
      name: 'Pro',
      desc: 'Up to 100,000 word limit',
      monthlyPrice: '60',
      yearlyPrice: '49',
      features: ['25+ languages', 'All copywriting tools', 'Unlimited projects'],
      buttonText: 'Try Now',
      highlighted: false
    }
  ];

  return (
    <section className="py-24 bg-white" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 tracking-tight">Choose a pricing plan</h2>
        
        <div className="flex justify-center items-center gap-4 mb-16">
          <span className={`text-sm font-bold transition-colors ${!isYearly ? 'text-gray-900' : 'text-gray-400 cursor-pointer hover:text-gray-600'}`} onClick={() => setIsYearly(false)}>Monthly</span>
          <button 
            onClick={() => setIsYearly(!isYearly)}
            className={`w-14 h-7 rounded-full relative transition-colors duration-300 focus:outline-none flex items-center ${isYearly ? 'bg-blue-500' : 'bg-gray-200 hover:bg-gray-300'}`}
          >
             <div className={`w-5 h-5 bg-white rounded-full absolute shadow-md transition-transform duration-300 ease-in-out ${isYearly ? 'translate-x-8' : 'translate-x-1'}`}></div>
          </button>
          <span className={`text-sm font-bold transition-colors ${isYearly ? 'text-gray-900' : 'text-gray-400 cursor-pointer hover:text-gray-600'}`} onClick={() => setIsYearly(true)}>Yearly</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto items-center">
          {plans.map((plan, index) => (
            <div key={index} className={`rounded-[2rem] p-8 md:p-10 transition-all duration-300 flex flex-col ${plan.highlighted ? 'bg-gray-50 border border-gray-100 shadow-xl md:scale-105 py-12 md:py-14' : 'bg-white border border-gray-200 hover:shadow-lg'}`}>
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-gray-500 text-sm mb-8">{plan.desc}</p>
              <div className="mb-10 flex items-end">
                <span className="text-6xl font-extrabold tracking-tight">${isYearly ? plan.yearlyPrice : plan.monthlyPrice}</span>
                <span className="text-gray-500 font-medium mb-2 ml-1">/mo</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-medium text-gray-700">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-blue-500" strokeWidth={3} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-full font-semibold transition-colors text-sm ${plan.highlighted ? 'bg-blue-500 text-white hover:bg-blue-600 shadow-lg shadow-blue-500/30' : 'bg-white text-blue-500 border border-blue-200 hover:bg-blue-50 hover:border-blue-300'}`}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
