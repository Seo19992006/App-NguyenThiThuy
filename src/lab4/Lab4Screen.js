import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Hero, ScreenCanvas } from '../components/Pattern';
import Segmented from '../components/Segmented';
import StyleSheetSpinner from './StyleSheetSpinner';
import StatusBarRefresh from './StatusBarRefresh';
import LoginScreen from './LoginScreen';
import { colors } from '../theme';

const OPTIONS = ['Bài 1', 'Bài 2', 'Bài 3'];
const SUBTITLES = ['Autocomplete và Spinner', 'StatusBar và RefreshControl', 'KeyboardAvoidingView'];
const BAR_COLORS = [colors.ink, '#E4572E'];

export default function Lab4Screen() {
  const [tab, setTab] = useState(OPTIONS[0]);
  const [barIndex, setBarIndex] = useState(0);
  const i = OPTIONS.indexOf(tab);

  return (
    <ScreenCanvas>
      <View style={styles.container}>
        <Hero title="Lab 4" subtitle={SUBTITLES[i]} color={i === 1 ? BAR_COLORS[barIndex] : undefined} />
        <Segmented options={OPTIONS} value={tab} onChange={setTab} />
        {i === 0 && <StyleSheetSpinner />}
        {i === 1 && <StatusBarRefresh color={BAR_COLORS[barIndex]} onToggle={() => setBarIndex((b) => 1 - b)} />}
        {i === 2 && <LoginScreen />}
      </View>
    </ScreenCanvas>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: 'transparent' } });
