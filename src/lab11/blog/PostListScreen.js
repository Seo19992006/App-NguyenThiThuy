import React, { useCallback, useLayoutEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, RefreshControl, StyleSheet, Platform } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import api, { errMsg } from './api';
import { ScreenCanvas, DecorCard, Rings, Diamonds, Sparkles } from '../../components/Pattern';
import { colors, radius, shadow } from '../../theme';

export default function PostListScreen({ navigation, auth, onLogout }) {
  const [posts, setPosts] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [err, setErr] = useState('');
  const isAdmin = auth.role === 'admin';

  useLayoutEffect(() => {
    navigation.setOptions({
      title: `Bài viết (${auth.username} · ${auth.role})`,
      headerRight: () => (
        <TouchableOpacity onPress={onLogout} style={s.logoutBtn}>
          <Ionicons name="log-out-outline" size={16} color={colors.gold} />
          <Text style={s.logoutText}>Thoát</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, auth, onLogout]);

  const load = useCallback(async () => {
    setRefreshing(true);
    setErr('');
    try {
      setPosts((await api.get('/posts')).data);
    } catch (e) {
      const msg = errMsg(e);
      setErr(msg);
      if (Platform.OS !== 'web') Alert.alert('Lỗi', msg);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const performRemove = async (p) => {
    try {
      await api.delete(`/posts/${p._id}`);
      load();
    } catch (e) {
      const msg = errMsg(e);
      if (Platform.OS === 'web') typeof window !== 'undefined' && window.alert(msg);
      else Alert.alert('Lỗi', msg);
    }
  };

  const remove = (p) => {
    if (Platform.OS === 'web') {
      if (typeof window === 'undefined' || window.confirm(`Xóa "${p.title}"?`)) performRemove(p);
      return;
    }
    Alert.alert('Xóa bài viết', `Xóa "${p.title}"?`, [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => performRemove(p) },
    ]);
  };

  return (
    <ScreenCanvas>
      <View style={s.container}>
        {!!err && (
          <View style={s.errBox}>
            <Ionicons name="warning" size={16} color={colors.danger} />
            <Text style={s.errText}>{err}</Text>
          </View>
        )}

        <FlatList
          data={posts}
          keyExtractor={(i) => i._id}
          contentContainerStyle={{ paddingBottom: 92, paddingTop: 4 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={load} colors={[colors.ink, colors.gold]} tintColor={colors.ink} />
          }
          ListEmptyComponent={
            <DecorCard style={s.emptyCard}>
              <Rings color="rgba(224,165,38,0.22)" count={2} step={28} style={{ top: 44, left: '50%' }} />
              <Sparkles style={{ top: 14, left: 18 }} color={colors.gold} size={12} />
              <Ionicons name="document-text-outline" size={38} color={colors.muted} />
              <Text style={s.emptyTitle}>Chưa có bài viết nào</Text>
              <Text style={s.empty}>Nhấn nút + để đăng bài viết mới lên Blog.</Text>
              <Diamonds style={{ position: 'relative', marginTop: 10 }} count={4} color="rgba(15,27,61,0.16)" />
            </DecorCard>
          }
          renderItem={({ item }) => (
            <DecorCard style={s.card}>
              <View style={s.inner}>
                <Text style={s.title}>{item.title}</Text>
                <Text style={s.meta}>
                  {item.author} · {new Date(item.createdAt).toLocaleString('vi-VN')}
                </Text>
                {!!item.content && <Text style={s.content}>{item.content}</Text>}
                <View style={s.actions}>
                  <TouchableOpacity
                    style={s.editBtn}
                    onPress={() => navigation.navigate('PostForm', { post: item })}
                  >
                    <Ionicons name="create-outline" size={15} color={colors.ink} />
                    <Text style={s.edit}>Sửa</Text>
                  </TouchableOpacity>
                  {/* Chỉ admin mới thấy nút xóa */}
                  {isAdmin && (
                    <TouchableOpacity style={s.delBtn} onPress={() => remove(item)}>
                      <Ionicons name="trash-outline" size={15} color={colors.danger} />
                      <Text style={s.del}>Xóa</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </DecorCard>
          )}
        />
        <TouchableOpacity style={s.fab} onPress={() => navigation.navigate('PostForm')} activeOpacity={0.85}>
          <Ionicons name="add" size={28} color={colors.gold} />
        </TouchableOpacity>
      </View>
    </ScreenCanvas>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.14)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  logoutText: { color: '#fff', fontWeight: '800', fontSize: 12 },
  errBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginHorizontal: 16,
    marginTop: 10,
    backgroundColor: colors.dangerSoft,
    padding: 10,
    borderRadius: radius.sm,
  },
  errText: { color: colors.danger, fontSize: 12.5, fontWeight: '600', flex: 1 },
  card: { marginTop: 12, paddingVertical: 14, paddingRight: 14 },
  inner: { paddingLeft: 8 },
  title: { fontSize: 17, fontWeight: '800', color: colors.ink },
  meta: { color: colors.muted, fontSize: 12, marginTop: 3 },
  content: { marginTop: 8, lineHeight: 20, color: colors.inkSoft },
  actions: { flexDirection: 'row', gap: 10, marginTop: 12 },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.goldSoft,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.sm,
  },
  delBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.dangerSoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.sm,
  },
  edit: { color: colors.ink, fontWeight: '800', fontSize: 13 },
  del: { color: colors.danger, fontWeight: '800', fontSize: 13 },
  emptyCard: { paddingVertical: 28, alignItems: 'center', marginTop: 20 },
  emptyTitle: { fontSize: 16, fontWeight: '800', color: colors.ink, marginTop: 10 },
  empty: { textAlign: 'center', color: colors.muted, fontSize: 13, marginTop: 4 },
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
