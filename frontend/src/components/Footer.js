import React, { useState } from 'react';
import { Facebook, Twitter, Instagram, Mail, Send } from 'lucide-react';
import Logo from './Logo';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { toast } from 'sonner';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      toast.success('Thanks for subscribing! We\'ll keep you updated.');
      setEmail('');
    }
  };

  return (
    <footer 
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0a1628 0%, #0f2847 100%)',
      }}
      data-testid="footer"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5"
           style={{
             backgroundImage: `
               linear-gradient(rgba(218, 165, 32, 0.3) 1px, transparent 1px),
               linear-gradient(90deg, rgba(218, 165, 32, 0.3) 1px, transparent 1px)
             `,
             backgroundSize: '40px 40px',
           }}>
      </div>

      {/* Top Border Accent */}
      <div 
        className="h-1 w-full"
        style={{
          background: 'linear-gradient(90deg, transparent, #DAA520, #FFD700, #DAA520, transparent)',
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo Section */}
          <div>
            <div className="mb-4">
              <Logo size="large" />
            </div>
            <p className="text-sm text-white/50 mb-4">Connecting Nigeria with trusted local vendors and artisans.</p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Mail].map((Icon, i) => (
                <a 
                  key={i}
                  href="#" 
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                  style={{
                    background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
                    border: '1px solid rgba(218, 165, 32, 0.3)',
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: '#DAA520' }} />
                </a>
              ))}
            </div>
          </div>
          
          {/* For Users */}
          <div>
            <h4 
              className="font-semibold mb-4"
              style={{ color: '#DAA520' }}
            >For Users</h4>
            <ul className="space-y-2 text-sm text-white/50">
              {['How It Works', 'Popular Services', 'Trust & Safety', 'Help Center'].map((item, i) => (
                <li key={i}>
                  <a href="#" className="hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* For Vendors */}
          <div>
            <h4 
              className="font-semibold mb-4"
              style={{ color: '#DAA520' }}
            >For Vendors</h4>
            <ul className="space-y-2 text-sm text-white/50">
              {['List Your Business', 'Pricing', 'Success Stories', 'Resources'].map((item, i) => (
                <li key={i}>
                  <a href="#" className="hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h4 
              className="font-semibold mb-4"
              style={{ color: '#DAA520' }}
            >Newsletter</h4>
            <p className="text-sm text-white/50 mb-4">Stay updated with the latest vendor listings and special offers.</p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="border-2 text-white placeholder:text-white/30"
                style={{
                  background: 'rgba(26, 54, 93, 0.5)',
                  borderColor: 'rgba(218, 165, 32, 0.3)',
                }}
              />
              <Button 
                type="submit" 
                className="w-full font-semibold"
                style={{
                  background: 'linear-gradient(135deg, #DAA520, #B8860B)',
                  color: '#0a1628',
                }}
              >
                <Send className="w-4 h-4 mr-2" />
                Subscribe
              </Button>
            </form>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div 
          className="pt-8"
          style={{ borderTop: '1px solid rgba(218, 165, 32, 0.2)' }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-white/40">
            <div className="flex flex-wrap gap-4">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item, i) => (
                <a key={i} href="#" className="hover:text-white transition-colors">{item}</a>
              ))}
            </div>
            <div className="text-center md:text-right">
              <p>&copy; 2026 Total Needs. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
