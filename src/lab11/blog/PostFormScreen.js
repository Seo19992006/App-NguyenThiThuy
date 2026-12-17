import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import api, { errMsg } from './api';
import { ScreenCanvas, DecorCard, Sparkles } from '../../components/Pattern';
import { colors, radius } from '../../theme';

export default function PostFormScreen({ navigation, route }) {
  const editing = route.params?.post;
  const [title, setTitle] = useState(editing?.title || '');
  const [content, setContent] = useState(editing?.content || '');
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');

  const save = async () => {
    setErr('');
    if (!title.trim()) {
      const msg = 'Vui lòng nhập tiêu đề';
      setErr(msg);
      if (Platform.OS !== 'web') Alert.alert('Lỗi', msg);
      return;
    }
    setSaving(true);
    try {
      const body = { title: title.trim(), content: content.trim() };
      if (editing) await api.patch(`/posts/${editing._id}`, body);
      else await api.post('/posts', body);
      navigation.goBack();
    } catch (e) {
      const msg = errMsg(e);
      setErr(msg);
      if (Platform.OS !== 'web') Alert.alert('Lỗi', msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScreenCanvas>
      <ScrollView contentContainerStyle={{ paddingVertical: 16 }} keyboardShouldPersistTaps="handled">
        <DecorCard style={s.card}>
          <Sparkles style={{ right: 16, top: 14 }} color={colors.gold} size={12} />
          <Text style={s.heading}>{editing ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}</Text>
          {!!err && <Text style={s.err}>{err}</Text>}

          <View style={s.field}>
            <Text style={s.label}>Tiêu đề</Text>
            <TextInput
              style={s.input}
              value={title}
              onChangeText={setTitle}
              placeholder="Nhập tiêu đề bài viết"
              placeholderTextColor={colors.muted}
            />
          </View>
          <View style={s.field}>
            <Text style={s.label}>Nội dung</Text>
            <TextInput
              style={[s.input, { height: 160, textAlignVertical: 'top' }]}
              value={content}
              onChangeText={setContent}
              multiline
              placeholder="Nhập nội dung bài viết"
              placeholderTextColor={colors.muted}
            />
          </View>
          <TouchableOpacity style={s.btn} onPress={save} disabled={saving} activeOpacity={0.85}>
            {saving ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Ionicons name="save-outline" size={18} color={colors.gold} />
                <Text style={s.btnText}>{editing ? 'Cập nhật bài viết' : 'Đăng bài viết'}</Text>
              </>
            )}
          </TouchableOpacity>
        </DecorCard>
      </ScrollView>
    </ScreenCanvas>
  );
}

const s = StyleSheet.create({
  card: { paddingVertical: 20, paddingRight: 16 },
  heading: { fontSize: 20, fontWeight: '800', color: colors.ink, paddingLeft: 8, marginBottom: 14 },
  err: { color: colors.danger, paddingLeft: 8, marginBottom: 10, fontWeight: '600', fontSize: 13 },
  field: { paddingLeft: 8 },
  label: { fontWeight: '800', color: colors.ink, marginBottom: 6, fontSize: 13 },
  input: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    padding: 12,
    marginBottom: 14,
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
  },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
});
