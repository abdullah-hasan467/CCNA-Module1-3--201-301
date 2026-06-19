import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { toggleSidebar } from '../store/slices/uiSlice';
import {
  LayoutDashboard, BookOpen, FlaskConical, HelpCircle, CreditCard,
  TrendingUp, Trophy, Network, Cpu, Search, Bot, ChevronLeft,
  ChevronRight, Zap, Shield, GraduationCap, Layers, Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/modules', icon: BookOpen, label: 'Modules' },
  { to: '/labs', icon: FlaskConical, label: 'Labs' },
  { to: '/exam', icon: GraduationCap, label: 'Exam Mode' },
  { to: '/flashcards/module-01', icon: CreditCard, label: 'Flashcards' },
  { to: '/analyzer', icon: Activity, label: 'Packet Analyzer' },
  { to: '/topology', icon: Network, label: 'Topology Builder' },
  { to: '/assistant', icon: Bot, label: 'AI Assistant' },
  { to: '/progress', icon: TrendingUp, label: 'Progress' },
  { to: '/achievements', icon: Trophy, label: 'Achievements' },
  { to: '/search', icon: Search, label: 'Search' },
];

export default function Sidebar() {
  const { sidebarOpen, darkMode } = useSelector((s: RootState) => s.ui);
  const { xp, level, streak } = useSelector((s: RootState) => s.progress);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const xpToNextLevel = level * 1000;
  const xpProgress = ((xp % 1000) / 1000) * 100;

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(toggleSidebar())}
          />
        )}
      </AnimatePresence>

      <motion.aside
        className="fixed left-0 top-0 h-full z-40 flex flex-col bg-slate-900 dark:bg-slate-950 border-r border-slate-700/50 shadow-2xl"
        animate={{ width: sidebarOpen ? 256 : 64 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-slate-700/50 flex-shrink-0">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg">
            <Cpu size={16} className="text-white" />
          </div>
          <AnimatePresence>
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="overflow-hidden"
              >
                <p className="text-white font-bold text-sm leading-none whitespace-nowrap">CCNA Master</p>
                <p className="text-cyan-400 text-xs whitespace-nowrap">Academy</p>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="ml-auto text-slate-400 hover:text-white transition-colors hidden lg:flex"
          >
            {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>
        </div>

        {/* XP Bar */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="px-4 py-3 border-b border-slate-700/50"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-cyan-400 text-xs font-medium">Level {level}</span>
                <span className="text-slate-400 text-xs">{xp} XP</span>
              </div>
              <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${xpProgress}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-slate-500 text-xs">🔥 {streak} day streak</span>
                <span className="text-slate-500 text-xs">{xpToNextLevel - (xp % 1000)} to next</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Nav Items */}
        <nav className="flex-1 py-3 overflow-y-auto scrollbar-hide">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-sm transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-400 font-medium'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`
              }
            >
              <Icon size={18} className="flex-shrink-0" />
              <AnimatePresence>
                {sidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="whitespace-nowrap"
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
              {!sidebarOpen && (
                <div className="absolute left-14 bg-slate-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                  {label}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom status */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-4 border-t border-slate-700/50"
            >
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>CCNA 200-301 v1.1</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.aside>
    </>
  );
}
