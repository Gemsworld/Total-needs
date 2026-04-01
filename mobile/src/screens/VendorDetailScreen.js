// Vendor Detail Screen
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZES } from '../config';
import { vendorsAPI, userAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';

const Icon = MaterialCommunityIcons;

export default function VendorDetailScreen({ navigation, route }) {
  const { vendorId } = route.params;
  const { user } = useAuth();
  const [vendor, setVendor] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    fetchVendorDetails();
  }, [vendorId]);

  const fetchVendorDetails = async () => {
    try {
      const [vendorRes, reviewsRes] = await Promise.all([
        vendorsAPI.getById(vendorId),
        vendorsAPI.getReviews(vendorId),
      ]);
      setVendor(vendorRes.data);
      setReviews(reviewsRes.data || []);

      if (user) {
        try {
          const favRes = await userAPI.checkFavorite(vendorId);
          setIsFavorite(favRes.data.is_favorite);
        } catch (e) {}
      }
    } catch (error) {
      console.error('Error fetching vendor:', error);
      Alert.alert('Error', 'Failed to load vendor details');
    } finally {
      setLoading(false);
    }
  };

  const handleCall = () => {
    if (vendor?.phone) {
      Linking.openURL(`tel:${vendor.phone}`);
    }
  };

  const handleWhatsApp = () => {
    if (vendor?.phone) {
      const formattedPhone = vendor.phone.replace(/[^0-9]/g, '');
      Linking.openURL(`https://wa.me/${formattedPhone}`);
    }
  };

  const handleChat = () => {
    navigation.navigate('Chat', { 
      vendorId: vendor.id,
      vendorName: vendor.business_name || vendor.name 
    });
  };

  const handleBook = () => {
    navigation.navigate('Booking', { vendor });
  };

  const handleTrackMe = () => {
    navigation.navigate('LocationTracker', { vendor });
  };

  const toggleFavorite = async () => {
    if (!user) {
      Alert.alert('Login Required', 'Please login to save vendors');
      return;
    }

    try {
      if (isFavorite) {
        await userAPI.removeFavorite(vendorId);
      } else {
        await userAPI.addFavorite(vendorId);
      }
      setIsFavorite(!isFavorite);
    } catch (error) {
      Alert.alert('Error', 'Failed to update favorites');
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (!vendor) {
    return (
      <View style={styles.errorContainer}>
        <Icon name="alert-circle" size={64} color={COLORS.gray[300]} />
        <Text style={styles.errorText}>Vendor not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: vendor.profile_image || 'https://via.placeholder.com/400' }}
          style={styles.headerImage}
        />
        <TouchableOpacity style={styles.favoriteButton} onPress={toggleFavorite}>
          <Icon 
            name={isFavorite ? 'heart' : 'heart-outline'} 
            size={24} 
            color={isFavorite ? COLORS.destructive : COLORS.white} 
          />
        </TouchableOpacity>
        {vendor.verified && (
          <View style={styles.verifiedBadge}>
            <Icon name="check-decagram" size={20} color={COLORS.success} />
            <Text style={styles.verifiedText}>Verified</Text>
          </View>
        )}
      </View>

      {/* Vendor Info */}
      <View style={styles.infoContainer}>
        <View style={styles.headerRow}>
          <View style={styles.nameContainer}>
            <Text style={styles.vendorName}>{vendor.business_name || vendor.name}</Text>
            <Text style={styles.category}>{vendor.category}</Text>
          </View>
          {vendor.subscription_plan && vendor.subscription_plan !== 'free' && (
            <View style={[
              styles.planBadge, 
              vendor.subscription_plan === 'pro' && styles.proPlanBadge
            ]}>
              <Text style={styles.planText}>
                {vendor.subscription_plan.toUpperCase()}
              </Text>
            </View>
          )}
        </View>

        {/* Rating */}
        <View style={styles.ratingRow}>
          <View style={styles.ratingContainer}>
            <Icon name="star" size={20} color={COLORS.gold} />
            <Text style={styles.rating}>{vendor.rating?.toFixed(1) || '5.0'}</Text>
            <Text style={styles.reviewCount}>({reviews.length} reviews)</Text>
          </View>
        </View>

        {/* Contact Info */}
        <View style={styles.contactSection}>
          <View style={styles.contactItem}>
            <Icon name="map-marker" size={20} color={COLORS.primary} />
            <Text style={styles.contactText}>{vendor.address || 'Nigeria'}</Text>
          </View>
          {vendor.phone && (
            <View style={styles.contactItem}>
              <Icon name="phone" size={20} color={COLORS.primary} />
              <Text style={styles.contactText}>{vendor.phone}</Text>
            </View>
          )}
          {vendor.email && (
            <View style={styles.contactItem}>
              <Icon name="email" size={20} color={COLORS.primary} />
              <Text style={styles.contactText}>{vendor.email}</Text>
            </View>
          )}
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.primaryButton} onPress={handleWhatsApp}>
            <Icon name="whatsapp" size={20} color={COLORS.white} />
            <Text style={styles.primaryButtonText}>WhatsApp</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton} onPress={handleCall}>
            <Icon name="phone" size={20} color={COLORS.primary} />
            <Text style={styles.secondaryButtonText}>Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton} onPress={handleChat}>
            <Icon name="chat" size={20} color={COLORS.primary} />
            <Text style={styles.secondaryButtonText}>Chat</Text>
          </TouchableOpacity>
        </View>

        {/* Safety Button */}
        <TouchableOpacity style={styles.safetyButton} onPress={handleTrackMe}>
          <Icon name="shield-check" size={20} color={COLORS.primary} />
          <Text style={styles.safetyButtonText}>Track Me (Safety Feature)</Text>
        </TouchableOpacity>

        {/* Book Button for Pro vendors */}
        {vendor.subscription_plan === 'pro' && (
          <TouchableOpacity style={styles.bookButton} onPress={handleBook}>
            <Icon name="calendar-check" size={20} color={COLORS.white} />
            <Text style={styles.bookButtonText}>Book Appointment</Text>
          </TouchableOpacity>
        )}

        {/* Description */}
        {vendor.description && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.description}>{vendor.description}</Text>
          </View>
        )}

        {/* Services */}
        {vendor.services && vendor.services.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Services</Text>
            <View style={styles.servicesContainer}>
              {vendor.services.map((service, index) => (
                <View key={index} style={styles.serviceTag}>
                  <Text style={styles.serviceText}>{service}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Reviews */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reviews ({reviews.length})</Text>
          {reviews.length > 0 ? (
            reviews.slice(0, 5).map((review, index) => (
              <View key={index} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewerName}>{review.user_name || 'Anonymous'}</Text>
                  <View style={styles.reviewRating}>
                    {[...Array(5)].map((_, i) => (
                      <Icon 
                        key={i}
                        name="star" 
                        size={14} 
                        color={i < review.rating ? COLORS.gold : COLORS.gray[300]} 
                      />
                    ))}
                  </View>
                </View>
                <Text style={styles.reviewText}>{review.comment}</Text>
                <Text style={styles.reviewDate}>
                  {new Date(review.created_at).toLocaleDateString()}
                </Text>
              </View>
            ))
          ) : (
            <Text style={styles.noReviews}>No reviews yet</Text>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  errorText: {
    marginTop: SPACING.md,
    fontSize: FONT_SIZES.lg,
    color: COLORS.gray[500],
  },
  imageContainer: {
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: 250,
    backgroundColor: COLORS.gray[200],
  },
  favoriteButton: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: SPACING.md,
    left: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
  },
  verifiedText: {
    marginLeft: 4,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.success,
  },
  infoContainer: {
    padding: SPACING.lg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  nameContainer: {
    flex: 1,
  },
  vendorName: {
    fontSize: FONT_SIZES['2xl'],
    fontWeight: 'bold',
    color: COLORS.gray[800],
  },
  category: {
    fontSize: FONT_SIZES.base,
    color: COLORS.gray[500],
    marginTop: 4,
  },
  planBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: 6,
  },
  proPlanBadge: {
    backgroundColor: COLORS.gold,
  },
  planText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  ratingRow: {
    marginTop: SPACING.md,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.gray[800],
    marginLeft: 6,
  },
  reviewCount: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[500],
    marginLeft: 4,
  },
  contactSection: {
    marginTop: SPACING.lg,
    padding: SPACING.md,
    backgroundColor: COLORS.gray[50],
    borderRadius: 12,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  contactText: {
    marginLeft: SPACING.sm,
    fontSize: FONT_SIZES.base,
    color: COLORS.gray[700],
    flex: 1,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: SPACING.lg,
    gap: SPACING.sm,
  },
  primaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.success,
    paddingVertical: SPACING.md,
    borderRadius: 12,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontWeight: '600',
    marginLeft: SPACING.xs,
  },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.gray[100],
    paddingVertical: SPACING.md,
    borderRadius: 12,
  },
  secondaryButtonText: {
    color: COLORS.primary,
    fontWeight: '600',
    marginLeft: SPACING.xs,
  },
  safetyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.gray[100],
    paddingVertical: SPACING.md,
    borderRadius: 12,
    marginTop: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  safetyButtonText: {
    color: COLORS.primary,
    fontWeight: '600',
    marginLeft: SPACING.xs,
  },
  bookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.gold,
    paddingVertical: SPACING.md,
    borderRadius: 12,
    marginTop: SPACING.sm,
  },
  bookButtonText: {
    color: COLORS.white,
    fontWeight: '600',
    marginLeft: SPACING.xs,
  },
  section: {
    marginTop: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.gray[800],
    marginBottom: SPACING.md,
  },
  description: {
    fontSize: FONT_SIZES.base,
    color: COLORS.gray[600],
    lineHeight: 24,
  },
  servicesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  serviceTag: {
    backgroundColor: COLORS.primary + '10',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
  },
  serviceText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.sm,
  },
  reviewCard: {
    backgroundColor: COLORS.gray[50],
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.md,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  reviewerName: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.gray[800],
  },
  reviewRating: {
    flexDirection: 'row',
  },
  reviewText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[600],
    lineHeight: 20,
  },
  reviewDate: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.gray[400],
    marginTop: SPACING.xs,
  },
  noReviews: {
    fontSize: FONT_SIZES.base,
    color: COLORS.gray[400],
    fontStyle: 'italic',
  },
});
