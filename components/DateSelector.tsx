import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import Colors from '@/constants/Colors';

type DateItem = {
  month: string;
  day: number;
  weekday: string;
  key: string;
};

// ✅ Pure function (no side effects)
const generateDates = (): DateItem[] => {
  const dates: DateItem[] = [];
  const today = new Date();

  for (let i = 0; i < 14; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);

    dates.push({
      month: date.toLocaleString('default', { month: 'short' }),
      day: date.getDate(),
      weekday: date.toLocaleString('default', { weekday: 'short' }),
      key: `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`,
    });
  }

  return dates; // ✅ correct
};

// ✅ Define once outside component
const DATES = generateDates();
const DEFAULT_SELECTED = DATES[0].key;

const DateSelector = () => {
  const [selectedDate, setSelectedDate] = useState<string>(DEFAULT_SELECTED);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {DATES.map((date) => {
        const isSelected = date.key === selectedDate;

        return (
          <TouchableOpacity
            key={date.key}
            style={[styles.dateItem, isSelected && styles.dateItemSelected]}
            onPress={() => setSelectedDate(date.key)}
          >
            <Text style={[styles.month, isSelected && styles.selectedText]}>
              {date.month}
            </Text>
            <Text style={[styles.day, isSelected && styles.selectedText]}>
              {date.day}
            </Text>
            <Text style={[styles.weekday, isSelected && styles.selectedText]}>
              {date.weekday}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

export default DateSelector;

const styles = StyleSheet.create({
  container: {
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  dateItem: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
    minWidth: 64,
  },
  dateItemSelected: {
    backgroundColor: Colors.primary,
  },
  month: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  day: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  weekday: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  selectedText: {
    color: '#fff',
  },
});