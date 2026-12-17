import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BOOKINGS_KEY = 'lab8_bookings';
const read = async () => JSON.parse((await AsyncStorage.getItem(BOOKINGS_KEY)) || '[]');
const write = (list) => AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(list));

export const loadBookings = createAsyncThunk('booking/load', async () => read());

export const addBooking = createAsyncThunk('booking/add', async (data) => {
  const list = await read();
  const item = { ...data, id: Date.now().toString(), status: 'confirmed', createdAt: new Date().toISOString() };
  await write([item, ...list]);
  return item;
});

export const cancelBooking = createAsyncThunk('booking/cancel', async (id) => {
  const list = (await read()).map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b));
  await write(list);
  return id;
});

export const updateBooking = createAsyncThunk('booking/update', async ({ id, checkIn, nights }) => {
  const list = await read();
  let updated;
  const next = list.map((b) => {
    if (b.id !== id) return b;
    updated = { ...b, checkIn, nights, total: b.price * nights };
    return updated;
  });
  await write(next);
  return updated;
});

const slice = createSlice({
  name: 'booking',
  initialState: { items: [] },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(loadBookings.fulfilled, (s, a) => {
      s.items = a.payload;
    })
      .addCase(addBooking.fulfilled, (s, a) => {
        s.items.unshift(a.payload);
      })
      .addCase(cancelBooking.fulfilled, (s, a) => {
        const x = s.items.find((i) => i.id === a.payload);
        if (x) x.status = 'cancelled';
      })
      .addCase(updateBooking.fulfilled, (s, a) => {
        if (!a.payload) return;
        const i = s.items.findIndex((x) => x.id === a.payload.id);
        if (i >= 0) s.items[i] = a.payload;
      });
  },
});

export default slice.reducer;
