import React, { useEffect, useRef } from 'react';
import { Animated, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

type TaskCardProps = {
  title: string;
  completed: boolean;
  index: number;
  onToggle: () => void;
  onDelete: () => void;
};

export default function TaskCard({ title, completed, index, onToggle, onDelete }: TaskCardProps) {
  const reveal = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(reveal, {
      toValue: 1,
      duration: 320,
      delay: index * 70,
      useNativeDriver: true,
    }).start();
  }, [index, reveal]);

  return (
    <Animated.View
      style={[
        styles.card,
        {
          opacity: reveal,
          transform: [
            {
              translateY: reveal.interpolate({
                inputRange: [0, 1],
                outputRange: [10, 0],
              }),
            },
          ],
        },
      ]}>
      <Pressable
        onPress={onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: completed }}
        style={[styles.checkbox, completed && styles.checkboxChecked]}>
        {completed ? <View style={styles.checkboxInner} /> : null}
      </Pressable>
      <View style={styles.textWrap}>
        <Text numberOfLines={2} style={[styles.title, completed && styles.titleDone]}>
          {title}
        </Text>
      </View>
      <Pressable onPress={onDelete} accessibilityRole="button" style={styles.deleteButton}>
        <Text style={styles.deleteText}>Remove</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: '#EFE3D2',
    shadowColor: '#3B2B1A',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#1F7A8C',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F6F0E8',
  },
  checkboxChecked: {
    backgroundColor: '#1F7A8C',
  },
  checkboxInner: {
    width: 10,
    height: 10,
    borderRadius: 4,
    backgroundColor: '#FDF6EC',
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    color: '#2A2A2A',
    fontFamily: Platform.select({
      ios: 'AvenirNext-DemiBold',
      android: 'serif',
      default: 'Avenir Next',
    }),
  },
  titleDone: {
    color: '#7E7E7E',
    textDecorationLine: 'line-through',
  },
  deleteButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: '#F5D7C8',
  },
  deleteText: {
    fontSize: 12,
    letterSpacing: 0.4,
    color: '#7A3A2A',
    textTransform: 'uppercase',
    fontFamily: Platform.select({
      ios: 'AvenirNext-DemiBold',
      android: 'serif',
      default: 'Avenir Next',
    }),
  },
});
