import { configureStore } from '@reduxjs/toolkit';
import progressReducer from './slices/progressSlice';
import uiReducer from './slices/uiSlice';
import quizReducer from './slices/quizSlice';
import labReducer from './slices/labSlice';

export const store = configureStore({
  reducer: {
    progress: progressReducer,
    ui: uiReducer,
    quiz: quizReducer,
    lab: labReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
