import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, Platform } from 'react-native';
import axios from 'axios';
import { Ionicons } from '@expo/vector-icons';
import { FRIENDS_API } from './config';
import { ScreenCanvas, DecorCard, Rings, Stripes, Diamonds, Sparkles } from '../components/Pattern';
import { colors, radius } from '../theme';

export default function AddFriend({ navigation, route }) {
  const editing = route.params?.friend;
  const [name, setName] = useState(editing?.name || '');
  const [phone, setPhone] = useState(editing?.phone || '');
  const [email, setEmail] = useState(editing?.email || '');
  const [avatar, setAvatar] = useState(editing?.avatar || '');
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');

  const submit = async () => {
    setErr('');
    if (!name.trim()) {
      const msg = 'Vui lòng nhập tên bạn bè.';
      setErr(msg);
      if (Platform.OS !== 'web') Alert.alert('Error', msg);
      return;
    }
    const body = { name: name.trim(), phone: phone.trim(), email: email.trim(), avatar: avatar.trim() };
    setSaving(true);
    try {
      if (editing) await axios.put(`${FRIENDS_API}/${editing._id}`, body, { timeout: 6000 });
      else await axios.post(FRIENDS_API, body, { timeout: 6000 });
      const msg = editing ? 'Friend has been updated!' : 'Friend has been added!';
      if (Platform.OS === 'web') {
        if (typeof window !== 'undefined') window.alert(msg);
        navigation.goBack();
      } else {
        Alert.alert('Success', msg, [{ text: 'OK', onPress: () => navigation.goBack() }]);
      }
    } catch (e) {
      console.error('Error saving friend:', e.message);
      const msg = 'Không lưu được. Kiểm tra ServerDB.js đã chạy chưa.';
      setErr(msg);
      if (Platform.OS !== 'web') Alert.alert('Error', msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScreenCanvas>
      <ScrollView contentContainerStyle={s.container} keyboardShouldPersistTaps="handled">
        <DecorCard style={s.card}>
          <Rings color="rgba(224,165,38,0.26)" count={3} step={28} style={{ top: 18, right: 18 }} />
          <Stripes style={{ right: 16, top: 0 }} height={64} />
          <Diamonds style={{ left: 20, top: 16 }} count={4} />
          <Sparkles style={{ left: 20, bottom: 16 }} color="rgba(224,165,38,0.5)" size={11} />

          <View style={s.emblem}>
            <Ionicons name={editing ? 'create' : 'person-add'} size={24} color={colors.gold} />
          </View>
          <Text style={s.title}>{editing ? 'Cập nhật bạn bè' : 'Thêm bạn bè mới'}</Text>

          {!!err && <Text style={s.err}>{err}</Text>}

          <TextInput style={s.input} placeholder="Name" placeholderTextColor={colors.muted} value={name} onChangeText={setName} />
          <TextInput
            style={s.input}
            placeholder="Phone"
            placeholderTextColor={colors.muted}
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
          <TextInput
            style={s.input}
            placeholder="Email"
            placeholderTextColor={colors.muted}
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={s.input}
            placeholder="Avatar URL (tùy chọn)"
            placeholderTextColor={colors.muted}
            autoCapitalize="none"
            value={avatar}
            onChangeText={setAvatar}
          />
          <TouchableOpacity style={[s.btn, saving && { opacity: 0.65 }]} onPress={submit} disabled={saving} activeOpacity={0.85}>
            <Text style={s.btnText}>{editing ? 'CẬP NHẬT' : 'THÊM BẠN BÈ'}</Text>
          </TouchableOpacity>
        </DecorCard>
      </ScrollView>
    </ScreenCanvas>
  );
}

const s = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', paddingVertical: 16 },
  card: { paddingVertical: 22, paddingRight: 16 },
  emblem: {
    alignSelf: 'center',
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: colors.ink,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    marginTop: 6,
  },
  title: { fontSize: 22, fontWeight: '800', color: colors.ink, textAlign: 'center', marginBottom: 18 },
  err: { color: colors.danger, textAlign: 'center', marginBottom: 10, fontWeight: '600', fontSize: 13 },
  input: {
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    padding: 12,
    marginBottom: 12,
    marginLeft: 8,
    color: colors.ink,
  },
  btn: { backgroundColor: colors.ink, padding: 14, alignItems: 'center', borderRadius: radius.md, marginLeft: 8, marginTop: 4 },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
});
