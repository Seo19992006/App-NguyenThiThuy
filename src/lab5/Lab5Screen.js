import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Hero, ScreenCanvas } from '../components/Pattern';
import Segmented from '../components/Segmented';
import TodoScreen from './TodoScreen';
import AppointmentScreen from './AppointmentScreen';
import ActivityIntent from './ActivityIntent';

const OPTIONS = ['Bài 1', 'Bài 2', 'Bài 3'];
const SCREENS = [TodoScreen, AppointmentScreen, ActivityIntent];
const SUBTITLES = ['Quản lý công việc (Todo List)', 'Ứng dụng lịch hẹn', 'Activity và Intent (Stack)'];

export default function Lab5Screen() {
  const [tab, setTab] = useState(OPTIONS[0]);
  const i = OPTIONS.indexOf(tab);
  const Current = SCREENS[i];
  return (
    <ScreenCanvas>
      <View style={styles.container}>
        <Hero title="Lab 5" subtitle={SUBTITLES[i]} />
        <Segmented options={OPTIONS} value={tab} onChange={setTab} />
        <Current />
      </View>
    </ScreenCanvas>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: 'transparent' } });
