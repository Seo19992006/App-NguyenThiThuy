import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import ItemsScreen from './ItemsScreen';
import LoginScreen from './LoginScreen';
import RegisterScreen from './RegisterScreen';
import HomeScreen from './HomeScreen';
import { api, API_URL } from './api';
import { ScreenCanvas, Hero, DecorCard, SectionTitle, Rings, Stripes, Diamonds, Sparkles } from '../components/Pattern';
import { colors, radius, shadow } from '../theme';

const Stack = createNativeStackNavigator();

const STATUS_META = {
  checking: {
    label: 'Đang kiểm tra kết nối server...',
    bg: colors.infoSoft,
    fg: colors.info,
    icon: 'sync',
  },
  ready: {
    label: 'Server & MongoDB đang hoạt động',
    bg: colors.successSoft,
    fg: colors.success,
    icon: 'checkmark-circle',
  },
  no_db: {
    label: 'Server đã chạy — MongoDB chưa kết nối',
    bg: colors.goldSoft,
    fg: colors.ink,
    icon: 'warning',
  },
  offline: {
    label: 'Chưa kết nối được server (node server/ServerDB.js)',
    bg: colors.dangerSoft,
    fg: colors.danger,
    icon: 'cloud-offline',
  },
};

function MenuScreen({ navigation }) {
  const [status, setStatus] = useState('checking');

  const checkServer = useCallback(async () => {
    setStatus('checking');
    try {
      const res = await api.get('/health', { timeout: 2500 });
      setStatus(res.data?.db === 'connected' ? 'ready' : 'no_db');
    } catch {
      setStatus('offline');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      checkServer();
    }, [checkServer])
  );

  const meta = STATUS_META[status];

  return (
    <ScreenCanvas>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Hero title="Lab 7" subtitle="MongoDB · Express API · bcrypt & JWT" badgeText="LHU · LAB 7" />

        {/* Thẻ trạng thái kết nối nổi trên phần Hero */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <View style={[styles.statusPill, { backgroundColor: meta.bg }]}>
              <Ionicons name={meta.icon} size={15} color={meta.fg} />
              <Text style={[styles.statusPillText, { color: meta.fg }]} numberOfLines={1}>
                {meta.label}
              </Text>
            </View>
            <TouchableOpacity onPress={checkServer} style={styles.refreshBtn} hitSlop={8}>
              <Ionicons name="refresh" size={18} color={colors.ink} />
            </TouchableOpacity>
          </View>
          <View style={styles.urlRow}>
            <Ionicons name="link-outline" size={14} color={colors.muted} />
            <Text style={styles.urlText} numberOfLines={1}>
              {API_URL}
            </Text>
          </View>
        </View>

        <SectionTitle>Danh sách bài thực hành</SectionTitle>

        {/* Bài 1 */}
        <DecorCard style={styles.card}>
          <Rings color="rgba(224,165,38,0.22)" count={3} step={28} style={{ top: 24, right: 16 }} />
          <Sparkles style={{ top: 14, right: 64 }} color="rgba(224,165,38,0.55)" size={11} />
          <View style={styles.cardHead}>
            <View style={styles.iconMedallion}>
              <Ionicons name="cube-outline" size={24} color={colors.ink} />
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardEyebrow}>BÀI 1 · CRUD</Text>
              <Text style={styles.cardTitle}>Item List với MongoDB</Text>
              <Text style={styles.cardSub}>Thêm, sửa, xóa và kéo để làm mới dữ liệu trực tiếp qua Express API.</Text>
            </View>
          </View>
          <View style={styles.chips}>
            {['GET', 'POST', 'PUT', 'DELETE'].map((m) => (
              <View key={m} style={styles.chip}>
                <Text style={styles.chipText}>{m}</Text>
              </View>
            ))}
          </View>
          <TouchableOpacity style={styles.btnInk} onPress={() => navigation.navigate('Items')} activeOpacity={0.85}>
            <Text style={styles.btnInkText}>Mở Item List</Text>
            <Ionicons name="arrow-forward" size={18} color="#fff" />
          </TouchableOpacity>
        </DecorCard>

        {/* Bài 2 */}
        <DecorCard style={styles.card}>
          <Stripes style={{ right: 18, top: 0 }} height={74} />
          <Diamonds style={{ right: 76, top: 16 }} count={3} color="rgba(15,27,61,0.12)" />
          <View style={styles.cardHead}>
            <View style={[styles.iconMedallion, styles.iconMedallionInk]}>
              <Ionicons name="shield-checkmark-outline" size={24} color={colors.gold} />
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardEyebrow}>BÀI 2 · AUTHENTICATION</Text>
              <Text style={styles.cardTitle}>Login · Register · Home</Text>
              <Text style={styles.cardSub}>Mã hóa mật khẩu bằng bcrypt, cấp token JWT 7 ngày và lưu phiên đăng nhập.</Text>
            </View>
          </View>
          <View style={styles.chips}>
            {['Register', 'bcrypt', 'JWT 7d', 'Feed Home'].map((m) => (
              <View key={m} style={[styles.chip, styles.chipGold]}>
                <Text style={[styles.chipText, { color: colors.ink }]}>{m}</Text>
              </View>
            ))}
          </View>
          <TouchableOpacity style={styles.btnGold} onPress={() => navigation.navigate('Login')} activeOpacity={0.85}>
            <Text style={styles.btnGoldText}>Mở màn hình đăng nhập</Text>
            <Ionicons name="arrow-forward" size={18} color={colors.ink} />
          </TouchableOpacity>
        </DecorCard>
      </ScrollView>
    </ScreenCanvas>
  );
}

