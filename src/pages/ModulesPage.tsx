import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { modules } from '../data/modules';
import { motion } from 'framer-motion';
import {
  BookOpen, Clock, Zap, CheckCircle, Lock, Filter, Search,
  ArrowRight, ChevronDown
} from 'lucide-react';

export default function ModulesPage() {
  const navigate = useNavigate();
  const { completedModules, completedTopics } = useSelector((s: RootState) => s.progress);
  const [filter, setFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced' | 'expert'>('all');
  const [search, setSearch] = useState('');

  const filtered = modules.filter(m => {
    if (filter !== 'all' && m.difficulty !== filter) return false;
    if (search && !m.title.toLowerCase().includes(search.toLowerCase()) &&
        !m.description.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const difficultyColors = {
    beginner: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    intermediate: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    advanced: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    expert: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  };

  const gradients = [
    'from-blue-500 to-cyan-500',
    'from-purple-500 to-pink-500',
    'from-orange-500 to-red-500',
    'from-green-500 to-teal-500',
    'from-yellow-500 to-orange-500',
    'from-cyan-500 to-blue-600',
    'from-pink-500 to-rose-500',
    'from-indigo-500 to-purple-500',
    'from-teal-500 to-green-500',
    'from-red-500 to-orange-500',
    'from-blue-600 to-indigo-500',
    'from-emerald-500 to-cyan-500',
    'from-violet-500 to-purple-500',
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">CCNA 200-301 Course</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          {modules.length} modules covering all CCNA 200-301 v1.1 exam topics
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search modules..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(['all', 'beginner', 'intermediate', 'advanced', 'expert'] as const).map(d => (
            <button
              key={d}
              onClick={() => setFilter(d)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg capitalize transition-all ${
                filter === d
                  ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/30'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-cyan-500/50'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total Modules', value: modules.length },
          { label: 'Completed', value: completedModules.length },
          { label: 'In Progress', value: modules.length - completedModules.length },
        ].map(s => (
          <div key={s.label} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-center">
            <p className="text-xl font-bold text-cyan-500">{s.value}</p>
            <p className="text-xs text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Module Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((mod, i) => {
          const completed = completedModules.includes(mod.id);
          const moduleTopicsCompleted = mod.topics.filter(t => completedTopics.includes(t.id)).length;
          const progress = Math.round((moduleTopicsCompleted / mod.topics.length) * 100);

          return (
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -3 }}
              onClick={() => navigate(`/modules/${mod.id}`)}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/50 shadow-sm hover:shadow-lg hover:border-cyan-500/30 transition-all cursor-pointer overflow-hidden"
            >
              {/* Card header gradient */}
              <div className={`h-2 bg-gradient-to-r ${gradients[i % gradients.length]}`} />

              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center text-white font-bold shadow-lg`}>
                      {completed ? <CheckCircle size={18} /> : <span className="text-sm">{mod.number}</span>}
                    </div>
                    <div>
                      <p className="text-slate-400 text-xs">Module {mod.number}</p>
                      <h3 className="font-bold text-slate-900 dark:text-white">{mod.title}</h3>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${difficultyColors[mod.difficulty]}`}>
                    {mod.difficulty}
                  </span>
                </div>

                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-4 line-clamp-2">
                  {mod.description}
                </p>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>{moduleTopicsCompleted}/{mod.topics.length} topics</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${gradients[i % gradients.length]} rounded-full transition-all duration-500`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><BookOpen size={11} />{mod.topics.length}</span>
                    <span className="flex items-center gap-1"><Clock size={11} />{Math.floor(mod.estimatedTime / 60)}h {mod.estimatedTime % 60}m</span>
                    <span className="flex items-center gap-1"><Zap size={11} />{mod.xpReward}</span>
                  </div>
                  <ArrowRight size={14} className="text-cyan-500" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
