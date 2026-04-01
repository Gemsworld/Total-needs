# Total Needs Mobile App - Deployment Guide

This guide covers how to build and deploy the Total Needs mobile app to the Apple App Store and Google Play Store using Expo EAS (Expo Application Services).

## Prerequisites

### 1. Install Required Tools

```bash
# Install Node.js (v18 or later)
# Download from: https://nodejs.org/

# Install Expo CLI globally
npm install -g expo-cli eas-cli

# Verify installations
expo --version
eas --version
```

### 2. Create Accounts

1. **Expo Account**: Sign up at [expo.dev](https://expo.dev)
2. **Apple Developer Account**: Required for iOS deployment ($99/year) - [developer.apple.com](https://developer.apple.com)
3. **Google Play Developer Account**: Required for Android deployment ($25 one-time) - [play.google.com/console](https://play.google.com/console)

## Project Setup

### 1. Navigate to the mobile app directory

```bash
cd /app/mobile
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Log in to Expo

```bash
eas login
# Enter your Expo credentials
```

### 4. Configure EAS Build

```bash
# Initialize EAS for this project
eas build:configure
```

This creates an `eas.json` file. Update it with:

```json
{
  "cli": {
    "version": ">= 7.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal"
    },
    "production": {
      "autoIncrement": true
    }
  },
  "submit": {
    "production": {}
  }
}
```

## Configuration

### 1. Update app.json

Update the following fields in `package.json` (under the `expo` key):

```json
{
  "expo": {
    "name": "Total Needs",
    "slug": "total-needs",
    "version": "1.0.0",
    "ios": {
      "bundleIdentifier": "com.yourcompany.totalneeds",
      "buildNumber": "1"
    },
    "android": {
      "package": "com.yourcompany.totalneeds",
      "versionCode": 1
    },
    "extra": {
      "eas": {
        "projectId": "your-eas-project-id"
      },
      "apiUrl": "https://your-production-api.com/api"
    }
  }
}
```

### 2. Configure Google Sign-In (Optional)

If you want to enable Google authentication:

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable the Google Sign-In API
4. Create OAuth 2.0 credentials for iOS and Android
5. Download the configuration files

For iOS, add to `app.json`:
```json
{
  "ios": {
    "config": {
      "googleSignIn": {
        "reservedClientId": "YOUR_REVERSED_CLIENT_ID"
      }
    }
  }
}
```

### 3. Add App Icons and Splash Screen

Create the following assets in the `/app/mobile/assets/` folder:

- `icon.png` - App icon (1024x1024 px)
- `adaptive-icon.png` - Android adaptive icon (1024x1024 px)
- `splash.png` - Splash screen (1284x2778 px recommended)
- `notification-icon.png` - Push notification icon (96x96 px, Android only)

## Building for Production

### Android (Google Play Store)

#### 1. Build Android App Bundle (AAB)

```bash
# Build for production
eas build --platform android --profile production
```

This will:
- Queue a build on Expo's servers
- Generate a signed `.aab` file (required for Google Play)

#### 2. Download the Build

Once complete, download the `.aab` file from:
- The terminal output URL
- Or from [expo.dev](https://expo.dev) → Your Project → Builds

#### 3. Submit to Google Play

**Option A: Using EAS Submit (Recommended)**
```bash
eas submit --platform android
```

**Option B: Manual Upload**
1. Go to [Google Play Console](https://play.google.com/console)
2. Create a new app
3. Fill in app details (title, description, screenshots)
4. Go to Release → Production → Create new release
5. Upload the `.aab` file
6. Complete the content rating questionnaire
7. Set up pricing and distribution
8. Submit for review

### iOS (Apple App Store)

#### 1. Build iOS App

```bash
# Build for production
eas build --platform ios --profile production
```

You'll be prompted for:
- Apple ID credentials
- App Store Connect API key (or password)

#### 2. Submit to App Store

**Option A: Using EAS Submit (Recommended)**
```bash
eas submit --platform ios
```

**Option B: Manual Upload via Transporter**
1. Download [Transporter](https://apps.apple.com/app/transporter/id1450874784) from Mac App Store
2. Sign in with your Apple ID
3. Drag and drop the `.ipa` file
4. Click Deliver

#### 3. Complete App Store Listing

1. Go to [App Store Connect](https://appstoreconnect.apple.com)
2. Click "My Apps" → "+" → "New App"
3. Fill in:
   - App name: Total Needs
   - Primary language: English
   - Bundle ID: Select the one you configured
   - SKU: A unique identifier (e.g., "totalneeds2024")
4. Add screenshots for all required device sizes
5. Fill in description, keywords, support URL
6. Set pricing
7. Submit for review

## App Store Requirements

### Screenshots Required

**iOS:**
- iPhone 6.7" Display (1290 × 2796 px) - 3 screenshots minimum
- iPhone 6.5" Display (1284 × 2778 px)
- iPhone 5.5" Display (1242 × 2208 px)
- iPad Pro 12.9" (2048 × 2732 px) if supporting iPad

**Android:**
- Phone screenshots (1080 × 1920 px minimum) - 2-8 screenshots
- 7" tablet (if supporting)
- 10" tablet (if supporting)

### App Store Description Template

```
Find trusted local services near you with Total Needs - Nigeria's premier business directory connecting you with verified vendors and artisans.

KEY FEATURES:

🔍 Smart Search
• Search by service type, location, or keyword
• Filter results by ratings, distance, and price
• View detailed vendor profiles and reviews

✅ Verified Vendors
• All vendors undergo verification
• View business credentials and certifications
• Read authentic customer reviews

💬 Instant Communication
• Chat directly with vendors
• Get quick quotes and availability
• Schedule appointments online

📍 Location-Based Discovery
• Find services near your current location
• View vendors on an interactive map
• Get directions to their location

🔒 Safety Features
• Share your live location with trusted contacts
• Emergency SOS button with WhatsApp integration
• Track your meetings for peace of mind

CATEGORIES INCLUDE:
• Home Services (Plumbing, Electrical, Cleaning)
• Beauty & Wellness (Hairdressing, Makeup, Fitness)
• Technology (Web Development, App Development)
• Professional Services (Legal, Accounting)
• Events (Catering, Photography, Event Planning)
• And many more!

Whether you need a plumber, barber, web developer, or event planner, Total Needs helps you find the right professional quickly and safely.

Download now and discover trusted local services!
```

### Privacy Policy URL

You'll need a privacy policy. Host it at a URL like:
`https://totalneeds.ng/privacy-policy`

### Support URL

Provide a support contact:
`https://totalneeds.ng/support` or `support@totalneeds.ng`

## Updating Your App

### 1. Increment Version Numbers

In `package.json`:
```json
{
  "expo": {
    "version": "1.0.1",  // Semantic version for users
    "ios": {
      "buildNumber": "2"  // Increment for each iOS build
    },
    "android": {
      "versionCode": 2  // Increment for each Android build
    }
  }
}
```

### 2. Over-the-Air Updates (OTA)

For JavaScript-only changes, use Expo Updates:

```bash
# Publish an update
eas update --branch production
```

Users will receive the update next time they open the app.

### 3. Native Builds

For native changes (new dependencies, permissions), create a new build:

```bash
eas build --platform all --profile production
```

## Testing Before Release

### Internal Testing

```bash
# Build for internal distribution
eas build --platform all --profile preview

# Share the install link with testers
```

### TestFlight (iOS)

1. Build with production profile
2. Upload to App Store Connect
3. Go to TestFlight tab
4. Add internal/external testers
5. Distribute beta builds

### Google Play Internal Testing

1. Upload AAB to Google Play Console
2. Go to Release → Testing → Internal testing
3. Create a release
4. Add tester email addresses
5. Share the opt-in link

## Troubleshooting

### Build Failures

```bash
# Clear cache and rebuild
eas build --clear-cache --platform [ios|android]
```

### Credential Issues

```bash
# Reset credentials
eas credentials
```

### Common iOS Issues

1. **Bundle ID mismatch**: Ensure `bundleIdentifier` matches App Store Connect
2. **Provisioning profile**: EAS handles this automatically
3. **Missing capabilities**: Add required capabilities in App Store Connect

### Common Android Issues

1. **Keystore issues**: EAS manages keystores, but you can provide your own
2. **64-bit requirement**: Expo builds include 64-bit support by default
3. **Target API level**: Update `compileSdkVersion` if needed

## Production Checklist

Before submitting:

- [ ] Update API URL to production server
- [ ] Test all features on real devices
- [ ] Prepare screenshots for all required sizes
- [ ] Write compelling app description
- [ ] Set up privacy policy and support URLs
- [ ] Configure app icon and splash screen
- [ ] Test push notifications
- [ ] Test Google Sign-In (if enabled)
- [ ] Test location permissions
- [ ] Review app for crashes and bugs
- [ ] Set appropriate age rating
- [ ] Configure pricing and availability

## Support

For issues with:
- **Expo/EAS**: [Expo Forums](https://forums.expo.dev)
- **App Store**: [Apple Developer Support](https://developer.apple.com/support/)
- **Google Play**: [Play Console Help](https://support.google.com/googleplay/android-developer)

---

**Total Needs Team**
support@totalneeds.ng
