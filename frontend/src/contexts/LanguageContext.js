import React, { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.dashboard': 'Dashboard',
    'nav.login': 'Vendor Login',
    'nav.logout': 'Logout',
    
    // Hero
    'hero.badge': "🇳🇬 Nigeria's #1 Local Services Platform",
    'hero.title': 'Find Trusted Local Vendors',
    'hero.subtitle': 'Across Nigeria',
    'hero.description': 'Connect with skilled artisans, service providers, and businesses in your area',
    'hero.search.placeholder': 'What service do you need? (e.g., barber, plumber, web developer)',
    'hero.search.button': 'Search',
    'hero.location.placeholder': 'Enter your location (e.g., Abuja, Lagos, Port Harcourt)',
    'hero.gps.button': 'Use GPS',
    'hero.find.button': 'Find Vendors',
    'hero.popular': 'Popular searches:',
    
    // Stats
    'stats.vendors': 'Active Vendors',
    'stats.customers': 'Happy Customers',
    'stats.cities': 'Cities Covered',
    'stats.rating': 'Average Rating',
    
    // Categories
    'categories.title': 'Explore Our Services',
    'categories.subtitle': 'Find trusted professionals across Nigeria for all your needs',
    'categories.expand': 'Expand',
    'categories.collapse': 'Collapse',
    'categories.available': 'services available',
    
    // Vendor
    'vendor.verified': 'Verified',
    'vendor.reviews': 'reviews',
    'vendor.viewProfile': 'View Profile',
    'vendor.contact': 'Contact',
    'vendor.share': 'Share',
    'vendor.book': 'Book Appointment',
    
    // Common
    'common.learnMore': 'Learn More',
    'common.getStarted': 'Get Started',
    'common.viewAll': 'View All',
    'common.close': 'Close',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.submit': 'Submit'
  },
  pidgin: {
    // Navigation
    'nav.home': 'Home',
    'nav.dashboard': 'Dashboard',
    'nav.login': 'Vendor Login',
    'nav.logout': 'Logout',
    
    // Hero
    'hero.badge': "🇳🇬 Naija Number 1 Local Services Platform",
    'hero.title': 'Find Trusted Local Vendors',
    'hero.subtitle': 'For All Naija',
    'hero.description': 'Connect with skilled artisans, service people, and businesses for your area',
    'hero.search.placeholder': 'Wetin you dey find? (like barber, plumber, web developer)',
    'hero.search.button': 'Search',
    'hero.location.placeholder': 'Where you dey? (like Abuja, Lagos, Port Harcourt)',
    'hero.gps.button': 'Use GPS',
    'hero.find.button': 'Find Vendors',
    'hero.popular': 'Popular searches:',
    
    // Stats
    'stats.vendors': 'Active Vendors',
    'stats.customers': 'Happy Customers',
    'stats.cities': 'Cities Wey We Dey',
    'stats.rating': 'Average Rating',
    
    // Categories
    'categories.title': 'Check Our Services',
    'categories.subtitle': 'Find trusted professionals for all Naija for anything wey you need',
    'categories.expand': 'Open',
    'categories.collapse': 'Close',
    'categories.available': 'services wey dey',
    
    // Vendor
    'vendor.verified': 'Verified',
    'vendor.reviews': 'reviews',
    'vendor.viewProfile': 'See Profile',
    'vendor.contact': 'Contact',
    'vendor.share': 'Share',
    'vendor.book': 'Book Appointment',
    
    // Common
    'common.learnMore': 'Learn More',
    'common.getStarted': 'Start Now',
    'common.viewAll': 'See All',
    'common.close': 'Close',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.submit': 'Send'
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');

  const t = (key) => {
    return translations[language][key] || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'pidgin' : 'en');
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2"
    >
      <span className="text-lg">🇳🇬</span>
      <span>{language === 'en' ? 'English' : 'Pidgin'}</span>
    </button>
  );
}
