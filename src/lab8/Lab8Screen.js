import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Provider } from 'react-redux';
import store from './store/Store';
import TasksScreen from './TaskScreen';
import ContactsNavigator from './ContactsNavigator';
import ChatApp from './ChatApp';
import BookingApp from './booking/BookingApp';
import { Hero, ScreenCanvas } from '../components/Pattern';
import Segmented from '../components/Segmented';

const OPTIONS = ['Bài 1', 'Bài 2', 'Bài 3', 'Bài 4'];
const SUBTITLES = [
  'Redux Toolkit + Thunk (Task List)',
  'AsyncStorage CRUD (Danh bạ)',
  'Socket.IO + Gemini AI Chat',
  'Booking App + Thông báo Realtime',
];

export default function Lab8Screen() {
  const [tab, setTab] = useState(OPTIONS[0]);
  const i = OPTIONS.indexOf(tab);

  return (
    <Provider store={store}>
      <ScreenCanvas>
        <View style={styles.container}>
          <Hero title="Lab 8" subtitle={SUBTITLES[i]} badgeText="LHU · LAB 8" />
          <Segmented options={OPTIONS} value={tab} onChange={setTab} />
          <View style={styles.body}>
            {i === 0 && <TasksScreen />}
            {i === 1 && <ContactsNavigator />}
            {i === 2 && <ChatApp />}
            {i === 3 && <BookingApp />}
          </View>
        </View>
      </ScreenCanvas>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  body: { flex: 1 },
});
