import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, FlatList, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api, TOKEN_KEY } from './api';
import { Rings, DotGrid, SoftOrb, Diamonds, Sparkles } from '../components/Pattern';
import { colors } from '../theme';

const STORIES = [
  { name: 'Tạo tin', ring: '#1877f2', tint: '#2b3954' },
  { name: 'Văn A', ring: colors.gold, tint: '#332b1c' },
  { name: 'Văn B', ring: '#e41e3f', tint: '#3a2229' },
  { name: 'Văn C', ring: '#2e9b4d', tint: '#1f3528' },
  { name: 'Văn D', ring: '#8b5cf6', tint: '#2d2442' },
];

const POSTS = [
  {
    id: '1',
    author: 'Kỹ Năng Tạch Môn',
    time: '50 phút trước',
    text: '100% chỉ copy code chứ không tìm hiểu 😄 #knst',
    likes: 128,
    comments: 24,
    bannerColor: '#1d2b4f',
    bannerIcon: 'code-slash-outline',
  },
  {
    id: '2',
    author: 'Lạc Hồng Mobile',
    time: '2 giờ trước',
    text: 'Lab 7: MongoDB + Express + React Native đã chạy được rồi!',
    likes: 86,
    comments: 12,
    bannerColor: '#25213d',
    bannerIcon: 'rocket-outline',
  },
  {
    id: '3',
    author: 'Văn B',
    time: 'Hôm qua',
    text: 'Ai có file ServerDB.js chạy được cho mình xin với 🙏',
    likes: 45,
    comments: 31,
    bannerColor: '#1c3330',
    bannerIcon: 'server-outline',
  },
];

const BG = '#18191a';
const CARD = '#242526';
const TEXT = '#e4e6eb';
const MUTED = '#b0b3b8';

