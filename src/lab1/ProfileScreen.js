import React, { useEffect, useRef } from 'react';
import { View, Text, Image, ScrollView, Animated, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Hero, Rings, ScreenCanvas, DecorCard, SectionTitle, Diamonds, Sparkles } from '../components/Pattern';
import { colors } from '../theme';

const AVATAR = require('../../assets/avatar.jpg');

const PROFILE = {
  name: 'Nguyễn Thị Thùy',
  mssv: '124001851',
  className: '24AI111',
  school: 'Đại học Lạc Hồng',
};

const INFO = [
  ['person-outline', 'Họ và tên', PROFILE.name],
  ['card-outline', 'MSSV', PROFILE.mssv],
  ['people-outline', 'Lớp', PROFILE.className],
  ['school-outline', 'Trường', PROFILE.school],
];

const LABS = [
  ['Lab 1', 'Cài môi trường, chạy project đầu tiên'],
  ['Lab 2', 'Mảng JavaScript và sự kiện onClick'],
  ['Lab 3', 'Checkbox, danh sách, Modal'],
  ['Lab 4', 'Autocomplete, RefreshControl, đăng nhập'],
  ['Lab 5', 'Todo, lịch hẹn, điều hướng Stack'],
  ['Lab 6', 'Flexbox, Drawer, AsyncStorage'],
  ['Lab 7', 'MongoDB, Express API, bcrypt & JWT'],
  ['Lab 8', 'Redux, Socket.IO Chat AI & Booking'],
  ['Lab 9', 'Animation, Debug API, Friends & Timers'],
  ['Lab 10', 'Calendar, Weather NetInfo & Popup Menu'],
  ['Lab 11', 'Music Player, Bắt chữ & Blog RBAC'],
];

export default function ProfileScreen({ navigation }) {
  const pop = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(pop, { toValue: 1, bounciness: 12, useNativeDriver: true }).start();
  }, [pop]);

  return (
    <ScreenCanvas>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 28 }}>
        <Hero title="Lab 1" subtitle="Hồ sơ sinh viên">
          <View style={styles.profileRow}>
            <Animated.View style={[styles.avatarWrap, { transform: [{ scale: pop }] }]}>
              <Rings color="rgba(224,165,38,0.5)" count={2} step={44} style={{ top: 42, left: 42 }} />
              <Sparkles style={{ top: -8, right: -8 }} color={colors.gold} size={12} />
              <View style={styles.avatar}>
                <Image source={AVATAR} style={styles.avatarImage} />
              </View>
            </Animated.View>
            <View style={styles.profileInfo}>
              <Text style={styles.nameLabel}>Họ và tên</Text>
              <Text style={styles.name}>{PROFILE.name}</Text>
              <Text style={styles.sub}>{PROFILE.className} · {PROFILE.school}</Text>
              <Diamonds style={{ position: 'relative', marginTop: 10 }} count={5} />
            </View>
          </View>
        </Hero>

        <DecorCard>
          {INFO.map(([icon, label, value], i) => (
            <View key={label} style={[styles.row, i > 0 && styles.rowBorder]}>
              <View style={styles.iconBox}>
                <Ionicons name={icon} size={20} color={colors.ink} />
              </View>
              <Text style={styles.label}>{label}</Text>
              <Text style={styles.value} numberOfLines={2}>{value}</Text>
            </View>
          ))}
        </DecorCard>

        <SectionTitle>Các bài thực hành (Lab 1 – 11)</SectionTitle>
        <DecorCard>
          {LABS.map(([lab, desc], i) => (
            <TouchableOpacity
              key={lab}
              style={[styles.row, i > 0 && styles.rowBorder]}
              onPress={() => navigation?.navigate?.(lab)}
              activeOpacity={0.7}
            >
              <View style={styles.labDot}>
                <Ionicons name="checkmark" size={14} color={colors.ink} />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.labName}>{lab}</Text>
                <Text style={styles.desc}>{desc}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.muted} />
            </TouchableOpacity>
          ))}
        </DecorCard>
      </ScrollView>
    </ScreenCanvas>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  profileRow: { flexDirection: 'row', alignItems: 'center', marginTop: 22, gap: 16 },
  avatarWrap: { width: 84, height: 84 },
  avatar: {
    width: 84, height: 84, borderRadius: 42, overflow: 'hidden',
    backgroundColor: colors.gold, borderWidth: 3, borderColor: colors.gold,
  },
  avatarImage: { width: 84, height: 130, marginTop: -6 },
  profileInfo: { flex: 1, minWidth: 0, paddingRight: 8 },
  nameLabel: { fontSize: 12, fontWeight: '700', color: colors.gold, letterSpacing: 0.4, marginBottom: 2 },
  name: { fontSize: 20, fontWeight: '800', color: '#fff', lineHeight: 26 },
  sub: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingLeft: 8 },
  rowBorder: { borderTopWidth: 1, borderTopColor: colors.line },
  iconBox: {
    width: 36, height: 36, borderRadius: 10, backgroundColor: colors.goldSoft,
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  labDot: {
    width: 26, height: 26, borderRadius: 13, backgroundColor: colors.gold,
    alignItems: 'center', justifyContent: 'center',
  },
  label: { flex: 1, color: colors.muted, fontSize: 15 },
  value: { color: colors.ink, fontSize: 16, fontWeight: '700', flexShrink: 1, textAlign: 'right', maxWidth: '58%' },
  labName: { color: colors.ink, fontSize: 15.5, fontWeight: '800' },
  desc: { color: colors.muted, fontSize: 12.5, marginTop: 2 },
});
