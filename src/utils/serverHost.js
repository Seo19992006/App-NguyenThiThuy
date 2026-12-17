import Constants from 'expo-constants';
import { Platform } from 'react-native';

// Nếu tự động nhận IP bị sai (ví dụ dùng tunnel), điền IP máy tính vào đây.
// Ví dụ: export const MANUAL_HOST = '192.168.1.222';
export const MANUAL_HOST = '';

export const getHost = (manualOverride = '') => {
  if (manualOverride) return manualOverride;
  if (MANUAL_HOST) return MANUAL_HOST;

  // Expo cho biết máy tính đang chạy Metro ở IP nào (vd "192.168.1.5:8081")
  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri && !hostUri.includes('exp.direct')) {
    const host = hostUri.split(':')[0];
    // Android Emulator dùng adb reverse thường có hostUri là 127.0.0.1/localhost -> đổi sang 10.0.2.2
    if (Platform.OS === 'android' && (host === '127.0.0.1' || host === 'localhost')) {
      return '10.0.2.2';
    }
    return host;
  }
  return Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
};

export const getServerUrl = (port, manualOverride = '') => `http://${getHost(manualOverride)}:${port}`;
