import axios from 'axios';
import { BLOG_API } from '../config';

const api = axios.create({ baseURL: BLOG_API, timeout: 10000 });
export const setToken = (t) => {
  api.defaults.headers.common.Authorization = t ? `Bearer ${t}` : undefined;
};

// Chuyển lỗi axios thành thông báo dễ hiểu cho người dùng
export const errMsg = (e) => {
  if (!e.response) return `Không thể kết nối đến ${BLOG_API}. Hãy chạy: node server/ServerBlog.js`;
  return e.response.data?.error || `Lỗi ${e.response.status}`;
};

export default api;