const Avatar = ({ size = 40 }) => <Ionicons name="person-circle" size={size} color={MUTED} />;

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [username, setUsername] = useState('');
  const [likedIds, setLikedIds] = useState({});

  useEffect(() => {
    api
      .get('/api/user')
      .then((res) => setUsername(res.data.username))
      .catch(async () => {
        // Token hết hạn hoặc không hợp lệ -> về màn hình đăng nhập
        await AsyncStorage.removeItem(TOKEN_KEY);
        navigation.replace('Login');
      });
  }, [navigation]);

  const logout = async () => {
    await AsyncStorage.removeItem(TOKEN_KEY);
    navigation.replace('Login');
  };

  const confirmLogout = () => {
    if (Platform.OS === 'web') {
      if (typeof window === 'undefined' || window.confirm('Do you want to log out?')) {
        logout();
      }
      return;
    }
    Alert.alert('Logout', 'Do you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: logout },
    ]);
  };

  const toggleLike = (id) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderPost = ({ item }) => {
    const liked = !!likedIds[item.id];
    return (
      <View style={styles.post}>
        <View style={styles.postHead}>
          <Avatar />
          <View style={{ marginLeft: 8, flex: 1 }}>
            <Text style={styles.author}>{item.author}</Text>
            <View style={styles.timeRow}>
              <Text style={styles.time}>{item.time} · </Text>
              <Ionicons name="earth" size={11} color={MUTED} />
            </View>
          </View>
          <Ionicons name="ellipsis-horizontal" size={18} color={MUTED} />
        </View>

        <Text style={styles.postText}>{item.text}</Text>

        {/* Banner trang trí thay cho khung ảnh xám đơn điệu */}
        <View style={[styles.image, { backgroundColor: item.bannerColor }]}>
          <SoftOrb size={150} color="rgba(224,165,38,0.16)" style={{ top: -40, left: -30 }} />
          <Rings color="rgba(255,255,255,0.14)" count={3} step={42} style={{ top: 110, right: 20 }} />
          <DotGrid style={{ left: 16, bottom: 16 }} rows={3} cols={6} color="rgba(255,255,255,0.18)" />
          <Diamonds style={{ top: 16, right: 16 }} count={4} color="rgba(224,165,38,0.45)" />
          <Sparkles style={{ bottom: 20, right: 24 }} color="rgba(224,165,38,0.75)" size={14} />
          <View style={styles.bannerBadge}>
            <Ionicons name={item.bannerIcon} size={40} color={colors.gold} />
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.likePill}>
            <Ionicons name="thumbs-up" size={11} color="#fff" />
          </View>
          <Text style={styles.stats}>
            {item.likes + (liked ? 1 : 0)} lượt thích · {item.comments} bình luận
          </Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.action} onPress={() => toggleLike(item.id)}>
            <Ionicons name={liked ? 'thumbs-up' : 'thumbs-up-outline'} size={18} color={liked ? '#2d88ff' : MUTED} />
            <Text style={[styles.actionText, liked && { color: '#2d88ff' }]}>Thích</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.action}>
            <Ionicons name="chatbubble-outline" size={18} color={MUTED} />
            <Text style={styles.actionText}>Bình luận</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.action}>
            <Ionicons name="arrow-redo-outline" size={18} color={MUTED} />
            <Text style={styles.actionText}>Chia sẻ</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={[styles.topBar, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={() => navigation.navigate('Menu')} style={styles.backBtn} hitSlop={8}>
          <Ionicons name="chevron-back" size={20} color={TEXT} />
        </TouchableOpacity>
        <View style={styles.search}>
          <Text style={{ color: MUTED, fontSize: 13 }} numberOfLines={1}>
            {username ? `${username} ơi, bạn đang nghĩ gì thế?` : 'Bạn đang nghĩ gì thế?'}
          </Text>
        </View>
        <Ionicons name="videocam" size={21} color={TEXT} style={styles.topIcon} />
        <View style={{ marginLeft: 10 }}>
          <Ionicons name="notifications" size={21} color={TEXT} />
          <View style={styles.notifDot} />
        </View>
        <TouchableOpacity style={styles.logout} onPress={confirmLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={POSTS}
        keyExtractor={(p) => p.id}
        renderItem={renderPost}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListHeaderComponent={
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.stories}>
            {STORIES.map((s, i) => (
              <View key={s.name} style={[styles.story, { backgroundColor: s.tint }]}>
                <SoftOrb size={64} color="rgba(255,255,255,0.08)" style={{ top: -18, right: -18 }} />
                <View style={[styles.storyAvatarRing, { borderColor: s.ring }]}>
                  <Avatar size={64} />
                </View>
                {i === 0 && (
                  <View style={styles.plus}>
                    <Ionicons name="add" size={15} color="#fff" />
                  </View>
                )}
                <Text style={styles.storyName}>{s.name}</Text>
              </View>
            ))}
          </ScrollView>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingBottom: 10,
    backgroundColor: CARD,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#3a3b3c',
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#3a3b3c',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  search: { flex: 1, backgroundColor: '#3a3b3c', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
  topIcon: { marginLeft: 10 },
  notifDot: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#e41e3f',
  },
  logout: { marginLeft: 10, backgroundColor: '#e41e3f', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 7 },
  logoutText: { color: '#fff', fontWeight: '700', fontSize: 12 },
  stories: { paddingVertical: 10, paddingLeft: 10 },
  story: {
    width: 102,
    height: 144,
    marginRight: 8,
    borderRadius: 14,
    alignItems: 'center',
    paddingTop: 14,
    overflow: 'hidden',
  },
  storyAvatarRing: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyName: { color: TEXT, fontSize: 12, fontWeight: '700', position: 'absolute', bottom: 10 },
  plus: {
    position: 'absolute',
    left: 14,
    bottom: 36,
    backgroundColor: '#1877f2',
    borderRadius: 12,
    padding: 2,
    borderWidth: 2,
    borderColor: CARD,
  },
  post: { backgroundColor: CARD, marginTop: 8, paddingTop: 12 },
  postHead: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 },
  author: { color: TEXT, fontWeight: '700' },
  timeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 1 },
  time: { color: MUTED, fontSize: 12 },
  postText: { color: TEXT, paddingHorizontal: 12, paddingVertical: 10, lineHeight: 20 },
  image: { height: 210, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  bannerBadge: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: 'rgba(15,27,61,0.55)',
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10, gap: 6 },
  likePill: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#1877f2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stats: { color: MUTED, fontSize: 12 },
  actions: { flexDirection: 'row', borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#3e4042' },
  action: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 10, gap: 6 },
  actionText: { color: MUTED, fontWeight: '600' },
});
