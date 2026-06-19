import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '../store';
import { toggleDarkMode, toggleSidebar, setSearchQuery } from '../store/slices/uiSlice';
import { Sun, Moon, Menu, Search, Bell, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  const { darkMode } = useSelector((s: RootState) => s.ui);
  const { xp, level } = useSelector((s: RootState) => s.progress);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchVal, setSearchVal] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      dispatch(setSearchQuery(searchVal));
      navigate(`/search?q=${encodeURIComponent(searchVal)}`);
    }
  };

  return (
    <header className="sticky top-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700/50 px-4 py-3 flex items-center gap-3">
      <button
        onClick={() => dispatch(toggleSidebar())}
        className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors lg:hidden"
      >
        <Menu size={20} />
      </button>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex-1 max-w-lg">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchVal}
            onChange={e => setSearchVal(e.target.value)}
            placeholder="Search topics, protocols, commands..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all"
          />
        </div>
      </form>

      <div className="flex items-center gap-2 ml-auto">
        {/* XP Badge */}
        <motion.div
          className="hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full px-3 py-1"
          whileHover={{ scale: 1.02 }}
        >
          <Zap size={13} className="text-cyan-500" />
          <span className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">Lv.{level}</span>
          <span className="text-xs text-slate-500">{xp.toLocaleString()} XP</span>
        </motion.div>

        {/* Dark mode toggle */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => dispatch(toggleDarkMode())}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </motion.button>
      </div>
    </header>
  );
}
