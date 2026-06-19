import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { motion } from 'framer-motion';
import { Trophy, Lock, CheckCircle, Star, Zap, Shield, BookOpen, FlaskConical, Target, TrendingUp } from 'lucide-react';

const achievements = [
  { id: 'first_login', title: 'First Steps', desc: 'Start your CCNA journey', icon: '🚀', xp: 50, condition: 'auto' },
  { id: 'first_topic', title: 'Knowledge Seeker', desc: 'Complete your first topic', icon: '📚', xp: 100, condition: '1 topic' },
  { id: 'first_quiz', title: 'Quiz Taker', desc: 'Complete your first quiz', icon: '✏️', xp: 100, condition: '1 quiz' },
  { id: 'first_lab', title: 'Lab Rat', desc: 'Complete your first lab', icon: '🔬', xp: 150, condition: '1 lab' },
  { id: 'perfect_quiz', title: 'Perfectionist', desc: 'Score 100% on a quiz', icon: '💯', xp: 300, condition: '100% quiz' },
  { id: 'module_complete', title: 'Module Master', desc: 'Complete an entire module', icon: '🏆', xp: 500, condition: '1 module done' },
  { id: '5_modules', title: 'Half Way There', desc: 'Complete 5 modules', icon: '🎯', xp: 800, condition: '5 modules' },
  { id: 'all_modules', title: 'CCNA Champion', desc: 'Complete all 13 modules', icon: '🎓', xp: 2000, condition: 'all modules' },
  { id: '10_labs', title: 'CLI Wizard', desc: 'Complete 10 labs', icon: '💻', xp: 500, condition: '10 labs' },
  { id: 'streak_7', title: 'Week Warrior', desc: 'Maintain a 7-day streak', icon: '🔥', xp: 350, condition: '7 day streak' },
  { id: 'streak_30', title: 'Month Master', desc: 'Maintain a 30-day streak', icon: '⚡', xp: 1500, condition: '30 day streak' },
  { id: 'level_10', title: 'Network Pro', desc: 'Reach Level 10', icon: '⭐', xp: 0, condition: 'Level 10' },
  { id: 'level_20', title: 'Network Expert', desc: 'Reach Level 20', icon: '🌟', xp: 0, condition: 'Level 20' },
  { id: '1000_xp', title: 'XP Hunter', desc: 'Earn 1000 XP', icon: '💎', xp: 0, condition: '1000 XP' },
  { id: '5000_xp', title: 'XP Legend', desc: 'Earn 5000 XP', icon: '👑', xp: 0, condition: '5000 XP' },
  { id: '50_flashcards', title: 'Card Shark', desc: 'Review 50 flashcards', icon: '🃏', xp: 200, condition: '50 flashcards' },
  { id: 'pass_exam', title: 'Exam Ready', desc: 'Pass a mock exam (≥70%)', icon: '📜', xp: 400, condition: 'Pass mock exam' },
  { id: 'ospf_master', title: 'OSPF Master', desc: 'Complete OSPF module', icon: '🌐', xp: 600, condition: 'Module 9 done' },
  { id: 'security_pro', title: 'Security Pro', desc: 'Complete Security module', icon: '🛡️', xp: 600, condition: 'Module 11 done' },
  { id: 'automation_guru', title: 'Automation Guru', desc: 'Complete Automation module', icon: '🤖', xp: 700, condition: 'Module 13 done' },
];

export default function AchievementsPage() {
  const { achievements: earned, xp, level, streak, completedModules, completedTopics, completedLabs, flashcardsReviewed, quizScores, totalQuizzes } = useSelector((s: RootState) => s.progress);

  const checkEarned = (id: string): boolean => {
    switch(id) {
      case 'first_login': return true;
      case 'first_topic': return completedTopics.length >= 1;
      case 'first_quiz': return totalQuizzes >= 1;
      case 'first_lab': return completedLabs.length >= 1;
      case 'perfect_quiz': return Object.values(quizScores).some(s => s === 100);
      case 'module_complete': return completedModules.length >= 1;
      case '5_modules': return completedModules.length >= 5;
      case 'all_modules': return completedModules.length >= 13;
      case '10_labs': return completedLabs.length >= 10;
      case 'streak_7': return streak >= 7;
      case 'streak_30': return streak >= 30;
      case 'level_10': return level >= 10;
      case 'level_20': return level >= 20;
      case '1000_xp': return xp >= 1000;
      case '5000_xp': return xp >= 5000;
      case '50_flashcards': return flashcardsReviewed.length >= 50;
      case 'pass_exam': return Object.values(quizScores).some(s => s >= 70);
      case 'ospf_master': return completedModules.includes('module-09');
      case 'security_pro': return completedModules.includes('module-11');
      case 'automation_guru': return completedModules.includes('module-13');
      default: return earned.includes(id);
    }
  };

  const earnedCount = achievements.filter(a => checkEarned(a.id)).length;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Achievements</h1>
          <p className="text-slate-500 mt-1">{earnedCount}/{achievements.length} unlocked</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-black text-amber-500">{earnedCount}</p>
          <p className="text-xs text-slate-500">Achievements</p>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-slate-600 dark:text-slate-300">Achievement Progress</span>
          <span className="text-amber-500 font-medium">{earnedCount}/{achievements.length}</span>
        </div>
        <div className="h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(earnedCount / achievements.length) * 100}%` }}
            transition={{ duration: 1.5 }}
          />
        </div>
      </div>

      {/* Achievements grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {achievements.map((ach, i) => {
          const isEarned = checkEarned(ach.id);
          return (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
              className={`rounded-2xl border p-4 text-center transition-all ${
                isEarned
                  ? 'bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/10 dark:to-orange-900/10 border-amber-300 dark:border-amber-700/50 shadow-sm'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 opacity-50'
              }`}
            >
              <div className="text-4xl mb-2 relative">
                {ach.icon}
                {isEarned && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle size={12} className="text-white" />
                  </div>
                )}
                {!isEarned && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-slate-400 rounded-full flex items-center justify-center">
                    <Lock size={12} className="text-white" />
                  </div>
                )}
              </div>
              <h3 className={`font-bold text-sm mb-1 ${isEarned ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>{ach.title}</h3>
              <p className={`text-xs ${isEarned ? 'text-slate-500' : 'text-slate-400'}`}>{ach.desc}</p>
              {ach.xp > 0 && (
                <div className="mt-2 flex items-center justify-center gap-1">
                  <Zap size={10} className={isEarned ? 'text-amber-500' : 'text-slate-400'} />
                  <span className={`text-xs font-medium ${isEarned ? 'text-amber-600 dark:text-amber-400' : 'text-slate-400'}`}>{ach.xp} XP</span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
