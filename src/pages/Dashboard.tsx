import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { modules } from '../data/modules';
import { motion } from 'framer-motion';
import {
  BookOpen, FlaskConical, Trophy, Zap, TrendingUp,
  Clock, Target, Star, ArrowRight, CheckCircle,
  Network, Shield, Wifi, Code, GraduationCap, Play
} from 'lucide-react';

const StatCard = ({ label, value, icon: Icon, color }: {
  label: string; value: string | number; icon: React.ElementType; color: string;
}) => (
  <motion.div
    whileHover={{ y: -2 }}
    className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50 shadow-sm"
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
      </div>
      <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}>
        <Icon size={22} className="text-white" />
      </div>
    </div>
  </motion.div>
);

const ModuleCard = ({ mod, completed, inProgress }: {
  mod: typeof modules[0]; completed: boolean; inProgress: boolean;
}) => {
  const navigate = useNavigate();
  const difficultyColors = {
    beginner: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    intermediate: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    advanced: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    expert: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  };

  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      onClick={() => navigate(`/modules/${mod.id}`)}
      className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50 shadow-sm cursor-pointer hover:shadow-md hover:border-cyan-500/30 transition-all"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm
            ${completed ? 'bg-gradient-to-br from-green-500 to-emerald-600' : inProgress ? 'bg-gradient-to-br from-cyan-500 to-blue-600' : 'bg-gradient-to-br from-slate-400 to-slate-500'}`}>
            {completed ? <CheckCircle size={16} /> : mod.number}
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400 text-xs">Module {mod.number}</p>
            <h3 className="font-semibold text-slate-900 dark:text-white text-sm">{mod.title}</h3>
          </div>
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${difficultyColors[mod.difficulty]}`}>
          {mod.difficulty}
        </span>
      </div>
      <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-3 line-clamp-2">
        {mod.description}
      </p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="flex items-center gap-1"><BookOpen size={11} />{mod.topics.length} topics</span>
          <span className="flex items-center gap-1"><Clock size={11} />{Math.floor(mod.estimatedTime / 60)}h</span>
          <span className="flex items-center gap-1"><Zap size={11} />{mod.xpReward} XP</span>
        </div>
        <ArrowRight size={14} className="text-cyan-500" />
      </div>
    </motion.div>
  );
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { completedModules, completedTopics, completedLabs, xp, level, streak, averageScore, totalQuizzes } = useSelector((s: RootState) => s.progress);

  const totalTopics = modules.reduce((acc, m) => acc + m.topics.length, 0);
  const progressPercent = Math.round((completedTopics.length / totalTopics) * 100);
  const xpNextLevel = level * 1000;
  const xpProgress = ((xp % 1000) / xpNextLevel) * 100;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-cyan-950 to-blue-950 p-8 text-white"
      >
        {/* Animated background nodes */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-cyan-400/30"
              style={{ left: `${(i * 8) + 5}%`, top: `${(i % 4) * 25 + 15}%` }}
              animate={{ opacity: [0.3, 0.8, 0.3], scale: [1, 1.5, 1] }}
              transition={{ duration: 2 + i * 0.3, repeat: Infinity }}
            />
          ))}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`line-${i}`}
              className="absolute h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent"
              style={{ top: `${i * 13 + 5}%`, left: 0, right: 0 }}
              animate={{ opacity: [0, 0.4, 0] }}
              transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
            />
          ))}
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center">
                <Network size={16} />
              </div>
              <span className="text-cyan-400 text-sm font-medium">CCNA Master Academy</span>
            </div>
            <h1 className="text-3xl font-bold mb-2">Welcome Back, Network Engineer!</h1>
            <p className="text-slate-300 max-w-xl">
              Master CCNA 200-301 v1.1 with interactive labs, 3D simulations, and comprehensive practice exams.
              You've completed <span className="text-cyan-400 font-semibold">{completedTopics.length}/{totalTopics}</span> topics.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/modules')}
                className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
              >
                <Play size={15} /> Continue Learning
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/exam')}
                className="flex items-center gap-2 border border-white/20 hover:border-white/40 text-white px-5 py-2.5 rounded-xl text-sm transition-colors"
              >
                <GraduationCap size={15} /> Take Exam
              </motion.button>
            </div>
          </div>

          {/* Level & XP */}
          <div className="bg-white/10 backdrop-blur rounded-2xl p-5 min-w-48">
            <div className="text-center mb-3">
              <div className="text-5xl font-black text-white">{level}</div>
              <div className="text-cyan-400 text-sm font-medium">Level</div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-300">
                <span>{xp % 1000} XP</span>
                <span>{xpNextLevel} XP</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${xpProgress}%` }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                />
              </div>
              <p className="text-xs text-slate-300 mt-2 text-center">🔥 {streak} Day Streak</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Modules Complete" value={`${completedModules.length}/${modules.length}`} icon={BookOpen} color="bg-gradient-to-br from-blue-500 to-blue-600" />
        <StatCard label="Topics Learned" value={`${completedTopics.length}/${totalTopics}`} icon={Target} color="bg-gradient-to-br from-cyan-500 to-cyan-600" />
        <StatCard label="Labs Completed" value={completedLabs.length} icon={FlaskConical} color="bg-gradient-to-br from-purple-500 to-purple-600" />
        <StatCard label="Avg Quiz Score" value={`${Math.round(averageScore)}%`} icon={Star} color="bg-gradient-to-br from-amber-500 to-orange-500" />
      </div>

      {/* Progress Bar */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="font-semibold text-slate-900 dark:text-white">Overall CCNA Progress</h2>
            <p className="text-slate-500 text-sm">{completedTopics.length} of {totalTopics} topics completed</p>
          </div>
          <span className="text-2xl font-bold text-cyan-500">{progressPercent}%</span>
        </div>
        <div className="h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full relative"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          >
            <div className="absolute right-0 top-0 bottom-0 w-4 bg-white/30 rounded-full animate-pulse" />
          </motion.div>
        </div>
      </div>

      {/* Modules Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Course Modules</h2>
          <button onClick={() => navigate('/modules')} className="text-cyan-500 hover:text-cyan-400 text-sm flex items-center gap-1">
            View All <ArrowRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {modules.slice(0, 6).map((mod, i) => (
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <ModuleCard
                mod={mod}
                completed={completedModules.includes(mod.id)}
                inProgress={completedTopics.some(t => t.startsWith(mod.id.split('-')[1]))}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Practice Quiz', icon: Target, color: 'from-blue-500 to-blue-600', to: '/quiz/module-01' },
          { label: 'Virtual Labs', icon: FlaskConical, color: 'from-purple-500 to-purple-600', to: '/labs' },
          { label: 'Flashcards', icon: BookOpen, color: 'from-amber-500 to-orange-500', to: '/flashcards/module-01' },
          { label: 'AI Assistant', icon: Network, color: 'from-green-500 to-emerald-600', to: '/assistant' },
        ].map(({ label, icon: Icon, color, to }) => (
          <motion.button
            key={to}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(to)}
            className={`bg-gradient-to-br ${color} text-white rounded-2xl p-5 flex flex-col items-center gap-2 shadow-lg`}
          >
            <Icon size={22} />
            <span className="text-sm font-semibold">{label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
