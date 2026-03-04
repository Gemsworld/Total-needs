import React from 'react';
import { Search, UserCheck, MessageCircle, CheckCircle } from 'lucide-react';

const steps = [
  {
    id: 1,
    icon: Search,
    title: 'Search & Discover',
    description: 'Find trusted service providers near you by searching for what you need',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 2,
    icon: UserCheck,
    title: 'Compare & Choose',
    description: 'Review profiles, ratings, and prices to select the best vendor for your needs',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 3,
    icon: MessageCircle,
    title: 'Connect & Chat',
    description: 'Message vendors directly through our platform to discuss your requirements',
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 4,
    icon: CheckCircle,
    title: 'Book & Review',
    description: 'Hire with confidence and share your experience to help others',
    color: 'from-green-500 to-emerald-500'
  }
];

export default function HowItWorks() {
  return (
    <div className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full">
            <span className="text-sm font-semibold text-primary">🚀 Simple Process</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            How Total Needs Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Finding the right service provider has never been easier
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-green-200 -translate-y-1/2"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.id} className="relative">
                  <div className="relative bg-white rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group hover:scale-105 transform">
                    <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-lg">{step.id}</span>
                    </div>

                    <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" strokeWidth={2} />
                    </div>

                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}