export default function Lab7Screen() {
  return (
    <Stack.Navigator
      initialRouteName="Menu"
      screenOptions={{
        headerStyle: { backgroundColor: colors.ink },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '800' },
        contentStyle: { backgroundColor: colors.bg },
      }}
    >
      <Stack.Screen name="Menu" component={MenuScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Items" component={ItemsScreen} options={{ title: 'Bài 1 · Item List' }} />
      <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Bài 2 · Đăng nhập' }} />
      <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Đăng ký tài khoản' }} />
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Home', headerShown: false }} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingBottom: 28 },
  statusCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    marginHorizontal: 16,
    marginTop: -26,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    ...shadow,
  },
  statusHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  statusPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  statusPillText: { fontSize: 12, fontWeight: '700', flexShrink: 1 },
  refreshBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  urlRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8, paddingHorizontal: 4 },
  urlText: { fontSize: 12, color: colors.muted, fontWeight: '600', flex: 1 },
  card: { paddingVertical: 16, paddingRight: 16 },
  cardHead: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingLeft: 8 },
  iconMedallion: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: colors.goldSoft,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconMedallionInk: { backgroundColor: colors.ink, borderColor: colors.gold },
  cardInfo: { flex: 1 },
  cardEyebrow: { fontSize: 11, fontWeight: '800', color: colors.gold, letterSpacing: 1 },
  cardTitle: { fontSize: 18, fontWeight: '800', color: colors.ink, marginTop: 2 },
  cardSub: { fontSize: 13, color: colors.muted, marginTop: 4, lineHeight: 19 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 12, paddingLeft: 8 },
  chip: {
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  chipGold: { backgroundColor: colors.goldSoft, borderColor: colors.goldBorder },
  chipText: { fontSize: 11, fontWeight: '700', color: colors.muted },
  btnInk: {
    marginTop: 14,
    marginLeft: 8,
    backgroundColor: colors.ink,
    borderRadius: radius.md,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  btnInkText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  btnGold: {
    marginTop: 14,
    marginLeft: 8,
    backgroundColor: colors.gold,
    borderRadius: radius.md,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  btnGoldText: { color: colors.ink, fontWeight: '800', fontSize: 15 },
});
