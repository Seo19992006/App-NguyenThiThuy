import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Alert, StyleSheet, Platform, RefreshControl } from 'react-native';
import axios from 'axios';
import { Ionicons } from '@expo/vector-icons';
import { POSTS_URL } from './config';
import { ScreenCanvas, DecorCard, SectionTitle } from '../components/Pattern';
import { colors, radius } from '../theme';

export default function Api({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setErr('');
    try {
      console.log('Fetching posts...');                                   // Log 1: bắt đầu fetch
      const response = await axios.get(POSTS_URL, { timeout: 10000 });
      console.log('Posts fetched successfully:', response.data);          // Log 2: thành công
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);                      // Log 3: lỗi
      setErr(error.message || 'Không thể lấy danh sách bài viết');
      if (Platform.OS !== 'web') Alert.alert('Error', 'Không thể lấy danh sách bài viết');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const onSelect = (post) => {
    console.log('Post selected:', post);                                  // Log 4: chọn bài viết
    navigation.navigate('PostDetail', { post });
  };

  if (loading && posts.length === 0) {
    return (
      <ScreenCanvas>
        <View style={s.center}>
          <ActivityIndicator size="large" color={colors.ink} />
          <Text style={s.loadingText}>Đang tải bài viết...</Text>
        </View>
      </ScreenCanvas>
    );
  }

  return (
    <ScreenCanvas>
      <View style={s.container}>
        {!!err && (
          <DecorCard style={s.errCard}>
            <Ionicons name="bug-outline" size={28} color={colors.danger} />
            <Text style={s.errTitle}>Không thể lấy danh sách bài viết</Text>
            <Text style={s.errMsg}>{err}</Text>
            <TouchableOpacity style={s.retryBtn} onPress={fetchPosts}>
              <Ionicons name="refresh" size={16} color="#fff" />
              <Text style={s.retryText}>Thử lại</Text>
            </TouchableOpacity>
          </DecorCard>
        )}

        <FlatList
          data={posts}
          keyExtractor={(i) => String(i.id)}
          initialNumToRender={10}
          windowSize={5}
          removeClippedSubviews
          contentContainerStyle={{ paddingBottom: 24 }}
          ListHeaderComponent={
            posts.length > 0 ? <SectionTitle style={{ marginTop: 10, marginBottom: 4 }}>Bài viết API ({posts.length})</SectionTitle> : null
          }
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={fetchPosts} colors={[colors.ink, colors.gold]} tintColor={colors.ink} />
          }
          renderItem={({ item }) => (
            <DecorCard style={s.card}>
              <TouchableOpacity style={s.row} onPress={() => onSelect(item)} activeOpacity={0.75}>
                <View style={s.idBadge}>
                  <Text style={s.idText}>{item.id}</Text>
                </View>
                <Text style={s.item} numberOfLines={2}>
                  {item.title}
                </Text>
                <Ionicons name="chevron-forward" size={18} color={colors.muted} />
              </TouchableOpacity>
            </DecorCard>
          )}
        />
      </View>
    </ScreenCanvas>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { marginTop: 10, color: colors.muted, fontWeight: '600' },
  errCard: { marginTop: 16, paddingVertical: 18, paddingRight: 16, alignItems: 'center', gap: 6 },
  errTitle: { color: colors.danger, fontWeight: '800', fontSize: 15 },
  errMsg: { color: colors.muted, fontSize: 12.5, textAlign: 'center' },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.ink,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: radius.md,
    marginTop: 6,
  },
  retryText: { color: '#fff', fontWeight: '800' },
  card: { marginTop: 10, paddingVertical: 12, paddingRight: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 8 },
  idBadge: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: colors.goldSoft,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  idText: { fontWeight: '800', fontSize: 12, color: colors.ink },
  item: { flex: 1, color: colors.ink, fontWeight: '700', fontSize: 14, lineHeight: 20 },
});
