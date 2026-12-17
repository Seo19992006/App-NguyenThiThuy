import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DecorCard, Diamonds } from '../components/Pattern';
import { colors, radius } from '../theme';

const TodoScreen = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    setTodos([
      { id: 1, text: 'Học lập trình React Native', completed: false },
      { id: 2, text: 'Làm ứng dụng Todo List', completed: false },
    ]);
  }, []);

  const addTodo = () => {
    if (newTodo.trim() !== '') {
      setTodos([...todos, { id: Date.now(), text: newTodo.trim(), completed: false }]);
      setNewTodo('');
    }
  };
  const toggleTodoComplete = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <TextInput style={styles.input} value={newTodo} onChangeText={setNewTodo} placeholder="Nhập công việc mới" onSubmitEditing={addTodo} />
        <TouchableOpacity style={styles.addButton} onPress={addTodo}>
          <Text style={styles.addText}>Thêm</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.countRow}>
        <Diamonds style={{ position: 'relative' }} count={3} color="rgba(15,27,61,0.14)" />
        <Text style={styles.count}>Còn {remaining} việc chưa xong</Text>
      </View>
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={<Text style={styles.empty}>Chưa có công việc nào. Hãy thêm một việc ở trên.</Text>}
        renderItem={({ item }) => (
          <DecorCard style={styles.todoItem}>
            <TouchableOpacity style={styles.todoMain} onPress={() => toggleTodoComplete(item.id)}>
              <Ionicons
                name={item.completed ? 'checkmark-circle' : 'ellipse-outline'}
                size={24}
                color={item.completed ? colors.gold : colors.muted}
              />
              <Text style={[styles.todoText, item.completed && styles.done]}>{item.text}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => deleteTodo(item.id)} hitSlop={10}>
              <Ionicons name="close-circle" size={24} color={colors.danger} />
            </TouchableOpacity>
          </DecorCard>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: 'transparent' },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  input: { flex: 1, backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.line, padding: 12 },
  addButton: { backgroundColor: colors.ink, paddingVertical: 13, paddingHorizontal: 18, borderRadius: radius.md },
  addText: { color: '#fff', fontWeight: '800' },
  countRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 12 },
  count: { color: colors.muted },
  empty: { textAlign: 'center', color: colors.muted, marginTop: 30 },
  todoItem: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    marginHorizontal: 0, marginTop: 0, marginBottom: 10, paddingVertical: 12, paddingRight: 12,
  },
  todoMain: { flexDirection: 'row', alignItems: 'center', flex: 1, gap: 10, paddingLeft: 8 },
  todoText: { fontSize: 16, color: colors.ink, flexShrink: 1 },
  done: { textDecorationLine: 'line-through', color: colors.muted },
});

export default TodoScreen;
