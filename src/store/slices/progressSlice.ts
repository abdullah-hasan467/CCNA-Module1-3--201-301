import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UserProgress } from '../../types';

const defaultProgress: UserProgress = {
  userId: 'local',
  completedModules: [],
  completedTopics: [],
  completedLabs: [],
  quizScores: {},
  flashcardsReviewed: [],
  xp: 0,
  level: 1,
  streak: 1,
  lastActive: new Date().toISOString(),
  achievements: [],
  totalQuizzes: 0,
  averageScore: 0,
};

const loadProgress = (): UserProgress => {
  try {
    const saved = localStorage.getItem('ccna_progress');
    return saved ? JSON.parse(saved) : defaultProgress;
  } catch {
    return defaultProgress;
  }
};

const saveProgress = (state: UserProgress) => {
  try {
    localStorage.setItem('ccna_progress', JSON.stringify(state));
  } catch {}
};

const progressSlice = createSlice({
  name: 'progress',
  initialState: loadProgress(),
  reducers: {
    completeModule(state, action: PayloadAction<string>) {
      if (!state.completedModules.includes(action.payload)) {
        state.completedModules.push(action.payload);
        state.xp += 500;
      }
      saveProgress(state);
    },
    completeTopic(state, action: PayloadAction<string>) {
      if (!state.completedTopics.includes(action.payload)) {
        state.completedTopics.push(action.payload);
        state.xp += 50;
      }
      saveProgress(state);
    },
    completeLab(state, action: PayloadAction<string>) {
      if (!state.completedLabs.includes(action.payload)) {
        state.completedLabs.push(action.payload);
        state.xp += 150;
      }
      saveProgress(state);
    },
    recordQuizScore(state, action: PayloadAction<{ quizId: string; score: number }>) {
      state.quizScores[action.payload.quizId] = action.payload.score;
      state.totalQuizzes += 1;
      const scores = Object.values(state.quizScores);
      state.averageScore = scores.reduce((a, b) => a + b, 0) / scores.length;
      state.xp += Math.floor(action.payload.score * 2);
      state.level = Math.floor(state.xp / 1000) + 1;
      saveProgress(state);
    },
    reviewFlashcard(state, action: PayloadAction<string>) {
      if (!state.flashcardsReviewed.includes(action.payload)) {
        state.flashcardsReviewed.push(action.payload);
        state.xp += 10;
      }
      saveProgress(state);
    },
    unlockAchievement(state, action: PayloadAction<string>) {
      if (!state.achievements.includes(action.payload)) {
        state.achievements.push(action.payload);
        state.xp += 200;
      }
      saveProgress(state);
    },
    addXP(state, action: PayloadAction<number>) {
      state.xp += action.payload;
      state.level = Math.floor(state.xp / 1000) + 1;
      saveProgress(state);
    },
    resetProgress() {
      localStorage.removeItem('ccna_progress');
      return defaultProgress;
    },
  },
});

export const {
  completeModule, completeTopic, completeLab, recordQuizScore,
  reviewFlashcard, unlockAchievement, addXP, resetProgress,
} = progressSlice.actions;

export default progressSlice.reducer;
