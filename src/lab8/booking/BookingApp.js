import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { restoreSession, logoutUser } from './authSlice';
import { getSocket } from '../socket';
import AuthScreen from './AuthScreen';
import SearchScreen from './SearchScreen';
import RoomDetail from './RoomDetail';
import MyBookings from './MyBookings';
import { colors, radius, shadow } from '../../theme';

const Stack = createNativeStackNavigator();

// Banner thông báo thời gian thực (Socket.IO)
function NotificationBanner() {
  const [note, setNote] = useState(null);

  useEffect(() => {
    const socket = getSocket();
    let timer;
    const onNote = (n) => {
      setNote(n);
      clearTimeout(timer);
      timer = setTimeout(() => setNote(null), 5000);
    };
    socket.on('notification', onNote);
    return () => {
      socket.off('notification', onNote);
      clearTimeout(timer);
    };
  }, []);

  if (!note) return null;
  return (
    <TouchableOpacity style={s.banner} onPress={() => setNote(null)} activeOpacity={0.9}>
      <Ionicons name="notifications" size={18} color={colors.gold} />
      <Text style={s.bannerText}>{note.text}</Text>
    </TouchableOpacity>
  );
}

export default function BookingApp() {
  const dispatch = useDispatch();
  const { user, ready } = useSelector((st) => st.auth);

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  if (!ready) return <ActivityIndicator size="large" color={colors.ink} style={{ flex: 1 }} />;
  if (!user) return <AuthScreen />;

  return (
    <View style={{ flex: 1 }}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.ink },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '800' },
        }}
      >
        <Stack.Screen
          name="Search"
          component={SearchScreen}
          options={({ navigation }) => ({
            title: `Xin chào, ${user.name}`,
            headerRight: () => (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <TouchableOpacity onPress={() => navigation.navigate('MyBookings')} style={s.hb}>
                  <Ionicons name="receipt-outline" size={20} color={colors.gold} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => dispatch(logoutUser())} style={s.hb}>
                  <Ionicons name="log-out-outline" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            ),
          })}
        />
        <Stack.Screen name="RoomDetail" component={RoomDetail} options={{ title: 'Chi tiết phòng' }} />
        <Stack.Screen name="MyBookings" component={MyBookings} options={{ title: 'Đặt chỗ của tôi' }} />
      </Stack.Navigator>
      <NotificationBanner />
    </View>
  );
}

const s = StyleSheet.create({
  banner: {
    position: 'absolute',
    top: 10,
    left: 12,
    right: 12,
    backgroundColor: colors.ink,
    borderWidth: 1,
    borderColor: colors.gold,
    padding: 12,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    ...shadow,
  },
  bannerText: { color: '#fff', fontWeight: '700', flex: 1, fontSize: 13 },
  hb: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
