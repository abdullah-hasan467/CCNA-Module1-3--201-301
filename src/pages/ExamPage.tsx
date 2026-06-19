import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { getMockExamQuestions, allQuestions } from '../data/questions';
import { startQuiz, answerQuestion, goToQuestion, finishQuiz, enterReviewMode, tickTimer, resetQuiz, nextQuestion, prevQuestion } from '../store/slices/quizSlice';
import { recordQuizScore } from '../store/slices/progressSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Flag, CheckCircle, XCircle, ChevronLeft, ChevronRight, Trophy, Target, BarChart3 } from 'lucide-react';

export default function ExamPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentQuiz, currentIndex, answers, isActive, isFinished, reviewMode, score, timeRemaining } = useSelector((s: RootState) => s.quiz);
  const [started, setStarted] = useState(false);
  const [examType, setExamType] = useState<'full' | 'quick' | 'topic'>('full');

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isActive) timer = setInterval(() => dispatch(tickTimer()), 1000);
    return () => clearInterval(timer);
  }, [isActive, dispatch]);

  useEffect(() => {
    dispatch(resetQuiz());
    setStarted(false);
  }, []);

  const handleStart = () => {
    const counts = { full: 60, quick: 20, topic: 30 };
    const questions = getMockExamQuestions().slice(0, counts[examType]);
    dispatch(startQuiz({ questions, examMode: true }));
    setStarted(true);
  };

  const handleFinish = () => {
    dispatch(finishQuiz());
    dispatch(recordQuizScore({ quizId: `exam-${Date.now()}`, score: score }));
  };

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;
  const timePercent = (timeRemaining / (examType === 'full' ? 5400 : 3600)) * 100;

  if (!started) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">CCNA Exam Mode</h1>
          <p className="text-slate-500">Simulate the real CCNA 200-301 exam experience</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { type: 'full', label: 'Full Mock Exam', desc: '60 questions, 90 minutes, all topics', time: '90 min', icon: '🎓' },
            { type: 'quick', label: 'Quick Practice', desc: '20 questions, 30 minutes', time: '30 min', icon: '⚡' },
            { type: 'topic', label: 'Topic Focus', desc: '30 questions, mixed difficulty', time: '45 min', icon: '🎯' },
          ].map(e => (
            <motion.div
              key={e.type}
              whileHover={{ y: -2 }}
              onClick={() => setExamType(e.type as typeof examType)}
              className={`rounded-2xl border-2 p-5 cursor-pointer transition-all ${examType === e.type ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-900/10' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'}`}
            >
              <div className="text-3xl mb-3">{e.icon}</div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1">{e.label}</h3>
              <p className="text-slate-500 text-xs mb-2">{e.desc}</p>
              <span className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-full">{e.time}</span>
            </motion.div>
          ))}
        </div>

        <div className="bg-amber-50 dark:bg-amber-900/10 rounded-2xl border border-amber-200 dark:border-amber-800/30 p-5">
          <h3 className="font-bold text-amber-800 dark:text-amber-300 mb-3">Exam Rules</h3>
          <ul className="space-y-2 text-sm text-amber-700 dark:text-amber-200">
            <li>• Questions are randomly selected from 2000+ question bank</li>
            <li>• You can navigate between questions freely</li>
            <li>• Answers are locked once the exam is submitted</li>
            <li>• Passing score: 825/1000 (approximately 82.5% on CCNA)</li>
            <li>• Review explanations after completing the exam</li>
          </ul>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Total Questions', value: allQuestions.length + '+' },
            { label: 'Topic Coverage', value: '13 Modules' },
            { label: 'Passing Score', value: '82.5%' },
          ].map(s => (
            <div key={s.label} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 text-center">
              <p className="text-2xl font-bold text-cyan-500">{s.value}</p>
              <p className="text-xs text-slate-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <button
          onClick={handleStart}
          className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-2xl hover:opacity-90 transition-opacity shadow-xl shadow-cyan-500/20 text-lg"
        >
          Start Exam
        </button>
      </div>
    );
  }

  if (isFinished && !reviewMode) {
    const correct = currentQuiz.filter((q, i) => answers[i] === q.correctAnswer).length;
    const pass = score >= 70;
    const byTopic = currentQuiz.reduce((acc, q, i) => {
      const key = q.topic;
      if (!acc[key]) acc[key] = { correct: 0, total: 0 };
      acc[key].total++;
      if (answers[i] === q.correctAnswer) acc[key].correct++;
      return acc;
    }, {} as Record<string, { correct: number; total: number }>);

    return (
      <div className="max-w-3xl mx-auto space-y-5">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 text-center"
        >
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${pass ? 'bg-green-100 dark:bg-green-900/20' : 'bg-orange-100 dark:bg-orange-900/20'}`}>
            {pass ? <Trophy size={36} className="text-green-500" /> : <Target size={36} className="text-orange-500" />}
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{pass ? 'Exam Passed!' : 'Keep Studying!'}</h2>
          <p className="text-slate-500 mb-6">CCNA passing score is ~82.5%</p>

          <div className="text-7xl font-black mb-3" style={{ color: pass ? '#22c55e' : '#f97316' }}>{score}%</div>
          <p className="text-slate-500 mb-8">{correct}/{currentQuiz.length} questions correct</p>

          <div className="grid grid-cols-4 gap-3 mb-8">
            {[
              { label: 'Score', value: `${score}%`, color: pass ? 'text-green-500' : 'text-orange-500' },
              { label: 'Correct', value: correct, color: 'text-green-500' },
              { label: 'Wrong', value: currentQuiz.length - correct, color: 'text-red-500' },
              { label: 'Status', value: pass ? 'PASS' : 'FAIL', color: pass ? 'text-green-500' : 'text-red-500' },
            ].map(s => (
              <div key={s.label} className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3">
                <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <button onClick={() => dispatch(enterReviewMode())}
              className="flex-1 py-2.5 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700">
              Review Answers
            </button>
            <button onClick={() => { dispatch(resetQuiz()); setStarted(false); }}
              className="flex-1 py-2.5 bg-cyan-500 text-white rounded-xl text-sm font-medium hover:bg-cyan-400">
              New Exam
            </button>
          </div>
        </motion.div>

        {/* Topic breakdown */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5">
          <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <BarChart3 size={16} /> Performance by Topic
          </h3>
          <div className="space-y-3">
            {Object.entries(byTopic).map(([topic, data]) => {
              const pct = Math.round((data.correct / data.total) * 100);
              return (
                <div key={topic}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600 dark:text-slate-300">{topic}</span>
                    <span className={`font-medium ${pct >= 70 ? 'text-green-500' : 'text-orange-500'}`}>{pct}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${pct >= 70 ? 'bg-green-400' : 'bg-orange-400'}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Active exam
  const q = currentQuiz[currentIndex];
  if (!q) return null;
  const userAnswer = answers[currentIndex];
  const isAnswered = userAnswer !== undefined;

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-bold text-slate-900 dark:text-white">
            {reviewMode ? 'Review' : 'CCNA Mock Exam'} — Question {currentIndex + 1}/{currentQuiz.length}
          </p>
          <p className="text-xs text-slate-500 capitalize">{q.difficulty} · {q.topic}</p>
        </div>
        {isActive && (
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-mono font-bold ${timeRemaining < 300 ? 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}`}>
              <Clock size={13} />{formatTime(timeRemaining)}
            </div>
            <button onClick={handleFinish} className="px-4 py-1.5 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-400">
              Submit Exam
            </button>
          </div>
        )}
      </div>

      <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all ${timeRemaining < 300 ? 'bg-red-400' : 'bg-gradient-to-r from-cyan-500 to-blue-500'}`}
          style={{ width: `${timePercent}%` }} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6"
        >
          <p className="text-base font-medium text-slate-900 dark:text-white mb-6 leading-relaxed">{q.question}</p>
          <div className="space-y-2.5">
            {q.options.map((option, i) => {
              let btnStyle = 'border-slate-200 dark:border-slate-600 hover:border-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-900/10';
              if (reviewMode) {
                if (i === q.correctAnswer) btnStyle = 'border-green-400 bg-green-50 dark:bg-green-900/10';
                else if (i === userAnswer) btnStyle = 'border-red-400 bg-red-50 dark:bg-red-900/10';
              } else if (isAnswered && i === userAnswer) {
                btnStyle = 'border-cyan-400 bg-cyan-50 dark:bg-cyan-900/10';
              }

              return (
                <button
                  key={i}
                  onClick={() => !reviewMode && dispatch(answerQuestion({ index: currentIndex, answer: i }))}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${btnStyle} ${reviewMode ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                    reviewMode && i === q.correctAnswer ? 'bg-green-500 text-white' :
                    reviewMode && i === userAnswer ? 'bg-red-500 text-white' :
                    isAnswered && i === userAnswer ? 'bg-cyan-500 text-white' :
                    'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                  }`}>{String.fromCharCode(65 + i)}</div>
                  <span className="text-sm text-slate-800 dark:text-slate-200">{option}</span>
                </button>
              );
            })}
          </div>
          {reviewMode && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl border border-blue-200 dark:border-blue-800/30"
            >
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 mb-1">Explanation</p>
              <p className="text-sm text-slate-700 dark:text-slate-300">{q.explanation}</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between">
        <button onClick={() => dispatch(prevQuestion())} disabled={currentIndex === 0}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 disabled:opacity-40">
          <ChevronLeft size={15} /> Previous
        </button>
        <button onClick={() => dispatch(nextQuestion())} disabled={currentIndex === currentQuiz.length - 1}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm bg-cyan-500 text-white disabled:opacity-40 hover:bg-cyan-400">
          Next <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}
