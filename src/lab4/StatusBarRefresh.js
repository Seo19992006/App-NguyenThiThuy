import React, { useState } from 'react';
import { Text, View, ScrollView, RefreshControl, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { DecorCard, Rings, Diamonds, SectionTitle } from '../components/Pattern';
import { colors, radius } from '../theme';

const StatusBarRefresh = ({ color, onToggle }) => {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      onToggle();
      setRefreshing(false);
    }, 2000);
  };

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <StatusBar style="light" backgroundColor={color} />
      <SectionTitle style={{ marginHorizontal: 0, marginTop: 4 }}>Kéo xuống để đổi màu StatusBar</SectionTitle>
      <View style={[styles.swatch, { backgroundColor: color }]}>
        <Rings color="rgba(255,255,255,0.25)" count={3} step={28} style={{ top: 45, right: 40 }} />
        <Diamonds style={{ left: 16, top: 16 }} count={4} color="rgba(255,255,255,0.35)" />
        <Text style={styles.swatchText}>{color}</Text>
      </View>
      <DecorCard style={{ marginHorizontal: 0 }}>
        <Text style={styles.paragraph}>
          ScrollView chứa nội dung, RefreshControl được gắn vào ScrollView. Mỗi lần kéo xuống và thả ra,
          màu của StatusBar (và phần đầu trang) đổi qua lại giữa hai màu.
        </Text>
      </DecorCard>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 16 },
  swatch: {
    height: 110, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center',
    marginVertical: 14, overflow: 'hidden',
  },
  swatchText: { color: '#fff', fontSize: 18, fontWeight: '800' },
  paragraph: { fontSize: 16, lineHeight: 24, color: colors.muted, paddingVertical: 12, paddingLeft: 8 },
});

export default StatusBarRefresh;
