import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Question } from '../../types';

interface QuizState {
  currentQuiz: Question[];
  currentIndex: number;
  answers: Record<number, number>;
  timeRemaining: number;
  isActive: boolean;
  isFinished: boolean;
  reviewMode: boolean;
  score: number;
  examMode: boolean;
}

const quizSlice = createSlice({
  name: 'quiz',
  initialState: {
    currentQuiz: [],
    currentIndex: 0,
    answers: {},
    timeRemaining: 3600,
    isActive: false,
    isFinished: false,
    reviewMode: false,
    score: 0,
    examMode: false,
  } as QuizState,
  reducers: {
    startQuiz(state, action: PayloadAction<{ questions: Question[]; examMode?: boolean }>) {
      state.currentQuiz = action.payload.questions;
      state.currentIndex = 0;
      state.answers = {};
      state.isActive = true;
      state.isFinished = false;
      state.reviewMode = false;
      state.score = 0;
      state.examMode = action.payload.examMode ?? false;
      state.timeRemaining = action.payload.examMode ? 5400 : 3600;
    },
    answerQuestion(state, action: PayloadAction<{ index: number; answer: number }>) {
      state.answers[action.payload.index] = action.payload.answer;
    },
    nextQuestion(state) {
      if (state.currentIndex < state.currentQuiz.length - 1) {
        state.currentIndex += 1;
      }
    },
    prevQuestion(state) {
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
      }
    },
    goToQuestion(state, action: PayloadAction<number>) {
      state.currentIndex = action.payload;
    },
    finishQuiz(state) {
      const correct = state.currentQuiz.filter(
        (q, i) => state.answers[i] === q.correctAnswer
      ).length;
      state.score = Math.round((correct / state.currentQuiz.length) * 100);
      state.isFinished = true;
      state.isActive = false;
    },
    enterReviewMode(state) {
      state.reviewMode = true;
      state.currentIndex = 0;
    },
    tickTimer(state) {
      if (state.timeRemaining > 0) {
        state.timeRemaining -= 1;
      } else {
        state.isFinished = true;
        state.isActive = false;
      }
    },
    resetQuiz(state) {
      state.currentQuiz = [];
      state.currentIndex = 0;
      state.answers = {};
      state.isActive = false;
      state.isFinished = false;
      state.reviewMode = false;
      state.score = 0;
    },
  },
});

export const {
  startQuiz, answerQuestion, nextQuestion, prevQuestion,
  goToQuestion, finishQuiz, enterReviewMode, tickTimer, resetQuiz,
} = quizSlice.actions;

export default quizSlice.reducer;
