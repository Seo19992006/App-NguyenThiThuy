import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenCanvas, DecorCard, Rings, Stripes, Diamonds, Sparkles } from '../components/Pattern';
import { colors } from '../theme';

// Screen 2: lấy và hiển thị parameters từ route
export default function RouteParams({ route }) {
  const { param1, param2 } = route.params || {};
  return (
    <ScreenCanvas>
      <View style={s.container}>
        <DecorCard style={s.card}>
          <Rings color="rgba(224,165,38,0.28)" count={3} step={30} style={{ top: 18, right: 18 }} />
          <Stripes style={{ right: 16, top: 0 }} height={64} />
          <Diamonds style={{ left: 20, top: 16 }} count={4} />
          <Sparkles style={{ left: 20, bottom: 16 }} color="rgba(224,165,38,0.55)" size={11} />
          <View style={s.badge}>
            <Ionicons name="git-branch-outline" size={24} color={colors.gold} />
          </View>
          <Text style={s.title}>Route Parameters</Text>
          <View style={s.pill}>
            <Text style={s.label}>Parameter 1</Text>
            <Text style={s.val}>{param1 || '—'}</Text>
          </View>
          <View style={s.pill}>
            <Text style={s.label}>Parameter 2</Text>
            <Text style={s.val}>{param2 || '—'}</Text>
          </View>
        </DecorCard>
      </View>
    </ScreenCanvas>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', paddingVertical: 16 },
  card: { paddingVertical: 26, paddingRight: 18, alignItems: 'center' },
  badge: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: colors.ink,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    marginTop: 6,
  },
  title: { fontSize: 20, fontWeight: '800', color: colors.ink, marginBottom: 16 },
  pill: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.goldSoft,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 10,
    marginLeft: 8,
  },
  label: { color: colors.muted, fontWeight: '700', fontSize: 13 },
  val: { color: colors.ink, fontWeight: '800', fontSize: 15 },
});
