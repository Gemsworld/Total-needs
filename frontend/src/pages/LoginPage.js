import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import { Button } from '../components/ui/button';
import { CheckCircle, Shield, TrendingUp, Users, Star, Mail } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('vendor');

  const handleGoogleLogin = () => {
    const redirectUrl = window.location.origin + '/dashboard';
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  const features = [
    { icon: Users, title: '5000+ Active Vendors', desc: 'Join our growing community' },
    { icon: TrendingUp, title: '300% Avg Growth', desc: 'Proven business results' },
    { icon: Shield, title: 'Verified Platform', desc: 'Secure and trusted' },
    { icon: Star, title: '4.8★ Rating', desc: 'Loved by thousands' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary via-blue-700 to-blue-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.08),transparent_50%)]"></div>
        
        <div className="relative z-10 flex flex-col justify-center px-12 text-white">
          <div className="mb-8">
            <Logo size="large" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 leading-tight">
            Welcome to<br />Total Needs
          </h1>
          
          <p className="text-xl text-white/90 mb-12">
            Nigeria's leading platform connecting customers with trusted local service providers
          </p>

          <div className="space-y-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{feature.title}</h3>
                    <p className="text-white/70 text-sm">{feature.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 text-center">
            <Logo size="large" className="mx-auto mb-4" />
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-heading font-bold mb-2">Get Started</h2>
              <p className="text-muted-foreground">
                Sign in or create your account to continue
              </p>
            </div>

            <div className="flex rounded-xl bg-gray-100 p-1 mb-8">
              <button
                onClick={() => setActiveTab('vendor')}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
                  activeTab === 'vendor'
                    ? 'bg-white text-primary shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                I'm a Vendor
              </button>
              <button
                onClick={() => setActiveTab('customer')}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
                  activeTab === 'customer'
                    ? 'bg-white text-primary shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                I'm a Customer
              </button>
            </div>

            {activeTab === 'vendor' ? (
              <div className="space-y-6">
                <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
                  <h3 className="font-bold text-gray-900 mb-3">For Vendors</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-success mr-2 mt-0.5 flex-shrink-0" />
                      <span>Create your business profile</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-success mr-2 mt-0.5 flex-shrink-0" />
                      <span>Manage bookings & inquiries</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-success mr-2 mt-0.5 flex-shrink-0" />
                      <span>Grow your customer base</span>
                    </li>
                  </ul>
                </div>

                <Button
                  onClick={handleGoogleLogin}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-white text-lg font-semibold rounded-2xl shadow-lg"
                  data-testid="vendor-google-login"
                >
                  <svg className="w-6 h-6 mr-3" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Continue with Google
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  By continuing, you agree to our{' '}
                  <a href="#" className="text-primary hover:underline">Terms</a> and{' '}
                  <a href="#" className="text-primary hover:underline">Privacy Policy</a>
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-success/5 rounded-2xl p-6 border border-success/10">
                  <h3 className="font-bold text-gray-900 mb-3">For Customers</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-success mr-2 mt-0.5 flex-shrink-0" />
                      <span>Find trusted service providers</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-success mr-2 mt-0.5 flex-shrink-0" />
                      <span>Read reviews & ratings</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-success mr-2 mt-0.5 flex-shrink-0" />
                      <span>Message vendors directly</span>
                    </li>
                  </ul>
                </div>

                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">No account needed to browse!</p>
                  <Button
                    onClick={() => navigate('/')}
                    variant="outline"
                    className="h-12 px-8 border-2 border-primary text-primary hover:bg-primary/5 rounded-xl"
                  >
                    Start Browsing
                  </Button>
                </div>

                <p className="text-center text-sm text-muted-foreground">
                  Want to save favorites?{' '}
                  <button onClick={handleGoogleLogin} className="text-primary hover:underline font-semibold">
                    Sign in with Google
                  </button>
                </p>
              </div>
            )}
          </div>

          <p className="text-center mt-6 text-sm text-muted-foreground">
            Need help? <a href="#" className="text-primary hover:underline">Contact Support</a>
          </p>
        </div>
      </div>
    </div>
  );
}
