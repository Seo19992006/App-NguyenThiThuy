import { getServerUrl } from '../utils/serverHost';

// Tự động lấy IP LAN từ Expo (hoặc 10.0.2.2 trên Android Emulator).
// Nếu cần ép IP thủ công, điền vào đây, ví dụ: '192.168.1.10'
const MANUAL_HOST = '';

export const SERVER_URL = getServerUrl(3000, MANUAL_HOST);

// Dán API key lấy từ https://aistudio.google.com/apikey
export const GEMINI_API_KEY = 'DAN_API_KEY_CUA_BAN_VAO_DAY';
export const GEMINI_MODEL = 'gemini-2.5-flash';
