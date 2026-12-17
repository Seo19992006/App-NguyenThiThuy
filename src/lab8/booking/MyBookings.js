import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Modal, TextInput, Alert, Image, StyleSheet, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { loadBookings, cancelBooking, updateBooking } from './bookingSlice';
import { getSocket } from '../socket';
import { fmt } from './rooms';
import { ScreenCanvas, DecorCard, Sparkles } from '../../components/Pattern';
import { colors, radius } from '../../theme';

const isValidDate = (d) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
  const dt = new Date(d + 'T00:00:00Z');
  return !isNaN(dt.getTime()) && dt.toISOString().slice(0, 10) === d;
};

export default function MyBookings() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  const items = useSelector((s) => s.booking.items).filter((b) => user?.email && b.userEmail === user.email);
  const [editing, setEditing] = useState(null);
  const [checkIn, setCheckIn] = useState('');
  const [nights, setNights] = useState('1');

  useEffect(() => {
    dispatch(loadBookings());
  }, [dispatch]);

  const doCancel = (b) => {
    dispatch(cancelBooking(b.id));
    getSocket().emit('booking_cancel', { room: b.room });
  };

  const cancel = (b) => {
    if (Platform.OS === 'web') {
      if (typeof window === 'undefined' || window.confirm(`Bạn chắc chắn muốn hủy "${b.room}"?`)) doCancel(b);
      return;
    }
    Alert.alert('Hủy đặt phòng', 'Bạn chắc chắn muốn hủy?', [
      { text: 'Không', style: 'cancel' },
      { text: 'Hủy phòng', style: 'destructive', onPress: () => doCancel(b) },
    ]);
  };

  const openEdit = (b) => {
    setEditing(b);
    setCheckIn(b.checkIn);
    setNights(String(b.nights));
  };

  const saveEdit = () => {
    const n = parseInt(nights, 10);
    if (!isValidDate(checkIn) || !(n >= 1 && n <= 30)) {
      const msg = 'Ngày hoặc số đêm không hợp lệ';
      if (Platform.OS === 'web') typeof window !== 'undefined' && window.alert(msg);
      else Alert.alert('Lỗi', msg);
      return;
    }
    dispatch(updateBooking({ id: editing.id, checkIn, nights: n }));
    setEditing(null);
  };

  return (
    <ScreenCanvas>
      <View style={{ flex: 1 }}>
        <FlatList
          data={items}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ paddingBottom: 24, paddingTop: 4 }}
          ListEmptyComponent={
            <DecorCard style={s.emptyCard}>
              <Sparkles style={{ top: 12, left: 16 }} color={colors.gold} size={11} />
              <Ionicons name="receipt-outline" size={36} color={colors.muted} />
              <Text style={s.emptyText}>Bạn chưa có đặt chỗ nào</Text>
            </DecorCard>
          }
          renderItem={({ item }) => {
            const ok = item.status === 'confirmed';
            return (
              <DecorCard style={s.card}>
                <Image source={{ uri: item.image }} style={s.img} />
                <View style={{ flex: 1, padding: 12 }}>
                  <Text style={s.roomName}>{item.room}</Text>
                  <Text style={s.meta}>
                    {item.checkIn} · {item.nights} đêm
                  </Text>
                  <Text style={s.price}>
                    {fmt(item.total)} ({item.payment})
                  </Text>
                  <View style={[s.badge, { backgroundColor: ok ? colors.successSoft : colors.dangerSoft }]}>
                    <Text style={{ color: ok ? colors.success : colors.danger, fontWeight: '800', fontSize: 11.5 }}>
                      {ok ? 'Đã xác nhận' : 'Đã hủy'}
                    </Text>
                  </View>
                  {ok && (
                    <View style={{ flexDirection: 'row', gap: 14, marginTop: 8 }}>
                      <TouchableOpacity onPress={() => openEdit(item)} style={s.actionBtn}>
                        <Ionicons name="create-outline" size={14} color={colors.ink} />
                        <Text style={s.link}>Đổi lịch</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => cancel(item)} style={s.actionBtn}>
                        <Ionicons name="trash-outline" size={14} color={colors.danger} />
                        <Text style={[s.link, { color: colors.danger }]}>Hủy</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              </DecorCard>
            );
          }}
        />
        <Modal visible={!!editing} transparent animationType="fade" onRequestClose={() => setEditing(null)}>
          <View style={s.overlay}>
            <DecorCard style={s.modal}>
              <Text style={s.modalTitle}>Thay đổi đặt phòng</Text>
              <Text style={s.modalLabel}>Ngày nhận phòng (YYYY-MM-DD)</Text>
              <TextInput style={s.input} value={checkIn} onChangeText={setCheckIn} />
              <Text style={s.modalLabel}>Số đêm</Text>
              <TextInput style={s.input} value={nights} onChangeText={setNights} keyboardType="number-pad" />
              <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 12, marginTop: 8 }}>
                <TouchableOpacity onPress={() => setEditing(null)} style={{ padding: 8 }}>
                  <Text style={{ color: colors.muted, fontWeight: '700' }}>HỦY</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={saveEdit} style={s.saveBtn}>
                  <Text style={{ color: '#fff', fontWeight: '800' }}>LƯU</Text>
                </TouchableOpacity>
              </View>
            </DecorCard>
          </View>
        </Modal>
      </View>
    </ScreenCanvas>
  );
}

const s = StyleSheet.create({
  card: { flexDirection: 'row', paddingHorizontal: 0, marginTop: 12, overflow: 'hidden' },
  img: { width: 96, backgroundColor: colors.line },
  roomName: { fontWeight: '800', color: colors.ink, fontSize: 15 },
  meta: { color: colors.muted, fontSize: 12.5, marginTop: 2 },
  price: { color: colors.inkSoft, fontWeight: '700', fontSize: 12.5, marginTop: 3 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999, marginTop: 6 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  link: { color: colors.ink, fontWeight: '800', fontSize: 13 },
  emptyCard: { paddingVertical: 28, alignItems: 'center', gap: 8, marginTop: 20 },
  emptyText: { color: colors.muted, fontWeight: '700' },
  overlay: { flex: 1, backgroundColor: 'rgba(15,27,61,0.55)', justifyContent: 'center', padding: 24 },
  modal: { marginHorizontal: 0, paddingVertical: 18, paddingRight: 16, paddingLeft: 18 },
  modalTitle: { fontWeight: '800', fontSize: 17, color: colors.ink, marginBottom: 10 },
  modalLabel: { fontSize: 12.5, color: colors.muted, fontWeight: '700' },
  input: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    padding: 9,
    marginVertical: 6,
    backgroundColor: colors.bg,
  },
  saveBtn: { backgroundColor: colors.ink, paddingHorizontal: 16, paddingVertical: 8, borderRadius: radius.sm },
});
