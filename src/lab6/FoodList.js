import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { ScreenCanvas, SoftOrb, Diamonds, Sparkles } from '../components/Pattern';
import { colors, radius, shadow } from '../theme';

const foodData = [
  { name: 'Pizza', icon: '🍕' }, { name: 'Burger', icon: '🍔' }, { name: 'Sushi', icon: '🍣' },
  { name: 'Phở', icon: '🍜' }, { name: 'Bún chả', icon: '🍲' }, { name: 'Cơm tấm', icon: '🍛' },
  { name: 'Bánh mì', icon: '🥖' }, { name: 'Gỏi cuốn', icon: '🌯' }, { name: 'Kem', icon: '🍦' },
  { name: 'Chè', icon: '🍧' }, { name: 'Bánh flan', icon: '🍮' }, { name: 'Cà phê sữa', icon: '☕' },
];

const FoodList = () => (
  <ScreenCanvas>
    <ScrollView style={{ flex: 1, backgroundColor: 'transparent' }} contentContainerStyle={styles.container}>
      {foodData.map((food, index) => (
        <View key={index} style={styles.foodItem}>
          <SoftOrb size={50} color="rgba(224,165,38,0.2)" style={{ top: -14, right: -14 }} />
          <Diamonds style={{ top: 8, left: 8 }} count={2} color="rgba(15,27,61,0.1)" />
          <Sparkles style={{ bottom: 6, right: 6 }} color="rgba(224,165,38,0.45)" size={9} />
          <View style={styles.goldEdge} />
          <Text style={styles.icon}>{food.icon}</Text>
          <Text style={styles.text}>{food.name}</Text>
        </View>
      ))}
    </ScrollView>
  </ScreenCanvas>
);

const styles = StyleSheet.create({
  container: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', padding: 10 },
  foodItem: {
    flexGrow: 1, flexShrink: 1, width: '30%', margin: 5, paddingVertical: 16, alignItems: 'center',
    backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: 'rgba(15,27,61,0.06)',
    overflow: 'hidden', ...shadow,
  },
  goldEdge: {
    position: 'absolute', left: 0, top: 12, bottom: 12, width: 3, borderRadius: 3, backgroundColor: colors.gold,
  },
  icon: { fontSize: 38 },
  text: { marginTop: 6, fontWeight: '700', color: colors.ink, textAlign: 'center' },
});

export default FoodList;
