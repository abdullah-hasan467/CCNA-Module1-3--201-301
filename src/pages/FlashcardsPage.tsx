import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { reviewFlashcard } from '../store/slices/progressSlice';
import { getModuleFlashcards } from '../data/flashcards';
import { modules } from '../data/modules';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCcw, Check, X, BookOpen } from 'lucide-react';

export default function FlashcardsPage() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { flashcardsReviewed } = useSelector((s: RootState) => s.progress);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<Set<string>>(new Set());
  const [unknown, setUnknown] = useState<Set<string>>(new Set());
  const [finished, setFinished] = useState(false);

  const cards = moduleId ? getModuleFlashcards(moduleId) : [];
  const mod = modules.find(m => m.id === moduleId);
  const card = cards[currentIndex];

  const handleKnow = () => {
    if (card) {
      setKnown(prev => new Set([...prev, card.id]));
      dispatch(reviewFlashcard(card.id));
      next();
    }
  };

  const handleDontKnow = () => {
    if (card) {
      setUnknown(prev => new Set([...prev, card.id]));
      next();
    }
  };

  const next = () => {
    setFlipped(false);
    setTimeout(() => {
      if (currentIndex >= cards.length - 1) {
        setFinished(true);
      } else {
        setCurrentIndex(prev => prev + 1);
      }
    }, 200);
  };

  const reset = () => {
    setCurrentIndex(0);
    setFlipped(false);
    setKnown(new Set());
    setUnknown(new Set());
    setFinished(false);
  };

  if (cards.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <BookOpen size={48} className="text-slate-300 mx-auto mb-4" />
        <p className="text-slate-500">No flashcards available for this module yet.</p>
        <button onClick={() => navigate('/modules')} className="mt-4 text-cyan-500 hover:text-cyan-400 text-sm">
          Browse Modules
        </button>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 text-center"
        >
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Deck Complete!</h2>
          <p className="text-slate-500 mb-6">You've reviewed all {cards.length} flashcards</p>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-4">
              <p className="text-2xl font-bold text-green-500">{known.size}</p>
              <p className="text-xs text-slate-500">Know it</p>
            </div>
            <div className="bg-red-50 dark:bg-red-900/10 rounded-xl p-4">
              <p className="text-2xl font-bold text-red-500">{unknown.size}</p>
              <p className="text-xs text-slate-500">Need review</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={reset} className="flex-1 py-2.5 border border-slate-200 dark:border-slate-600 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700">
              Review Again
            </button>
            <button onClick={() => navigate(`/quiz/${moduleId}`)} className="flex-1 py-2.5 bg-cyan-500 text-white rounded-xl text-sm font-medium hover:bg-cyan-400">
              Take Quiz
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white text-sm">
          <ChevronLeft size={16} /> Back
        </button>
        <div className="text-center">
          <h1 className="font-bold text-slate-900 dark:text-white">{mod?.title} Flashcards</h1>
          <p className="text-xs text-slate-500">{currentIndex + 1} of {cards.length}</p>
        </div>
        <button onClick={reset} className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white">
          <RotateCcw size={15} />
        </button>
      </div>

      {/* Progress */}
      <div className="flex gap-1">
        {cards.map((c, i) => (
          <div key={c.id} className={`h-1.5 flex-1 rounded-full ${
            known.has(c.id) ? 'bg-green-400' :
            unknown.has(c.id) ? 'bg-red-400' :
            i === currentIndex ? 'bg-cyan-400' :
            'bg-slate-200 dark:bg-slate-700'
          }`} />
        ))}
      </div>

      {/* Flashcard */}
      <div className="relative h-72 cursor-pointer" style={{ perspective: '1000px' }} onClick={() => setFlipped(!flipped)}>
        <motion.div
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.5, type: 'spring', stiffness: 200, damping: 20 }}
        >
          {/* Front */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-slate-800 dark:to-slate-700 rounded-2xl border-2 border-cyan-200 dark:border-slate-600 p-6 flex flex-col items-center justify-center text-center"
            style={{ backfaceVisibility: 'hidden' }}>
            <div className="w-10 h-10 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center mb-4">
              <span className="text-cyan-600 dark:text-cyan-400 text-sm font-bold">Q</span>
            </div>
            <p className="text-slate-800 dark:text-slate-100 font-medium leading-relaxed">{card?.front}</p>
            <p className="text-slate-400 text-xs mt-4">Click to reveal answer</p>
          </div>

          {/* Back */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-slate-600 p-6 flex flex-col items-start justify-center overflow-auto"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
            <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center mb-4">
              <span className="text-green-400 text-sm font-bold">A</span>
            </div>
            <pre className="text-green-300 text-sm font-mono leading-relaxed whitespace-pre-wrap w-full">{card?.back}</pre>
          </div>
        </motion.div>
      </div>

      {/* Actions */}
      <AnimatePresence>
        {flipped && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex gap-3"
          >
            <button
              onClick={handleDontKnow}
              className="flex-1 py-3 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-400 text-white rounded-2xl font-semibold transition-colors"
            >
              <X size={18} /> Need Review
            </button>
            <button
              onClick={handleKnow}
              className="flex-1 py-3 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white rounded-2xl font-semibold transition-colors"
            >
              <Check size={18} /> Know It!
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nav */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => { setCurrentIndex(Math.max(0, currentIndex - 1)); setFlipped(false); }}
          disabled={currentIndex === 0}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 disabled:opacity-30 hover:border-cyan-500/50"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-4 text-sm text-slate-500">
          <span className="text-green-500 font-medium">{known.size} ✓</span>
          <span className="text-red-500 font-medium">{unknown.size} ✗</span>
        </div>
        <button
          onClick={() => { setCurrentIndex(Math.min(cards.length - 1, currentIndex + 1)); setFlipped(false); }}
          disabled={currentIndex === cards.length - 1}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 disabled:opacity-30 hover:border-cyan-500/50"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
