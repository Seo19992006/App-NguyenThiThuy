import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { ScreenCanvas, DecorCard, Diamonds, Sparkles } from '../components/Pattern';
import { colors } from '../theme';

export default function PostDetail({ route }) {
  const { post } = route.params;
  return (
    <ScreenCanvas>
      <ScrollView contentContainerStyle={{ paddingVertical: 16 }}>
        <DecorCard style={s.card}>
          <Sparkles style={{ right: 16, top: 14 }} color={colors.gold} size={12} />
          <View style={s.pill}>
            <Text style={s.id}>
              Bài viết #{post.id} · User {post.userId}
            </Text>
          </View>
          <Text style={s.title}>{post.title}</Text>
          <Text style={s.body}>{post.body}</Text>
          <Diamonds style={{ position: 'relative', marginTop: 16 }} count={4} color="rgba(224,165,38,0.45)" />
        </DecorCard>
      </ScrollView>
    </ScreenCanvas>
  );
}

const s = StyleSheet.create({
  card: { paddingVertical: 20, paddingRight: 18, paddingLeft: 20 },
  pill: {
    alignSelf: 'flex-start',
    backgroundColor: colors.goldSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 10,
  },
  id: { color: colors.ink, fontWeight: '800', fontSize: 12 },
  title: { fontSize: 20, fontWeight: '800', color: colors.ink, marginBottom: 12, lineHeight: 27 },
  body: { fontSize: 15.5, lineHeight: 24, color: colors.inkSoft },
});
