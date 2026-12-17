import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import * as Notifications from 'expo-notifications';

if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

// Gửi thông báo cho người dùng (expo-notifications)
export const notify = async (title, body) => {
  if (Platform.OS === 'web') return;
  try {
    await Notifications.scheduleNotificationAsync({ content: { title, body }, trigger: null });
  } catch (e) {
    console.log('Notification error:', e.message);
  }
};

// "Broadcast receiver": lắng nghe thay đổi trạng thái mạng của hệ thống
export function useNetworkStatus() {
  const [isOnline, setIsOnline] = useState(true);
  const prev = useRef(null);

  useEffect(() => {
    if (Platform.OS !== 'web') {
      Notifications.requestPermissionsAsync().catch(() => {});
    }
    const unsubscribe = NetInfo.addEventListener((state) => {
      const online = !!state.isConnected && state.isInternetReachable !== false;
      setIsOnline(online);
      if (prev.current !== null && prev.current !== online) {
        notify(online ? 'Đã kết nối mạng' : 'Mất kết nối mạng', online ? 'You are online!' : 'You are offline!');
      }
      prev.current = online;
    });
    return unsubscribe;
  }, []);

  return isOnline;
}
