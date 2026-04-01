// Vendor Dashboard Screen
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZES } from '../config';
import { vendorDashboardAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';

const Icon = MaterialCommunityIcons;

export default function VendorDashboardScreen({ navigation }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [profile, setProfile] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [profileRes, bookingsRes, analyticsRes] = await Promise.all([
        vendorDashboardAPI.getProfile(),
        vendorDashboardAPI.getBookings(),
        vendorDashboardAPI.getAnalytics(),
      ]);

      setProfile(profileRes.data);
      setBookings(bookingsRes.data.bookings || []);
      setAnalytics(analyticsRes.data);
    } catch (error) {
      console.error('Error fetching vendor dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardData();
    setRefreshing(false);
  };

  const handleBookingAction = async (bookingId, status) => {
    try {
      await vendorDashboardAPI.updateBookingStatus(bookingId, status);
      Alert.alert('Success', `Booking ${status} successfully`);
      fetchDashboardData();
    } catch (error) {
      Alert.alert('Error', 'Failed to update booking');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return { bg: '#FEF3C7', text: '#92400E' };
      case 'confirmed': return { bg: '#D1FAE5', text: '#065F46' };
      case 'completed': return { bg: '#DBEAFE', text: '#1E40AF' };
      case 'cancelled': return { bg: '#FEE2E2', text: '#991B1B' };
      default: return { bg: COLORS.gray[100], text: COLORS.gray[600] };
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'view-dashboard' },
    { id: 'bookings', label: 'Bookings', icon: 'calendar' },
    { id: 'profile', label: 'Profile', icon: 'account' },
  ];

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Vendor Dashboard</Text>
          <Text style={styles.businessName}>{profile?.business_name || 'My Business'}</Text>
        </View>
        {profile?.subscription_plan && (
          <View style={[
            styles.planBadge,
            profile.subscription_plan === 'pro' && styles.proPlanBadge
          ]}>
            <Text style={styles.planText}>{profile.subscription_plan.toUpperCase()}</Text>
          </View>
        )}
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={[styles.tab, activeTab === tab.id && styles.activeTab]}
              onPress={() => setActiveTab(tab.id)}
            >
              <Icon 
                name={tab.icon} 
                size={20} 
                color={activeTab === tab.id ? COLORS.primary : COLORS.gray[500]} 
              />
              <Text style={[
                styles.tabLabel, 
                activeTab === tab.id && styles.activeTabLabel
              ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        contentContainerStyle={styles.scrollContent}
      >
        {/* Overview Tab */}
        {activeTab === 'overview' && analytics && (
          <View>
            {/* Stats Grid */}
            <View style={styles.statsGrid}>
              {[
                { label: 'Total Views', value: analytics.views || 0, icon: 'eye', color: COLORS.primary },
                { label: 'Bookings', value: analytics.bookings || 0, icon: 'calendar', color: COLORS.success },
                { label: 'Reviews', value: analytics.reviews || 0, icon: 'star', color: COLORS.gold },
                { label: 'Rating', value: analytics.rating?.toFixed(1) || '0.0', icon: 'thumb-up', color: COLORS.destructive },
              ].map((stat, index) => (
                <View key={index} style={styles.statCard}>
                  <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
                    <Icon name={stat.icon} size={24} color={stat.color} />
                  </View>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>

            {/* Recent Bookings */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Bookings</Text>
              {bookings.slice(0, 3).length > 0 ? (
                bookings.slice(0, 3).map((booking, index) => {
                  const statusColors = getStatusColor(booking.status);
                  return (
                    <View key={index} style={styles.bookingCard}>
                      <View style={styles.bookingInfo}>
                        <Text style={styles.bookingCustomer}>{booking.customer_name}</Text>
                        <Text style={styles.bookingDate}>{booking.date} at {booking.time}</Text>
                      </View>
                      <View style={[styles.statusBadge, { backgroundColor: statusColors.bg }]}>
                        <Text style={[styles.statusText, { color: statusColors.text }]}>
                          {booking.status}
                        </Text>
                      </View>
                    </View>
                  );
                })
              ) : (
                <Text style={styles.emptyText}>No bookings yet</Text>
              )}
            </View>
          </View>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <View>
            {bookings.length > 0 ? (
              bookings.map((booking, index) => {
                const statusColors = getStatusColor(booking.status);
                return (
                  <View key={index} style={styles.bookingCard}>
                    <View style={styles.bookingInfo}>
                      <Text style={styles.bookingCustomer}>{booking.customer_name}</Text>
                      <Text style={styles.bookingDate}>{booking.date} at {booking.time}</Text>
                      {booking.notes && (
                        <Text style={styles.bookingNotes}>{booking.notes}</Text>
                      )}
                    </View>
                    <View style={styles.bookingActions}>
                      <View style={[styles.statusBadge, { backgroundColor: statusColors.bg }]}>
                        <Text style={[styles.statusText, { color: statusColors.text }]}>
                          {booking.status}
                        </Text>
                      </View>
                      {booking.status === 'pending' && (
                        <View style={styles.actionButtons}>
                          <TouchableOpacity
                            style={[styles.actionBtn, styles.acceptBtn]}
                            onPress={() => handleBookingAction(booking.id, 'confirmed')}
                          >
                            <Icon name="check" size={16} color={COLORS.white} />
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={[styles.actionBtn, styles.declineBtn]}
                            onPress={() => handleBookingAction(booking.id, 'cancelled')}
                          >
                            <Icon name="close" size={16} color={COLORS.white} />
                          </TouchableOpacity>
                        </View>
                      )}
                    </View>
                  </View>
                );
              })
            ) : (
              <View style={styles.emptyState}>
                <Icon name="calendar-blank" size={48} color={COLORS.gray[300]} />
                <Text style={styles.emptyStateText}>No bookings yet</Text>
              </View>
            )}
          </View>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && profile && (
          <View>
            <View style={styles.profileCard}>
              <Text style={styles.profileLabel}>Business Name</Text>
              <Text style={styles.profileValue}>{profile.business_name}</Text>
            </View>
            <View style={styles.profileCard}>
              <Text style={styles.profileLabel}>Category</Text>
              <Text style={styles.profileValue}>{profile.category}</Text>
            </View>
            <View style={styles.profileCard}>
              <Text style={styles.profileLabel}>Email</Text>
              <Text style={styles.profileValue}>{profile.email}</Text>
            </View>
            <View style={styles.profileCard}>
              <Text style={styles.profileLabel}>Phone</Text>
              <Text style={styles.profileValue}>{profile.phone || 'Not set'}</Text>
            </View>
            <View style={styles.profileCard}>
              <Text style={styles.profileLabel}>Address</Text>
              <Text style={styles.profileValue}>{profile.address || 'Not set'}</Text>
            </View>
            <View style={styles.profileCard}>
              <Text style={styles.profileLabel}>Subscription</Text>
              <Text style={styles.profileValue}>{profile.subscription_plan?.toUpperCase() || 'FREE'}</Text>
            </View>
            {profile.verified && (
              <View style={styles.verifiedBadge}>
                <Icon name="check-decagram" size={20} color={COLORS.success} />
                <Text style={styles.verifiedText}>Verified Business</Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray[50],
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
  },
  greeting: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[500],
  },
  businessName: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.gray[800],
  },
  planBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
  },
  proPlanBadge: {
    backgroundColor: COLORS.gold,
  },
  planText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  tabsContainer: {
    backgroundColor: COLORS.white,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[200],
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    marginHorizontal: SPACING.xs,
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: COLORS.primary + '10',
  },
  tabLabel: {
    marginLeft: SPACING.xs,
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[500],
  },
  activeTabLabel: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  scrollContent: {
    padding: SPACING.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  statCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    borderRadius: 16,
    alignItems: 'center',
  },
  statIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  statValue: {
    fontSize: FONT_SIZES['2xl'],
    fontWeight: 'bold',
    color: COLORS.gray[800],
  },
  statLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[500],
  },
  section: {
    marginTop: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.gray[800],
    marginBottom: SPACING.md,
  },
  bookingCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.md,
  },
  bookingInfo: {
    flex: 1,
  },
  bookingCustomer: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.gray[800],
  },
  bookingDate: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[500],
    marginTop: 2,
  },
  bookingNotes: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[600],
    marginTop: SPACING.xs,
  },
  bookingActions: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: 12,
  },
  statusText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: SPACING.sm,
    gap: SPACING.xs,
  },
  actionBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  acceptBtn: {
    backgroundColor: COLORS.success,
  },
  declineBtn: {
    backgroundColor: COLORS.destructive,
  },
  emptyText: {
    fontSize: FONT_SIZES.base,
    color: COLORS.gray[400],
    fontStyle: 'italic',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: SPACING['2xl'],
  },
  emptyStateText: {
    marginTop: SPACING.md,
    fontSize: FONT_SIZES.base,
    color: COLORS.gray[400],
  },
  profileCard: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.sm,
  },
  profileLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[500],
    marginBottom: 4,
  },
  profileValue: {
    fontSize: FONT_SIZES.base,
    fontWeight: '500',
    color: COLORS.gray[800],
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D1FAE5',
    padding: SPACING.md,
    borderRadius: 12,
    marginTop: SPACING.md,
  },
  verifiedText: {
    marginLeft: SPACING.sm,
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.success,
  },
});
