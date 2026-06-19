import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { getModuleById } from '../data/modules';
import { completeModule } from '../store/slices/progressSlice';
import { motion } from 'framer-motion';
import {
  ArrowLeft, BookOpen, FlaskConical, HelpCircle, CreditCard,
  CheckCircle, Clock, Zap, Play, Lock, ChevronRight,
  Target, Award
} from 'lucide-react';

export default function ModuleDetail() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { completedTopics, completedModules } = useSelector((s: RootState) => s.progress);

  const mod = getModuleById(moduleId!);
  if (!mod) return <div className="text-center text-slate-500 py-16">Module not found</div>;

  const completedCount = mod.topics.filter(t => completedTopics.includes(t.id)).length;
  const progress = Math.round((completedCount / mod.topics.length) * 100);
  const isCompleted = completedModules.includes(mod.id);

  const difficultyColors: Record<string, string> = {
    beginner: 'text-emerald-500',
    intermediate: 'text-yellow-500',
    advanced: 'text-orange-500',
    expert: 'text-red-500',
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back + Header */}
      <div>
        <button
          onClick={() => navigate('/modules')}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:hover:text-white text-sm mb-4 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Modules
        </button>

        <div className="bg-gradient-to-br from-slate-900 to-cyan-950 rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <p className="text-cyan-400 text-sm font-medium mb-1">Module {mod.number}</p>
                <h1 className="text-2xl font-bold mb-2">{mod.title}</h1>
                <p className="text-slate-300 max-w-lg text-sm leading-relaxed">{mod.description}</p>
              </div>
              {isCompleted && (
                <div className="flex items-center gap-2 bg-green-500/20 border border-green-500/30 rounded-xl px-4 py-2">
                  <CheckCircle size={16} className="text-green-400" />
                  <span className="text-green-400 font-medium text-sm">Completed!</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-5">
              <div className="flex items-center gap-1.5 text-sm text-slate-300">
                <BookOpen size={14} /> {mod.topics.length} Topics
              </div>
              <div className="flex items-center gap-1.5 text-sm text-slate-300">
                <Clock size={14} /> {Math.floor(mod.estimatedTime / 60)}h {mod.estimatedTime % 60}m
              </div>
              <div className="flex items-center gap-1.5 text-sm text-slate-300">
                <Zap size={14} /> {mod.xpReward} XP
              </div>
              <div className={`text-sm font-medium capitalize ${difficultyColors[mod.difficulty]}`}>
                {mod.difficulty}
              </div>
            </div>

            {/* Progress */}
            <div className="mt-5">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>{completedCount}/{mod.topics.length} topics completed</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Quiz', icon: HelpCircle, to: `/quiz/${mod.id}`, color: 'from-blue-500 to-blue-600' },
          { label: 'Labs', icon: FlaskConical, to: '/labs', color: 'from-purple-500 to-purple-600' },
          { label: 'Flashcards', icon: CreditCard, to: `/flashcards/${mod.id}`, color: 'from-amber-500 to-orange-500' },
          { label: 'Exam Prep', icon: Target, to: '/exam', color: 'from-red-500 to-rose-600' },
        ].map(({ label, icon: Icon, to, color }) => (
          <button
            key={to}
            onClick={() => navigate(to)}
            className={`bg-gradient-to-br ${color} text-white rounded-xl p-3 flex flex-col items-center gap-1.5 shadow-lg hover:opacity-90 transition-opacity`}
          >
            <Icon size={18} />
            <span className="text-xs font-semibold">{label}</span>
          </button>
        ))}
      </div>

      {/* Topics List */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Topics</h2>
        <div className="space-y-2">
          {mod.topics.map((topic, i) => {
            const completed = completedTopics.includes(topic.id);
            return (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => navigate(`/modules/${mod.id}/topic/${topic.id}`)}
                className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all hover:shadow-sm ${
                  completed
                    ? 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-800/30'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700/50 hover:border-cyan-500/40'
                }`}
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  completed ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}>
                  {completed ? <CheckCircle size={14} /> : i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${completed ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-800 dark:text-slate-200'}`}>
                    {topic.title}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    {topic.hasSimulation && (
                      <span className="text-xs text-cyan-600 dark:text-cyan-400 flex items-center gap-1">
                        <Play size={9} />Simulation
                      </span>
                    )}
                    {topic.hasLab && (
                      <span className="text-xs text-purple-600 dark:text-purple-400 flex items-center gap-1">
                        <FlaskConical size={9} />Lab
                      </span>
                    )}
                    {topic.hasQuiz && (
                      <span className="text-xs text-blue-600 dark:text-blue-400 flex items-center gap-1">
                        <HelpCircle size={9} />Quiz
                      </span>
                    )}
                  </div>
                </div>
                <ChevronRight size={14} className="text-slate-400 flex-shrink-0" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
