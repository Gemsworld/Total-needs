// Login Screen with Google Sign-In
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { COLORS, SPACING, FONT_SIZES } from '../config';
import { useAuth } from '../hooks/useAuth';

// Configure Google Sign-In
GoogleSignin.configure({
  webClientId: 'YOUR_WEB_CLIENT_ID', // Replace with your Google OAuth Web Client ID
  offlineAccess: true,
});

export default function LoginScreen() {
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      
      // Check if Google Play Services are available
      await GoogleSignin.hasPlayServices();
      
      // Sign in with Google
      const userInfo = await GoogleSignin.signIn();
      const { idToken } = await GoogleSignin.getTokens();
      
      // Send token to backend for authentication
      const result = await login(idToken);
      
      if (!result.success) {
        Alert.alert('Login Failed', result.error || 'Please try again');
      }
    } catch (error) {
      console.error('Google Sign-In Error:', error);
      Alert.alert('Sign In Error', 'Failed to sign in with Google. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Logo and Branding */}
        <View style={styles.brandingSection}>
          <View style={styles.logoContainer}>
            <Icon name="storefront" size={64} color={COLORS.primary} />
          </View>
          <Text style={styles.appName}>Total Needs</Text>
          <Text style={styles.tagline}>Nigeria's #1 Local Services Platform</Text>
        </View>

        {/* Features */}
        <View style={styles.featuresSection}>
          {[
            { icon: 'magnify', text: 'Find trusted local vendors' },
            { icon: 'shield-check', text: 'Verified service providers' },
            { icon: 'chat', text: 'Connect instantly' },
            { icon: 'map-marker', text: 'Location-based search' },
          ].map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Icon name={feature.icon} size={24} color={COLORS.success} />
              <Text style={styles.featureText}>{feature.text}</Text>
            </View>
          ))}
        </View>

        {/* Sign In Button */}
        <View style={styles.authSection}>
          <TouchableOpacity
            style={styles.googleButton}
            onPress={handleGoogleSignIn}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color={COLORS.gray[800]} />
            ) : (
              <>
                <Image
                  source={{ uri: 'https://www.google.com/favicon.ico' }}
                  style={styles.googleIcon}
                />
                <Text style={styles.googleButtonText}>Continue with Google</Text>
              </>
            )}
          </TouchableOpacity>

          <Text style={styles.termsText}>
            By continuing, you agree to our{' '}
            <Text style={styles.linkText}>Terms of Service</Text> and{' '}
            <Text style={styles.linkText}>Privacy Policy</Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    flex: 1,
    padding: SPACING.xl,
    justifyContent: 'space-between',
  },
  brandingSection: {
    alignItems: 'center',
    marginTop: SPACING['2xl'],
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 30,
    backgroundColor: COLORS.primary + '10',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  appName: {
    fontSize: FONT_SIZES['4xl'],
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  tagline: {
    fontSize: FONT_SIZES.base,
    color: COLORS.gray[500],
    marginTop: SPACING.xs,
  },
  featuresSection: {
    marginVertical: SPACING.xl,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  featureText: {
    marginLeft: SPACING.md,
    fontSize: FONT_SIZES.base,
    color: COLORS.gray[700],
  },
  authSection: {
    marginBottom: SPACING.xl,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.gray[300],
    borderRadius: 12,
    paddingVertical: SPACING.md,
    marginBottom: SPACING.lg,
  },
  googleIcon: {
    width: 24,
    height: 24,
    marginRight: SPACING.sm,
  },
  googleButtonText: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.gray[800],
  },
  termsText: {
    textAlign: 'center',
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[500],
    lineHeight: 20,
  },
  linkText: {
    color: COLORS.primary,
    fontWeight: '500',
  },
});
