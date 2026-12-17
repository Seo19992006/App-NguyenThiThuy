import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api, errorMessage, notify, TOKEN_KEY } from './api';
import { ScreenCanvas, DecorCard, Rings, Stripes, Diamonds, Sparkles } from '../components/Pattern';
import { colors, radius } from '../theme';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  // Nếu đã có token hợp lệ thì vào thẳng Home
  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem(TOKEN_KEY);
      if (!token) return;
      try {
        await api.get('/api/user');
        navigation.replace('Home');
      } catch {
        await AsyncStorage.removeItem(TOKEN_KEY);
      }
    })();
  }, [navigation]);

  const handleLogin = async () => {
    setErr('');
    if (!username.trim() || !password) {
      const msg = 'Vui lòng nhập tên đăng nhập và mật khẩu.';
      setErr(msg);
      notify('Missing info', 'Please enter username and password');
      return;
    }
    setLoading(true);
    try {
      const res = await api.post('/api/login', { username: username.trim(), password });
      await AsyncStorage.setItem(TOKEN_KEY, res.data.token);
      navigation.replace('Home');
    } catch (e) {
      const msg = errorMessage(e, 'Invalid username or password');
      setErr(msg);
      notify('Login failed', msg);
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
              <Ionicons name="lock-closed" size={26} color={colors.gold} />
            </View>
            <Text style={styles.title}>Đăng nhập</Text>
            <Text style={styles.paragraph}>Xác thực tài khoản qua Express + JWT</Text>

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
              label="Password"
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
              onPress={handleLogin}
              loading={loading}
              disabled={loading}
              buttonColor={colors.ink}
              style={styles.primaryBtn}
              labelStyle={styles.primaryLabel}
            >
              Đăng nhập
            </Button>
            <Button
              mode="contained-tonal"
              onPress={() => navigation.navigate('Register')}
              style={styles.secondary}
              buttonColor={colors.goldSoft}
              textColor={colors.ink}
              labelStyle={styles.secondaryLabel}
            >
              Tạo tài khoản mới
            </Button>

            <Text style={styles.hint}>
              Lưu ý: Hãy đăng ký tài khoản mới trong app (mật khẩu mẫu chèn tay trong Compass không mã hóa bcrypt).
            </Text>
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
    backgroundColor: colors.ink,
    borderWidth: 2,
    borderColor: colors.gold,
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
  secondary: { marginTop: 10, marginLeft: 8, borderRadius: radius.md, borderWidth: 1, borderColor: colors.goldBorder },
  secondaryLabel: { fontWeight: '800' },
  hint: { marginTop: 14, marginLeft: 8, fontSize: 11.5, color: colors.muted, textAlign: 'center', lineHeight: 17 },
});
