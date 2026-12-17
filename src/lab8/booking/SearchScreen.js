import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, Image, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ROOMS, CITIES, TYPES, fmt } from './rooms';
import { ScreenCanvas, DecorCard, Sparkles } from '../../components/Pattern';
import { colors, radius } from '../../theme';

const isDate = (d) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
  const dt = new Date(d + 'T00:00:00Z');
  return !isNaN(dt.getTime()) && dt.toISOString().slice(0, 10) === d;
};

export default function SearchScreen({ navigation }) {
  const [city, setCity] = useState('Tất cả');
  const [type, setType] = useState('Tất cả');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const data = useMemo(
    () => ROOMS.filter((r) => (city === 'Tất cả' || r.city === city) && (type === 'Tất cả' || r.type === type)),
    [city, type]
  );

  const Chips = ({ items, value, onChange }) => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 8 }}>
      {items.map((i) => {
        const active = value === i;
        return (
          <TouchableOpacity key={i} onPress={() => onChange(i)} style={[s.chip, active && s.chipOn]}>
            <Text style={[s.chipText, active && { color: colors.gold }]}>{i}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );

  return (
    <ScreenCanvas>
      <View style={s.container}>
        <DecorCard style={s.filterCard}>
          <Text style={s.label}>Địa điểm</Text>
          <Chips items={CITIES} value={city} onChange={setCity} />
          <Text style={s.label}>Loại phòng</Text>
          <Chips items={TYPES} value={type} onChange={setType} />
          <Text style={s.label}>Ngày nhận phòng (YYYY-MM-DD)</Text>
          <View style={[s.dateRow, !isDate(date) && { borderColor: colors.danger }]}>
            <Ionicons name="calendar-outline" size={16} color={colors.muted} />
            <TextInput style={s.dateInput} value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" />
          </View>
        </DecorCard>

        <FlatList
          data={data}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ paddingBottom: 24 }}
          ListEmptyComponent={<Text style={s.empty}>Không có phòng phù hợp</Text>}
          renderItem={({ item }) => (
            <DecorCard style={s.card}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => navigation.navigate('RoomDetail', { room: item, date: isDate(date) ? date : undefined })}
              >
                <View>
                  <Image source={{ uri: item.image }} style={s.img} />
                  <View style={s.ratingBadge}>
                    <Ionicons name="star" size={12} color={colors.gold} />
                    <Text style={s.ratingText}>{item.rating}</Text>
                  </View>
                </View>
                <View style={s.cardBody}>
                  <Sparkles style={{ right: 8, top: 8 }} color="rgba(224,165,38,0.45)" size={10} />
                  <Text style={s.name}>{item.name}</Text>
                  <Text style={s.meta}>
                    {item.city} · {item.type} · {item.reviews} đánh giá
                  </Text>
                  <View style={s.priceRow}>
                    <Text style={s.price}>{fmt(item.price)}/đêm</Text>
                    <View style={s.bookPill}>
                      <Text style={s.bookPillText}>Xem phòng</Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            </DecorCard>
          )}
        />
      </View>
    </ScreenCanvas>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  filterCard: { marginTop: 10, paddingVertical: 12, paddingRight: 14, paddingLeft: 18 },
  label: { fontWeight: '800', color: colors.ink, fontSize: 12.5, marginBottom: 4, marginTop: 2 },
  chip: {
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.line,
    marginRight: 8,
  },
  chipOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  chipText: { fontSize: 12.5, fontWeight: '700', color: colors.muted },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    paddingHorizontal: 10,
  },
  dateInput: { flex: 1, paddingVertical: 8, color: colors.ink, fontWeight: '600' },
  card: { marginTop: 12, paddingHorizontal: 0, overflow: 'hidden' },
  img: { width: '100%', height: 156, backgroundColor: colors.line },
  ratingBadge: {
    position: 'absolute',
    right: 10,
    top: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(15,27,61,0.86)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  ratingText: { color: '#fff', fontSize: 12, fontWeight: '800' },
  cardBody: { padding: 14, paddingLeft: 18 },
  name: { fontSize: 16.5, fontWeight: '800', color: colors.ink },
  meta: { color: colors.muted, fontSize: 12.5, marginTop: 3 },
  priceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  price: { color: colors.danger, fontWeight: '800', fontSize: 16 },
  bookPill: { backgroundColor: colors.goldSoft, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  bookPillText: { color: colors.ink, fontWeight: '800', fontSize: 12 },
  empty: { textAlign: 'center', marginTop: 30, color: colors.muted },
});
