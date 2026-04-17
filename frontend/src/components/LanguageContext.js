import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const translations = {
  en: {
    // Common
    search: 'Search',
    findVendors: 'Find Vendors',
    login: 'Login',
    logout: 'Logout',
    dashboard: 'Dashboard',
    home: 'Home',
    
    // Landing Page
    heroTitle: 'Find Trusted Local Vendors',
    heroSubtitle: 'Across Nigeria',
    heroDescription: 'Connect with skilled artisans, service providers, and businesses in your area',
    searchPlaceholder: 'What service do you need?',
    locationPlaceholder: 'Enter your location',
    useGPS: 'Use GPS',
    
    // Categories
    categories: 'Categories',
    homeServices: 'Home Services',
    beautyWellness: 'Beauty & Wellness',
    techDigital: 'Tech & Digital',
    automotive: 'Automotive',
    education: 'Education',
    eventsFood: 'Events & Food',
    
    // Vendor
    verified: 'Verified',
    reviews: 'reviews',
    noReviews: 'No reviews yet',
    contactVendor: 'Contact Vendor',
    bookAppointment: 'Book Appointment',
    shareVendor: 'Share',
    
    // Dashboard
    welcomeBack: 'Welcome back',
    profileActive: 'Profile Active',
    editProfile: 'Edit Your Profile',
    createProfile: 'Create Your Vendor Profile',
    saveProfile: 'Save Profile',
    updateProfile: 'Update Profile',
    
    // Subscription
    choosePlan: 'Choose Your Plan',
    currentPlan: 'Current Plan',
    upgrade: 'Upgrade',
    free: 'Free',
    premium: 'Premium',
    pro: 'Pro',
    
    // Bookings
    bookings: 'Bookings',
    pendingBookings: 'Pending Bookings',
    confirm: 'Confirm',
    decline: 'Decline',
    
    // Messages
    chat: 'Chat',
    sendMessage: 'Send Message',
    typeMessage: 'Type your message...',
    noMessages: 'No messages yet',
  },
  pcm: {  // Nigerian Pidgin
    // Common
    search: 'Search',
    findVendors: 'Find People Wey Dey Work',
    login: 'Enter',
    logout: 'Comot',
    dashboard: 'Dashboard',
    home: 'Home',
    
    // Landing Page
    heroTitle: 'Find People Wey You Fit Trust',
    heroSubtitle: 'For Nigeria',
    heroDescription: 'Connect with people wey sabi work for your area',
    searchPlaceholder: 'Wetin you dey find?',
    locationPlaceholder: 'Where you dey?',
    useGPS: 'Use GPS',
    
    // Categories
    categories: 'Categories',
    homeServices: 'House Work',
    beautyWellness: 'Fine Boy/Girl Tins',
    techDigital: 'Tech Work',
    automotive: 'Motor Work',
    education: 'Teaching',
    eventsFood: 'Party & Chop',
    
    // Vendor
    verified: 'Confirmed',
    reviews: 'talk wey people talk',
    noReviews: 'Nobody don talk anything yet',
    contactVendor: 'Contact Am',
    bookAppointment: 'Book Time',
    shareVendor: 'Share',
    
    // Dashboard
    welcomeBack: 'Welcome back',
    profileActive: 'Profile Dey Active',
    editProfile: 'Change Your Profile',
    createProfile: 'Create Your Profile',
    saveProfile: 'Save Am',
    updateProfile: 'Update Am',
    
    // Subscription
    choosePlan: 'Choose Your Plan',
    currentPlan: 'Your Plan Now',
    upgrade: 'Level Up',
    free: 'Free',
    premium: 'Better',
    pro: 'Best',
    
    // Bookings
    bookings: 'Bookings',
    pendingBookings: 'Bookings Wey Dey Wait',
    confirm: 'Confirm',
    decline: 'No Gree',
    
    // Messages
    chat: 'Yarn',
    sendMessage: 'Send Message',
    typeMessage: 'Type wetin you wan talk...',
    noMessages: 'Una never yarn',
  },
  yo: {  // Yoruba
    // Common
    search: 'Wa',
    findVendors: 'Wa Awon Ti O N Sise',
    login: 'Wole',
    logout: 'Jade',
    dashboard: 'Dashboard',
    home: 'Ile',
    
    // Landing Page
    heroTitle: 'Wa Awon Ti O Le Gbagbo',
    heroSubtitle: 'Ni Nigeria',
    heroDescription: 'Sopọ pẹlu awọn oṣiṣẹ ti o mọ iṣẹ ni agbegbe rẹ',
    searchPlaceholder: 'Kini o n wa?',
    locationPlaceholder: 'Nibo ni o wa?',
    useGPS: 'Lo GPS',
    
    // Categories
    categories: 'Awọn Ẹka',
    homeServices: 'Iṣẹ Ile',
    beautyWellness: 'Ẹwa',
    techDigital: 'Imọ-ẹrọ',
    automotive: 'Ọkọ',
    education: 'Ẹkọ',
    eventsFood: 'Ayẹyẹ ati Ounjẹ',
    
    // Vendor
    verified: 'Ti a fọwọsi',
    reviews: 'atunwo',
    noReviews: 'Ko si atunwo sibẹsibẹ',
    contactVendor: 'Kan Si',
    bookAppointment: 'Ṣe Ipade',
    shareVendor: 'Pin',
    
    // Dashboard
    welcomeBack: 'Kaabo pada',
    profileActive: 'Profaili Ti Ṣiṣẹ',
    editProfile: 'Ṣatunkọ Profaili Rẹ',
    createProfile: 'Ṣẹda Profaili Rẹ',
    saveProfile: 'Fi Pamọ',
    updateProfile: 'Ṣe Imudojuiwọn',
    
    // Subscription
    choosePlan: 'Yan Eto Rẹ',
    currentPlan: 'Eto Lọwọlọwọ',
    upgrade: 'Gbe Ga',
    free: 'Ọfẹ',
    premium: 'Dara Julọ',
    pro: 'Daradara Julọ',
    
    // Bookings
    bookings: 'Awọn Ipade',
    pendingBookings: 'Awọn Ipade Ti O Nduro',
    confirm: 'Jẹrisi',
    decline: 'Kọ',
    
    // Messages
    chat: 'Sọrọ',
    sendMessage: 'Fi Ifiranṣẹ Ranṣẹ',
    typeMessage: 'Tẹ ohun ti o fẹ sọ...',
    noMessages: 'Ko si ifiranṣẹ sibẹsibẹ',
  },
  ha: {  // Hausa
    // Common
    search: 'Bincike',
    findVendors: 'Nemo Masu Sana\'a',
    login: 'Shiga',
    logout: 'Fita',
    dashboard: 'Dashboard',
    home: 'Gida',
    
    // Landing Page
    heroTitle: 'Nemo Masu Sana\'a Amintattu',
    heroSubtitle: 'A Najeriya',
    heroDescription: 'Haɗu da ƙwararru a yankinku',
    searchPlaceholder: 'Menene kuke nema?',
    locationPlaceholder: 'Ina kuke?',
    useGPS: 'Yi amfani da GPS',
    
    // Categories
    categories: 'Rukuni',
    homeServices: 'Ayyukan Gida',
    beautyWellness: 'Kyau',
    techDigital: 'Fasaha',
    automotive: 'Mota',
    education: 'Ilimi',
    eventsFood: 'Bukukuwa da Abinci',
    
    // Vendor
    verified: 'An tabbatar',
    reviews: 'sharhi',
    noReviews: 'Babu sharhi tukuna',
    contactVendor: 'Tuntuɓi',
    bookAppointment: 'Yi Alƙawari',
    shareVendor: 'Raba',
    
    // Dashboard
    welcomeBack: 'Barka da dawowa',
    profileActive: 'Bayanan Ku Na Aiki',
    editProfile: 'Gyara Bayananku',
    createProfile: 'Ƙirƙiri Bayananku',
    saveProfile: 'Ajiye',
    updateProfile: 'Sabunta',
    
    // Subscription
    choosePlan: 'Zaɓi Shirinku',
    currentPlan: 'Shirin Yanzu',
    upgrade: 'Haɓaka',
    free: 'Kyauta',
    premium: 'Mafi Kyau',
    pro: 'Mafi Kyau Duka',
    
    // Bookings
    bookings: 'Alƙawura',
    pendingBookings: 'Alƙawura Masu Jira',
    confirm: 'Tabbatar',
    decline: 'Ƙi',
    
    // Messages
    chat: 'Tattaunawa',
    sendMessage: 'Aika Saƙo',
    typeMessage: 'Rubuta saƙonku...',
    noMessages: 'Babu saƙo tukuna',
  },
  ig: {  // Igbo
    // Common
    search: 'Chọọ',
    findVendors: 'Chọta Ndị Na-arụ Ọrụ',
    login: 'Banye',
    logout: 'Pụọ',
    dashboard: 'Dashboard',
    home: 'Ụlọ',
    
    // Landing Page
    heroTitle: 'Chọta Ndị Ị Nwere Ike Ịtụkwasị Obi',
    heroSubtitle: 'Na Nigeria',
    heroDescription: 'Jikọọ na ndị ọkachamara na mpaghara gị',
    searchPlaceholder: 'Gịnị ka ịchọrọ?',
    locationPlaceholder: 'Ebee ka ị nọ?',
    useGPS: 'Jiri GPS',
    
    // Categories
    categories: 'Ụdị',
    homeServices: 'Ọrụ Ụlọ',
    beautyWellness: 'Mma',
    techDigital: 'Teknụzụ',
    automotive: 'Ụgbọala',
    education: 'Agụmakwụkwọ',
    eventsFood: 'Emume na Nri',
    
    // Vendor
    verified: 'Akwadoro',
    reviews: 'ntụle',
    noReviews: 'Enweghị ntụle ọ bụla',
    contactVendor: 'Kpọtụrụ',
    bookAppointment: 'Họpụta Oge',
    shareVendor: 'Kesaa',
    
    // Dashboard
    welcomeBack: 'Nnọọ azụ',
    profileActive: 'Profaịlụ Na-arụ Ọrụ',
    editProfile: 'Dezie Profaịlụ Gị',
    createProfile: 'Mepụta Profaịlụ Gị',
    saveProfile: 'Chekwaa',
    updateProfile: 'Melite',
    
    // Subscription
    choosePlan: 'Họrọ Atụmatụ Gị',
    currentPlan: 'Atụmatụ Ugbu a',
    upgrade: 'Kwalite',
    free: 'N\'efu',
    premium: 'Mma Karịa',
    pro: 'Kachasị Mma',
    
    // Bookings
    bookings: 'Nkwekọrịta',
    pendingBookings: 'Nkwekọrịta Na-echere',
    confirm: 'Kwado',
    decline: 'Jụ',
    
    // Messages
    chat: 'Kparịta Ụka',
    sendMessage: 'Zipu Ozi',
    typeMessage: 'Dee ihe ị chọrọ ịkwu...',
    noMessages: 'Enweghị ozi ọ bụla',
  },
};

const LanguageContext = createContext(null);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    return { language: 'en', setLanguage: () => {}, t: (key) => translations.en[key] || key };
  }
  return context;
};

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState('en');

  useEffect(() => {
    // Load language from localStorage
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage && translations[savedLanguage]) {
      setLanguageState(savedLanguage);
    }
  }, []);

  const setLanguage = async (lang) => {
    if (!translations[lang]) return;
    
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    
    // Update on backend if logged in
    try {
      await axios.put(`${API}/users/language`, { language: lang }, { withCredentials: true });
    } catch (err) {
      // User might not be logged in, that's expected
      console.debug('Language preference not saved to server:', err.message);
    }
  };

  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, translations }}>
      {children}
    </LanguageContext.Provider>
  );
}

export default LanguageContext;
