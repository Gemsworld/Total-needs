// API Configuration - Expo
import Constants from 'expo-constants';

// API URL - Replace with your production URL when deploying
export const API_URL = Constants.expoConfig?.extra?.apiUrl || 'https://local-artisans-6.preview.emergentagent.com/api';

// App Configuration
export const APP_CONFIG = {
  appName: 'Total Needs',
  version: '1.0.0',
  defaultLanguage: 'en',
  supportedLanguages: ['en', 'ha', 'yo', 'ig'],
  
  // Subscription Pricing (NGN)
  pricing: {
    free: 0,
    premium: 5000,
    pro: 15000,
  },
  
  // Map Configuration
  map: {
    defaultRegion: {
      latitude: 9.0820,
      longitude: 8.6753,
      latitudeDelta: 5,
      longitudeDelta: 5,
    },
  },
};

// Colors matching web app theme
export const COLORS = {
  primary: '#0047AB',
  secondary: '#F1F5F9',
  success: '#008753',
  destructive: '#E63946',
  gold: '#DAA520',
  goldLight: '#FFD700',
  goldDark: '#B8860B',
  futuristicDark: '#0a1628',
  futuristicNavy: '#1a365d',
  futuristicDeep: '#0f2847',
  white: '#FFFFFF',
  black: '#000000',
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
};

// Font Sizes
export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
};

// Spacing
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
};
