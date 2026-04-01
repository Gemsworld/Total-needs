// Search Screen - Vendor Search Results
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZES } from '../config';
import { vendorsAPI } from '../services/api';

const Icon = MaterialCommunityIcons;

export default function SearchScreen({ navigation, route }) {
  const { keyword = '', category = '' } = route.params || {};
  const [searchQuery, setSearchQuery] = useState(keyword || category);
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('rating');

  useEffect(() => {
    searchVendors();
  }, [keyword, category]);

  const searchVendors = async (query = searchQuery) => {
    try {
      setLoading(true);
      const params = { 
        keyword: query,
        sort_by: sortBy,
        limit: 50 
      };
      if (category) params.category = category;
      
      const response = await vendorsAPI.search(params);
      setVendors(response.data.vendors || []);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    searchVendors(searchQuery);
  };

  const renderVendorItem = ({ item }) => (
    <TouchableOpacity
      style={styles.vendorCard}
      onPress={() => navigation.navigate('VendorDetail', { vendorId: item.id })}
    >
      <Image
        source={{ uri: item.profile_image || 'https://via.placeholder.com/100' }}
        style={styles.vendorImage}
      />
      <View style={styles.vendorInfo}>
        <View style={styles.vendorHeader}>
          <Text style={styles.vendorName} numberOfLines={1}>
            {item.business_name || item.name}
          </Text>
          {item.verified && (
            <Icon name="check-decagram" size={18} color={COLORS.success} />
          )}
        </View>
        <Text style={styles.vendorCategory}>{item.category}</Text>
        <View style={styles.vendorMeta}>
          <View style={styles.ratingContainer}>
            <Icon name="star" size={16} color={COLORS.gold} />
            <Text style={styles.rating}>{item.rating?.toFixed(1) || '5.0'}</Text>
            <Text style={styles.reviews}>({item.review_count || 0} reviews)</Text>
          </View>
        </View>
        <View style={styles.locationContainer}>
          <Icon name="map-marker" size={14} color={COLORS.gray[400]} />
          <Text style={styles.location} numberOfLines={1}>
            {item.address || item.city || 'Nigeria'}
          </Text>
        </View>
        {item.subscription_plan === 'pro' && (
          <View style={styles.proBadge}>
            <Text style={styles.proBadgeText}>PRO</Text>
          </View>
        )}
      </View>
      <Icon name="chevron-right" size={24} color={COLORS.gray[400]} />
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Icon name="magnify-close" size={64} color={COLORS.gray[300]} />
      <Text style={styles.emptyTitle}>No vendors found</Text>
      <Text style={styles.emptySubtitle}>
        Try searching with different keywords
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Icon name="magnify" size={20} color={COLORS.gray[400]} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search services..."
            placeholderTextColor={COLORS.gray[400]}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Icon name="close-circle" size={20} color={COLORS.gray[400]} />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Icon name="tune-variant" size={20} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* Results Count */}
      <View style={styles.resultsHeader}>
        <Text style={styles.resultsCount}>
          {vendors.length} {vendors.length === 1 ? 'result' : 'results'} found
        </Text>
        <TouchableOpacity style={styles.sortButton}>
          <Text style={styles.sortText}>Sort by: Rating</Text>
          <Icon name="chevron-down" size={16} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* Results List */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Searching vendors...</Text>
        </View>
      ) : (
        <FlatList
          data={vendors}
          renderItem={renderVendorItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={renderEmptyState}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray[50],
  },
  searchContainer: {
    flexDirection: 'row',
    padding: SPACING.md,
    backgroundColor: COLORS.white,
    alignItems: 'center',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gray[100],
    borderRadius: 12,
    paddingHorizontal: SPACING.md,
    height: 48,
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FONT_SIZES.base,
    color: COLORS.gray[800],
    marginLeft: SPACING.sm,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[200],
  },
  resultsCount: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[600],
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sortText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    marginRight: 4,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: SPACING.md,
    fontSize: FONT_SIZES.base,
    color: COLORS.gray[500],
  },
  listContainer: {
    padding: SPACING.md,
  },
  vendorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  vendorImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: COLORS.gray[200],
  },
  vendorInfo: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  vendorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vendorName: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.gray[800],
    flex: 1,
    marginRight: SPACING.xs,
  },
  vendorCategory: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[500],
    marginTop: 2,
  },
  vendorMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.gray[800],
    marginLeft: 4,
  },
  reviews: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.gray[400],
    marginLeft: 4,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  location: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.gray[500],
    marginLeft: 4,
    flex: 1,
  },
  proBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: COLORS.gold,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  proBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING['2xl'],
  },
  emptyTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.gray[600],
    marginTop: SPACING.md,
  },
  emptySubtitle: {
    fontSize: FONT_SIZES.base,
    color: COLORS.gray[400],
    marginTop: SPACING.xs,
  },
});
