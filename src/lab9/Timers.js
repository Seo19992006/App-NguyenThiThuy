import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DecorCard, Rings, Diamonds, Sparkles } from '../components/Pattern';
import { colors, radius } from '../theme';

// Mỗi bộ đếm lưu thời điểm kết thúc (endAt) nên độc lập nhau và không bị trễ dù chạy nhiều bộ cùng lúc.
export default function Timers() {
  const [input, setInput] = useState('');
  const [timers, setTimers] = useState([]); // {id, total, endAt, remaining, done}
  const idRef = useRef(1);
  const notifiedRef = useRef(new Set());

  useEffect(() => {
    const tick = setInterval(() => {
      const now = Date.now();
      setTimers((prev) => {
        if (!prev.some((t) => !t.done)) return prev;
        return prev.map((t) => {
          if (t.done) return t;
          const remaining = Math.max(0, Math.ceil((t.endAt - now) / 1000));
          if (remaining === 0) return { ...t, remaining: 0, done: true };
          return remaining === t.remaining ? t : { ...t, remaining };
        });
      });
    }, 200);
    return () => clearInterval(tick);
  }, []);

  // Thông báo đúng 1 lần khi một bộ đếm vừa hoàn thành (an toàn với StrictMode)
  useEffect(() => {
    timers.forEach((t) => {
      if (t.done && !notifiedRef.current.has(t.id)) {
        notifiedRef.current.add(t.id);
        const msg = `Bộ đếm #${t.id} (${t.total}s) đã hoàn thành`;
        if (Platform.OS === 'web') {
          if (typeof window !== 'undefined') window.alert(msg);
        } else {
          Alert.alert('Hoàn thành', msg);
        }
      }
    });
  }, [timers]);

  const startTimer = (sec) => {
    if (!(sec > 0)) {
      const msg = 'Nhập số giây lớn hơn 0';
      if (Platform.OS === 'web') typeof window !== 'undefined' && window.alert(msg);
      else Alert.alert('Lỗi', msg);
      return;
    }
    setTimers((p) => [
      { id: idRef.current++, total: sec, endAt: Date.now() + sec * 1000, remaining: sec, done: false },
      ...p,
    ]);
  };

  const add = () => {
    const sec = parseInt(input, 10);
    startTimer(sec);
    if (sec > 0) setInput('');
  };

  const remove = (id) => setTimers((p) => p.filter((t) => t.id !== id));

  return (
    <View style={s.container}>
      <DecorCard style={s.inputCard}>
        <View style={s.row}>
          <TextInput
            style={s.input}
            placeholder="Nhập số giây (vd 15)"
            placeholderTextColor={colors.muted}
            keyboardType="number-pad"
            value={input}
            onChangeText={setInput}
            onSubmitEditing={add}
          />
          <TouchableOpacity style={s.btn} onPress={add} activeOpacity={0.85}>
            <Ionicons name="timer-outline" size={18} color={colors.gold} />
            <Text style={s.btnText}>Thêm</Text>
          </TouchableOpacity>
        </View>
        <View style={s.presets}>
          {[5, 15, 30, 60].map((sec) => (
            <TouchableOpacity key={sec} style={s.preset} onPress={() => startTimer(sec)}>
              <Text style={s.presetText}>+{sec}s</Text>
            </TouchableOpacity>
          ))}
        </View>
      </DecorCard>

      <FlatList
        data={timers}
        keyExtractor={(i) => String(i.id)}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListEmptyComponent={
          <DecorCard style={s.emptyCard}>
            <Rings color="rgba(224,165,38,0.22)" count={2} step={28} style={{ top: 44, left: '50%' }} />
            <Sparkles style={{ top: 14, left: 18 }} color={colors.gold} size={12} />
            <Ionicons name="hourglass-outline" size={36} color={colors.muted} />
            <Text style={s.emptyTitle}>Chưa có bộ đếm nào</Text>
            <Text style={s.emptySub}>Bạn có thể chạy nhiều bộ đếm song song, độc lập mà không chặn UI.</Text>
            <Diamonds style={{ position: 'relative', marginTop: 10 }} count={4} color="rgba(15,27,61,0.16)" />
          </DecorCard>
        }
        renderItem={({ item }) => {
          const pct = item.total > 0 ? Math.round(((item.total - item.remaining) / item.total) * 100) : 100;
          return (
            <DecorCard style={[s.card, item.done && { backgroundColor: colors.successSoft }]}>
              <View style={s.cardRow}>
                <View style={{ flex: 1, paddingLeft: 8 }}>
                  <Text style={s.label}>
                    Bộ đếm #{item.id} · {item.total}s
                  </Text>
                  <Text style={[s.time, item.done && { color: colors.success }]}>
                    {item.done ? 'Hoàn thành!' : `${item.remaining}s`}
                  </Text>
                  <View style={s.track}>
                    <View style={[s.fill, { width: `${pct}%`, backgroundColor: item.done ? colors.success : colors.gold }]} />
                  </View>
                </View>
                <TouchableOpacity onPress={() => remove(item.id)} style={s.delBtn} hitSlop={8}>
                  <Ionicons name="trash-outline" size={18} color={colors.danger} />
                </TouchableOpacity>
              </View>
            </DecorCard>
          );
        }}
      />
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  inputCard: { marginTop: 12, paddingVertical: 14, paddingRight: 14 },
  row: { flexDirection: 'row', gap: 8, paddingLeft: 8 },
  input: {
    flex: 1,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    paddingHorizontal: 12,
    height: 44,
    color: colors.ink,
  },
  btn: {
    backgroundColor: colors.ink,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: radius.sm,
  },
  btnText: { color: '#fff', fontWeight: '800' },
  presets: { flexDirection: 'row', gap: 8, marginTop: 10, paddingLeft: 8 },
  preset: {
    backgroundColor: colors.goldSoft,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  presetText: { fontSize: 12, fontWeight: '800', color: colors.ink },
  card: { marginTop: 12, paddingVertical: 14, paddingRight: 14 },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  label: { color: colors.muted, fontSize: 12.5, fontWeight: '700' },
  time: { fontSize: 28, fontWeight: '800', color: colors.ink, marginVertical: 2 },
  track: { height: 6, borderRadius: 3, backgroundColor: colors.line, overflow: 'hidden', marginTop: 4 },
  fill: { height: '100%', borderRadius: 3 },
  delBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.dangerSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyCard: { paddingVertical: 28, alignItems: 'center', marginTop: 16 },
  emptyTitle: { fontSize: 16, fontWeight: '800', color: colors.ink, marginTop: 10 },
  emptySub: { textAlign: 'center', color: colors.muted, fontSize: 12.5, marginTop: 4, paddingHorizontal: 16 },
});
