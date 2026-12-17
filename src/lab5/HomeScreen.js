import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { DecorCard, Rings, Diamonds } from '../components/Pattern';
import { colors, radius } from '../theme';

const PRODUCTS = [
  { id: 'A', name: 'Sản phẩm A', price: '120.000đ', desc: 'Áo thun cotton, form rộng, nhiều màu.' },
  { id: 'B', name: 'Sản phẩm B', price: '250.000đ', desc: 'Balo chống nước, ngăn laptop 15 inch.' },
  { id: 'C', name: 'Sản phẩm C', price: '89.000đ', desc: 'Bình giữ nhiệt 500ml, giữ nóng 8 giờ.' },
];

const HomeScreen = ({ navigation }) => (
  <View style={styles.container}>
    <View style={styles.titleRow}>
      <Text style={styles.title}>Màn hình chính</Text>
      <Diamonds style={{ position: 'relative' }} count={4} color="rgba(15,27,61,0.16)" />
    </View>
    {PRODUCTS.map((p) => (
      <DecorCard key={p.id} style={styles.card}>
        <View style={styles.badgeWrap}>
          <Rings color="rgba(224,165,38,0.4)" count={2} step={18} style={{ top: 22, left: 22 }} />
          <View style={styles.badge}><Text style={styles.badgeText}>{p.id}</Text></View>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{p.name}</Text>
          <Text style={styles.price}>{p.price}</Text>
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Detail', { message: 'Hello from Home!', product: p })}
        >
          <Text style={styles.buttonText}>Chi tiết</Text>
        </TouchableOpacity>
      </DecorCard>
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: 'transparent' },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  title: { fontSize: 24, fontWeight: '800', color: colors.ink },
  card: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    marginHorizontal: 0, marginTop: 0, marginBottom: 12, paddingVertical: 12, paddingRight: 12,
  },
  badgeWrap: { width: 44, height: 44, marginLeft: 8 },
  badge: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.gold, alignItems: 'center', justifyContent: 'center' },
  badgeText: { fontSize: 18, fontWeight: '800', color: colors.ink },
  name: { fontSize: 16, fontWeight: '700', color: colors.ink },
  price: { fontSize: 14, color: colors.muted, marginTop: 2 },
  button: { backgroundColor: colors.ink, paddingVertical: 10, paddingHorizontal: 14, borderRadius: radius.sm },
  buttonText: { color: '#fff', fontWeight: '800' },
});

export default HomeScreen;
