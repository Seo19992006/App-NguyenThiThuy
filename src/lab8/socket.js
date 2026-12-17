import { io } from 'socket.io-client';
import { SERVER_URL } from './config';

let socket;

// Dùng chung 1 kết nối cho Bài 3 (Chat AI) và Bài 4 (Booking realtime)
export const getSocket = () => {
  if (!socket) {
    socket = io(SERVER_URL, {
      transports: ['websocket'],
      reconnection: true,
    });
  }
  return socket;
};
