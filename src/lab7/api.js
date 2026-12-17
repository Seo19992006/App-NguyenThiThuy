import axios from 'axios';
import { Alert, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getServerUrl } from '../utils/serverHost';

// Nếu tự động nhận IP bị sai (ví dụ dùng tunnel), điền IP máy tính vào đây.
// Ví dụ: const MANUAL_HOST = '192.168.1.222';
const MANUAL_HOST = '';

export const API_URL = getServerUrl(5000, MANUAL_HOST);
export const TOKEN_KEY = 'lab7_token';

export const api = axios.create({ baseURL: API_URL, timeout: 8000 });

// Tự gắn token vào mọi request nếu đã đăng nhập
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const errorMessage = (error, fallback = 'Something went wrong') => {
  if (error.response?.data?.message) return error.response.data.message;
  if (error.code === 'ECONNABORTED' || error.message === 'Network Error') {
    return `Cannot reach server at ${API_URL}. Is it running?`;
  }
  return fallback;
};

// Alert hoạt động trên cả mobile và web
export const notify = (title, message) => {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && typeof window.alert === 'function') {
      window.alert(`${title}\n${message}`);
    }
    return;
  }
  Alert.alert(title, message);
};
