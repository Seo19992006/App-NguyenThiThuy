// Lab 11 - Backend: Blog Management (Express + Mongoose + bcryptjs + JWT + RBAC)
// Chạy:  node server/ServerBlog.js   (cổng 4001, tránh xung đột cổng 4000 của NoMachine nxd)

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env'), quiet: true });
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const PORT = process.env.BLOG_PORT || 4001;
const MONGO_URI =
  process.env.BLOG_MONGO_URI ||
  process.env.MONGO_URI ||
  'mongodb://127.0.0.1:27017/blogManagement';
const JWT_SECRET = process.env.BLOG_JWT_SECRET || process.env.JWT_SECRET || 'dev-secret-change-me';

const app = express();
app.use(cors());
app.use(express.json());

// ---------- Models ----------
const User = mongoose.model(
  'BlogUser',
  new mongoose.Schema({
    username: { type: String, unique: true, required: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'user'], default: 'user' },
  }),
  'users'
);

const Post = mongoose.model(
  'BlogPost',
  new mongoose.Schema(
    {
      title: { type: String, required: true, trim: true },
      content: { type: String, default: '' },
      author: { type: String },
    },
    { timestamps: true }
  ),
  'posts'
);

// ---------- Kết nối MongoDB & seed tài khoản mẫu ----------
mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('Blog MongoDB connected:', MONGO_URI);
    for (const u of [
      { username: 'admin', password: 'admin123', role: 'admin' },
      { username: 'user', password: 'user123', role: 'user' },
    ]) {
      if (!(await User.findOne({ username: u.username }))) {
        await User.create({ ...u, password: await bcrypt.hash(u.password, 10) });
        console.log('Seeded blog account:', u.username);
      }
    }
  })
  .catch((e) => console.error('Blog MongoDB connection error:', e.message));

// ---------- Middleware xác thực & phân quyền ----------
const auth = (req, res, next) => {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Chưa đăng nhập hoặc thiếu token' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Chưa đăng nhập hoặc token không hợp lệ' });
  }
};

const adminOnly = (req, res, next) =>
  req.user.role === 'admin'
    ? next()
    : res.status(403).json({ error: 'Chỉ admin mới có quyền xóa bài viết' });

// ---------- Health ----------
app.get('/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.json({
    ok: true,
    service: 'blog',
    port: Number(PORT),
    db: connected ? 'connected' : 'disconnected',
  });
});

// ---------- Routes ----------
app.post('/login', async (req, res) => {
  try {
    const username = String(req.body?.username || '').trim();
    const password = String(req.body?.password || '');
    const u = await User.findOne({ username });
    if (!u || !(await bcrypt.compare(password, u.password))) {
      return res.status(401).json({ error: 'Sai tên đăng nhập hoặc mật khẩu' });
    }
    const token = jwt.sign({ username: u.username, role: u.role }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, username: u.username, role: u.role });
  } catch (e) {
    res.status(500).json({ error: 'Lỗi đăng nhập: ' + e.message });
  }
});

app.get('/posts', auth, async (req, res) => {
  try {
    res.json(await Post.find().sort({ createdAt: -1 }));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/posts', auth, async (req, res) => {
  try {
    const title = String(req.body?.title || '').trim();
    const content = String(req.body?.content || '').trim();
    if (!title) return res.status(400).json({ error: 'Vui lòng nhập tiêu đề' });
    res.status(201).json(await Post.create({ title, content, author: req.user.username }));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.patch('/posts/:id', auth, async (req, res) => {
  try {
    const title = String(req.body?.title || '').trim();
    const content = String(req.body?.content || '').trim();
    if (!title) return res.status(400).json({ error: 'Vui lòng nhập tiêu đề' });
    const p = await Post.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { returnDocument: 'after', runValidators: true }
    );
    p ? res.json(p) : res.status(404).json({ error: 'Không tìm thấy bài viết' });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.delete('/posts/:id', auth, adminOnly, async (req, res) => {
  try {
    const p = await Post.findByIdAndDelete(req.params.id);
    p ? res.json({ ok: true }) : res.status(404).json({ error: 'Không tìm thấy bài viết' });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.listen(PORT, '0.0.0.0', () => console.log(`Blog server is running on http://localhost:${PORT}`));
