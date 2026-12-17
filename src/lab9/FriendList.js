import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
  Modal,
  Alert,
  StyleSheet,
  Platform,
  RefreshControl,
} from 'react-native';
import axios from 'axios';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { FRIENDS_API, DEFAULT_AVATAR } from './config';
import { ScreenCanvas, DecorCard, Rings, Diamonds, Sparkles } from '../components/Pattern';
import { colors, radius, shadow } from '../theme';

export default function FriendList({ navigation }) {
  const [friends, setFriends] = useState([]);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setErr('');
    try {
      const res = await axios.get(FRIENDS_API, { timeout: 6000 });
      setFriends(res.data);
    } catch (e) {
      console.error('Error loading friends:', e.message);
      const msg = `Không kết nối được server (${FRIENDS_API}). Hãy chạy: node server/ServerDB.js`;
      setErr(msg);
      if (Platform.OS !== 'web') Alert.alert('Error', msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return friends;
    return friends.filter((f) => [f.name, f.phone, f.email].some((v) => (v || '').toLowerCase().includes(q)));
  }, [friends, query]);

  const performRemove = async (f) => {
    try {
      await axios.delete(`${FRIENDS_API}/${f._id}`, { timeout: 6000 });
      load();
    } catch {
      if (Platform.OS !== 'web') Alert.alert('Error', 'Không xóa được');
    }
  };

  const remove = (f) => {
    setSelected(null);
    if (Platform.OS === 'web') {
      if (typeof window === 'undefined' || window.confirm(`Xóa ${f.name}?`)) performRemove(f);
      return;
    }
    Alert.alert('Delete', `Xóa ${f.name}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'OK', style: 'destructive', onPress: () => performRemove(f) },
    ]);
  };

  return (
    <ScreenCanvas>
      <View style={s.container}>
        <View style={s.searchWrap}>
          <Ionicons name="search" size={18} color={colors.muted} />
          <TextInput
            style={s.search}
            placeholder="Tìm bạn bè theo tên, SĐT, email..."
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={setQuery}
          />
          {!!query && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color={colors.muted} />
            </TouchableOpacity>
          )}
        </View>

        {!!err && (
          <View style={s.errBanner}>
            <Ionicons name="warning" size={16} color={colors.danger} />
            <Text style={s.errText}>{err}</Text>
          </View>
        )}

        <FlatList
          data={filtered}
          keyExtractor={(i) => i._id}
          contentContainerStyle={{ paddingBottom: 92 }}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={load} colors={[colors.ink, colors.gold]} tintColor={colors.ink} />
          }
          ListEmptyComponent={
            <DecorCard style={s.emptyCard}>
              <Rings color="rgba(224,165,38,0.22)" count={2} step={28} style={{ top: 44, left: '50%' }} />
              <Sparkles style={{ top: 14, left: 18 }} color={colors.gold} size={12} />
              <Ionicons name="people-circle-outline" size={40} color={colors.muted} />
              <Text style={s.emptyTitle}>Chưa có bạn bè nào</Text>
              <Text style={s.empty}>Dữ liệu lưu trong MongoDB (database lab9, collection friends).</Text>
              <Diamonds style={{ position: 'relative', marginTop: 10 }} count={4} color="rgba(15,27,61,0.16)" />
            </DecorCard>
          }
          renderItem={({ item }) => (
            <DecorCard style={s.card}>
              <View style={s.row}>
                <Image source={{ uri: item.avatar || DEFAULT_AVATAR }} style={s.avatar} />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={s.name}>{item.name}</Text>
                  {!!item.phone && <Text style={s.sub}>{item.phone}</Text>}
                  {!!item.email && <Text style={s.sub}>{item.email}</Text>}
                </View>
                <TouchableOpacity onPress={() => setSelected(item)} style={s.moreBtn} hitSlop={8}>
                  <Ionicons name="ellipsis-vertical" size={18} color={colors.ink} />
                </TouchableOpacity>
              </View>
            </DecorCard>
          )}
        />

        <TouchableOpacity style={s.fab} onPress={() => navigation.navigate('AddFriend')} activeOpacity={0.85}>
          <Ionicons name="person-add" size={22} color={colors.gold} />
        </TouchableOpacity>

        <Modal visible={!!selected} transparent animationType="fade" onRequestClose={() => setSelected(null)}>
          <View style={s.overlay}>
            <DecorCard style={s.modal}>
              <Text style={s.modalTitle}>{selected?.name}</Text>
              <TouchableOpacity
                style={s.optBtn}
                onPress={() => {
                  const f = selected;
                  setSelected(null);
                  navigation.navigate('AddFriend', { friend: f });
                }}
              >
                <Ionicons name="create-outline" size={18} color={colors.ink} />
                <Text style={s.optText}>Cập nhật thông tin</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[s.optBtn, s.delBtn]} onPress={() => remove(selected)}>
                <Ionicons name="trash-outline" size={18} color={colors.danger} />
                <Text style={[s.optText, { color: colors.danger }]}>Xóa bạn bè</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[s.optBtn, s.closeBtn]} onPress={() => setSelected(null)}>
                <Text style={[s.optText, { color: colors.muted }]}>Đóng</Text>
              </TouchableOpacity>
            </DecorCard>
          </View>
        </Modal>
      </View>
    </ScreenCanvas>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent', paddingTop: 10 },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: 12,
    height: 44,
    ...shadow,
  },
  search: { flex: 1, color: colors.ink },
  errBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 16,
    marginTop: 10,
    backgroundColor: colors.dangerSoft,
    padding: 10,
    borderRadius: radius.sm,
  },
  errText: { color: colors.danger, fontSize: 12, fontWeight: '600', flex: 1 },
  card: { marginTop: 12, paddingVertical: 12, paddingRight: 12 },
  row: { flexDirection: 'row', alignItems: 'center', paddingLeft: 8 },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: colors.line,
    borderWidth: 2,
    borderColor: colors.gold,
  },
  name: { fontWeight: '800', fontSize: 15.5, color: colors.ink },
  sub: { color: colors.muted, fontSize: 12.5, marginTop: 2 },
  moreBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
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
  emptyCard: { paddingVertical: 28, alignItems: 'center', marginTop: 18 },
  emptyTitle: { fontSize: 16, fontWeight: '800', color: colors.ink, marginTop: 10 },
  empty: { textAlign: 'center', color: colors.muted, fontSize: 12.5, marginTop: 4, paddingHorizontal: 16 },
  overlay: { flex: 1, backgroundColor: 'rgba(15,27,61,0.55)', justifyContent: 'center', padding: 30 },
  modal: { marginHorizontal: 0, paddingVertical: 18, paddingRight: 16, paddingLeft: 18 },
  modalTitle: { fontWeight: '800', fontSize: 17, color: colors.ink, marginBottom: 12 },
  optBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.goldSoft,
    padding: 12,
    borderRadius: radius.sm,
    marginBottom: 8,
  },
  delBtn: { backgroundColor: colors.dangerSoft },
  closeBtn: { backgroundColor: colors.bg, justifyContent: 'center', marginBottom: 0 },
  optText: { color: colors.ink, fontWeight: '800', fontSize: 14 },
});
