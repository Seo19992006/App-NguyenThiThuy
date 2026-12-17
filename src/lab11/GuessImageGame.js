import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Image, TouchableOpacity, Alert, ActivityIndicator, StyleSheet, ScrollView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WORDS } from './data/words';
import { DecorCard, Rings, Stripes, Diamonds, Sparkles } from '../components/Pattern';
import { colors, radius } from '../theme';

const TIME = 15;
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);

const makeTiles = (answer) => {
  const letters = answer.split('');
  const total = Math.max(10, answer.length + 4);
  while (letters.length < total) letters.push(ALPHABET[Math.floor(Math.random() * 26)]);
  return shuffle(letters).map((ch, id) => ({ id, ch }));
};

// Chọn câu hỏi chưa dùng; độ khó tăng dần theo điểm
const pickQuestion = (used, score) => {
  const want = score < 4 ? 0 : score < 9 ? 1 : 2;
  let pool = WORDS.filter((w) => !used.has(w.answer) && w.level === want);
  if (!pool.length) pool = WORDS.filter((w) => !used.has(w.answer));
  if (!pool.length) {
    used.clear();
    pool = WORDS;
  }
  return pool[Math.floor(Math.random() * pool.length)];
};

export default function GuessImageGame() {
  const [status, setStatus] = useState('start'); // 'start' | 'playing'
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [q, setQ] = useState(null);
  const [tiles, setTiles] = useState([]);
  const [picked, setPicked] = useState([]);
  const [time, setTime] = useState(TIME);
  const [feedback, setFeedback] = useState(null); // 'ok' | 'bad'
  const [imgLoading, setImgLoading] = useState(true);
  const used = useRef(new Set());
  const nextTimer = useRef(null);

  useEffect(() => () => clearTimeout(nextTimer.current), []);

  const nextQuestion = (sc) => {
    const w = pickQuestion(used.current, sc);
    used.current.add(w.answer);
    setQ(w);
    setTiles(makeTiles(w.answer));
    setPicked([]);
    setFeedback(null);
    setImgLoading(true);
    setTime(TIME);
  };

  const start = () => {
    clearTimeout(nextTimer.current);
    used.current = new Set();
    setScore(0);
    setStatus('playing');
    nextQuestion(0);
  };

  // Đếm ngược 15 giây cho mỗi lượt
  useEffect(() => {
    if (status !== 'playing' || feedback === 'ok') return;
    const t = setInterval(() => setTime((x) => (x > 0 ? x - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [status, q, feedback]);

  useEffect(() => {
    if (status === 'playing' && time === 0) {
      setStatus('start');
      setBest((b) => Math.max(b, score));
      const msg = `Điểm của bạn: ${score}`;
      if (Platform.OS === 'web') typeof window !== 'undefined' && window.alert(`Hết thời gian!\n${msg}`);
      else Alert.alert('Hết thời gian!', msg, [{ text: 'OK' }]);
    }
  }, [time, status, score]);

  const pick = (id) => {
    if (feedback || picked.includes(id) || picked.length >= q.answer.length) return;
    const next = [...picked, id];
    setPicked(next);
    if (next.length === q.answer.length) {
      const guess = next.map((i) => tiles.find((t) => t.id === i).ch).join('');
      if (guess === q.answer) {
        setFeedback('ok');
        const sc = score + 1;
        setScore(sc);
        setBest((b) => Math.max(b, sc));
        nextTimer.current = setTimeout(() => nextQuestion(sc), 700);
      } else {
        setFeedback('bad');
        nextTimer.current = setTimeout(() => {
          setPicked([]);
          setFeedback(null);
        }, 600);
      }
    }
  };

  if (status === 'start') {
    return (
      <View style={s.startWrap}>
        <DecorCard style={s.startCard}>
          <Rings color="rgba(224,165,38,0.28)" count={3} step={36} style={{ top: 24, right: 20 }} />
          <Stripes style={{ right: 16, top: 0 }} height={74} />
          <Diamonds style={{ left: 20, top: 18 }} count={4} />
          <Sparkles style={{ left: 22, bottom: 20 }} color={colors.gold} size={13} />

          <View style={s.gameEmblem}>
            <Ionicons name="images" size={32} color={colors.gold} />
          </View>
          <Text style={s.logo}>Bắt Chữ</Text>
          <Text style={s.startSub}>Đoán từ tiếng Anh theo hình ảnh trong 15 giây mỗi câu (30 màn chơi)</Text>

          {best > 0 && (
            <View style={s.bestPill}>
              <Ionicons name="trophy" size={15} color={colors.ink} />
              <Text style={s.bestText}>Kỷ lục hiện tại: {best} điểm</Text>
            </View>
          )}

          <TouchableOpacity style={s.startBtn} onPress={start} activeOpacity={0.85}>
            <Ionicons name="play" size={18} color={colors.ink} />
            <Text style={s.startText}>BẮT ĐẦU CHƠI</Text>
          </TouchableOpacity>
          <Text style={s.version}>LHU Mobile · Version 1.0</Text>
        </DecorCard>
      </View>
    );
  }

  const slotColor = feedback === 'ok' ? colors.success : feedback === 'bad' ? colors.danger : colors.ink;
  const urgent = time <= 5;

  return (
    <ScrollView contentContainerStyle={s.container}>
      <View style={s.hudRow}>
        <View style={[s.hudPill, urgent && { backgroundColor: colors.dangerSoft }]}>
          <Ionicons name="time-outline" size={16} color={urgent ? colors.danger : colors.ink} />
          <Text style={[s.hudText, urgent && { color: colors.danger }]}>{time}s</Text>
        </View>
        <View style={s.hudPill}>
          <Ionicons name="star" size={15} color={colors.gold} />
          <Text style={s.hudText}>Điểm: {score}</Text>
        </View>
      </View>

      <DecorCard style={s.imgCard}>
        <View style={s.imgBox}>
          <Image source={{ uri: q.image }} style={s.img} onLoadEnd={() => setImgLoading(false)} />
          {imgLoading && <ActivityIndicator style={StyleSheet.absoluteFill} size="large" color={colors.ink} />}
        </View>
      </DecorCard>

      <View style={s.slots}>
        {q.answer.split('').map((_, i) => (
          <View key={i} style={[s.slot, { borderColor: slotColor }]}>
            <Text style={[s.slotText, { color: slotColor }]}>
              {picked[i] !== undefined ? tiles.find((t) => t.id === picked[i]).ch : ''}
            </Text>
          </View>
        ))}
      </View>

      <TouchableOpacity onPress={() => !feedback && setPicked([])} style={s.clearBtn}>
        <Ionicons name="backspace-outline" size={18} color={colors.danger} />
        <Text style={s.clearText}>Xóa chữ đã chọn</Text>
      </TouchableOpacity>

      <View style={s.tiles}>
        {tiles.map((t) => {
          const usedTile = picked.includes(t.id);
          return (
            <TouchableOpacity
              key={t.id}
              style={[s.tile, usedTile && { opacity: 0.25 }]}
              onPress={() => pick(t.id)}
              disabled={usedTile}
              activeOpacity={0.8}
            >
              <Text style={s.tileText}>{t.ch}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  startWrap: { flex: 1, justifyContent: 'center', paddingVertical: 16 },
  startCard: { paddingVertical: 30, paddingRight: 18, alignItems: 'center' },
  gameEmblem: {
    width: 68,
    height: 68,
    borderRadius: 22,
    backgroundColor: colors.ink,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    marginTop: 8,
  },
  logo: { fontSize: 38, fontWeight: '900', color: colors.ink },
  startSub: { textAlign: 'center', color: colors.muted, fontSize: 13.5, marginTop: 6, paddingHorizontal: 18, lineHeight: 19 },
  bestPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.goldSoft,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginTop: 14,
  },
  bestText: { fontWeight: '800', fontSize: 13, color: colors.ink },
  startBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.gold,
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderRadius: radius.md,
    marginTop: 20,
  },
  startText: { color: colors.ink, fontWeight: '800', fontSize: 15 },
  version: { marginTop: 16, fontSize: 11.5, color: colors.muted, fontWeight: '600' },
  container: { alignItems: 'center', paddingBottom: 28, paddingTop: 10 },
  hudRow: { flexDirection: 'row', gap: 12, marginBottom: 6 },
  hudPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
  },
  hudText: { fontWeight: '800', color: colors.ink, fontSize: 14 },
  imgCard: { width: '92%', marginTop: 6, paddingVertical: 10, paddingHorizontal: 10 },
  imgBox: { width: '100%', height: 195, borderRadius: radius.md, overflow: 'hidden', backgroundColor: colors.line },
  img: { width: '100%', height: '100%' },
  slots: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginTop: 14, paddingHorizontal: 12 },
  slot: {
    width: 34,
    height: 40,
    borderWidth: 2,
    borderRadius: 8,
    margin: 3,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  slotText: { fontSize: 19, fontWeight: '800' },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginVertical: 10,
    backgroundColor: colors.dangerSoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  clearText: { color: colors.danger, fontSize: 12.5, fontWeight: '700' },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', paddingHorizontal: 12 },
  tile: {
    width: 48,
    height: 48,
    backgroundColor: colors.ink,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    borderRadius: 10,
    margin: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileText: { color: colors.gold, fontSize: 19, fontWeight: '800' },
});
