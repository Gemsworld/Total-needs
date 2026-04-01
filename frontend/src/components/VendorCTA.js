import React from 'react';
import { Button } from './ui/button';
import { CheckCircle, TrendingUp, Users, Award } from 'lucide-react';

export default function VendorCTA() {
  return (
    <div className="relative bg-white py-20 md:py-28 overflow-hidden" data-testid="vendor-cta">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-block mb-6 px-4 py-2 bg-success/10 rounded-full">
              <span className="text-sm font-semibold text-success">For Business Owners</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
              Grow Your Business with{' '}
              <span className="bg-gradient-to-r from-success to-emerald-600 bg-clip-text text-transparent">
                Total Needs
              </span>
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Join thousands of successful vendors reaching customers across Nigeria. 
              Get discovered, build your reputation, and grow your revenue.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: Users, text: 'Connect with thousands of ready-to-buy customers' },
                { icon: TrendingUp, text: 'Increase your bookings by up to 300%' },
                { icon: Award, text: 'Build trust with verified reviews and ratings' },
                { icon: CheckCircle, text: 'Manage everything from one dashboard' }
              ].map((feature, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-success/10 flex items-center justify-center mt-1">
                    <feature.icon className="w-4 h-4 text-success" />
                  </div>
                  <p className="text-base text-gray-700">{feature.text}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                data-testid="vendor-signup-button"
                size="lg"
                onClick={() => {
                  const redirectUrl = window.location.origin + '/dashboard';
                  window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
                }}
                className="h-16 px-10 bg-success hover:bg-success/90 text-white text-lg font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all"
              >
                Start Free Today
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="h-16 px-10 border-2 border-success text-success hover:bg-success/5 text-lg font-semibold rounded-2xl transition-all"
              >
                Learn More
              </Button>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              <strong>Limited Time:</strong> First 3 months completely FREE. No credit card required.
            </p>
          </div>

          <div className="order-1 lg:order-2 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] md:aspect-[3/4]">
              <img
                src="https://images.unsplash.com/photo-1659904577828-85836db5a45f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1Mjh8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwYnVzaW5lc3MlMjBwcm9mZXNzaW9uYWxzJTIwTmlnZXJpYW4lMjB3b3JrZXJzfGVufDB8fHx8MTc3NTA0MTkxNHww&ixlib=rb-4.1.0&q=85"
                alt="Nigerian Professional"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-success/20 to-transparent"></div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-success to-emerald-600 flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">300%</p>
                  <p className="text-sm text-muted-foreground">Avg. Growth Rate</p>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-2xl p-4 border border-gray-100">
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white"></div>
                  ))}
                </div>
                <p className="text-sm font-semibold">5000+ Vendors</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
