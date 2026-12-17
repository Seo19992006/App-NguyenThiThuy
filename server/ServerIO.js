// Lab 8 - Backend: Express + Socket.IO (Chat realtime & thông báo Booking)
// Chạy:  node server/ServerIO.js

const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const PORT = process.env.IO_PORT || 3000;
const app = express();
app.use(cors());

app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'socket.io', port: Number(PORT) });
});

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

io.on('connection', (socket) => {
  console.log('A user connected');

  // Bài 3: phát tin nhắn Chat AI đến các client
  socket.on('message', (message) => {
    io.emit('message', message);
  });

  // Bài 4: thông báo đặt / hủy phòng realtime
  socket.on('booking', (data) => {
    socket.emit('notification', {
      id: Date.now().toString(),
      text: `Đặt phòng "${data?.room || 'Room'}" thành công!`,
    });
  });

  socket.on('booking_cancel', (data) => {
    socket.emit('notification', {
      id: Date.now().toString(),
      text: `Đã hủy đặt phòng "${data?.room || 'Room'}".`,
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

// Bài 4: gửi ưu đãi định kỳ cho mọi client
const promos = [
  'Giảm 20% cho phòng Deluxe cuối tuần này!',
  'Flash sale: Suite chỉ từ 1.500.000đ/đêm!',
  'Đặt 3 đêm tặng 1 đêm miễn phí!',
];
let p = 0;
setInterval(() => {
  io.emit('notification', { id: Date.now().toString(), text: promos[p++ % promos.length] });
}, 45000);

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Socket.IO server is running on http://localhost:${PORT}`);
});
