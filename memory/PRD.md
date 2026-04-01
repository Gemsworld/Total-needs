# Total Needs - Product Requirements Document

## Project Overview
**Total Needs** is a Nigeria-focused business directory web application connecting users with local vendors and artisans (e.g., plumbers, barbers, restaurants, web developers).

## Brand Identity
- **Primary Color:** Blue (#2563EB)
- **Accent Color:** Red (CTAs) 
- **Success Color:** Green (highlights, verified badges)
- **Logo:** Custom "TOTAL NEEDS" logo with Nigerian-inspired elements

## Core Features

### 1. Hero Section & Search (Updated Dec 2025)
- ✅ Strong hero message: "Find Trusted Local Services Near You"
- ✅ Subtitle: "Connect with verified artisans and service providers in your area quickly and safely."
- ✅ "Find a Service" and "Become a Vendor" action buttons
- ✅ Prominent search bar with visible text input
- ✅ GPS location detection option
- ✅ Popular search tags

### 2. Hero Slider
- ✅ 3-slide carousel showcasing platform benefits
- ✅ Slide 1: "Find Trusted Local Professionals"
- ✅ Slide 2: "Browse Verified Artisans"
- ✅ Slide 3: "Hire Skilled Workers Securely"
- ✅ Navigation arrows and dot indicators
- ✅ Auto-play with pause on interaction

### 3. How It Works / Guides Section
- ✅ 4-step process guide:
  - Step 1: Search for Services
  - Step 2: Browse Artisans
  - Step 3: Contact Instantly
  - Step 4: Get the Job Done
- ✅ Stats: 5000+ Verified Artisans, 100% Satisfaction, 24/7 Support

### 4. Get Started Section
- ✅ Two-card layout:
  - "Request a Service" - For customers (Find a Service button)
  - "Offer a Service" - For vendors (Start a Business button)
- ✅ Feature bullets for each option

### 5. Service Categories
- ✅ Collapsible category sections with icons:
  - Home Services
  - Beauty & Wellness
  - Tech & Digital
  - Automotive Services
  - Education & Training
  - Events & Food
  - **Other Services** (NEW)
- ✅ 3D-style expandable cards

### 6. Safety & Location Tracking
- ✅ "Track Me" button on vendor profiles
- ✅ Location Tracker modal with:
  - GPS live location tracking
  - Share link with trusted contacts
  - WhatsApp sharing integration
  - Safety tips
- ✅ Vendor meeting info display

### 7. Vendor Profiles
- ✅ Business photos gallery
- ✅ Contact information (phone, email, WhatsApp)
- ✅ Business hours
- ✅ Interactive map location (Leaflet/OpenStreetMap)
- ✅ Customer reviews and ratings
- ✅ Verified badge display
- ✅ Social sharing
- ✅ Booking calendar (Pro subscribers)
- ✅ Track Me safety button

### 8. Search & Discovery
- ✅ Keyword search with visible text input (BUG FIXED)
- ✅ Location-based search (manual or GPS)
- ✅ Advanced search filters
- ✅ Sort options (Relevance, Distance, Rating, Reviews)
- ✅ Verified vendors filter

### 9. Authentication
- ✅ Emergent-managed Google OAuth
- ✅ Professional login page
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
- ✅ Verification management
- ✅ Vendor management
- ✅ User management
- ✅ Activity logs
- ✅ Two-Factor Authentication (2FA)
- ✅ Password reset via email

### 13. Multi-Language Support
- ✅ English (default)
- ✅ Nigerian Pidgin
- ✅ Yoruba
- ✅ Hausa
- ✅ Igbo

## Technical Architecture

### Frontend
- **Framework:** React 19
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn/UI
- **Charts:** Recharts
- **Maps:** Leaflet.js with OpenStreetMap
- **Routing:** React Router v7

### Backend
- **Framework:** FastAPI (Python)
- **Database:** MongoDB
- **Authentication:** Emergent Google OAuth + Admin Email/Password
- **2FA:** TOTP (pyotp)
- **Email:** Resend

### External Integrations
- **Payment:** Paystack (configured, requires API key)
- **SMS:** Twilio (configured, requires credentials)
- **Email:** Resend (configured, requires API key)
- **Maps:** OpenStreetMap (no API key required)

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
│       │   ├── HeroSlider.js (NEW)
│       │   ├── GetStartedSection.js (NEW)
│       │   ├── LocationTracker.js (NEW)
│       │   ├── AdminSecuritySettings.js (NEW)
│       │   ├── HowItWorks.js (UPDATED)
│       │   ├── CollapsibleCategories.js (UPDATED)
│       │   └── ...
│       └── pages/
│           ├── LandingPage.js (UPDATED)
│           ├── VendorDetail.js (UPDATED)
│           ├── AdminLogin.js
│           ├── AdminForgotPassword.js (NEW)
│           ├── AdminResetPassword.js (NEW)
│           └── ...
└── memory/
    └── PRD.md
```

## Implementation Status

### Completed (December 2025)
- [x] Full-stack application with React + FastAPI + MongoDB
- [x] Updated hero section with new messaging
- [x] Hero slider with 3 slides
- [x] How It Works section (4 steps)
- [x] Get Started section (2 options)
- [x] Service categories with "Other Services"
- [x] Search bar text visibility fix
- [x] Location tracking for safety
- [x] Track Me button on vendor profiles
- [x] Admin 2FA authentication
- [x] Admin password reset via email
- [x] Mobile responsive design
- [x] Multi-language support

### Pending Configuration
- [ ] Paystack API key for live payments
- [ ] Twilio credentials for SMS notifications
- [ ] Resend API key for password reset emails

### Future Enhancements
- [ ] React Native mobile app
- [ ] Push notifications
- [ ] SMS notifications via Twilio
- [ ] Vendor availability calendar
- [ ] Payment history and invoicing

## Testing Status
- Backend: 100% tests passing
- Frontend: 100% (18/18 UI tests)
- Mobile: Verified responsive

## Admin Access
- **URL:** https://local-artisans-6.preview.emergentagent.com/admin/login
- **Email:** admin@totalneeds.ng
- **Password:** TotalNeeds@2024

## Deployment Notes
- Backend runs on port 8001
- Frontend runs on port 3000
- MongoDB on default port 27017
- All API routes prefixed with `/api`
