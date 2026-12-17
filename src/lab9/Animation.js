import React, { useRef } from 'react';
import { Animated, View, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { ScreenCanvas, DecorCard, Rings, DotGrid, Diamonds, Sparkles } from '../components/Pattern';
import { colors, radius } from '../theme';

const BOX = 104;

export default function Animation({ navigation }) {
  const opacity = useRef(new Animated.Value(1)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const translateX = useRef(new Animated.Value(0)).current;

  // Fade In: độ mờ từ 0% -> 100%
  const fadeIn = () => {
    opacity.setValue(0);
    Animated.timing(opacity, { toValue: 1, duration: 1200, useNativeDriver: true }).start();
  };

  // Scale: phóng to từ kích thước ban đầu
  const scaleUp = () => {
    scale.setValue(1);
    Animated.timing(scale, { toValue: 1.5, duration: 800, useNativeDriver: true }).start();
  };

  // Translate: di chuyển từ trái sang phải trong khung stage
  const translate = () => {
    translateX.setValue(0);
    const distance = Math.max(80, Dimensions.get('window').width - BOX - 92);
    Animated.timing(translateX, { toValue: distance, duration: 1200, useNativeDriver: true }).start();
  };

  const resetAll = () => {
    opacity.setValue(1);
    scale.setValue(1);
    translateX.setValue(0);
  };

  return (
    <ScreenCanvas>
      <ScrollView style={s.scroll} contentContainerStyle={s.container}>
        <DecorCard style={s.stageCard}>
          <Rings color="rgba(224,165,38,0.22)" count={3} step={36} style={{ top: 88, right: 24 }} />
          <DotGrid style={{ left: 16, top: 14 }} rows={3} cols={6} color="rgba(15,27,61,0.08)" />
          <Sparkles style={{ right: 18, top: 14 }} color={colors.gold} size={12} />
          <View style={s.stage}>
            <Animated.View style={[s.box, { opacity, transform: [{ translateX }, { scale }] }]}>
              <Ionicons name="sparkles" size={28} color={colors.ink} />
            </Animated.View>
          </View>
        </DecorCard>

        <DecorCard style={s.infoCard}>
          <Diamonds style={{ right: 16, top: 14 }} count={3} color="rgba(224,165,38,0.45)" />
          <View style={s.infoRow}>
            <View style={s.iconBadge}>
              <Ionicons name="bed-outline" size={22} color={colors.ink} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.cardTitle}>Phòng Deluxe</Text>
              <Text style={s.cardSub}>Giá: $100/đêm · Animated API Demo</Text>
            </View>
          </View>
        </DecorCard>

        <View style={s.actions}>
          <Button icon="eye" mode="contained" buttonColor={colors.ink} style={s.btn} onPress={fadeIn}>
            Fade In
          </Button>
          <Button icon="arrow-expand-all" mode="contained" buttonColor={colors.inkSoft} style={s.btn} onPress={scaleUp}>
            Scale
          </Button>
          <Button icon="arrow-right" mode="contained" buttonColor={colors.gold} textColor={colors.ink} style={s.btn} onPress={translate}>
            Translate
          </Button>
          <Button icon="refresh" mode="outlined" textColor={colors.ink} style={[s.btn, { borderColor: colors.line }]} onPress={resetAll}>
            Reset
          </Button>
          <Button
            icon="navigation"
            mode="contained"
            buttonColor={colors.info}
            style={s.btn}
            onPress={() => navigation.navigate('RouteParams', { param1: 'React Native', param2: 'Animations' })}
          >
            Go to Screen 2
          </Button>
        </View>
      </ScrollView>
    </ScreenCanvas>
  );
}

const s = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: 'transparent' },
  container: { paddingBottom: 28 },
  stageCard: { paddingVertical: 14, paddingRight: 16, marginTop: 12 },
  stage: { height: 184, justifyContent: 'center', paddingLeft: 12, overflow: 'visible' },
  box: {
    width: BOX,
    height: BOX,
    borderRadius: radius.lg,
    backgroundColor: colors.gold,
    borderWidth: 2,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCard: { paddingVertical: 14, paddingRight: 16, marginTop: 12 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingLeft: 8 },
  iconBadge: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: { fontSize: 16, fontWeight: '800', color: colors.ink },
  cardSub: { fontSize: 12.5, color: colors.muted, marginTop: 2 },
  actions: { marginTop: 12, paddingHorizontal: 16, gap: 8 },
  btn: { borderRadius: radius.md },
});
