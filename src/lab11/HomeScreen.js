import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SONGS } from './data/songs';
import { usePlayer } from './PlayerContext';
import { ScreenCanvas, DecorCard, SectionTitle, Sparkles } from '../components/Pattern';
import { colors, radius, shadow } from '../theme';

export default function HomeScreen({ navigation }) {
  const { song, index, isPlaying, play, next, prev, togglePlay } = usePlayer();

  const open = (i) => {
    if (i !== index || !isPlaying) play(i);
    navigation.navigate('Player');
  };

  return (
    <ScreenCanvas>
      <View style={s.container}>
        <FlatList
          data={SONGS}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ paddingBottom: 14 }}
          ListHeaderComponent={<SectionTitle style={{ marginTop: 10, marginBottom: 4 }}>Danh sách phát</SectionTitle>}
          renderItem={({ item, index: i }) => {
            const active = i === index;
            return (
              <DecorCard style={[s.card, active && s.cardActive]}>
                <TouchableOpacity style={s.row} onPress={() => open(i)} activeOpacity={0.75}>
                  <Image source={{ uri: item.cover }} style={[s.cover, active && s.coverActive]} />
                  <View style={{ flex: 1, marginHorizontal: 12 }}>
                    <Text style={[s.name, active && { color: colors.ink }]} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <Text style={s.artist} numberOfLines={1}>
                      {item.artist}
                    </Text>
                  </View>
                  <View style={[s.playBadge, active && isPlaying && s.playBadgeOn]}>
                    <Ionicons
                      name={active && isPlaying ? 'pause' : 'play'}
                      size={18}
                      color={active && isPlaying ? colors.ink : colors.gold}
                    />
                  </View>
                </TouchableOpacity>
              </DecorCard>
            );
          }}
        />

        {/* Mini player LHU */}
        <TouchableOpacity style={s.mini} onPress={() => navigation.navigate('Player')} activeOpacity={0.9}>
          <Sparkles style={{ top: 6, right: 12 }} color="rgba(224,165,38,0.55)" size={9} />
          <Image source={{ uri: song.cover }} style={s.miniCover} />
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={s.miniTitle} numberOfLines={1}>
              {song.title}
            </Text>
            <Text style={s.miniSub} numberOfLines={1}>
              {song.artist}
            </Text>
          </View>
          <View style={s.miniBtns}>
            <TouchableOpacity onPress={prev} hitSlop={8}>
              <Ionicons name="play-skip-back" size={22} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={s.big} onPress={togglePlay}>
              <Ionicons name={isPlaying ? 'pause' : 'play'} size={22} color={colors.ink} />
            </TouchableOpacity>
            <TouchableOpacity onPress={next} hitSlop={8}>
              <Ionicons name="play-skip-forward" size={22} color="#fff" />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </View>
    </ScreenCanvas>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  card: { marginTop: 10, paddingVertical: 10, paddingRight: 12 },
  cardActive: { backgroundColor: colors.goldSoft, borderColor: colors.goldBorder },
  row: { flexDirection: 'row', alignItems: 'center', paddingLeft: 8 },
  cover: { width: 50, height: 50, borderRadius: 12, backgroundColor: colors.line },
  coverActive: { borderWidth: 2, borderColor: colors.gold },
  name: { fontWeight: '800', fontSize: 15, color: colors.ink },
  artist: { color: colors.muted, fontSize: 12.5, marginTop: 2 },
  playBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playBadgeOn: { backgroundColor: colors.gold },
  mini: {
    marginHorizontal: 12,
    marginBottom: 10,
    backgroundColor: colors.ink,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    overflow: 'hidden',
    ...shadow,
  },
  miniCover: { width: 42, height: 42, borderRadius: 10, marginRight: 10, borderWidth: 1, borderColor: colors.gold },
  miniTitle: { color: '#fff', fontWeight: '800', fontSize: 13.5 },
  miniSub: { color: 'rgba(255,255,255,0.68)', fontSize: 11.5, marginTop: 1 },
  miniBtns: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  big: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
