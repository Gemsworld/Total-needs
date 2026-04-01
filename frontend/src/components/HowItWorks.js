import React from 'react';
import { Search, UserCheck, MessageCircle, CheckCircle } from 'lucide-react';

const steps = [
  {
    id: 1,
    icon: Search,
    title: 'Search for Services',
    description: 'Search for the service you need using our easy search bar',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 2,
    icon: UserCheck,
    title: 'Browse Artisans',
    description: 'Browse verified local artisans with ratings and reviews',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 3,
    icon: MessageCircle,
    title: 'Contact Instantly',
    description: 'Contact or request service instantly via chat or WhatsApp',
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 4,
    icon: CheckCircle,
    title: 'Get the Job Done',
    description: 'Hire with confidence and get the job done professionally',
    color: 'from-green-500 to-emerald-500'
  }
];

export default function HowItWorks() {
  return (
    <div className="bg-white py-20 md:py-28" id="how-it-works" data-testid="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full">
            <span className="text-sm font-semibold text-primary">How It Works</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Finding the right service provider has never been easier. Follow these simple steps.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-green-200 -translate-y-1/2"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.id} className="relative" data-testid={`step-${step.id}`}>
                  <div className="relative bg-white rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group hover:scale-105 transform">
                    {/* Step Number */}
                    <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-lg">{step.id}</span>
                    </div>

                    {/* Icon */}
                    <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" strokeWidth={2} />
                    </div>

                    {/* Content */}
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

        {/* Additional Guide Info */}
        <div className="mt-16 bg-gradient-to-br from-primary/5 to-blue-50 rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">5000+</div>
              <p className="text-muted-foreground">Verified Artisans</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-success mb-2">100%</div>
              <p className="text-muted-foreground">Satisfaction Guarantee</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-destructive mb-2">24/7</div>
              <p className="text-muted-foreground">Customer Support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
