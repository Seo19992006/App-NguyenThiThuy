import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { PlayerProvider } from './PlayerContext';
import HomeScreen from './HomeScreen';
import PlayerScreen from './PlayerScreen';
import GuessImageGame from './GuessImageGame';
import BlogApp from './blog/BlogApp';
import { Hero, ScreenCanvas } from '../components/Pattern';
import Segmented from '../components/Segmented';
import { colors } from '../theme';

const Stack = createNativeStackNavigator();

const OPTIONS = ['Bài 1', 'Bài 2', 'Bài 3'];
const SUBTITLES = [
  'Music Player (expo-audio & Slider)',
  'Mini Game Bắt Chữ (30 hình ảnh)',
  'Blog Management · Phân quyền Admin/User',
];

const MusicStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: colors.ink },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: '800' },
      contentStyle: { backgroundColor: 'transparent' },
    }}
  >
    <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Danh sách nhạc' }} />
    <Stack.Screen name="Player" component={PlayerScreen} options={{ title: 'Đang phát' }} />
  </Stack.Navigator>
);

export default function Lab11Screen() {
  const [tab, setTab] = useState(OPTIONS[0]);
  const i = OPTIONS.indexOf(tab);

  return (
    <PlayerProvider>
      <ScreenCanvas>
        <View style={styles.container}>
          <Hero title="Lab 11" subtitle={SUBTITLES[i]} badgeText="LHU · LAB 11" />
          <Segmented options={OPTIONS} value={tab} onChange={setTab} />
          <View style={styles.body}>
            {i === 0 && <MusicStack />}
            {i === 1 && <GuessImageGame />}
            {i === 2 && <BlogApp />}
          </View>
        </View>
      </ScreenCanvas>
    </PlayerProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  body: { flex: 1 },
});
