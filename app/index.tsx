import Colors from '@/constants/Colors';
import { TASKS } from '@/constants/task';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import DateSelector from '../components/DateSelector';
import FilterTabs from '../components/FilerTabs';
import Header from '../components/Header';
import TaskCard from '../components/TaskCard';

// ✅ Define type
type FilterOptions = 'ALL' | 'Done' | 'In Progress' | 'To-do';

const Index = () => {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = React.useState<FilterOptions>('ALL');

  // ✅ Apply filtering
  const filteredTasks =
    activeFilter === 'ALL'
      ? TASKS
      : TASKS.filter((task) => task.status === activeFilter);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />

      <FlatList
        data={filteredTasks}
        renderItem={({ item }) => <TaskCard task={item} />}
        keyExtractor={(item) => item.id.toString()}                                       

        // ✅ Better pattern
        ListHeaderComponent={() => (
          <>
            <Header />
            <DateSelector />
            <FilterTabs
              selected={activeFilter}
              onSelect={setActiveFilter}
            />
          </>
        )}

        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  list: {
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
});