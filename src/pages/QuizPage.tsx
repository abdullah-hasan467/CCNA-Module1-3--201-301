import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { startQuiz, answerQuestion, nextQuestion, prevQuestion, finishQuiz, enterReviewMode, tickTimer, resetQuiz, goToQuestion } from '../store/slices/quizSlice';
import { recordQuizScore } from '../store/slices/progressSlice';
import { getModuleQuestions, getRandomQuestions } from '../data/questions';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft, ChevronRight, Flag, CheckCircle, XCircle,
  Clock, Trophy, RotateCcw, BookOpen, AlertCircle, Filter
} from 'lucide-react';

export default function QuizPage() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentQuiz, currentIndex, answers, isActive, isFinished, reviewMode, score, timeRemaining } = useSelector((s: RootState) => s.quiz);
  const [difficulty, setDifficulty] = useState<string>('all');
  const [questionCount, setQuestionCount] = useState(20);
  const [configured, setConfigured] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isActive) {
      timer = setInterval(() => dispatch(tickTimer()), 1000);
    }
    return () => clearInterval(timer);
  }, [isActive, dispatch]);

  useEffect(() => {
    dispatch(resetQuiz());
  }, []);

  const handleStart = () => {
    const allQ = moduleId ? getModuleQuestions(moduleId) : getRandomQuestions(questionCount);
    const filtered = difficulty !== 'all' ? allQ.filter(q => q.difficulty === difficulty) : allQ;
    const shuffled = [...filtered].sort(() => Math.random() - 0.5).slice(0, questionCount);
    dispatch(startQuiz({ questions: shuffled }));
    setConfigured(true);
  };

  const handleFinish = () => {
    dispatch(finishQuiz());
    if (moduleId) dispatch(recordQuizScore({ quizId: `${moduleId}-${Date.now()}`, score: score }));
  };

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  // Config screen
  if (!configured || (!isActive && !isFinished)) {
    return (
      <div className="max-w-2xl mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:hover:text-white text-sm mb-6">
          <ChevronLeft size={16} /> Back
        </button>

        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <BookOpen size={28} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              {moduleId ? 'Module Quiz' : 'Practice Quiz'}
            </h1>
            <p className="text-slate-500">Configure your quiz session</p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">Difficulty</label>
              <div className="grid grid-cols-5 gap-2">
                {['all', 'beginner', 'intermediate', 'advanced', 'expert'].map(d => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`py-2 px-1 rounded-xl text-xs font-medium capitalize transition-all ${
                      difficulty === d ? 'bg-cyan-500 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
                Number of Questions: <span className="text-cyan-500">{questionCount}</span>
              </label>
              <input
                type="range" min="5" max="50" step="5" value={questionCount}
                onChange={e => setQuestionCount(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>5</span><span>25</span><span>50</span>
              </div>
            </div>

            <button
              onClick={handleStart}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/30 text-sm"
            >
              Start Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Results screen
  if (isFinished && !reviewMode) {
    const correct = currentQuiz.filter((q, i) => answers[i] === q.correctAnswer).length;
    const pass = score >= 70;

    return (
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 text-center"
        >
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${pass ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'}`}>
            {pass ? <Trophy size={36} className="text-green-500" /> : <XCircle size={36} className="text-red-500" />}
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{pass ? 'Excellent!' : 'Keep Practicing!'}</h2>
          <p className="text-slate-500 mb-6">{pass ? 'You passed the quiz!' : 'Review the material and try again'}</p>

          <div className="text-6xl font-black mb-2" style={{ color: pass ? '#22c55e' : '#ef4444' }}>{score}%</div>
          <p className="text-slate-500 mb-8">{correct} of {currentQuiz.length} correct</p>

          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Correct', value: correct, color: 'text-green-500' },
              { label: 'Incorrect', value: currentQuiz.length - correct, color: 'text-red-500' },
              { label: 'Score', value: `${score}%`, color: pass ? 'text-green-500' : 'text-red-500' },
            ].map(s => (
              <div key={s.label} className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3">
                <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <button onClick={() => dispatch(enterReviewMode())}
              className="flex-1 py-2.5 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-medium transition-colors">
              Review Answers
            </button>
            <button onClick={() => { dispatch(resetQuiz()); setConfigured(false); }}
              className="flex-1 py-2.5 bg-cyan-500 text-white rounded-xl hover:bg-cyan-400 text-sm font-medium transition-colors">
              Try Again
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Quiz/Review mode
  const q = currentQuiz[currentIndex];
  if (!q) return null;

  const userAnswer = answers[currentIndex];
  const isAnswered = userAnswer !== undefined;
  const isCorrect = userAnswer === q.correctAnswer;

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => { dispatch(resetQuiz()); setConfigured(false); }} className="text-slate-500 hover:text-slate-900 dark:hover:text-white">
            <ChevronLeft size={20} />
          </button>
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              {reviewMode ? 'Review Mode' : 'Quiz'} — Question {currentIndex + 1}/{currentQuiz.length}
            </p>
            <p className="text-xs text-slate-500 capitalize">{q.difficulty} · {q.topic}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isActive && (
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-mono ${timeRemaining < 60 ? 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}`}>
              <Clock size={13} />{formatTime(timeRemaining)}
            </div>
          )}
          {isActive && (
            <button onClick={handleFinish} className="px-3 py-1.5 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-400 transition-colors">
              Finish
            </button>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / currentQuiz.length) * 100}%` }} />
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
        >
          <p className="text-lg font-medium text-slate-900 dark:text-white mb-6 leading-relaxed">{q.question}</p>

          <div className="space-y-2.5">
            {q.options.map((option, i) => {
              let style = 'border-slate-200 dark:border-slate-600 hover:border-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-900/10';
              if (isAnswered || reviewMode) {
                if (i === q.correctAnswer) style = 'border-green-400 bg-green-50 dark:bg-green-900/10';
                else if (i === userAnswer && !isCorrect) style = 'border-red-400 bg-red-50 dark:bg-red-900/10';
                else style = 'border-slate-200 dark:border-slate-600 opacity-50';
              } else if (userAnswer === i) {
                style = 'border-cyan-400 bg-cyan-50 dark:bg-cyan-900/10';
              }

              return (
                <button
                  key={i}
                  onClick={() => !isAnswered && !reviewMode && dispatch(answerQuestion({ index: currentIndex, answer: i }))}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${style} ${isAnswered || reviewMode ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                    isAnswered || reviewMode
                      ? i === q.correctAnswer ? 'bg-green-500 text-white'
                        : i === userAnswer ? 'bg-red-500 text-white'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-500'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                  }`}>
                    {(isAnswered || reviewMode) && i === q.correctAnswer ? <CheckCircle size={14} /> :
                     (isAnswered || reviewMode) && i === userAnswer && !isCorrect ? <XCircle size={14} /> :
                     String.fromCharCode(65 + i)}
                  </div>
                  <span className="text-sm text-slate-800 dark:text-slate-200">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {(isAnswered || reviewMode) && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className={`mt-4 p-4 rounded-xl ${isCorrect || reviewMode ? 'bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800/30' : 'bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800/30'}`}
            >
              <p className={`text-xs font-semibold mb-1 ${isCorrect || reviewMode ? 'text-green-700 dark:text-green-400' : 'text-blue-700 dark:text-blue-400'}`}>
                {reviewMode ? 'Explanation' : isCorrect ? '✓ Correct!' : '✗ Incorrect — Learn this!'}
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300">{q.explanation}</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => dispatch(prevQuestion())}
          disabled={currentIndex === 0}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:border-cyan-500/50"
        >
          <ChevronLeft size={15} /> Prev
        </button>

        {/* Question navigator dots */}
        <div className="flex gap-1 overflow-x-auto max-w-xs">
          {currentQuiz.map((_, i) => (
            <button
              key={i}
              onClick={() => dispatch(goToQuestion(i))}
              className={`w-2 h-2 rounded-full flex-shrink-0 transition-all ${
                i === currentIndex ? 'bg-cyan-500 w-4' :
                answers[i] !== undefined ? (answers[i] === currentQuiz[i].correctAnswer ? 'bg-green-400' : 'bg-red-400') :
                'bg-slate-200 dark:bg-slate-600'
              }`}
            />
          ))}
        </div>

        {currentIndex === currentQuiz.length - 1 && !reviewMode ? (
          <button
            onClick={handleFinish}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm bg-green-500 text-white hover:bg-green-400 font-medium"
          >
            <Flag size={14} /> Finish
          </button>
        ) : (
          <button
            onClick={() => dispatch(nextQuestion())}
            disabled={currentIndex === currentQuiz.length - 1}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm bg-cyan-500 text-white disabled:opacity-40 hover:bg-cyan-400"
          >
            Next <ChevronRight size={15} />
          </button>
        )}
      </div>
    </div>
  );
}
