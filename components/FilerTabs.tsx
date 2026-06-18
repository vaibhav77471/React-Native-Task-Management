import React from 'react';
import { ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Colors from '@/constants/Colors';
import { FILTER_OPTIONS, FilterOptions } from '@/constants/task';

type FilterTabsProps = {
  selected: FilterOptions;
  onSelect: (filter: FilterOptions) => void;
};

const FilerTabs = ({ selected, onSelect }: FilterTabsProps) => {
  const [selectedTab, setSelectedTab] = React.useState<string>(selected);

  React.useEffect(() => {
    setSelectedTab(selected);
  }, [selected]);

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
        {FILTER_OPTIONS.map((option) => {   
            const isSelected = option === selectedTab;

            return (
                <TouchableOpacity
                    key={option}
                    style={[styles.tab, isSelected && styles.tabSelected]}
                    onPress={() => {
                        setSelectedTab(option);
                        onSelect(option);
                    }}
                >
                    <Text style={[styles.tabText, isSelected && styles.tabTextSelected]}>
                        {option}
                    </Text>
                </TouchableOpacity>
            );
        })}
    </ScrollView>
  );
};

export default FilerTabs;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    gap: 10,
    paddingVertical: 12,
  },
  tab: {
    alignSelf: 'flex-start',
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tabSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  tabTextSelected: {
    color: "#ffffff",
    fontWeight: '600',
  }
});

