import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, FlatList, Modal, Alert, StyleSheet, Platform } from 'react-native';
import { Menu, MenuTrigger, MenuOptions, MenuOption } from 'react-native-popup-menu';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context';
import { DecorCard, Rings, Sparkles } from '../../components/Pattern';
import { colors as lhu, radius } from '../../theme';

const AVATAR = require('../../../assets/avatar.jpg');

export default function ProfileScreen() {
  const { colors, profile, setProfile } = useApp();
  const [posts, setPosts] = useState([
    { id: '1', text: 'THỬ VUI VẺ - TẶNG GIFTCODE CHUNG. Chúc các bạn vui vẻ!', time: '2 giờ trước' },
  ]);
  const [postModal, setPostModal] = useState(false);
  const [postText, setPostText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [infoModal, setInfoModal] = useState(false);
  const [draft, setDraft] = useState(profile);

  const alertMsg = (title, msg) => {
    if (Platform.OS === 'web') typeof window !== 'undefined' && window.alert(`${title}: ${msg}`);
    else Alert.alert(title, msg);
  };

  const savePost = () => {
    const t = postText.trim();
    if (!t) return alertMsg('Lỗi', 'Nhập nội dung bài viết');
    if (editingId) setPosts((p) => p.map((x) => (x.id === editingId ? { ...x, text: t } : x)));
    else setPosts((p) => [{ id: Date.now().toString(), text: t, time: 'Vừa xong' }, ...p]);
    setPostModal(false);
    setPostText('');
    setEditingId(null);
  };

  const saveProfile = () => {
    if (!draft.name.trim()) return alertMsg('Lỗi', 'Tên không được để trống');
    setProfile(draft);
    setInfoModal(false);
  };

  const field = (label, key, kb) => (
    <View key={key} style={{ marginBottom: 10 }}>
      <Text style={{ color: colors.sub, marginBottom: 4, fontSize: 12.5, fontWeight: '700' }}>{label}</Text>
      <TextInput
        style={[s.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.bg }]}
        value={draft[key]}
        keyboardType={kb}
        onChangeText={(v) => setDraft({ ...draft, [key]: v })}
      />
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: 'transparent' }}>
      <FlatList
        data={posts}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ paddingBottom: 28 }}
        ListHeaderComponent={
          <DecorCard style={[s.profileCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Rings color="rgba(224,165,38,0.28)" count={3} step={36} style={{ top: 64, left: '50%' }} />
            <Sparkles style={{ top: 14, right: 16 }} color={lhu.gold} size={12} />
            <View style={{ alignItems: 'center' }}>
              <Image source={AVATAR} style={s.avatar} />
              <Text style={[s.name, { color: colors.text }]}>{profile.name}</Text>
              <Text style={{ color: colors.sub, marginTop: 3, fontSize: 13 }}>
                {profile.className} · MSSV {profile.studentId} · {profile.age} tuổi
              </Text>
              <Text style={{ color: colors.sub, marginVertical: 6, fontSize: 13 }}>{profile.bio}</Text>
              <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
                <TouchableOpacity
                  style={s.btn}
                  onPress={() => {
                    setEditingId(null);
                    setPostText('');
                    setPostModal(true);
                  }}
                >
                  <Ionicons name="add-circle-outline" size={15} color={lhu.gold} />
                  <Text style={s.btnText}>Thêm bài viết</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[s.btn, s.btnGold]}
                  onPress={() => {
                    setDraft(profile);
                    setInfoModal(true);
                  }}
                >
                  <Ionicons name="create-outline" size={15} color={lhu.ink} />
                  <Text style={[s.btnText, { color: lhu.ink }]}>Sửa thông tin</Text>
                </TouchableOpacity>
              </View>
            </View>
          </DecorCard>
        }
        renderItem={({ item }) => (
          <DecorCard style={[s.post, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', paddingLeft: 8 }}>
              <Image source={AVATAR} style={s.small} />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={{ fontWeight: '800', color: colors.text }}>{profile.name}</Text>
                <Text style={{ color: colors.sub, fontSize: 12 }}>{item.time}</Text>
              </View>
              <Menu>
                <MenuTrigger>
                  <Ionicons name="ellipsis-vertical" size={18} color={colors.sub} style={{ padding: 6 }} />
                </MenuTrigger>
                <MenuOptions>
                  <MenuOption
                    onSelect={() => {
                      setEditingId(item.id);
                      setPostText(item.text);
                      setPostModal(true);
                    }}
                    text="✏️  Sửa"
                  />
                  <MenuOption onSelect={() => setPosts((p) => p.filter((x) => x.id !== item.id))} text="🗑️  Xóa" />
                </MenuOptions>
              </Menu>
            </View>
            <Text style={{ color: colors.text, marginTop: 10, paddingLeft: 8, lineHeight: 20 }}>{item.text}</Text>
            <View style={[s.actions, { borderTopColor: colors.border }]}>
              {[
                ['heart-outline', 'Cảm xúc'],
                ['chatbubble-outline', 'Bình luận'],
                ['arrow-redo-outline', 'Chia sẻ'],
              ].map(([icon, label]) => (
                <View key={label} style={s.actionItem}>
                  <Ionicons name={icon} size={15} color={colors.sub} />
                  <Text style={{ color: colors.sub, fontSize: 12.5, fontWeight: '600' }}>{label}</Text>
                </View>
              ))}
            </View>
          </DecorCard>
        )}
      />

      <Modal visible={postModal} transparent animationType="slide" onRequestClose={() => setPostModal(false)}>
        <View style={s.overlay}>
          <View style={[s.modal, { backgroundColor: colors.card }]}>
            <Text style={[s.mTitle, { color: colors.text }]}>{editingId ? 'Sửa bài viết' : 'Bài viết mới'}</Text>
            <TextInput
              style={[s.input, { height: 90, color: colors.text, borderColor: colors.border, backgroundColor: colors.bg }]}
              multiline
              value={postText}
              onChangeText={setPostText}
              placeholder="Bạn đang nghĩ gì?"
              placeholderTextColor={colors.sub}
            />
            <View style={s.mBtns}>
              <TouchableOpacity onPress={() => setPostModal(false)}>
                <Text style={[s.link, { color: colors.sub }]}>HỦY</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={savePost} style={s.savePill}>
                <Text style={{ color: lhu.gold, fontWeight: '800' }}>ĐĂNG</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={infoModal} transparent animationType="slide" onRequestClose={() => setInfoModal(false)}>
        <View style={s.overlay}>
          <View style={[s.modal, { backgroundColor: colors.card }]}>
            <Text style={[s.mTitle, { color: colors.text }]}>Thông tin cá nhân</Text>
            {field('Họ tên', 'name')}
            {field('Tuổi', 'age', 'number-pad')}
            {field('Lớp', 'className')}
            {field('Mã số sinh viên', 'studentId')}
            {field('Giới thiệu', 'bio')}
            <View style={s.mBtns}>
              <TouchableOpacity onPress={() => setInfoModal(false)}>
                <Text style={[s.link, { color: colors.sub }]}>HỦY</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={saveProfile} style={s.savePill}>
                <Text style={{ color: lhu.gold, fontWeight: '800' }}>LƯU</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  profileCard: { marginTop: 12, paddingVertical: 18, paddingRight: 16 },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: lhu.gold,
    backgroundColor: lhu.line,
  },
  small: { width: 38, height: 38, borderRadius: 19, borderWidth: 1.5, borderColor: lhu.gold },
  name: { fontSize: 19, fontWeight: '800', marginTop: 10 },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: lhu.ink,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.md,
  },
  btnGold: { backgroundColor: lhu.goldSoft, borderWidth: 1, borderColor: lhu.goldBorder },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 12.5 },
  post: { marginTop: 12, paddingVertical: 14, paddingRight: 14 },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
  },
  actionItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  overlay: { flex: 1, backgroundColor: 'rgba(15,27,61,0.55)', justifyContent: 'center', padding: 20 },
  modal: { borderRadius: radius.lg, padding: 18 },
  mTitle: { fontSize: 18, fontWeight: '800', marginBottom: 12 },
  input: { borderWidth: 1, borderRadius: radius.sm, padding: 10, textAlignVertical: 'top' },
  mBtns: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', marginTop: 12, gap: 14 },
  link: { fontWeight: '800', padding: 6 },
  savePill: { backgroundColor: lhu.ink, paddingHorizontal: 16, paddingVertical: 8, borderRadius: radius.sm },
});
