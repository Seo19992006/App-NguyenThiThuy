import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { loginUser, registerUser, clearError } from './authSlice';
import { DecorCard, Rings, Stripes, Diamonds, Sparkles } from '../../components/Pattern';
import { colors, radius } from '../../theme';

export default function AuthScreen() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((s) => s.auth);
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [localErr, setLocalErr] = useState('');

  const submit = () => {
    setLocalErr('');
    if (!email.includes('@') || password.length < 6 || (!isLogin && !name.trim())) {
      return setLocalErr('Nhập đủ thông tin hợp lệ (email đúng định dạng, mật khẩu ≥ 6 ký tự)');
    }
    dispatch(isLogin ? loginUser({ email, password }) : registerUser({ name, email, password }));
  };

  return (
    <ScrollView contentContainerStyle={s.container} keyboardShouldPersistTaps="handled">
      <DecorCard style={s.card}>
        <Rings color="rgba(224,165,38,0.26)" count={3} step={28} style={{ top: 18, right: 18 }} />
        <Stripes style={{ right: 16, top: 0 }} height={64} />
        <Diamonds style={{ left: 20, top: 16 }} count={4} />
        <Sparkles style={{ left: 20, bottom: 16 }} color="rgba(224,165,38,0.5)" size={11} />

        <View style={s.logoBadge}>
          <Ionicons name="bed" size={26} color={colors.gold} />
        </View>
        <Text style={s.logo}>Booking App</Text>
        <Text style={s.title}>{isLogin ? 'Đăng nhập để đặt phòng' : 'Tạo tài khoản mới'}</Text>

        {!isLogin && (
          <TextInput
            style={s.input}
            placeholder="Họ tên"
            placeholderTextColor={colors.muted}
            value={name}
            onChangeText={setName}
          />
        )}
        <TextInput
          style={s.input}
          placeholder="Email"
          placeholderTextColor={colors.muted}
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <View style={s.passRow}>
          <TextInput
            style={s.passInput}
            placeholder="Mật khẩu (≥ 6 ký tự)"
            placeholderTextColor={colors.muted}
            secureTextEntry={!showPass}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setShowPass((v) => !v)} hitSlop={8}>
            <Ionicons name={showPass ? 'eye-off-outline' : 'eye-outline'} size={20} color={colors.muted} />
          </TouchableOpacity>
        </View>

        {!!(localErr || error) && (
          <View style={s.errBox}>
            <Ionicons name="alert-circle" size={16} color={colors.danger} />
            <Text style={s.err}>{localErr || error}</Text>
          </View>
        )}

        <TouchableOpacity style={s.btn} onPress={submit} disabled={loading} activeOpacity={0.85}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={s.btnText}>{isLogin ? 'Đăng nhập' : 'Tạo tài khoản'}</Text>
          )}
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setIsLogin(!isLogin);
            setLocalErr('');
            dispatch(clearError());
          }}
        >
          <Text style={s.link}>{isLogin ? 'Chưa có tài khoản? Đăng ký ngay' : 'Đã có tài khoản? Đăng nhập'}</Text>
        </TouchableOpacity>
      </DecorCard>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', paddingVertical: 16 },
  card: { paddingVertical: 24, paddingRight: 16 },
  logoBadge: {
    alignSelf: 'center',
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.ink,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
    marginBottom: 8,
  },
  logo: { fontSize: 24, textAlign: 'center', fontWeight: '800', color: colors.ink },
  title: { fontSize: 13.5, textAlign: 'center', color: colors.muted, marginBottom: 18, marginTop: 2 },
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
    marginBottom: 12,
    marginLeft: 8,
  },
  passInput: { flex: 1, paddingVertical: 12, color: colors.ink },
  btn: {
    backgroundColor: colors.ink,
    padding: 14,
    borderRadius: radius.md,
    alignItems: 'center',
    marginTop: 4,
    marginLeft: 8,
  },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  link: { color: colors.inkSoft, textAlign: 'center', marginTop: 14, fontWeight: '700' },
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
  err: { color: colors.danger, flex: 1, fontSize: 12.5, fontWeight: '600' },
});
