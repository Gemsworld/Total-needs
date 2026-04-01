# Total Needs - Product Requirements Document

## Project Overview
**Total Needs** is a Nigeria-focused business directory web application connecting users with local vendors and artisans (e.g., plumbers, barbers, restaurants, web developers).

## Brand Identity
- **Primary Color:** Blue (#2563EB)
- **Accent Color:** Gold (#DAA520, #FFD700) for 3D effects
- **Success Color:** Green (highlights, verified badges, stats section)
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

### 13. WebSocket Chat
- ✅ Real-time messaging (Socket.IO)
- ✅ User-to-vendor conversations
- ✅ Message history

### 14. Multi-Language Support
- ✅ LanguageContext provider
- ✅ English, Hausa, Yoruba, Igbo
- ✅ Language switcher in navbar

## Tech Stack
- **Frontend:** React, Tailwind CSS, Shadcn/UI
- **Backend:** FastAPI, Python
- **Database:** MongoDB
- **Real-time:** Socket.IO (python-socketio)
- **Auth:** Emergent Google OAuth, JWT (Admin)
- **2FA:** pyotp, qrcode
- **Email:** Resend
- **SMS:** Twilio
- **Maps:** Leaflet/OpenStreetMap

## Deployment Status
- ✅ Deployment Health Check: PASSED
- ✅ Environment variables configured
- ✅ CORS configured for all origins
- ✅ Database connectivity verified
- ✅ Ready for Kubernetes deployment

## Completed Work (Jan 2026)
- ✅ Futuristic 3D UI Redesign
  - Hero: Blue abstract background image
  - Slider: Blue pattern + professional photos
  - Stats: GREEN abstract background + gold cards
- ✅ Deployment Health Check passed
- ✅ All previous features functional
- ✅ Push Notifications Infrastructure (Web Push API)
  - Service worker for push notifications
  - usePushNotifications hook
  - Backend endpoints for subscribe/unsubscribe
- ✅ User Dashboard (Client-Facing)
  - Overview tab with stats
  - Service Requests tab
  - Saved Vendors/Favorites tab
  - Booking History tab
  - Chat History tab
  - Save/Favorite button on vendor profiles
- ✅ Emergency SOS Feature
  - WhatsApp location sharing
  - Emergency contacts management (localStorage)
  - Quick SOS to saved contacts
  - Google Maps location link generation

## Upcoming Tasks
- React Native mobile app implementation (guide available)
- Additional admin analytics features
- Payment integration enhancements

## Test Credentials
- **Admin Portal:** admin@totalneeds.ng / Admin@12345
