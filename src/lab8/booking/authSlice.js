import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = 'lab8_booking_users';
const SESSION_KEY = 'lab8_booking_session';

const readUsers = async () => JSON.parse((await AsyncStorage.getItem(USERS_KEY)) || '[]');

export const restoreSession = createAsyncThunk('auth/restore', async () => {
  const s = await AsyncStorage.getItem(SESSION_KEY);
  return s ? JSON.parse(s) : null;
});

export const registerUser = createAsyncThunk('auth/register', async ({ name, email, password }, { rejectWithValue }) => {
  const users = await readUsers();
  const e = email.trim().toLowerCase();
  if (users.some((u) => u.email === e)) return rejectWithValue('Email đã được đăng ký');
  const user = { name: name.trim(), email: e, password };
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
  const session = { name: user.name, email: user.email };
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
});

export const loginUser = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
  const users = await readUsers();
  const u = users.find((x) => x.email === email.trim().toLowerCase() && x.password === password);
  if (!u) return rejectWithValue('Sai email hoặc mật khẩu');
  const session = { name: u.name, email: u.email };
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
});

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  await AsyncStorage.removeItem(SESSION_KEY);
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, ready: false, loading: false, error: null },
  reducers: {
    clearError: (s) => {
      s.error = null;
    },
  },
  extraReducers: (b) => {
    b.addCase(restoreSession.fulfilled, (s, a) => {
      s.user = a.payload;
      s.ready = true;
    }).addCase(restoreSession.rejected, (s) => {
      s.ready = true;
    });
    [registerUser, loginUser].forEach((t) => {
      b.addCase(t.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
        .addCase(t.fulfilled, (s, a) => {
          s.loading = false;
          s.user = a.payload;
        })
        .addCase(t.rejected, (s, a) => {
          s.loading = false;
          s.error = a.payload || a.error.message;
        });
    });
    b.addCase(logoutUser.fulfilled, (s) => {
      s.user = null;
    });
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
