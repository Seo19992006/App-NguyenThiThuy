import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { ScreenCanvas, DecorCard, Rings, Stripes, Diamonds, Sparkles } from '../components/Pattern';
import { colors, radius } from '../theme';

const KEY = 'contacts';

const AddContact = ({ navigation, route }) => {
  const editing = route.params?.contact;
  const [name, setName] = useState(editing?.name || '');
  const [phone, setPhone] = useState(editing?.phone || '');
  const [err, setErr] = useState('');

  const save = async () => {
    setErr('');
    if (!name.trim() || !phone.trim()) {
      const msg = 'Vui lòng nhập đủ tên và số điện thoại.';
      setErr(msg);
      if (Platform.OS !== 'web') Alert.alert('Lỗi', msg);
      return;
    }
    const raw = await AsyncStorage.getItem(KEY);
    let list = raw ? JSON.parse(raw) : [];
    if (editing) {
      list = list.map((c) => (c.id === editing.id ? { ...c, name: name.trim(), phone: phone.trim() } : c));
    } else {
      list.push({ id: Date.now().toString(), name: name.trim(), phone: phone.trim() });
    }
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
    navigation.goBack();
  };

  return (
    <ScreenCanvas>
      <View style={styles.container}>
        <DecorCard style={styles.card}>
          <Rings color="rgba(224,165,38,0.26)" count={3} step={28} style={{ top: 18, right: 18 }} />
          <Stripes style={{ right: 16, top: 0 }} height={64} />
          <Diamonds style={{ left: 20, top: 16 }} count={4} />
          <Sparkles style={{ left: 20, bottom: 16 }} color="rgba(224,165,38,0.5)" size={11} />

          <View style={styles.iconBox}>
            <Ionicons name={editing ? 'create' : 'person-add'} size={24} color={colors.gold} />
          </View>
          <Text style={styles.title}>{editing ? 'Cập nhật liên hệ' : 'Thêm liên hệ mới'}</Text>

          {!!err && <Text style={styles.err}>{err}</Text>}

          <TextInput
            style={styles.input}
            placeholder="Họ và tên"
            value={name}
            onChangeText={setName}
            placeholderTextColor={colors.muted}
          />
          <TextInput
            style={styles.input}
            placeholder="Số điện thoại"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            placeholderTextColor={colors.muted}
          />
          <TouchableOpacity style={styles.btn} onPress={save} activeOpacity={0.85}>
            <Ionicons name="save-outline" size={18} color="#fff" />
            <Text style={styles.btnText}>{editing ? 'Cập nhật liên hệ' : 'Lưu liên hệ'}</Text>
          </TouchableOpacity>
        </DecorCard>
      </View>
    </ScreenCanvas>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', paddingVertical: 16 },
  card: { paddingVertical: 22, paddingRight: 16 },
  iconBox: {
    alignSelf: 'center',
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: colors.ink,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
    marginBottom: 10,
  },
  title: { fontSize: 22, fontWeight: '800', textAlign: 'center', marginBottom: 18, color: colors.ink },
  err: { color: colors.danger, textAlign: 'center', marginBottom: 10, fontWeight: '600', fontSize: 13 },
  input: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    padding: 12,
    marginBottom: 12,
    marginLeft: 8,
    backgroundColor: colors.bg,
    color: colors.ink,
  },
  btn: {
    backgroundColor: colors.ink,
    padding: 14,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginLeft: 8,
    marginTop: 4,
  },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
});

export default AddContact;
