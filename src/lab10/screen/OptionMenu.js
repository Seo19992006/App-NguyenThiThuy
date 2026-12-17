import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, Alert, BackHandler, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context';
import { DecorCard, Rings, Sparkles } from '../../components/Pattern';
import { colors as lhu, radius } from '../../theme';

// Menu tùy chọn trên header: đổi chế độ sáng/tối, xem thông tin cá nhân, thoát ứng dụng
export default function OptionMenu() {
  const { dark, toggleDark, profile, colors } = useApp();
  const [info, setInfo] = useState(false);

  const onToggle = () => {
    toggleDark();
    const msg = dark ? 'Chế độ sáng đã được bật' : 'Chế độ tối đã được bật';
    if (Platform.OS !== 'web') Alert.alert('Chế độ', msg);
  };

  const onExit = () => {
    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined') window.alert('Nút Thoát chỉ thoát ứng dụng trên thiết bị Android.');
      return;
    }
    Alert.alert('Thoát ứng dụng', 'Bạn có chắc chắn muốn thoát?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Thoát',
        style: 'destructive',
        onPress: () => {
          if (Platform.OS === 'android') BackHandler.exitApp();
        },
      },
    ]);
  };

  return (
    <View style={s.row}>
      <TouchableOpacity style={s.btn} onPress={onToggle} activeOpacity={0.8}>
        <Ionicons name={dark ? 'sunny' : 'moon'} size={13} color={lhu.gold} />
        <Text style={s.t}>{dark ? 'Sáng' : 'Tối'}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={s.btn} onPress={() => setInfo(true)} activeOpacity={0.8}>
        <Ionicons name="person-circle-outline" size={14} color={lhu.gold} />
        <Text style={s.t}>Info</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[s.btn, s.exitBtn]} onPress={onExit} activeOpacity={0.8}>
        <Ionicons name="power" size={13} color="#fff" />
      </TouchableOpacity>

      <Modal visible={info} transparent animationType="fade" onRequestClose={() => setInfo(false)}>
        <View style={s.overlay}>
          <DecorCard style={[s.modal, { backgroundColor: colors.card }]}>
            <Rings color="rgba(224,165,38,0.22)" count={2} step={26} style={{ top: 20, right: 20 }} />
            <Sparkles style={{ top: 12, left: 16 }} color={lhu.gold} size={11} />
            <Text style={[s.title, { color: colors.text }]}>Thông tin cá nhân</Text>
            {[
              ['Tên', profile.name],
              ['Tuổi', profile.age],
              ['Lớp', profile.className],
              ['MSSV', profile.studentId],
            ].map(([k, v]) => (
              <View key={k} style={[s.infoRow, { borderColor: colors.border }]}>
                <Text style={{ color: colors.sub, fontSize: 13 }}>{k}</Text>
                <Text style={{ color: colors.text, fontWeight: '800', fontSize: 14 }}>{v}</Text>
              </View>
            ))}
            <TouchableOpacity onPress={() => setInfo(false)} style={s.closeBtn}>
              <Text style={s.closeText}>ĐÓNG</Text>
            </TouchableOpacity>
          </DecorCard>
        </View>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(224,165,38,0.35)',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 999,
  },
  exitBtn: { backgroundColor: 'rgba(192,57,43,0.85)', borderColor: 'transparent', paddingHorizontal: 8 },
  t: { fontSize: 11, color: '#fff', fontWeight: '800' },
  overlay: { flex: 1, backgroundColor: 'rgba(15,27,61,0.55)', justifyContent: 'center', padding: 28 },
  modal: { marginHorizontal: 0, paddingVertical: 18, paddingRight: 18, paddingLeft: 20 },
  title: { fontSize: 18, fontWeight: '800', marginBottom: 12 },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  closeBtn: {
    alignSelf: 'flex-end',
    marginTop: 14,
    backgroundColor: lhu.ink,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: radius.sm,
  },
  closeText: { color: lhu.gold, fontWeight: '800', fontSize: 12 },
});
