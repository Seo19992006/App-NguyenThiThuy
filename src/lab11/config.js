import { getServerUrl } from '../utils/serverHost';

// Tự động lấy IP LAN từ Expo (hoặc 10.0.2.2 trên Android Emulator).
// Nếu cần ép IP thủ công, điền vào đây, ví dụ: '192.168.1.10'
const MANUAL_HOST = '';

export const BLOG_API = getServerUrl(4001, MANUAL_HOST);
