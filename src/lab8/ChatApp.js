import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Modal,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Ionicons } from '@expo/vector-icons';
import { getSocket } from './socket';
import { GEMINI_API_KEY, GEMINI_MODEL, SERVER_URL } from './config';
import { DecorCard, Rings, Diamonds, Sparkles } from '../components/Pattern';
import { colors, radius, shadow } from '../theme';

const KEY_STORAGE = 'lab8_gemini_key';

const ChatApp = () => {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [connected, setConnected] = useState(false);
  const [customKey, setCustomKey] = useState('');
  const [keyModal, setKeyModal] = useState(false);
  const [draftKey, setDraftKey] = useState('');
  const listRef = useRef(null);
  const socket = getSocket();

  useEffect(() => {
    AsyncStorage.getItem(KEY_STORAGE)
      .then((k) => {
        if (k) {
          setCustomKey(k);
          setDraftKey(k);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    setConnected(socket.connected);
    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);
    const onMessage = (msg) => setMessages((prev) => [...prev, msg]);

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('message', onMessage);
    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('message', onMessage);
    };
  }, [socket]);

  const activeKey =
    customKey.trim() ||
    (GEMINI_API_KEY && GEMINI_API_KEY !== 'DAN_API_KEY_CUA_BAN_VAO_DAY' ? GEMINI_API_KEY : '');

  const askGemini = async (prompt) => {
    if (!activeKey) {
      return 'Chưa có Gemini API key. Hãy bấm nút "API Key" ở góc trên hoặc dán GEMINI_API_KEY vào src/lab8/config.js.';
    }
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${activeKey}`;
      const res = await axios.post(url, { contents: [{ parts: [{ text: prompt }] }] }, { timeout: 20000 });
      return res.data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || 'Gemini không trả lời.';
    } catch (e) {
      return 'Lỗi gọi Gemini API: ' + (e.response?.data?.error?.message || e.message);
    }
  };

  const pushMessage = (msg) => {
    if (socket.connected) {
      socket.emit('message', msg);
    } else {
      setMessages((prev) => [...prev, msg]);
    }
  };

  const send = async () => {
    const content = text.trim();
    if (!content || sending) return;
    setText('');
    setSending(true);
    pushMessage({ id: Date.now() + 'u', sender: 'user', text: content });
    const reply = await askGemini(content);
    pushMessage({ id: Date.now() + 'b', sender: 'bot', text: reply });
    setSending(false);
  };

  const saveKey = async () => {
    const k = draftKey.trim();
    setCustomKey(k);
    if (k) await AsyncStorage.setItem(KEY_STORAGE, k);
    else await AsyncStorage.removeItem(KEY_STORAGE);
    setKeyModal(false);
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {/* Thanh trạng thái Socket.IO & cấu hình API Key */}
      <View style={styles.statusBar}>
        <View style={[styles.statusPill, { backgroundColor: connected ? colors.successSoft : colors.goldSoft }]}>
          <View style={[styles.dot, { backgroundColor: connected ? colors.success : colors.gold }]} />
          <Text style={[styles.statusText, { color: connected ? colors.success : colors.ink }]} numberOfLines={1}>
            {connected ? `Socket.IO: ${SERVER_URL}` : 'Socket.IO offline (node server/ServerIO.js)'}
          </Text>
        </View>
        <TouchableOpacity style={styles.keyBtn} onPress={() => setKeyModal(true)}>
          <Ionicons name="key-outline" size={14} color={activeKey ? colors.success : colors.ink} />
          <Text style={styles.keyBtnText}>{activeKey ? 'Key OK' : 'API Key'}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ paddingBottom: 12, flexGrow: 1 }}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <DecorCard style={styles.emptyCard}>
              <Rings color="rgba(224,165,38,0.24)" count={3} step={30} style={{ top: 24, right: 20 }} />
              <Sparkles style={{ top: 14, left: 18 }} color={colors.gold} size={13} />
              <View style={styles.botEmblem}>
                <Ionicons name="sparkles" size={26} color={colors.gold} />
              </View>
              <Text style={styles.emptyTitle}>Chat với Gemini AI</Text>
              <Text style={styles.emptySub}>
                Tin nhắn đồng bộ qua Socket.IO ({GEMINI_MODEL}). Nhập câu hỏi bên dưới để bắt đầu!
              </Text>
              <Diamonds style={{ position: 'relative', marginTop: 12 }} count={4} color="rgba(15,27,61,0.16)" />
            </DecorCard>
          </View>
        }
        renderItem={({ item }) => {
          const isUser = item.sender === 'user';
          return (
            <View style={[styles.bubble, isUser ? styles.user : styles.bot]}>
              <Text style={[styles.bubbleSender, isUser ? { color: colors.gold } : { color: colors.muted }]}>
                {isUser ? 'Bạn' : 'Gemini AI'}
              </Text>
              <Text style={[styles.bubbleText, isUser ? { color: '#fff' } : { color: colors.ink }]}>{item.text}</Text>
            </View>
          );
        }}
      />

      {sending && (
        <View style={styles.typingRow}>
          <Ionicons name="ellipsis-horizontal" size={16} color={colors.inkSoft} />
          <Text style={styles.typing}>Gemini đang trả lời...</Text>
        </View>
      )}

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Nhập tin nhắn hỏi Gemini..."
          placeholderTextColor={colors.muted}
          value={text}
          onChangeText={setText}
          onSubmitEditing={send}
        />
        <TouchableOpacity style={[styles.btn, sending && { opacity: 0.6 }]} onPress={send} disabled={sending}>
          <Ionicons name="send" size={18} color={colors.gold} />
        </TouchableOpacity>
      </View>

      <Modal visible={keyModal} transparent animationType="fade" onRequestClose={() => setKeyModal(false)}>
        <View style={styles.overlay}>
          <DecorCard style={styles.modalCard}>
            <Text style={styles.modalTitle}>Cấu hình Gemini API Key</Text>
            <Text style={styles.modalSub}>
              Lấy key tại aistudio.google.com/apikey. Lưu tạm trên thiết bị hoặc dán vào src/lab8/config.js.
            </Text>
            <TextInput
              style={styles.modalInput}
              placeholder="AIza..."
              value={draftKey}
              onChangeText={setDraftKey}
              autoCapitalize="none"
            />
            <View style={styles.modalBtns}>
              <TouchableOpacity onPress={() => setKeyModal(false)} style={styles.modalCancel}>
                <Text style={{ color: colors.muted, fontWeight: '700' }}>Đóng</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={saveKey} style={styles.modalSave}>
                <Text style={{ color: '#fff', fontWeight: '800' }}>Lưu Key</Text>
              </TouchableOpacity>
            </View>
          </DecorCard>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent', paddingHorizontal: 12, paddingBottom: 10 },
  statusBar: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8, marginBottom: 8 },
  statusPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  dot: { width: 7, height: 7, borderRadius: 4 },
  statusText: { fontSize: 11.5, fontWeight: '700', flexShrink: 1 },
  keyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  keyBtnText: { fontSize: 11.5, fontWeight: '800', color: colors.ink },
  emptyWrap: { flex: 1, justifyContent: 'center', paddingVertical: 20 },
  emptyCard: { marginHorizontal: 4, paddingVertical: 24, alignItems: 'center' },
  botEmblem: {
    width: 56,
    height: 56,
    borderRadius: 20,
    backgroundColor: colors.ink,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: colors.ink },
  emptySub: { textAlign: 'center', color: colors.muted, marginTop: 4, fontSize: 13, paddingHorizontal: 18, lineHeight: 19 },
  bubble: { maxWidth: '82%', padding: 12, borderRadius: radius.md, marginVertical: 4, ...shadow },
  user: { alignSelf: 'flex-end', backgroundColor: colors.ink, borderBottomRightRadius: 4 },
  bot: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderBottomLeftRadius: 4,
  },
  bubbleSender: { fontSize: 10.5, fontWeight: '800', marginBottom: 3 },
  bubbleText: { fontSize: 14.5, lineHeight: 20 },
  typingRow: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 6, marginBottom: 4 },
  typing: { color: colors.inkSoft, fontStyle: 'italic', fontSize: 12.5, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 8 },
  input: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 22,
    paddingHorizontal: 16,
    height: 44,
    color: colors.ink,
  },
  btn: {
    backgroundColor: colors.ink,
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlay: { flex: 1, backgroundColor: 'rgba(15,27,61,0.55)', justifyContent: 'center', padding: 20 },
  modalCard: { marginHorizontal: 0, paddingVertical: 18, paddingRight: 16 },
  modalTitle: { fontSize: 18, fontWeight: '800', color: colors.ink, paddingLeft: 8 },
  modalSub: { fontSize: 12.5, color: colors.muted, paddingLeft: 8, marginTop: 4, lineHeight: 18 },
  modalInput: {
    marginLeft: 8,
    marginTop: 12,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    padding: 10,
    backgroundColor: colors.bg,
  },
  modalBtns: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 14 },
  modalCancel: { paddingHorizontal: 14, paddingVertical: 8 },
  modalSave: { backgroundColor: colors.ink, paddingHorizontal: 16, paddingVertical: 8, borderRadius: radius.sm },
});

export default ChatApp;
