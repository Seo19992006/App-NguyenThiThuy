import { getServerUrl } from '../utils/serverHost';

// Tự động lấy IP LAN từ Expo (hoặc 10.0.2.2 trên Android Emulator).
// Nếu cần ép IP thủ công, điền vào đây, ví dụ: '192.168.1.10'
const MANUAL_HOST = '';

export const FRIENDS_API = `${getServerUrl(5000, MANUAL_HOST)}/friends`;

// Bài 2: đổi sang URL sai để thực hành debug (404)
export const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';
// export const POSTS_URL = 'https://jsonplaceholder.typicode.com/postss'; // <- URL sai, gây lỗi 404

export const DEFAULT_AVATAR =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Cat03.jpg/769px-Cat03.jpg';
