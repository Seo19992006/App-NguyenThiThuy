import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenCanvas, DecorCard, Rings, Diamonds, Sparkles } from '../components/Pattern';
import { colors, radius, shadow } from '../theme';

const KEY = 'contacts';

const ContactList = ({ navigation }) => {
  const [contacts, setContacts] = useState([]);

  const load = async () => {
    try {
      const raw = await AsyncStorage.getItem(KEY);
      setContacts(raw ? JSON.parse(raw) : []);
    } catch {
      setContacts([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  const deleteById = async (id) => {
    const next = contacts.filter((c) => c.id !== id);
    await AsyncStorage.setItem(KEY, JSON.stringify(next));
    setContacts(next);
  };

  const remove = (contact) => {
    if (Platform.OS === 'web') {
      if (typeof window === 'undefined' || window.confirm(`Xóa liên hệ "${contact.name}"?`)) {
        deleteById(contact.id);
      }
      return;
    }
    Alert.alert('Delete Contact', `Are you sure you want to delete "${contact.name}"?`, [
      { text: 'CANCEL', style: 'cancel' },
      { text: 'OK', style: 'destructive', onPress: () => deleteById(contact.id) },
    ]);
  };

  return (
    <ScreenCanvas>
      <View style={styles.container}>
        <FlatList
          data={contacts}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ paddingBottom: 92, paddingTop: 4 }}
          ListEmptyComponent={
            <DecorCard style={styles.emptyCard}>
              <Rings color="rgba(224,165,38,0.22)" count={2} step={30} style={{ top: 44, left: '50%' }} />
              <Sparkles style={{ top: 14, left: 18 }} color={colors.gold} size={12} />
              <Ionicons name="people-outline" size={38} color={colors.muted} />
              <Text style={styles.emptyTitle}>Chưa có liên hệ nào</Text>
              <Text style={styles.empty}>Nhấn nút + ở góc dưới bên phải để thêm liên hệ mới.</Text>
              <Diamonds style={{ position: 'relative', marginTop: 10 }} count={4} color="rgba(15,27,61,0.16)" />
            </DecorCard>
          }
          renderItem={({ item }) => (
            <DecorCard style={styles.card}>
              <View style={styles.row}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{(item.name?.[0] || '?').toUpperCase()}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.phone}>{item.phone}</Text>
                </View>
                <TouchableOpacity
                  style={styles.actionEdit}
                  onPress={() => navigation.navigate('AddContact', { contact: item })}
                  hitSlop={6}
                >
                  <Ionicons name="create-outline" size={18} color={colors.ink} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionDel} onPress={() => remove(item)} hitSlop={6}>
                  <Ionicons name="trash-outline" size={18} color={colors.danger} />
                </TouchableOpacity>
              </View>
            </DecorCard>
          )}
        />
        <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddContact')} activeOpacity={0.85}>
          <Ionicons name="add" size={28} color={colors.gold} />
        </TouchableOpacity>
      </View>
    </ScreenCanvas>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  card: { marginTop: 12, paddingVertical: 14, paddingRight: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 8 },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.goldSoft,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 17, fontWeight: '800', color: colors.ink },
  name: { fontWeight: '800', fontSize: 15.5, color: colors.ink },
  phone: { color: colors.muted, marginTop: 2, fontSize: 13 },
  actionEdit: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionDel: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.dangerSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyCard: { paddingVertical: 28, alignItems: 'center', marginTop: 20 },
  emptyTitle: { fontSize: 16, fontWeight: '800', color: colors.ink, marginTop: 10 },
  empty: { textAlign: 'center', marginTop: 4, color: colors.muted, fontSize: 13, paddingHorizontal: 16 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.ink,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
});

export default ContactList;
