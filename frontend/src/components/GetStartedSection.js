import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Search, Briefcase, ArrowRight } from 'lucide-react';

export default function GetStartedSection() {
  const handleFindService = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBecomeVendor = () => {
    const redirectUrl = window.location.origin + '/dashboard';
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 py-20 md:py-28" data-testid="get-started-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full">
            <span className="text-sm font-semibold text-primary">Get Started Today</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you need a service or want to offer your skills, we've got you covered
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Request a Service */}
          <div className="group relative bg-white rounded-3xl p-8 md:p-10 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden" data-testid="request-service-card">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Search className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                Request a Service
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Looking for a trusted artisan or service provider? Browse our verified professionals and get the job done right.
              </p>

              <ul className="space-y-2 mb-8">
                <li className="flex items-center text-sm text-gray-600">
                  <ArrowRight className="w-4 h-4 text-primary mr-2" />
                  Search thousands of verified vendors
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <ArrowRight className="w-4 h-4 text-primary mr-2" />
                  Compare ratings and reviews
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <ArrowRight className="w-4 h-4 text-primary mr-2" />
                  Contact vendors directly
                </li>
              </ul>

              <Button
                onClick={handleFindService}
                size="lg"
                className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                data-testid="request-service-btn"
              >
                <Search className="w-5 h-5 mr-2" />
                Find a Service
              </Button>
            </div>
          </div>

          {/* Offer a Service */}
          <div className="group relative bg-white rounded-3xl p-8 md:p-10 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden" data-testid="offer-service-card">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-success/10 to-success/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-success to-emerald-600 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Briefcase className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold mb-3 group-hover:text-success transition-colors">
                Offer a Service
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Are you a skilled artisan or service provider? Join our platform and grow your business today.
              </p>

              <ul className="space-y-2 mb-8">
                <li className="flex items-center text-sm text-gray-600">
                  <ArrowRight className="w-4 h-4 text-success mr-2" />
                  Create your professional profile
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <ArrowRight className="w-4 h-4 text-success mr-2" />
                  Reach thousands of customers
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <ArrowRight className="w-4 h-4 text-success mr-2" />
                  Manage bookings easily
                </li>
              </ul>

              <Button
                onClick={handleBecomeVendor}
                size="lg"
                className="w-full h-14 bg-success hover:bg-success/90 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                data-testid="start-business-btn"
              >
                <Briefcase className="w-5 h-5 mr-2" />
                Start a Business
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
