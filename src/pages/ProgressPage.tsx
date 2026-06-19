import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '../store';
import { modules } from '../data/modules';
import { motion } from 'framer-motion';
import {
  TrendingUp, Target, Zap, Trophy, CheckCircle, BookOpen,
  FlaskConical, CreditCard, Clock, BarChart3, Star
} from 'lucide-react';

export default function ProgressPage() {
  const { xp, level, streak, completedModules, completedTopics, completedLabs, averageScore, totalQuizzes, quizScores, achievements } = useSelector((s: RootState) => s.progress);
  const navigate = useNavigate();

  const totalTopics = modules.reduce((acc, m) => acc + m.topics.length, 0);
  const overallProgress = Math.round((completedTopics.length / totalTopics) * 100);
  const xpNextLevel = level * 1000;
  const xpInLevel = xp % 1000;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Progress</h1>
        <p className="text-slate-500 mt-1">Track your CCNA learning journey</p>
      </div>

      {/* Level card */}
      <div className="bg-gradient-to-br from-slate-900 to-cyan-950 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-48 h-48 bg-cyan-500/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10 flex items-center gap-6 flex-wrap">
          <div className="text-center">
            <div className="text-6xl font-black text-white">{level}</div>
            <div className="text-cyan-400 text-sm">Current Level</div>
          </div>
          <div className="flex-1 min-w-48">
            <div className="flex justify-between text-sm text-slate-300 mb-1">
              <span>{xpInLevel} XP</span>
              <span>{xpNextLevel} XP</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(xpInLevel / xpNextLevel) * 100}%` }}
                transition={{ duration: 1.5 }}
              />
            </div>
            <p className="text-slate-300 text-sm mt-2">
              {xpNextLevel - xpInLevel} XP to Level {level + 1}
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-3xl mb-1">🔥</div>
            <div className="text-2xl font-bold">{streak}</div>
            <div className="text-slate-400 text-xs">Day Streak</div>
          </div>
          <div className="flex flex-col items-center">
            <Zap size={24} className="text-cyan-400 mb-1" />
            <div className="text-2xl font-bold">{xp.toLocaleString()}</div>
            <div className="text-slate-400 text-xs">Total XP</div>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Modules Done', value: `${completedModules.length}/${modules.length}`, icon: BookOpen, color: 'from-blue-500 to-blue-600' },
          { label: 'Topics Learned', value: `${completedTopics.length}/${totalTopics}`, icon: Target, color: 'from-cyan-500 to-cyan-600' },
          { label: 'Labs Completed', value: completedLabs.length, icon: FlaskConical, color: 'from-purple-500 to-purple-600' },
          { label: 'Quizzes Taken', value: totalQuizzes, icon: Star, color: 'from-amber-500 to-orange-500' },
        ].map(s => (
          <motion.div
            key={s.label}
            whileHover={{ y: -2 }}
            className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5"
          >
            <div className={`w-10 h-10 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center mb-3`}>
              <s.icon size={18} className="text-white" />
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-slate-500 text-xs mt-0.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Overall progress */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingUp size={18} className="text-cyan-500" /> CCNA Course Progress
          </h2>
          <span className="text-2xl font-black text-cyan-500">{overallProgress}%</span>
        </div>
        <div className="h-4 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden mb-6">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${overallProgress}%` }}
            transition={{ duration: 1.5 }}
          />
        </div>

        {/* Per-module breakdown */}
        <div className="space-y-3">
          {modules.map(mod => {
            const done = mod.topics.filter(t => completedTopics.includes(t.id)).length;
            const pct = Math.round((done / mod.topics.length) * 100);
            return (
              <div
                key={mod.id}
                className="cursor-pointer"
                onClick={() => navigate(`/modules/${mod.id}`)}
              >
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600 dark:text-slate-300">Module {mod.number}: {mod.title}</span>
                  <span className={`font-medium ${pct === 100 ? 'text-green-500' : pct > 0 ? 'text-cyan-500' : 'text-slate-400'}`}>{pct}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${pct === 100 ? 'bg-green-400' : 'bg-gradient-to-r from-cyan-500 to-blue-500'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quiz performance */}
      {Object.keys(quizScores).length > 0 && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
          <h2 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <BarChart3 size={18} className="text-cyan-500" /> Quiz Performance
          </h2>
          <div className="flex items-center gap-8 mb-4">
            <div>
              <p className="text-3xl font-black text-slate-900 dark:text-white">{Math.round(averageScore)}%</p>
              <p className="text-xs text-slate-500">Average Score</p>
            </div>
            <div>
              <p className="text-3xl font-black text-slate-900 dark:text-white">{totalQuizzes}</p>
              <p className="text-xs text-slate-500">Quizzes Taken</p>
            </div>
            <div>
              <p className="text-3xl font-black text-slate-900 dark:text-white">{Math.max(...Object.values(quizScores), 0)}%</p>
              <p className="text-xs text-slate-500">Best Score</p>
            </div>
          </div>
          <div className="space-y-2">
            {Object.entries(quizScores).slice(-10).map(([id, score]) => (
              <div key={id}>
                <div className="flex justify-between text-xs mb-0.5">
                  <span className="text-slate-500 truncate">Quiz {id.split('-').slice(-1)}</span>
                  <span className={`font-medium ${score >= 70 ? 'text-green-500' : 'text-orange-500'}`}>{score}%</span>
                </div>
                <div className="h-1 bg-slate-100 dark:bg-slate-700 rounded-full">
                  <div className={`h-full rounded-full ${score >= 70 ? 'bg-green-400' : 'bg-orange-400'}`} style={{ width: `${score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
