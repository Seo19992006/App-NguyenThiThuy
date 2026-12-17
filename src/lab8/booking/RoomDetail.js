import React, { useState } from 'react';
import { View, Text, Image, ScrollView, TextInput, TouchableOpacity, Alert, StyleSheet, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { addBooking } from './bookingSlice';
import { getSocket } from '../socket';
import { fmt } from './rooms';
import { ScreenCanvas, DecorCard, Sparkles } from '../../components/Pattern';
import { colors, radius } from '../../theme';

const METHODS = ['Thẻ tín dụng', 'Ví MoMo', 'Thanh toán tại khách sạn'];

const isValidDate = (d) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
  const dt = new Date(d + 'T00:00:00Z');
  return !isNaN(dt.getTime()) && dt.toISOString().slice(0, 10) === d;
};

export default function RoomDetail({ route, navigation }) {
  const { room, date } = route.params;
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  const [checkIn, setCheckIn] = useState(date || new Date().toISOString().slice(0, 10));
  const [nights, setNights] = useState('1');
  const [method, setMethod] = useState(METHODS[0]);
  const n = parseInt(nights, 10);
  const total = isNaN(n) ? 0 : n * room.price;

  const confirmAndBook = async () => {
    await dispatch(
      addBooking({
        roomId: room.id,
        room: room.name,
        city: room.city,
        price: room.price,
        image: room.image,
        checkIn,
        nights: n,
        total,
        payment: method,
        userEmail: user?.email || 'guest',
      })
    );
    getSocket().emit('booking', { room: room.name });
    navigation.navigate('MyBookings');
  };

  const book = () => {
    if (!isValidDate(checkIn)) {
      const msg = 'Ngày không hợp lệ (YYYY-MM-DD)';
      if (Platform.OS === 'web') typeof window !== 'undefined' && window.alert(msg);
      else Alert.alert('Lỗi', msg);
      return;
    }
    if (!(n >= 1 && n <= 30)) {
      const msg = 'Số đêm phải từ 1 đến 30';
      if (Platform.OS === 'web') typeof window !== 'undefined' && window.alert(msg);
      else Alert.alert('Lỗi', msg);
      return;
    }
    if (Platform.OS === 'web') {
      if (typeof window === 'undefined' || window.confirm(`Xác nhận thanh toán ${room.name}\n${nights} đêm - ${fmt(total)}\n${method}`)) {
        confirmAndBook();
      }
      return;
    }
    Alert.alert('Xác nhận thanh toán', `${room.name}\n${nights} đêm - ${fmt(total)}\n${method}`, [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Thanh toán', onPress: confirmAndBook },
    ]);
  };

  return (
    <ScreenCanvas>
      <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
        <View>
          <Image source={{ uri: room.image }} style={s.heroImg} />
          <View style={s.typePill}>
            <Text style={s.typeText}>{room.type}</Text>
          </View>
        </View>

        <DecorCard style={s.card}>
          <Sparkles style={{ right: 12, top: 10 }} color="rgba(224,165,38,0.55)" size={11} />
          <Text style={s.name}>{room.name}</Text>
          <Text style={s.meta}>
            {room.city} · ⭐ {room.rating} ({room.reviews} đánh giá)
          </Text>
          <Text style={s.price}>{fmt(room.price)}/đêm</Text>
          <Text style={s.desc}>{room.desc}</Text>
        </DecorCard>

        <DecorCard style={s.card}>
          <Text style={s.h}>Thông tin đặt phòng</Text>
          <Text style={s.label}>Ngày nhận phòng (YYYY-MM-DD)</Text>
          <TextInput style={s.input} value={checkIn} onChangeText={setCheckIn} />
          <Text style={s.label}>Số đêm</Text>
          <TextInput style={s.input} value={nights} onChangeText={setNights} keyboardType="number-pad" />
          <Text style={s.label}>Phương thức thanh toán</Text>
          {METHODS.map((m) => (
            <TouchableOpacity key={m} onPress={() => setMethod(m)} style={s.methodRow}>
              <Ionicons
                name={method === m ? 'radio-button-on' : 'radio-button-off'}
                size={18}
                color={method === m ? colors.ink : colors.muted}
              />
              <Text style={[s.methodText, method === m && { fontWeight: '800', color: colors.ink }]}>{m}</Text>
            </TouchableOpacity>
          ))}
          <View style={s.totalRow}>
            <Text style={s.totalLabel}>Tổng thanh toán</Text>
            <Text style={s.totalVal}>{fmt(total)}</Text>
          </View>
          <TouchableOpacity style={s.btn} onPress={book} activeOpacity={0.85}>
            <Ionicons name="card-outline" size={18} color={colors.gold} />
            <Text style={s.btnText}>Đặt phòng & thanh toán</Text>
          </TouchableOpacity>
        </DecorCard>
      </ScrollView>
    </ScreenCanvas>
  );
}

const s = StyleSheet.create({
  heroImg: { width: '100%', height: 210, backgroundColor: colors.line },
  typePill: {
    position: 'absolute',
    left: 14,
    bottom: 12,
    backgroundColor: colors.ink,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.gold,
  },
  typeText: { color: colors.gold, fontWeight: '800', fontSize: 12 },
  card: { paddingVertical: 16, paddingRight: 16, paddingLeft: 18 },
  name: { fontSize: 20, fontWeight: '800', color: colors.ink },
  meta: { color: colors.muted, marginTop: 4, fontSize: 13 },
  price: { color: colors.danger, fontWeight: '800', fontSize: 18, marginVertical: 8 },
  desc: { color: colors.inkSoft, lineHeight: 20, fontSize: 14 },
  h: { fontSize: 17, fontWeight: '800', color: colors.ink, marginBottom: 10 },
  label: { fontSize: 12.5, fontWeight: '700', color: colors.muted, marginTop: 6 },
  input: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    padding: 10,
    marginVertical: 6,
    backgroundColor: colors.bg,
    color: colors.ink,
  },
  methodRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 7 },
  methodText: { color: colors.muted, fontSize: 14 },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  totalLabel: { fontSize: 14, fontWeight: '700', color: colors.muted },
  totalVal: { fontSize: 20, fontWeight: '800', color: colors.danger },
  btn: {
    backgroundColor: colors.ink,
    padding: 14,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 14,
  },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
});
