import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { api, errorMessage, notify } from './api';
import { ScreenCanvas, DecorCard, Rings, Stripes, Diamonds, Sparkles } from '../components/Pattern';
import { colors, radius } from '../theme';

export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const handleRegister = async () => {
    setErr('');
    if (!username.trim() || !password) {
      const msg = 'Vui lòng nhập tên đăng nhập và mật khẩu.';
      setErr(msg);
      notify('Missing info', 'Please enter username and password');
      return;
    }
    if (password.length < 4) {
      const msg = 'Mật khẩu phải có ít nhất 4 ký tự.';
      setErr(msg);
      notify('Weak password', 'Password must have at least 4 characters');
      return;
    }
    setLoading(true);
    try {
      await api.post('/api/register', { username: username.trim(), password });
      notify('Registration successful', 'You can now log in.');
      navigation.navigate('Login');
    } catch (e) {
      const msg = errorMessage(e, 'User already exists or invalid data');
      setErr(msg);
      notify('Registration failed', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenCanvas>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <DecorCard style={styles.card}>
            <Rings color="rgba(224,165,38,0.26)" count={3} step={30} style={{ top: 18, right: 18 }} />
            <Stripes style={{ right: 16, top: 0 }} height={68} />
            <Diamonds style={{ left: 22, top: 16 }} count={4} />
            <Sparkles style={{ left: 22, bottom: 16 }} color="rgba(224,165,38,0.5)" size={11} />

            <View style={styles.emblem}>
              <Ionicons name="person-add" size={24} color={colors.ink} />
            </View>
            <Text style={styles.title}>Đăng ký tài khoản</Text>
            <Text style={styles.paragraph}>Mật khẩu được mã hóa bằng bcrypt trước khi lưu</Text>

            {!!err && (
              <View style={styles.errBox}>
                <Ionicons name="alert-circle" size={16} color={colors.danger} />
                <Text style={styles.errText}>{err}</Text>
              </View>
            )}

            <TextInput
              style={styles.input}
              label="Username"
              mode="outlined"
              autoCapitalize="none"
              value={username}
              onChangeText={setUsername}
              outlineColor={colors.line}
              activeOutlineColor={colors.ink}
              left={<TextInput.Icon icon="account-outline" />}
            />
            <TextInput
              style={styles.input}
              label="Password (tối thiểu 4 ký tự)"
              mode="outlined"
              secureTextEntry={!showPass}
              value={password}
              onChangeText={setPassword}
              outlineColor={colors.line}
              activeOutlineColor={colors.ink}
              left={<TextInput.Icon icon="key-outline" />}
              right={
                <TextInput.Icon
                  icon={showPass ? 'eye-off-outline' : 'eye-outline'}
                  onPress={() => setShowPass((v) => !v)}
                />
              }
            />
            <Button
              mode="contained"
              onPress={handleRegister}
              loading={loading}
              disabled={loading}
              buttonColor={colors.ink}
              style={styles.primaryBtn}
              labelStyle={styles.primaryLabel}
            >
              Đăng ký
            </Button>
            <Button
              onPress={() => navigation.goBack()}
              textColor={colors.inkSoft}
              style={styles.backLink}
              labelStyle={{ fontWeight: '700' }}
            >
              Đã có tài khoản? Đăng nhập
            </Button>
          </DecorCard>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenCanvas>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flexGrow: 1, justifyContent: 'center', paddingVertical: 20 },
  card: { paddingVertical: 24, paddingRight: 18 },
  emblem: {
    alignSelf: 'center',
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: colors.gold,
    borderWidth: 2,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 12,
  },
  title: { fontSize: 24, fontWeight: '800', color: colors.ink, textAlign: 'center' },
  paragraph: { marginTop: 4, marginBottom: 18, textAlign: 'center', color: colors.muted, fontSize: 13 },
  errBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginLeft: 8,
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.sm,
    backgroundColor: colors.dangerSoft,
  },
  errText: { color: colors.danger, fontSize: 12.5, fontWeight: '600', flex: 1 },
  input: { marginBottom: 12, marginLeft: 8, backgroundColor: colors.surface },
  primaryBtn: { marginLeft: 8, marginTop: 4, borderRadius: radius.md, paddingVertical: 3 },
  primaryLabel: { fontWeight: '800', fontSize: 15 },
  backLink: { marginTop: 8, marginLeft: 8 },
});
