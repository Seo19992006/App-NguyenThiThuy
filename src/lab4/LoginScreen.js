import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Alert, StyleSheet } from 'react-native';
import { DecorCard, Rings, Stripes, Diamonds } from '../components/Pattern';
import { colors, radius } from '../theme';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => Alert.alert('Đăng nhập', 'Đăng nhập với email: ' + email);

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <DecorCard style={styles.card}>
        <Rings color="rgba(224,165,38,0.28)" count={3} step={30} style={{ top: 18, right: 18 }} />
        <Stripes style={{ right: 18, top: 8 }} height={70} />
        <Diamonds style={{ left: 20, top: 16 }} count={4} />
        <Text style={styles.header}>Đăng nhập</Text>
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Mật khẩu"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.toggle}>
          <Text style={styles.toggleText}>{showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Đăng nhập</Text>
        </TouchableOpacity>
      </DecorCard>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', paddingBottom: 20, backgroundColor: 'transparent' },
  card: { paddingVertical: 22, paddingRight: 16 },
  header: { fontSize: 24, fontWeight: '800', color: colors.ink, marginBottom: 20, textAlign: 'center', marginTop: 8 },
  input: {
    borderWidth: 1, borderColor: colors.line, borderRadius: radius.sm, padding: 12, marginBottom: 14,
    fontSize: 15, backgroundColor: colors.bg, marginLeft: 8,
  },
  toggle: { alignSelf: 'flex-end', marginBottom: 16 },
  toggleText: { color: colors.inkSoft, fontWeight: '700' },
  button: { backgroundColor: colors.ink, padding: 14, borderRadius: radius.md, alignItems: 'center', marginLeft: 8 },
  buttonText: { color: '#fff', fontWeight: '800', fontSize: 16 },
});

export default LoginScreen;
