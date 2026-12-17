import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, StyleSheet, ScrollView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import api, { setToken, errMsg } from './api';
import { DecorCard, Rings, Stripes, Diamonds, Sparkles } from '../../components/Pattern';
import { colors, radius } from '../../theme';

export default function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const login = async () => {
    setErr('');
    if (!username.trim() || !password) {
      const msg = 'Nhập tên đăng nhập và mật khẩu';
      setErr(msg);
      if (Platform.OS !== 'web') Alert.alert('Lỗi', msg);
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post('/login', { username: username.trim(), password });
      setToken(data.token);
      onLogin(data); // { token, username, role }
    } catch (e) {
      const msg = errMsg(e);
      setErr(msg);
      if (Platform.OS !== 'web') Alert.alert('Đăng nhập thất bại', msg);
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (u, p) => {
    setUsername(u);
    setPassword(p);
    setErr('');
  };

  return (
    <ScrollView contentContainerStyle={s.container} keyboardShouldPersistTaps="handled">
      <DecorCard style={s.card}>
        <Rings color="rgba(224,165,38,0.26)" count={3} step={28} style={{ top: 18, right: 18 }} />
        <Stripes style={{ right: 16, top: 0 }} height={64} />
        <Diamonds style={{ left: 20, top: 16 }} count={4} />
        <Sparkles style={{ left: 20, bottom: 16 }} color="rgba(224,165,38,0.5)" size={11} />

        <View style={s.emblem}>
          <Ionicons name="newspaper" size={24} color={colors.gold} />
        </View>
        <Text style={s.title}>Blog Management</Text>
        <Text style={s.sub}>Phân quyền Admin / User với JWT & MongoDB</Text>

        {!!err && (
          <View style={s.errBox}>
            <Ionicons name="alert-circle" size={16} color={colors.danger} />
            <Text style={s.errText}>{err}</Text>
          </View>
        )}

        <TextInput
          style={s.input}
          placeholder="Tên đăng nhập"
          placeholderTextColor={colors.muted}
          autoCapitalize="none"
          value={username}
          onChangeText={setUsername}
        />
        <View style={s.passRow}>
          <TextInput
            style={s.passInput}
            placeholder="Mật khẩu"
            placeholderTextColor={colors.muted}
            secureTextEntry={!showPass}
            value={password}
            onChangeText={setPassword}
            onSubmitEditing={login}
          />
          <TouchableOpacity onPress={() => setShowPass((v) => !v)} hitSlop={8}>
            <Ionicons name={showPass ? 'eye-off-outline' : 'eye-outline'} size={20} color={colors.muted} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={s.btn} onPress={login} disabled={loading} activeOpacity={0.85}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>Đăng nhập</Text>}
        </TouchableOpacity>

        <Text style={s.hint}>Chạm nhanh tài khoản mẫu để thử phân quyền:</Text>
        <View style={s.demoRow}>
          <TouchableOpacity style={s.demoPill} onPress={() => fillDemo('admin', 'admin123')}>
            <Text style={s.demoText}>admin / admin123 (Admin)</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.demoPill} onPress={() => fillDemo('user', 'user123')}>
            <Text style={s.demoText}>user / user123 (User)</Text>
          </TouchableOpacity>
        </View>
      </DecorCard>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', paddingVertical: 16 },
  card: { paddingVertical: 24, paddingRight: 16 },
  emblem: {
    alignSelf: 'center',
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.ink,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    marginTop: 6,
  },
  title: { fontSize: 22, fontWeight: '800', textAlign: 'center', color: colors.ink },
  sub: { textAlign: 'center', color: colors.muted, fontSize: 12.5, marginTop: 3, marginBottom: 18 },
  errBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.dangerSoft,
    padding: 10,
    borderRadius: radius.sm,
    marginLeft: 8,
    marginBottom: 10,
  },
  errText: { color: colors.danger, fontSize: 12.5, fontWeight: '600', flex: 1 },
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
  passRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    paddingHorizontal: 12,
    marginBottom: 14,
    marginLeft: 8,
  },
  passInput: { flex: 1, paddingVertical: 12, color: colors.ink },
  btn: { backgroundColor: colors.ink, padding: 14, borderRadius: radius.md, alignItems: 'center', marginLeft: 8 },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  hint: { textAlign: 'center', color: colors.muted, marginTop: 14, fontSize: 11.5, marginLeft: 8 },
  demoRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 8, marginLeft: 8 },
  demoPill: {
    backgroundColor: colors.goldSoft,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  demoText: { fontSize: 11.5, fontWeight: '800', color: colors.ink },
});
