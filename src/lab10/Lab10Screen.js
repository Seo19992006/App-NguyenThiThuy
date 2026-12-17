import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { MenuProvider } from 'react-native-popup-menu';
import { AppProvider, useApp } from './context';
import HomeScreen from './screen/HomeScreen';
import WeatherApp from './screen/WeatherApp';
import ProfileScreen from './screen/ProfileScreen';
import OptionMenu from './screen/OptionMenu';
import { Hero, ScreenCanvas } from '../components/Pattern';
import Segmented from '../components/Segmented';

const OPTIONS = ['Home', 'Weather', 'Profile'];
const SUBTITLES = [
  'Lịch · Tử vi · Context Menu sự kiện',
  'WeatherAPI · NetInfo · Thông báo',
  'Trang cá nhân · Đăng & sửa bài viết',
];

function Lab10Inner() {
  const { colors, dark } = useApp();
  const [tab, setTab] = useState(OPTIONS[0]);
  const i = OPTIONS.indexOf(tab);

  return (
    <ScreenCanvas style={{ backgroundColor: colors.bg }}>
      <View style={styles.container}>
        <Hero
          title="Lab 10"
          subtitle={SUBTITLES[i]}
          badgeText="LHU · LAB 10"
          color={dark ? '#080D1C' : undefined}
        >
          <View style={styles.menuRow}>
            <OptionMenu />
          </View>
        </Hero>
        <Segmented options={OPTIONS} value={tab} onChange={setTab} />
        <View style={styles.body}>
          {i === 0 && <HomeScreen />}
          {i === 1 && <WeatherApp />}
          {i === 2 && <ProfileScreen />}
        </View>
      </View>
    </ScreenCanvas>
  );
}

export default function Lab10Screen() {
  return (
    <MenuProvider skipInstanceCheck>
      <AppProvider>
        <Lab10Inner />
      </AppProvider>
    </MenuProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  menuRow: { marginTop: 12, alignSelf: 'flex-start' },
  body: { flex: 1 },
});
