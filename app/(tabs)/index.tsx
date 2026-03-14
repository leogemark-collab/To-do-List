import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Platform, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';

type Task = {
  id: string;
  title: string;
  done: boolean;
  createdAt: number;
};

const seedTasks: Task[] = [
  { id: 'seed-1', title: 'Review project requirements', done: false, createdAt: 1 },
  { id: 'seed-2', title: 'Sketch the task list layout', done: false, createdAt: 2 },
  { id: 'seed-3', title: 'Submit the activity on time', done: false, createdAt: 3 },
];

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>(seedTasks);
  const intro = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(intro, {
      toValue: 1,
      duration: 420,
      useNativeDriver: true,
    }).start();
  }, [intro]);

  const remainingCount = useMemo(() => tasks.filter((task) => !task.done).length, [tasks]);

  const handleAddTask = (title: string) => {
    const nextTask: Task = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      title,
      done: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [nextTask, ...prev]);
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.backgroundLayer}>
        <View style={styles.blobPrimary} />
        <View style={styles.blobSecondary} />
        <View style={styles.blobAccent} />
      </View>
      <Animated.View
        style={[
          styles.container,
          {
            opacity: intro,
            transform: [
              {
                translateY: intro.interpolate({
                  inputRange: [0, 1],
                  outputRange: [12, 0],
                }),
              },
            ],
          },
        ]}>
        <View style={styles.header}>
          <Text style={styles.title}>Task Tracker</Text>
          <Text style={styles.subtitle}>Stay crisp, stay on track.</Text>
        </View>
        <TaskForm onAddTask={handleAddTask} />
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today</Text>
          <Text style={styles.sectionMeta}>{remainingCount} left</Text>
        </View>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}>
          {tasks.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>All clear</Text>
              <Text style={styles.emptyText}>Add a task to get the momentum going.</Text>
            </View>
          ) : (
            tasks.map((task, index) => (
              <TaskCard
                key={task.id}
                title={task.title}
                completed={task.done}
                index={index}
                onToggle={() => handleToggleTask(task.id)}
                onDelete={() => handleDeleteTask(task.id)}
              />
            ))
          )}
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F2E9',
  },
  backgroundLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  blobPrimary: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#F1DCC6',
    top: -80,
    left: -40,
    opacity: 0.8,
  },
  blobSecondary: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#D9E6E1',
    bottom: 40,
    right: -50,
    opacity: 0.7,
  },
  blobAccent: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#F3C9B7',
    top: 220,
    right: 20,
    opacity: 0.7,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  header: {
    marginBottom: 18,
  },
  title: {
    fontSize: 34,
    color: '#2D2520',
    fontFamily: Platform.select({
      ios: 'Georgia',
      android: 'serif',
      default: 'Georgia',
    }),
    letterSpacing: 0.6,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 16,
    color: '#5A4A3B',
    fontFamily: Platform.select({
      ios: 'AvenirNext-Regular',
      android: 'serif',
      default: 'Avenir Next',
    }),
  },
  sectionHeader: {
    marginTop: 22,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 18,
    color: '#2D2520',
    fontFamily: Platform.select({
      ios: 'AvenirNext-DemiBold',
      android: 'serif',
      default: 'Avenir Next',
    }),
  },
  sectionMeta: {
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    color: '#7A6A58',
    fontFamily: Platform.select({
      ios: 'AvenirNext-Medium',
      android: 'serif',
      default: 'Avenir Next',
    }),
  },
  scroll: {
    flex: 1,
  },
  listContent: {
    gap: 12,
    paddingBottom: 30,
  },
  emptyState: {
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E9DCCD',
    backgroundColor: '#FFF7EF',
    alignItems: 'center',
    gap: 6,
  },
  emptyTitle: {
    fontSize: 18,
    color: '#2D2520',
    fontFamily: Platform.select({
      ios: 'Georgia',
      android: 'serif',
      default: 'Georgia',
    }),
  },
  emptyText: {
    fontSize: 14,
    color: '#6B5A4C',
    textAlign: 'center',
    fontFamily: Platform.select({
      ios: 'AvenirNext-Regular',
      android: 'serif',
      default: 'Avenir Next',
    }),
  },
});
