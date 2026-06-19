import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  darkMode: boolean;
  sidebarOpen: boolean;
  currentModule: string | null;
  currentTopic: string | null;
  searchQuery: string;
  notifications: Notification[];
}

interface Notification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
}

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    darkMode: localStorage.getItem('darkMode') !== 'false',
    sidebarOpen: true,
    currentModule: null,
    currentTopic: null,
    searchQuery: '',
    notifications: [],
  } as UIState,
  reducers: {
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
      localStorage.setItem('darkMode', String(state.darkMode));
    },
    setDarkMode(state, action: PayloadAction<boolean>) {
      state.darkMode = action.payload;
      localStorage.setItem('darkMode', String(state.darkMode));
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setCurrentModule(state, action: PayloadAction<string | null>) {
      state.currentModule = action.payload;
    },
    setCurrentTopic(state, action: PayloadAction<string | null>) {
      state.currentTopic = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    addNotification(state, action: PayloadAction<Omit<Notification, 'id'>>) {
      state.notifications.push({ ...action.payload, id: Date.now().toString() });
    },
    removeNotification(state, action: PayloadAction<string>) {
      state.notifications = state.notifications.filter(n => n.id !== action.payload);
    },
  },
});

export const {
  toggleDarkMode, setDarkMode, toggleSidebar, setCurrentModule,
  setCurrentTopic, setSearchQuery, addNotification, removeNotification,
} = uiSlice.actions;

export default uiSlice.reducer;
