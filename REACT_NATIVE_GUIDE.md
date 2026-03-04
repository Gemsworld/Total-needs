# Total Needs - React Native Mobile App Guide

This guide will help you build the Total Needs mobile application using React Native with Expo.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Studio (for Android emulator)
- Expo Go app on your physical device (optional, for testing)

## Project Setup

### 1. Initialize the React Native Project

```bash
# Create new Expo project
npx create-expo-app TotalNeedsMobile --template blank

cd TotalNeedsMobile
```

### 2. Install Required Dependencies

```bash
# Navigation
npx expo install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npx expo install react-native-screens react-native-safe-area-context

# UI Components
npx expo install @expo/vector-icons
npm install react-native-paper

# Maps
npx expo install react-native-maps

# HTTP Client
npm install axios

# Async Storage
npx expo install @react-native-async-storage/async-storage

# Location Services
npx expo install expo-location

# Image Picker
npx expo install expo-image-picker

# Push Notifications
npx expo install expo-notifications expo-device

# Gesture Handler
npx expo install react-native-gesture-handler
```

### 3. Project Structure

```
TotalNeedsMobile/
├── App.js                 # Entry point
├── app.json               # Expo configuration
├── src/
│   ├── api/
│   │   └── index.js       # API configuration
│   ├── components/
│   │   ├── VendorCard.js
│   │   ├── SearchBar.js
│   │   ├── CategoryGrid.js
│   │   └── RatingStars.js
│   ├── screens/
│   │   ├── HomeScreen.js
│   │   ├── SearchScreen.js
│   │   ├── VendorDetailScreen.js
│   │   ├── ChatScreen.js
│   │   ├── DashboardScreen.js
│   │   ├── LoginScreen.js
│   │   └── ProfileScreen.js
│   ├── navigation/
│   │   └── AppNavigator.js
│   ├── context/
│   │   ├── AuthContext.js
│   │   └── LanguageContext.js
│   └── utils/
│       └── helpers.js
└── assets/
    └── images/
```

## Core Implementation

### API Configuration (`src/api/index.js`)

```javascript
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Replace with your actual backend URL
const API_BASE_URL = 'https://your-backend-url.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('session_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const searchVendors = (data) => api.post('/search', data);
export const getVendor = (id) => api.get(`/vendors/${id}`);
export const getVendorReviews = (id) => api.get(`/reviews/vendor/${id}`);
export const createReview = (data) => api.post('/reviews', data);
export const sendMessage = (data) => api.post('/messages', data);
export const getMessages = (userId) => api.get(`/messages/${userId}`);
export const createBooking = (data) => api.post('/bookings', data);
export const getMyBookings = () => api.get('/bookings/user/me');
export const getCurrentUser = () => api.get('/auth/me');

export default api;
```

### Auth Context (`src/context/AuthContext.js`)

```javascript
import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getCurrentUser } from '../api';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = await AsyncStorage.getItem('session_token');
      if (token) {
        const response = await getCurrentUser();
        setUser(response.data);
      }
    } catch (error) {
      await AsyncStorage.removeItem('session_token');
    } finally {
      setLoading(false);
    }
  };

  const login = async (sessionToken, userData) => {
    await AsyncStorage.setItem('session_token', sessionToken);
    setUser(userData);
  };

  const logout = async () => {
    await AsyncStorage.removeItem('session_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
}
```

### Home Screen (`src/screens/HomeScreen.js`)

```javascript
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';

const categories = [
  { id: 1, name: 'Plumbing', icon: 'water' },
  { id: 2, name: 'Electrical', icon: 'flash' },
  { id: 3, name: 'Barbing', icon: 'cut' },
  { id: 4, name: 'Catering', icon: 'restaurant' },
  { id: 5, name: 'Cleaning', icon: 'home' },
  { id: 6, name: 'Tech', icon: 'laptop' },
];

export default function HomeScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigation.navigate('Search', { keyword: searchQuery });
    }
  };

  const handleCategoryPress = (category) => {
    navigation.navigate('Search', { keyword: category.name });
  };

  const handleUseLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({});
        navigation.navigate('Search', {
          keyword: searchQuery || '',
          lat: location.coords.latitude,
          lng: location.coords.longitude,
        });
      }
    } catch (error) {
      console.error('Location error:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>TOTAL NEEDS</Text>
          <Text style={styles.tagline}>Find Trusted Local Vendors</Text>
        </View>

        {/* Search Section */}
        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <Ionicons name="search" size={20} color="#666" />
            <TextInput
              style={styles.searchInput}
              placeholder="What service do you need?"
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearch}
            />
          </View>
          <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.locationButton} onPress={handleUseLocation}>
            <Ionicons name="location" size={20} color="#2563EB" />
            <Text style={styles.locationButtonText}>Use GPS</Text>
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Popular Categories</Text>
          <View style={styles.categoriesGrid}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={styles.categoryCard}
                onPress={() => handleCategoryPress(category)}
              >
                <Ionicons name={category.icon} size={32} color="#2563EB" />
                <Text style={styles.categoryName}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    backgroundColor: '#2563EB',
    alignItems: 'center',
  },
  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  tagline: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
    marginTop: 5,
  },
  searchContainer: {
    padding: 20,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    padding: 10,
  },
  locationButtonText: {
    color: '#2563EB',
    marginLeft: 5,
    fontWeight: '500',
  },
  categoriesSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '30%',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginBottom: 15,
  },
  categoryName: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
});
```

