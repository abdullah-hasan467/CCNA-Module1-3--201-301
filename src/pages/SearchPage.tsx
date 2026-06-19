import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { modules } from '../data/modules';
import { allQuestions } from '../data/questions';
import { flashcards } from '../data/flashcards';
import { topicContent } from '../data/topicContent';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, BookOpen, HelpCircle, CreditCard, ArrowRight } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

export default function SearchPage() {
  const { searchQuery } = useSelector((s: RootState) => s.ui);
  const [query, setQuery] = useState(searchQuery || '');
  const navigate = useNavigate();

  const q = query.toLowerCase().trim();

  const topicResults = q ? modules.flatMap(mod =>
    mod.topics.filter(t => t.title.toLowerCase().includes(q)).map(t => ({ ...t, mod }))
  ).slice(0, 10) : [];

  const questionResults = q ? allQuestions.filter(
    qst => qst.question.toLowerCase().includes(q) || qst.topic.toLowerCase().includes(q)
  ).slice(0, 8) : [];

  const flashcardResults = q ? flashcards.filter(
    f => f.front.toLowerCase().includes(q) || f.back.toLowerCase().includes(q)
  ).slice(0, 8) : [];

  const contentKeys = q ? Object.entries(topicContent).filter(([, c]) =>
    c.title.toLowerCase().includes(q) || c.intro.toLowerCase().includes(q) ||
    c.sections.some(s => s.heading.toLowerCase().includes(q) || s.body.toLowerCase().includes(q))
  ).map(([k]) => k).slice(0, 5) : [];

  const total = topicResults.length + questionResults.length + flashcardResults.length + contentKeys.length;

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Search</h1>

      {/* Search input */}
      <div className="relative">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search topics, protocols, commands, questions..."
          autoFocus
          className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-sm"
        />
      </div>

      {q && (
        <p className="text-slate-500 text-sm">{total} result{total !== 1 ? 's' : ''} for "{query}"</p>
      )}

      <AnimatePresence>
        {/* Topics */}
        {topicResults.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
              <BookOpen size={14} /> Topics ({topicResults.length})
            </h2>
            <div className="space-y-2">
              {topicResults.map(({ id, title, mod }) => (
                <div
                  key={id}
                  onClick={() => navigate(`/modules/${mod.id}/topic/${id}`)}
                  className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-3 flex items-center justify-between cursor-pointer hover:border-cyan-500/50 transition-all"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{title}</p>
                    <p className="text-xs text-slate-400">Module {mod.number}: {mod.title}</p>
                  </div>
                  <ArrowRight size={14} className="text-cyan-500" />
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Questions */}
        {questionResults.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
              <HelpCircle size={14} /> Practice Questions ({questionResults.length})
            </h2>
            <div className="space-y-2">
              {questionResults.map(q => (
                <div
                  key={q.id}
                  onClick={() => navigate(`/quiz/${q.moduleId}`)}
                  className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-3 cursor-pointer hover:border-blue-500/50 transition-all"
                >
                  <p className="text-sm text-slate-800 dark:text-slate-200 mb-1 line-clamp-2">{q.question}</p>
                  <div className="flex gap-2 text-xs">
                    <span className="text-slate-400">{q.topic}</span>
                    <span className={`capitalize px-1.5 rounded ${
                      q.difficulty === 'beginner' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' :
                      q.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400' :
                      'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400'
                    }`}>{q.difficulty}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Flashcards */}
        {flashcardResults.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
              <CreditCard size={14} /> Flashcards ({flashcardResults.length})
            </h2>
            <div className="space-y-2">
              {flashcardResults.map(f => (
                <div
                  key={f.id}
                  onClick={() => navigate(`/flashcards/${f.moduleId}`)}
                  className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-3 cursor-pointer hover:border-amber-500/50 transition-all"
                >
                  <p className="text-sm text-slate-800 dark:text-slate-200 line-clamp-2">{f.front}</p>
                  <p className="text-xs text-slate-400 mt-1">{f.topic}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {q && total === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Search size={48} className="text-slate-200 dark:text-slate-700 mx-auto mb-4" />
            <p className="text-slate-500">No results found for "{query}"</p>
            <p className="text-slate-400 text-sm mt-1">Try different keywords or browse the modules</p>
          </motion.div>
        )}

        {!q && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8">
            <p className="text-slate-400 text-sm">Type to search across all topics, questions, and flashcards</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
