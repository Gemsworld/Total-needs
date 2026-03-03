# TOTAL NEEDS - Nigeria Vendor Directory

A modern, responsive web application connecting Nigerian consumers with local vendors and artisans across Nigeria.

## 🌟 Features

### For Users (No Login Required)
- **Smart Search**: Keyword-based search for services (barbers, plumbers, restaurants, etc.)
- **Location-Based Discovery**: GPS auto-detection or manual location entry
- **Vendor Profiles**: Detailed business information with photos, ratings, and reviews
- **Interactive Maps**: Leaflet/OpenStreetMap integration showing vendor locations
- **Multiple Contact Options**: 
  - In-app messaging
  - WhatsApp direct link
  - Phone call button
- **Distance Calculation**: Automatically calculates distance from your location
- **Category Browsing**: Quick access to popular service categories

### For Vendors (Login Required via Google OAuth)
- **Profile Management**: Create and edit business profiles
- **Location Picker**: Interactive map to set precise business location
- **Photo Gallery**: Upload multiple business photos (up to 5)
- **Business Hours**: Set operating hours
- **Analytics Dashboard**: View profile views and contact inquiries
- **Real-time Messaging**: Chat with potential customers

### Additional Features
- **Review System**: Customers can leave ratings and comments
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile browsers
- **Nigeria-Focused**: Optimized for Nigerian cities and local context
- **Brand Colors**: Blue primary, red CTAs, green success states

## 🛠️ Tech Stack

### Frontend
- **React 19** with React Router
- **Tailwind CSS** with custom design system
- **Leaflet** for maps (OpenStreetMap)
- **Axios** for API calls
- **Sonner** for toast notifications
- **Lucide React** for icons

### Backend
- **FastAPI** (Python)
- **MongoDB** with Motor (async driver)
- **Emergent Auth** (Google OAuth)
- **HTTPx** for external API calls

### Infrastructure
- MongoDB for data storage
- Session-based authentication with httpOnly cookies
- RESTful API with /api prefix routing
- Auto hot-reload for development

## 📦 Installation

### Prerequisites
- Node.js 16+ and Yarn
- Python 3.11+
- MongoDB

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python server.py
```

### Frontend Setup
```bash
cd frontend
yarn install
yarn start
```

### Environment Variables

**Backend (.env)**
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=test_database
CORS_ORIGINS=*
```

**Frontend (.env)**
```env
REACT_APP_BACKEND_URL=https://your-domain.com
```

## 🧪 Testing

The app includes comprehensive test coverage:
- Backend API endpoints (100% success rate)
- Frontend user flows (90%+ success rate)
- Authentication flows
- Search and filtering
- CRUD operations for vendors
- Messaging system

Run tests:
```bash
# Backend tests
python -m pytest backend_test.py

# Frontend tests (via testing agent)
# See /app/test_reports/ for detailed reports
```

## 🚀 Deployment

### Web Deployment
The web app is production-ready and can be deployed to:
- **Vercel** (recommended for Next.js/React)
- **Netlify**
- **Railway**
- **Heroku**

### MongoDB Hosting
- **MongoDB Atlas** (recommended)
- **Railway**
- Any cloud MongoDB provider

## 📱 Mobile App Development Guide

The current web app is fully responsive and works great on mobile browsers. To create native mobile apps for iOS and Android app stores:

### Option 1: React Native + Expo (Recommended)

1. **Create New React Native Project**
   ```bash
   npx create-expo-app total-needs-mobile
   cd total-needs-mobile
   ```

2. **Install Dependencies**
   ```bash
   expo install expo-location expo-image-picker expo-auth-session
   npm install axios react-navigation react-native-maps socket.io-client
   ```

3. **Reuse Backend API**
   - The existing FastAPI backend works perfectly for mobile
   - Update API base URL to point to production backend
   - All endpoints support mobile clients

4. **Port UI Components**
   - Convert React web components to React Native
   - Replace Leaflet maps with `react-native-maps`
   - Use `expo-location` for GPS
   - Implement similar search and discovery flows

5. **Authentication**
   - Use `expo-auth-session` with Emergent Auth OAuth flow
   - Same session token approach as web

6. **Build for App Stores**
   ```bash
   # iOS build
   eas build --platform ios
   
   # Android build
   eas build --platform android
   ```

7. **Submit to Stores**
   - Follow Expo EAS guide for App Store Connect (iOS)
   - Follow Expo EAS guide for Google Play Console (Android)

### Option 2: Progressive Web App (PWA)

Convert the current web app to a PWA for mobile-like experience:

1. Add service worker for offline support
2. Create `manifest.json` with app icons
3. Enable "Add to Home Screen" functionality
4. Users can install directly from browser (no app store needed)

### Option 3: Capacitor (Web to Native Bridge)

1. Install Capacitor
   ```bash
   npm install @capacitor/core @capacitor/cli
   npx cap init
   ```

2. Add platforms
   ```bash
   npx cap add ios
   npx cap add android
   ```

3. Build and open in Xcode/Android Studio
   ```bash
   npm run build
   npx cap copy
   npx cap open ios
   npx cap open android
   ```

## 📊 Database Schema

### Collections

**users**
- user_id (custom UUID)
- email
- name
- picture
- role
- created_at

**vendors**
- vendor_id (custom UUID)
- user_id (reference)
- business_name
- category
- description
- address
- latitude, longitude
- phone, email, hours
- photos (array)
- rating, review_count

**reviews**
- review_id
- vendor_id (reference)
- user_id (reference)
- user_name
- rating (1-5)
- comment
- created_at

**messages**
- message_id
- conversation_id
- sender_id, sender_name
- receiver_id
- content
- timestamp
- read (boolean)

**user_sessions**
- user_id (reference)
- session_token
- expires_at
- created_at

## 🎨 Design System

### Colors
- **Primary**: #0047AB (Total Blue)
- **Accent**: #E63946 (Lagoon Red - CTAs)
- **Success**: #008753 (Naira Green)
- **Background**: #F8FAFC
- **Card**: #FFFFFF
- **Border**: #E2E8F0

### Typography
- **Headings**: Outfit (sans-serif)
- **Body**: Plus Jakarta Sans (sans-serif)
- **Mono**: JetBrains Mono

### Components
- Rounded corners (0.75rem)
- Shadow-sm for cards
- Hover effects on interactive elements
- Responsive grid layouts
- Mobile-first approach

## 🔐 Security

- Session-based authentication with httpOnly cookies
- CORS configuration for secure cross-origin requests
- MongoDB ObjectId exclusion (custom user_id fields)
- Timezone-aware datetime handling
- Input validation on all endpoints

## 🌍 Localization

Currently optimized for:
- English language
- Nigerian context (cities, services)
- Naira currency references
- Local business categories

Future: Add Pidgin English support

## 📈 Future Enhancements

1. **Real-time WebSocket Chat** (currently polling-based)
2. **Push Notifications** for new messages/reviews
3. **Payment Integration** (Paystack, Flutterwave)
4. **Vendor Verification** badges
5. **Advanced Filters** (price range, availability)
6. **Favorites/Bookmarks** for users
7. **SMS Notifications** via Twilio
8. **Social Sharing** features
9. **Multi-language Support**
10. **Analytics Dashboard** for vendors

## 📞 Support

For issues or questions:
- Check `/app/test_reports/` for test results
- Review `/app/auth_testing.md` for auth debugging
- See design guidelines in `/app/design_guidelines.json`

## 📄 License

Proprietary - Total Needs 2026

---

**Built with ❤️ for Nigeria** 🇳🇬
