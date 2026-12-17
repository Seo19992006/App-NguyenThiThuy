import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Hero, ScreenCanvas } from '../components/Pattern';
import Segmented from '../components/Segmented';
import StudentRanking from './StudentRanking';
import EventDemo from './EventDemo';

const OPTIONS = ['Bài 1 · Thống kê', 'Bài 2 · Sự kiện'];

export default function Lab2Screen() {
  const [tab, setTab] = useState(OPTIONS[0]);
  return (
    <ScreenCanvas>
      <View style={styles.container}>
        <Hero title="Lab 2" subtitle="Xử lý mảng JavaScript và sự kiện onClick" />
        <Segmented options={OPTIONS} value={tab} onChange={setTab} />
        {tab === OPTIONS[0] ? <StudentRanking /> : <EventDemo />}
      </View>
    </ScreenCanvas>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: 'transparent' } });
