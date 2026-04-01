// Booking Screen - Create appointment with vendor
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZES } from '../config';
import { userAPI } from '../services/api';

const Icon = MaterialCommunityIcons;

export default function BookingScreen({ navigation, route }) {
  const { vendor } = route.params || {};
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  // Generate next 14 days
  const dates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date;
  });

  // Available time slots
  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '01:00 PM', '02:00 PM',
    '03:00 PM', '04:00 PM', '05:00 PM',
  ];

  const formatDateDisplay = (date) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    }
  };

  const formatDateForAPI = (date) => {
    return date.toISOString().split('T')[0];
  };

  const handleBooking = async () => {
    if (!selectedDate || !selectedTime) {
      Alert.alert('Error', 'Please select a date and time');
      return;
    }

    setLoading(true);
    try {
      await userAPI.createBooking({
        vendor_id: vendor?.id,
        date: formatDateForAPI(selectedDate),
        time: selectedTime,
        notes: notes.trim(),
      });

      Alert.alert(
        'Booking Confirmed!',
        `Your appointment with ${vendor?.business_name || vendor?.name} has been requested. You will receive a confirmation soon.`,
        [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]
      );
    } catch (error) {
      console.error('Booking error:', error);
      Alert.alert('Error', 'Failed to create booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Vendor Info */}
      <View style={styles.vendorCard}>
        <View style={styles.vendorIcon}>
          <Icon name="store" size={32} color={COLORS.primary} />
        </View>
        <View style={styles.vendorInfo}>
          <Text style={styles.vendorName}>{vendor?.business_name || vendor?.name || 'Vendor'}</Text>
          <Text style={styles.vendorCategory}>{vendor?.category}</Text>
          {vendor?.verified && (
            <View style={styles.verifiedBadge}>
              <Icon name="check-decagram" size={14} color={COLORS.success} />
              <Text style={styles.verifiedText}>Verified</Text>
            </View>
          )}
        </View>
      </View>

      {/* Date Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select Date</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.datesContainer}>
            {dates.map((date, index) => {
              const isSelected = selectedDate?.toDateString() === date.toDateString();
              return (
                <TouchableOpacity
                  key={index}
                  style={[styles.dateCard, isSelected && styles.dateCardSelected]}
                  onPress={() => setSelectedDate(date)}
                >
                  <Text style={[styles.dateDay, isSelected && styles.dateTextSelected]}>
                    {date.toLocaleDateString('en-US', { weekday: 'short' })}
                  </Text>
                  <Text style={[styles.dateNumber, isSelected && styles.dateTextSelected]}>
                    {date.getDate()}
                  </Text>
                  <Text style={[styles.dateMonth, isSelected && styles.dateTextSelected]}>
                    {date.toLocaleDateString('en-US', { month: 'short' })}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
        {selectedDate && (
          <Text style={styles.selectedDateText}>
            Selected: {formatDateDisplay(selectedDate)}
          </Text>
        )}
      </View>

      {/* Time Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select Time</Text>
        <View style={styles.timeGrid}>
          {timeSlots.map((time, index) => {
            const isSelected = selectedTime === time;
            return (
              <TouchableOpacity
                key={index}
                style={[styles.timeSlot, isSelected && styles.timeSlotSelected]}
                onPress={() => setSelectedTime(time)}
              >
                <Text style={[styles.timeText, isSelected && styles.timeTextSelected]}>
                  {time}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Notes */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Additional Notes (Optional)</Text>
        <TextInput
          style={styles.notesInput}
          placeholder="Describe what service you need..."
          placeholderTextColor={COLORS.gray[400]}
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
      </View>

      {/* Summary */}
      {selectedDate && selectedTime && (
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Booking Summary</Text>
          <View style={styles.summaryRow}>
            <Icon name="calendar" size={20} color={COLORS.gray[600]} />
            <Text style={styles.summaryText}>{formatDateDisplay(selectedDate)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Icon name="clock-outline" size={20} color={COLORS.gray[600]} />
            <Text style={styles.summaryText}>{selectedTime}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Icon name="store" size={20} color={COLORS.gray[600]} />
            <Text style={styles.summaryText}>{vendor?.business_name || vendor?.name}</Text>
          </View>
        </View>
      )}

      {/* Book Button */}
      <TouchableOpacity
        style={[
          styles.bookButton,
          (!selectedDate || !selectedTime) && styles.bookButtonDisabled,
        ]}
        onPress={handleBooking}
        disabled={!selectedDate || !selectedTime || loading}
      >
        {loading ? (
          <ActivityIndicator size="small" color={COLORS.white} />
        ) : (
          <>
            <Icon name="calendar-check" size={20} color={COLORS.white} />
            <Text style={styles.bookButtonText}>Confirm Booking</Text>
          </>
        )}
      </TouchableOpacity>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray[50],
  },
  vendorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  vendorIcon: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: COLORS.primary + '10',
    justifyContent: 'center',
    alignItems: 'center',
  },
  vendorInfo: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  vendorName: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.gray[800],
  },
  vendorCategory: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[500],
    marginTop: 2,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  verifiedText: {
    marginLeft: 4,
    fontSize: FONT_SIZES.xs,
    color: COLORS.success,
    fontWeight: '600',
  },
  section: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.gray[800],
    marginBottom: SPACING.md,
  },
  datesContainer: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  dateCard: {
    width: 70,
    paddingVertical: SPACING.md,
    borderRadius: 12,
    backgroundColor: COLORS.gray[100],
    alignItems: 'center',
  },
  dateCardSelected: {
    backgroundColor: COLORS.primary,
  },
  dateDay: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.gray[500],
  },
  dateNumber: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.gray[800],
    marginVertical: 2,
  },
  dateMonth: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.gray[500],
  },
  dateTextSelected: {
    color: COLORS.white,
  },
  selectedDateText: {
    marginTop: SPACING.md,
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    fontWeight: '600',
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  timeSlot: {
    width: '31%',
    paddingVertical: SPACING.md,
    borderRadius: 12,
    backgroundColor: COLORS.gray[100],
    alignItems: 'center',
  },
  timeSlotSelected: {
    backgroundColor: COLORS.primary,
  },
  timeText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '500',
    color: COLORS.gray[700],
  },
  timeTextSelected: {
    color: COLORS.white,
  },
  notesInput: {
    backgroundColor: COLORS.gray[100],
    borderRadius: 12,
    padding: SPACING.md,
    fontSize: FONT_SIZES.base,
    color: COLORS.gray[800],
    minHeight: 100,
  },
  summaryCard: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.success,
  },
  summaryTitle: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.gray[800],
    marginBottom: SPACING.md,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  summaryText: {
    marginLeft: SPACING.sm,
    fontSize: FONT_SIZES.base,
    color: COLORS.gray[700],
  },
  bookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.gold,
    marginHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderRadius: 12,
  },
  bookButtonDisabled: {
    backgroundColor: COLORS.gray[300],
  },
  bookButtonText: {
    marginLeft: SPACING.sm,
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.white,
  },
  bottomSpacer: {
    height: SPACING.xl,
  },
});
