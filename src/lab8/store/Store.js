import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from '../TasksSlice';
import authReducer from '../booking/authSlice';
import bookingReducer from '../booking/bookingSlice';

// configureStore đã tích hợp sẵn redux-thunk trong middleware mặc định
const store = configureStore({
  reducer: {
    tasks: tasksReducer,     // Bài 1
    auth: authReducer,       // Bài 4
    booking: bookingReducer, // Bài 4
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});

export default store;
