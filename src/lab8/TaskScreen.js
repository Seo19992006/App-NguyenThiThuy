import React, { useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet, RefreshControl } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { fetchTasks, toggleTask } from './TasksSlice';
import { DecorCard, SectionTitle, Diamonds, Sparkles } from '../components/Pattern';
import { colors, radius } from '../theme';

const TasksScreen = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((s) => s.tasks);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchTasks());
  }, [status, dispatch]);

  const doneCount = items.filter((i) => i.completed).length;

  if (status === 'loading' && items.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.ink} />
        <Text style={styles.loadingText}>Đang tải danh sách công việc...</Text>
      </View>
    );
  }

  if (status === 'failed' && items.length === 0) {
    return (
      <View style={styles.center}>
        <DecorCard style={styles.errCard}>
          <Ionicons name="cloud-offline-outline" size={34} color={colors.danger} />
          <Text style={styles.errText}>{error}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={() => dispatch(fetchTasks())}>
            <Ionicons name="refresh" size={16} color="#fff" />
            <Text style={styles.retryText}>Thử lại</Text>
          </TouchableOpacity>
        </DecorCard>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headRow}>
        <SectionTitle style={{ flex: 1, marginTop: 10 }}>Task List (Redux)</SectionTitle>
        <View style={styles.pill}>
          <Sparkles style={{ left: -8, top: -4 }} color={colors.gold} size={8} />
          <Text style={styles.pillText}>
            {doneCount}/{items.length} xong
          </Text>
        </View>
      </View>

      <FlatList
        data={items}
        keyExtractor={(i) => String(i.id)}
        contentContainerStyle={{ paddingBottom: 28 }}
        refreshControl={
          <RefreshControl
            refreshing={status === 'loading'}
            onRefresh={() => dispatch(fetchTasks())}
            colors={[colors.ink, colors.gold]}
            tintColor={colors.ink}
          />
        }
        renderItem={({ item }) => (
          <DecorCard style={styles.card}>
            <TouchableOpacity style={styles.row} onPress={() => dispatch(toggleTask(item.id))} activeOpacity={0.75}>
              <View style={[styles.checkBox, item.completed && styles.checkBoxDone]}>
                <Ionicons
                  name={item.completed ? 'checkmark' : 'time-outline'}
                  size={16}
                  color={item.completed ? colors.ink : colors.muted}
                />
              </View>
              <Text style={[styles.text, item.completed && styles.textDone]}>{item.title}</Text>
            </TouchableOpacity>
          </DecorCard>
        )}
        ListFooterComponent={
          items.length > 0 ? (
            <View style={styles.footer}>
              <Diamonds style={{ position: 'relative' }} count={4} color="rgba(15,27,61,0.16)" />
            </View>
          ) : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  loadingText: { marginTop: 10, color: colors.muted, fontWeight: '600' },
  errCard: { width: '100%', paddingVertical: 24, alignItems: 'center', gap: 10 },
  errText: { color: colors.danger, fontWeight: '700', textAlign: 'center' },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.ink,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: radius.md,
  },
  retryText: { color: '#fff', fontWeight: '800' },
  headRow: { flexDirection: 'row', alignItems: 'center', paddingRight: 16, marginBottom: 4 },
  pill: {
    marginTop: 10,
    backgroundColor: colors.ink,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
  },
  pillText: { color: colors.gold, fontWeight: '800', fontSize: 12 },
  card: { marginTop: 10, paddingVertical: 12, paddingRight: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingLeft: 8 },
  checkBox: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBoxDone: { backgroundColor: colors.gold, borderColor: colors.gold },
  text: { flex: 1, fontSize: 14.5, color: colors.ink, lineHeight: 20, fontWeight: '600' },
  textDone: { textDecorationLine: 'line-through', color: colors.muted, fontWeight: '400' },
  footer: { alignItems: 'center', marginTop: 16 },
});

export default TasksScreen;