### Vendor Card Component (`src/components/VendorCard.js`)

```javascript
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function VendorCard({ vendor, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {vendor.photos && vendor.photos.length > 0 ? (
        <Image source={{ uri: vendor.photos[0] }} style={styles.image} />
      ) : (
        <View style={styles.placeholderImage}>
          <Text style={styles.placeholderText}>{vendor.business_name[0]}</Text>
        </View>
      )}
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>{vendor.business_name}</Text>
          {vendor.verified && (
            <Ionicons name="checkmark-circle" size={16} color="#10B981" />
          )}
        </View>
        
        <View style={styles.categoryContainer}>
          <Text style={styles.category}>{vendor.category}</Text>
        </View>
        
        <Text style={styles.description} numberOfLines={2}>
          {vendor.description}
        </Text>
        
        <View style={styles.footer}>
          <View style={styles.location}>
            <Ionicons name="location" size={14} color="#EF4444" />
            <Text style={styles.locationText} numberOfLines={1}>
              {vendor.address}
            </Text>
          </View>
          
          {vendor.rating > 0 && (
            <View style={styles.rating}>
              <Ionicons name="star" size={14} color="#F59E0B" />
              <Text style={styles.ratingText}>{vendor.rating.toFixed(1)}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 150,
  },
  placeholderImage: {
    width: '100%',
    height: 150,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#9CA3AF',
  },
  content: {
    padding: 15,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 5,
  },
  categoryContainer: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  category: {
    fontSize: 12,
    color: '#6B7280',
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  locationText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
    flex: 1,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#B45309',
    marginLeft: 4,
  },
});
```

### App Navigator (`src/navigation/AppNavigator.js`)

```javascript
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import VendorDetailScreen from '../screens/VendorDetailScreen';
import ChatScreen from '../screens/ChatScreen';
import DashboardScreen from '../screens/DashboardScreen';
import LoginScreen from '../screens/LoginScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { useAuth } from '../context/AuthContext';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  const { user } = useAuth();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Search') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Dashboard') {
            iconName = focused ? 'grid' : 'grid-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      {user && <Tab.Screen name="Dashboard" component={DashboardScreen} />}
      <Tab.Screen name="Profile" component={user ? ProfileScreen : LoginScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="VendorDetail" component={VendorDetailScreen} />
        <Stack.Screen name="Chat" component={ChatScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

### Main App Entry (`App.js`)

```javascript
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <StatusBar style="auto" />
        <AppNavigator />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
```

## Push Notifications Setup

### Configure Expo Notifications

```javascript
// src/utils/notifications.js
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import api from '../api';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export async function registerForPushNotifications() {
  let token;

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.log('Failed to get push token');
      return;
    }

    token = (await Notifications.getExpoPushTokenAsync()).data;
    
    // Send token to backend
    try {
      await api.post('/push/subscribe', {
        endpoint: token,
        keys: { platform: Platform.OS },
      });
    } catch (error) {
      console.error('Failed to register push token:', error);
    }
  }

  if (Platform.OS === 'android') {
    Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#2563EB',
    });
  }

  return token;
}
```

## Running the App

### Development

```bash
# Start Expo development server
npx expo start

# Run on iOS simulator
npx expo start --ios

# Run on Android emulator
npx expo start --android
```

### Building for Production

```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android
```

## App Store Submission

### iOS (App Store)

1. Create an Apple Developer account
2. Configure `app.json` with iOS bundle identifier
3. Generate required certificates and provisioning profiles
4. Build with `eas build --platform ios --profile production`
5. Submit to App Store Connect

### Android (Google Play)

1. Create a Google Play Developer account
2. Configure `app.json` with Android package name
3. Generate upload key
4. Build with `eas build --platform android --profile production`
5. Upload to Google Play Console

## Environment Variables

Create an `.env` file for different environments:

```
# .env.development
API_BASE_URL=https://your-dev-backend.com/api

# .env.production
API_BASE_URL=https://your-production-backend.com/api
```

## Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native Maps](https://github.com/react-native-maps/react-native-maps)
- [EAS Build](https://docs.expo.dev/build/introduction/)

## Support

For questions or issues, please contact the Total Needs development team or open an issue in the repository.
