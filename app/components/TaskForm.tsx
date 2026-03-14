import React, { useState } from 'react';
import { Button, Platform, StyleSheet, TextInput, View } from 'react-native';

type TaskFormProps = {
  onAddTask: (title: string) => void;
};

export default function TaskForm({ onAddTask }: TaskFormProps) {
  const [title, setTitle] = useState('');

  const handleAdd = () => {
    const trimmed = title.trim();
    if (!trimmed) {
      return;
    }
    onAddTask(trimmed);
    setTitle('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Add a task for today..."
        placeholderTextColor="#7B7B7B"
        style={styles.input}
        returnKeyType="done"
        onSubmitEditing={handleAdd}
      />
      <View style={styles.buttonWrap}>
        <Button title="Add Task" onPress={handleAdd} color="#1F7A8C" disabled={!title.trim()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FDF6EC',
    borderRadius: 16,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: '#E7DDCF',
    shadowColor: '#3A2B1A',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E6D7C6',
    fontSize: 16,
    color: '#2B2B2B',
    fontFamily: Platform.select({
      ios: 'AvenirNext-Regular',
      android: 'serif',
      default: 'Avenir Next',
    }),
  },
  buttonWrap: {
    borderRadius: 12,
    overflow: 'hidden',
  },
});
