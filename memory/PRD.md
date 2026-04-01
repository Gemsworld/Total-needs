# Total Needs - Product Requirements Document

## Project Overview
**Total Needs** is a Nigeria-focused business directory web and mobile application connecting users with local vendors and artisans (e.g., plumbers, barbers, restaurants, web developers).

## Brand Identity
- **Primary Color:** Blue (#0047AB)
- **Accent Color:** Gold (#DAA520, #FFD700) for 3D effects
- **Success Color:** Green (#008753)
- **Logo:** Custom "TOTAL NEEDS" logo with Nigerian-inspired elements

## UI/UX Design - Futuristic 3D Theme (Updated Jan 2026)

### Hero Section
- ✅ Blue 3D abstract background IMAGE (not solid color)
- ✅ Subtle dark overlay for text readability
- ✅ Gold-bordered search box (3px gradient border)
- ✅ Gold accent buttons and popular tags

### Hero Slider
- ✅ Blue concentric circles pattern BACKGROUND IMAGE
- ✅ Reduced color overlay (40-50% opacity) - slider images clearly visible
- ✅ Gold border around slider container
- ✅ 3D Black cartoon character images
- ✅ Futuristic navigation arrows and indicators

### Stats Section ("Trusted Across Nigeria")
- ✅ GREEN abstract wave BACKGROUND IMAGE
- ✅ Dark green overlay for readability
- ✅ 3D gold-bordered stat cards
- ✅ Gold gradient numbers text
- ✅ Four stats: Active Vendors, Happy Customers, Cities, Rating

### Other Sections (Clean Design)
- ✅ White/light backgrounds for contrast
- ✅ Standard card designs
- ✅ Maintained original color scheme (blue, green, red accents)

### Images
- ✅ Black people/Nigerian professionals throughout
- ✅ 3D cartoon characters in slider

## Core Features

### 1. Hero Section & Search
- ✅ Strong hero message: "Find Trusted Local Services Near You"
- ✅ Gold "Near You" text accent
- ✅ Prominent search bar with gold border
- ✅ GPS location detection option
- ✅ Popular search tags with gold styling

### 2. Hero Slider
- ✅ 3-slide carousel with 3D Black characters
- ✅ Blue abstract background pattern
- ✅ Navigation arrows and dot indicators
- ✅ Auto-play with pause on interaction

### 3. How It Works / Guides Section
- ✅ 4-step process guide
- ✅ Stats: 5000+ Verified Artisans, 100% Satisfaction, 24/7 Support

### 4. Get Started Section
- ✅ Two-card layout (Request/Offer Service)
- ✅ Feature bullets for each option

### 5. Service Categories
- ✅ Collapsible category sections with icons
- ✅ 7 category groups

### 6. Safety & Location Tracking
- ✅ "Track Me" button on vendor profiles
- ✅ Location Tracker modal with GPS tracking
- ✅ WhatsApp sharing integration

### 7. Vendor Profiles
- ✅ Business photos gallery
- ✅ Contact information
- ✅ Interactive map (Leaflet/OpenStreetMap)
- ✅ Customer reviews and ratings
- ✅ Verified badge display
- ✅ Booking calendar (Pro subscribers)

### 8. Search & Discovery
- ✅ Keyword and location-based search
- ✅ Advanced search filters
- ✅ Sort options

### 9. Authentication
- ✅ Emergent-managed Google OAuth (Users)
- ✅ Email/Password + 2FA (Admin)
- ✅ Session-based authentication

### 10. Vendor Dashboard
- ✅ Profile management
- ✅ Analytics overview
- ✅ Booking management
- ✅ Subscription plan management

### 11. Subscription Tiers
- ✅ Free (₦0) - Basic listing
- ✅ Premium (₦5,000/month) - Analytics, priority search
- ✅ Pro (₦15,000/month) - Verified badge, bookings, SMS

### 12. Admin Dashboard
- ✅ Dedicated admin portal (/admin/login)
- ✅ Email/password authentication with 2FA (pyotp)
- ✅ Password reset via Resend email
- ✅ Verification management
- ✅ Vendor management
- ✅ Analytics dashboard with comprehensive metrics

### 13. WebSocket Chat
- ✅ Real-time messaging (Socket.IO)
- ✅ User-to-vendor conversations
- ✅ Message history

### 14. Multi-Language Support
- ✅ LanguageContext provider
- ✅ English, Hausa, Yoruba, Igbo
- ✅ Language switcher in navbar

### 15. User Dashboard
- ✅ Overview stats (favorites, bookings, requests, chats)
- ✅ Service Requests tab
- ✅ Saved Vendors/Favorites tab
- ✅ Booking History tab
- ✅ Chat History tab

### 16. Push Notifications (Web)
- ✅ Service worker for push notifications
- ✅ usePushNotifications hook
- ✅ Backend endpoints for subscribe/unsubscribe

### 17. Emergency SOS Feature
- ✅ WhatsApp location sharing
- ✅ Emergency contacts management (localStorage)
- ✅ Quick SOS to saved contacts
- ✅ Google Maps location link generation

## Mobile Application (React Native / Expo)

### Status: ✅ COMPLETE

### Screens Implemented
- ✅ HomeScreen - Landing page with search, categories, featured vendors
- ✅ SearchScreen - Vendor search with filters
- ✅ VendorDetailScreen - Full vendor profile with contact, reviews, booking
- ✅ UserDashboardScreen - User stats, favorites, bookings, requests
- ✅ VendorDashboardScreen - Vendor analytics, bookings, profile management
- ✅ LoginScreen - Google Sign-In integration
- ✅ ChatScreen - Real-time messaging with Socket.IO
- ✅ ChatListScreen - Conversation list
- ✅ ProfileScreen - User profile and settings
- ✅ BookingScreen - Appointment booking with date/time selection
- ✅ LocationTrackerScreen - Safety tracking with WhatsApp SOS

### Mobile Features
- ✅ Bottom tab navigation (Home, Dashboard, Messages, Profile)
- ✅ Stack navigation for nested screens
- ✅ Expo Location for GPS tracking
- ✅ Expo SecureStore for secure credential storage
- ✅ Socket.IO for real-time chat
- ✅ Same API endpoints as web app

### Deployment Ready
- ✅ Expo-managed workflow configured
- ✅ EAS Build configuration (eas.json)
- ✅ Comprehensive DEPLOYMENT_GUIDE.md
- ✅ iOS and Android app configurations
- ✅ Privacy permissions configured

## Tech Stack
- **Frontend (Web):** React, Tailwind CSS, Shadcn/UI
- **Mobile:** React Native (Expo SDK 51)
- **Backend:** FastAPI, Python
- **Database:** MongoDB
- **Real-time:** Socket.IO (python-socketio)
- **Auth:** Emergent Google OAuth, JWT (Admin)
- **2FA:** pyotp, qrcode
- **Email:** Resend
- **SMS:** Twilio
- **Maps:** Leaflet/OpenStreetMap

## Deployment Status
- ✅ Web Deployment Health Check: PASSED
- ✅ Environment variables configured
- ✅ CORS configured for all origins
- ✅ Database connectivity verified
- ✅ Ready for Kubernetes deployment
- ✅ Mobile app ready for App Store / Play Store submission

## Completed Work (April 2026)
- ✅ Futuristic 3D UI Redesign
- ✅ Admin Analytics Dashboard with comprehensive metrics
- ✅ Push Notifications Infrastructure (Web Push API)
- ✅ User Dashboard (Client-Facing)
- ✅ Emergency SOS Feature (WhatsApp)
- ✅ **React Native Mobile App (Expo)**
  - All screens implemented
  - Navigation configured
  - API integration complete
  - Deployment guide created

## Upcoming Tasks
- Firebase Cloud Messaging for native push notifications on mobile
- Payment integration with Paystack/Flutterwave
- SMS verification for phone numbers
- Enhanced admin analytics with charts

## Future/Backlog
- Refactor server.py into modular routers
- Vendor video profiles
- AI-powered service recommendations
- Multi-vendor booking comparison

## Test Credentials
- **Admin Portal:** admin@totalneeds.ng / Admin@12345

## File Structure

```
/app/
├── backend/
│   ├── .env
│   ├── requirements.txt
│   └── server.py
├── frontend/
│   ├── .env
│   ├── package.json
│   └── src/
│       ├── App.js
│       ├── components/
│       └── pages/
├── mobile/
│   ├── App.js
│   ├── package.json
│   ├── eas.json
│   ├── DEPLOYMENT_GUIDE.md
│   └── src/
│       ├── config/
│       ├── hooks/
│       ├── navigation/
│       ├── services/
│       └── screens/
│           ├── HomeScreen.js
│           ├── SearchScreen.js
│           ├── VendorDetailScreen.js
│           ├── UserDashboardScreen.js
│           ├── VendorDashboardScreen.js
│           ├── LoginScreen.js
│           ├── ChatScreen.js
│           ├── ChatListScreen.js
│           ├── ProfileScreen.js
│           ├── BookingScreen.js
│           └── LocationTrackerScreen.js
└── memory/
    └── PRD.md
```
