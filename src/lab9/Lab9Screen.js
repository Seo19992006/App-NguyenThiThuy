import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Animation from './Animation';
import RouteParams from './RouteParams';
import Api from './Api';
import PostDetail from './PostDetail';
import FriendList from './FriendList';
import AddFriend from './AddFriend';
import Timers from './Timers';
import { Hero, ScreenCanvas } from '../components/Pattern';
import Segmented from '../components/Segmented';
import { colors } from '../theme';

const Stack = createNativeStackNavigator();

const OPTIONS = ['Bài 1', 'Bài 2', 'Bài 3', 'Bài 4'];
const SUBTITLES = [
  'Animation & Route Parameters',
  'Debug Axios API & Chi tiết bài viết',
  'MongoDB Friends CRUD (database lab9)',
  'Đa bộ đếm ngược song song (Timers)',
];

const navyHeader = {
  headerStyle: { backgroundColor: colors.ink },
  headerTintColor: '#fff',
  headerTitleStyle: { fontWeight: '800' },
};

const AnimationStack = () => (
  <Stack.Navigator screenOptions={navyHeader}>
    <Stack.Screen name="Animation" component={Animation} options={{ title: 'Animation Demo' }} />
    <Stack.Screen name="RouteParams" component={RouteParams} options={{ title: 'Route Parameters' }} />
  </Stack.Navigator>
);

const ApiStack = () => (
  <Stack.Navigator screenOptions={navyHeader}>
    <Stack.Screen name="Posts" component={Api} options={{ title: 'Danh sách bài viết' }} />
    <Stack.Screen name="PostDetail" component={PostDetail} options={{ title: 'Chi tiết bài viết' }} />
  </Stack.Navigator>
);

const FriendsStack = () => (
  <Stack.Navigator screenOptions={navyHeader}>
    <Stack.Screen name="FriendList" component={FriendList} options={{ title: 'Danh Sách Bạn Bè' }} />
    <Stack.Screen name="AddFriend" component={AddFriend} options={{ title: 'Thông Tin Bạn Bè' }} />
  </Stack.Navigator>
);

export default function Lab9Screen() {
  const [tab, setTab] = useState(OPTIONS[0]);
  const i = OPTIONS.indexOf(tab);

  return (
    <ScreenCanvas>
      <View style={styles.container}>
        <Hero title="Lab 9" subtitle={SUBTITLES[i]} badgeText="LHU · LAB 9" />
        <Segmented options={OPTIONS} value={tab} onChange={setTab} />
        <View style={styles.body}>
          {i === 0 && <AnimationStack />}
          {i === 1 && <ApiStack />}
          {i === 2 && <FriendsStack />}
          {i === 3 && <Timers />}
        </View>
      </View>
    </ScreenCanvas>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  body: { flex: 1 },
});
