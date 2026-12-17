// Lab 7 & Lab 9 - Backend: Express + Mongoose + bcryptjs + JWT
// Chạy:  node server/ServerDB.js   (MongoDB phải đang chạy)

require('dotenv').config({ quiet: true });
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/test';
const JWT_SECRET = process.env.JWT_SECRET || 'lab7_secret_key';

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ---------- Kết nối MongoDB ----------
mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB connected:', MONGO_URI))
  .catch((err) => console.error('MongoDB connection error:', err.message));

// ---------- Models (Lab 7: database "test") ----------
// _id dạng String để tương thích cả dữ liệu mẫu ("1", "2"...) lẫn item thêm mới.
const itemSchema = new mongoose.Schema({
  _id: { type: String, default: () => new mongoose.Types.ObjectId().toString() },
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
});
const Item = mongoose.model('Item', itemSchema, 'items');

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true, trim: true },
  password: { type: String, required: true },
});
const User = mongoose.model('User', userSchema, 'users');

// ---------- Model (Lab 9: database "lab9", collection "friends") ----------
const lab9Db = mongoose.connection.useDb('lab9', { useCache: true });
const friendSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, trim: true, default: '' },
  email: { type: String, trim: true, default: '' },
  avatar: { type: String, trim: true, default: '' },
});
const Friend = lab9Db.model('Friend', friendSchema, 'friends');

// ---------- Middleware xác thực token ----------
const authenticateToken = (req, res, next) => {
  const header = req.headers['authorization'] || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : header;
  if (!token) return res.status(401).json({ message: 'Missing token' });

  jwt.verify(token, JWT_SECRET, (err, payload) => {
    if (err) return res.status(403).json({ message: 'Invalid or expired token' });
    req.user = payload;
    next();
  });
};

// ---------- Kiểm tra trạng thái server & MongoDB ----------
app.get('/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.json({
    ok: true,
    db: connected ? 'connected' : 'disconnected',
    readyState: mongoose.connection.readyState,
  });
});

// ================= LAB 7 - BÀI 1: CRUD ITEMS =================
app.get('/items', async (req, res) => {
  try {
    res.json(await Item.find());
  } catch (e) {
    res.status(500).json({ message: 'Error fetching items' });
  }
});

app.post('/items', async (req, res) => {
  try {
    const name = String(req.body?.name || '').trim();
    const description = String(req.body?.description || '').trim();
    if (!name || !description) {
      return res.status(400).json({ message: 'Name and description are required' });
    }
    const item = new Item({ name, description });
    await item.save();
    res.status(201).json(item);
  } catch (e) {
    res.status(400).json({ message: 'Error adding item' });
  }
});

app.put('/items/:id', async (req, res) => {
  try {
    const name = String(req.body?.name || '').trim();
    const description = String(req.body?.description || '').trim();
    if (!name || !description) {
      return res.status(400).json({ message: 'Name and description are required' });
    }
    const updated = await Item.findByIdAndUpdate(
      req.params.id,
      { name, description },
      { returnDocument: 'after' }
    );
    if (!updated) return res.status(404).json({ message: 'Item not found' });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ message: 'Error updating item' });
  }
});

app.delete('/items/:id', async (req, res) => {
  try {
    const deleted = await Item.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item deleted' });
  } catch (e) {
    res.status(400).json({ message: 'Error deleting item' });
  }
});

// ================= LAB 7 - BÀI 2: ĐĂNG KÝ / ĐĂNG NHẬP =================
app.post('/api/register', async (req, res) => {
  try {
    const username = String(req.body?.username || '').trim();
    const password = String(req.body?.password || '');
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }
    if (password.length < 4) {
      return res.status(400).json({ message: 'Password must have at least 4 characters' });
    }
    if (await User.findOne({ username })) {
      return res.status(409).json({ message: 'Username already exists' });
    }
    const hashed = await bcrypt.hash(password, 10);
    await new User({ username, password: hashed }).save();
    res.status(201).json({ message: 'User registered' });
  } catch (e) {
    res.status(400).json({ message: 'Error registering user: ' + e.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const username = String(req.body?.username || '').trim();
    const password = String(req.body?.password || '');
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: 'Cannot find user' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: 'Invalid username or password' });

    const token = jwt.sign({ username: user.username }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token });
  } catch (e) {
    res.status(500).json({ message: 'Login error' });
  }
});

app.get('/api/user', authenticateToken, async (req, res) => {
  try {
    const user = await User.findOne({ username: req.user.username }).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ username: user.username, id: user._id });
  } catch (e) {
    res.status(500).json({ message: 'Error fetching user' });
  }
});

// ================= LAB 9 - BÀI 3: CRUD FRIENDS =================
app.get('/friends', async (req, res) => {
  try {
    res.json(await Friend.find().sort({ _id: -1 }));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/friends', async (req, res) => {
  try {
    const name = String(req.body?.name || '').trim();
    if (!name) return res.status(400).json({ error: 'Name is required' });
    const created = await Friend.create({
      name,
      phone: String(req.body?.phone || '').trim(),
      email: String(req.body?.email || '').trim(),
      avatar: String(req.body?.avatar || '').trim(),
    });
    res.status(201).json(created);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.put('/friends/:id', async (req, res) => {
  try {
    const name = String(req.body?.name || '').trim();
    if (!name) return res.status(400).json({ error: 'Name is required' });
    const updated = await Friend.findByIdAndUpdate(
      req.params.id,
      {
        name,
        phone: String(req.body?.phone || '').trim(),
        email: String(req.body?.email || '').trim(),
        avatar: String(req.body?.avatar || '').trim(),
      },
      { returnDocument: 'after' }
    );
    if (!updated) return res.status(404).json({ error: 'Friend not found' });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.delete('/friends/:id', async (req, res) => {
  try {
    const deleted = await Friend.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Friend not found' });
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// ---------- Start ----------
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
