import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { completeLab, addXP } from '../store/slices/progressSlice';
import { labs } from './LabsPage';
import CLIEmulator from '../components/CLIEmulator';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle, ChevronRight, ChevronDown, Trophy, FlaskConical, Lightbulb } from 'lucide-react';

export default function LabDetail() {
  const { labId } = useParams<{ labId: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { completedLabs } = useSelector((s: RootState) => s.progress);
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());
  const [expandedStep, setExpandedStep] = useState<string | null>('s1');
  const [finished, setFinished] = useState(false);

  const lab = labs.find(l => l.id === labId);
  if (!lab) return <div className="text-center py-16 text-slate-500">Lab not found</div>;

  const progress = Math.round((completedSteps.size / lab.steps.length) * 100);
  const alreadyCompleted = completedLabs.includes(labId || '');

  const completeStep = (stepId: string) => {
    setCompletedSteps(prev => {
      const next = new Set(prev);
      next.add(stepId);
      if (next.size === lab.steps.length) {
        setTimeout(() => setFinished(true), 500);
      }
      return next;
    });
    const nextIdx = lab.steps.findIndex(s => s.id === stepId) + 1;
    if (nextIdx < lab.steps.length) {
      setExpandedStep(lab.steps[nextIdx].id);
    }
  };

  const handleComplete = () => {
    if (!alreadyCompleted && labId) {
      dispatch(completeLab(labId));
      dispatch(addXP(lab.xpReward));
    }
    navigate('/labs');
  };

  if (finished) {
    return (
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-10 text-center"
        >
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}
            className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy size={36} className="text-green-500" />
          </motion.div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Lab Complete!</h2>
          <p className="text-slate-500 mb-2">{lab.title}</p>
          <p className="text-cyan-500 font-bold text-lg mb-6">+{lab.xpReward} XP earned</p>
          <div className="grid grid-cols-3 gap-3 mb-8">
            {[
              { label: 'Steps', value: `${lab.steps.length}/${lab.steps.length}` },
              { label: 'Score', value: '100%' },
              { label: 'XP', value: lab.xpReward },
            ].map(s => (
              <div key={s.label} className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3">
                <p className="text-xl font-bold text-green-500">{s.value}</p>
                <p className="text-xs text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
          <button onClick={handleComplete}
            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:opacity-90 transition-opacity">
            Complete Lab
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <button onClick={() => navigate('/labs')} className="flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:hover:text-white text-sm">
        <ArrowLeft size={16} /> Back to Labs
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Lab info + steps */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <FlaskConical size={18} className="text-white" />
              </div>
              <div>
                <h1 className="font-bold text-slate-900 dark:text-white">{lab.title}</h1>
                <p className="text-slate-500 text-xs">{lab.estimatedTime} min · {lab.steps.length} steps · {lab.xpReward} XP</p>
              </div>
            </div>
            <p className="text-slate-500 text-sm mb-4">{lab.description}</p>
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>Progress</span><span>{progress}%</span>
              </div>
              <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>

          {/* Objectives */}
          <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl border border-blue-200 dark:border-blue-800/30 p-4">
            <p className="text-xs font-semibold text-blue-700 dark:text-blue-300 mb-2">Lab Objectives</p>
            {lab.objectives.map((obj, i) => (
              <p key={i} className="text-xs text-blue-600 dark:text-blue-300 flex gap-2 mb-1">
                <span className="text-blue-400">→</span>{obj}
              </p>
            ))}
          </div>

          {/* Steps */}
          <div className="space-y-2">
            {lab.steps.map((step, i) => {
              const done = completedSteps.has(step.id);
              const expanded = expandedStep === step.id;

              return (
                <div key={step.id} className={`bg-white dark:bg-slate-800 rounded-xl border transition-all ${done ? 'border-green-300 dark:border-green-800/50' : expanded ? 'border-cyan-400 dark:border-cyan-700' : 'border-slate-200 dark:border-slate-700'}`}>
                  <button
                    className="w-full flex items-center gap-3 p-3 text-left"
                    onClick={() => setExpandedStep(expanded ? null : step.id)}
                  >
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${done ? 'bg-green-500 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
                      {done ? <CheckCircle size={14} /> : i + 1}
                    </div>
                    <p className={`text-sm flex-1 ${done ? 'text-green-700 dark:text-green-400 line-through opacity-70' : 'text-slate-800 dark:text-slate-200'}`}>{step.instruction}</p>
                    {expanded ? <ChevronDown size={14} className="text-slate-400 flex-shrink-0" /> : <ChevronRight size={14} className="text-slate-400 flex-shrink-0" />}
                  </button>

                  <AnimatePresence>
                    {expanded && !done && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-3 pb-3 space-y-2">
                          <div className="bg-slate-900 rounded-lg p-2">
                            <p className="text-xs text-slate-400 mb-1">Command to use:</p>
                            <pre className="text-green-300 text-xs font-mono">{step.command}</pre>
                          </div>
                          {step.hint && (
                            <div className="flex gap-2 text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/10 rounded-lg p-2">
                              <Lightbulb size={12} className="flex-shrink-0 mt-0.5" />
                              <span>{step.hint}</span>
                            </div>
                          )}
                          <button
                            onClick={() => completeStep(step.id)}
                            className="w-full py-2 bg-green-500 hover:bg-green-400 text-white text-xs font-medium rounded-lg transition-colors"
                          >
                            Mark Step Complete
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* CLI Emulator */}
        <div className="sticky top-20">
          <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">CLI Terminal</p>
          <CLIEmulator deviceType={lab.deviceType as 'router' | 'switch'} hostname={lab.deviceType === 'switch' ? 'Switch' : 'Router'} />
          <p className="text-xs text-slate-400 mt-2 text-center">Type commands and compare with the lab steps</p>
        </div>
      </div>
    </div>
  );
}
