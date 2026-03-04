import React, { useState } from 'react';
import { DollarSign, Check, X, Crown, Star, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { toast } from 'sonner';

const plans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'forever',
    description: 'Perfect for getting started',
    icon: Star,
    color: 'from-gray-500 to-gray-600',
    features: [
      { text: 'Basic profile listing', included: true },
      { text: 'Up to 3 photos', included: true },
      { text: 'Customer reviews', included: true },
      { text: 'Basic messaging', included: true },
      { text: 'Profile analytics', included: false },
      { text: 'Featured listing', included: false },
      { text: 'Priority support', included: false },
      { text: 'Verified badge', included: false }
    ],
    cta: 'Current Plan',
    popular: false
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 5000,
    period: 'month',
    description: 'Best for growing businesses',
    icon: Zap,
    color: 'from-primary to-blue-600',
    features: [
      { text: 'Everything in Free', included: true },
      { text: 'Unlimited photos', included: true },
      { text: 'Profile analytics', included: true },
      { text: 'Priority in search', included: true },
      { text: 'Featured listing', included: true },
      { text: '24/7 support', included: true },
      { text: 'Verified badge', included: false },
      { text: 'SMS notifications', included: false }
    ],
    cta: 'Upgrade to Premium',
    popular: true
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 15000,
    period: 'month',
    description: 'For established businesses',
    icon: Crown,
    color: 'from-yellow-500 to-orange-500',
    features: [
      { text: 'Everything in Premium', included: true },
      { text: 'Top featured placement', included: true },
      { text: 'Verified badge', included: true },
      { text: 'SMS notifications', included: true },
      { text: 'Booking calendar', included: true },
      { text: 'Advanced analytics', included: true },
      { text: 'Social media integration', included: true },
      { text: 'Dedicated account manager', included: true }
    ],
    cta: 'Upgrade to Pro',
    popular: false
  }
];

export default function SubscriptionPlans({ currentPlan = 'free', onUpgrade }) {
  const [selectedPlan, setSelectedPlan] = useState(currentPlan);

  const handleUpgrade = (planId) => {
    if (planId === 'free') {
      toast.info('You are on the Free plan');
      return;
    }
    if (onUpgrade) {
      onUpgrade(planId);
    } else {
      toast.success(`Redirecting to payment for ${planId} plan...`);
      // Will integrate with Paystack
    }
  };

  return (
    <div className="py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
          Choose Your Plan
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Grow your business with the right plan for your needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const isCurrentPlan = plan.id === currentPlan;
          
          return (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-8 border-2 transition-all duration-300 ${
                plan.popular
                  ? 'border-primary shadow-2xl scale-105 bg-white'
                  : 'border-gray-200 bg-white hover:border-primary/50 hover:shadow-xl'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-white px-4 py-1 rounded-full text-sm font-bold">
                    MOST POPULAR
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                <div className="mb-2">
                  <span className="text-4xl font-bold">₦{plan.price.toLocaleString()}</span>
                  {plan.price > 0 && (
                    <span className="text-muted-foreground">/{plan.period}</span>
                  )}
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    ) : (
                      <X className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5" />
                    )}
                    <span className={feature.included ? 'text-gray-700' : 'text-gray-400'}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <Button
                onClick={() => handleUpgrade(plan.id)}
                disabled={isCurrentPlan}
                className={`w-full h-12 rounded-xl font-semibold ${
                  plan.popular
                    ? 'bg-primary hover:bg-primary/90 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                }`}
              >
                {isCurrentPlan ? 'Current Plan' : plan.cta}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
