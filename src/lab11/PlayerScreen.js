import React, { useEffect, useRef } from 'react';
import { View, Text, Image, Animated, Easing, TouchableOpacity, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';
import { usePlayer, fmt } from './PlayerContext';
import { ScreenCanvas, DecorCard, Rings, Diamonds, Sparkles } from '../components/Pattern';
import { colors } from '../theme';

const SPIN_MS = 12000;

export default function PlayerScreen() {
  const {
    song,
    isPlaying,
    isBuffering,
    position,
    duration,
    shuffle,
    repeat,
    togglePlay,
    next,
    prev,
    seek,
    toggleShuffle,
    toggleRepeat,
  } = usePlayer();

  // Hiệu ứng xoay đĩa nhạc: xoay mượt khi phát, dừng đúng góc hiện tại khi tạm dừng
  const rot = useRef(new Animated.Value(0)).current;
  const angle = useRef(0);
  const anim = useRef(null);

  useEffect(() => {
    const id = rot.addListener(({ value }) => {
      angle.current = value;
    });
    return () => rot.removeListener(id);
  }, [rot]);

  useEffect(() => {
    const spin = (from) => {
      rot.setValue(from);
      anim.current = Animated.timing(rot, {
        toValue: 1,
        duration: (1 - from) * SPIN_MS,
        easing: Easing.linear,
        useNativeDriver: true,
      });
      anim.current.start(({ finished }) => {
        if (finished) spin(0);
      });
    };
    if (isPlaying) spin(angle.current % 1);
    else anim.current?.stop();
    return () => anim.current?.stop();
  }, [isPlaying, rot]);

  const rotate = rot.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <ScreenCanvas>
      <ScrollView contentContainerStyle={s.container}>
        <View style={s.stage}>
          <Rings color="rgba(224,165,38,0.35)" count={3} step={62} style={{ top: 120, left: '50%' }} />
          <Sparkles style={{ top: 10, right: 32 }} color={colors.gold} size={14} />
          <Sparkles style={{ bottom: 10, left: 32 }} color={colors.inkSoft} size={12} />
          <Animated.View style={[s.coverWrap, { transform: [{ rotate }] }]}>
            <Image source={{ uri: song.cover }} style={s.cover} />
            <View style={s.spindle} />
          </Animated.View>
        </View>

        <DecorCard style={s.panel}>
          <Diamonds style={{ position: 'relative', alignSelf: 'center', marginBottom: 8 }} count={4} color="rgba(224,165,38,0.45)" />
          <Text style={s.title}>{song.title}</Text>
          <Text style={s.artist}>{song.artist}</Text>

          <View style={s.timeRow}>
            <Text style={s.time}>{fmt(position)}</Text>
            {isBuffering && <ActivityIndicator size="small" color={colors.gold} />}
            <Text style={s.time}>{fmt(duration)}</Text>
          </View>

          <Slider
            style={{ width: '100%', height: 36 }}
            minimumValue={0}
            maximumValue={duration || 1}
            value={Math.min(position, duration || 1)}
            onSlidingComplete={seek}
            minimumTrackTintColor={colors.gold}
            maximumTrackTintColor={colors.line}
            thumbTintColor={colors.ink}
          />

          <View style={s.controls}>
            <TouchableOpacity onPress={prev} style={s.subBtn} hitSlop={8}>
              <Ionicons name="play-skip-back" size={24} color={colors.ink} />
            </TouchableOpacity>
            <TouchableOpacity onPress={togglePlay} style={s.playBtn} activeOpacity={0.85}>
              <Ionicons name={isPlaying ? 'pause' : 'play'} size={30} color={colors.gold} />
            </TouchableOpacity>
            <TouchableOpacity onPress={next} style={s.subBtn} hitSlop={8}>
              <Ionicons name="play-skip-forward" size={24} color={colors.ink} />
            </TouchableOpacity>
          </View>

          <View style={s.options}>
            <TouchableOpacity onPress={toggleShuffle} style={[s.optPill, shuffle && s.optOn]}>
              <Ionicons name="shuffle" size={16} color={shuffle ? colors.ink : colors.muted} />
              <Text style={[s.optText, shuffle && { color: colors.ink }]}>Shuffle</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={toggleRepeat} style={[s.optPill, repeat && s.optOn]}>
              <Ionicons name="repeat" size={16} color={repeat ? colors.ink : colors.muted} />
              <Text style={[s.optText, repeat && { color: colors.ink }]}>Repeat</Text>
            </TouchableOpacity>
          </View>
        </DecorCard>
      </ScrollView>
    </ScreenCanvas>
  );
}

const s = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', paddingVertical: 18 },
  stage: { alignItems: 'center', justifyContent: 'center', height: 240 },
  coverWrap: {
    width: 210,
    height: 210,
    borderRadius: 105,
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: colors.gold,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
  },
  cover: { width: '100%', height: '100%' },
  spindle: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.ink,
    borderWidth: 3,
    borderColor: colors.gold,
  },
  panel: { paddingVertical: 18, paddingHorizontal: 18, marginTop: 12 },
  title: { fontSize: 20, fontWeight: '800', color: colors.ink, textAlign: 'center' },
  artist: { color: colors.muted, marginTop: 3, textAlign: 'center', fontSize: 13.5 },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 },
  time: { color: colors.muted, fontSize: 12, fontWeight: '700' },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 26, marginTop: 8 },
  subBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playBtn: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: colors.ink,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  options: { flexDirection: 'row', justifyContent: 'center', gap: 14, marginTop: 18 },
  optPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.line,
  },
  optOn: { backgroundColor: colors.goldSoft, borderColor: colors.goldBorder },
  optText: { fontSize: 13, fontWeight: '700', color: colors.muted },
});
