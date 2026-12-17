import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async action (Redux Thunk): gọi API JSONPlaceholder
export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=20');
  if (!res.ok) throw new Error('Không tải được dữ liệu');
  return await res.json();
});

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {
    toggleTask: (state, action) => {
      const t = state.items.find((i) => i.id === action.payload);
      if (t) t.completed = !t.completed;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { toggleTask } = tasksSlice.actions;
export default tasksSlice.reducer;
