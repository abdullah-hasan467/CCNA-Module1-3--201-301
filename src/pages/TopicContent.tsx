import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { completeTopic, addXP } from '../store/slices/progressSlice';
import { getModuleById } from '../data/modules';
import { topicContent } from '../data/topicContent';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, CheckCircle, BookOpen, Terminal,
  Lightbulb, ChevronDown, ChevronUp, Play, FlaskConical
} from 'lucide-react';
import OSISimulation from '../components/simulations/OSISimulation';
import PacketFlowSimulation from '../components/simulations/PacketFlowSimulation';
import SubnetCalculator from '../components/simulations/SubnetCalculator';

const simulations: Record<string, React.ComponentType> = {
  'osi-model': OSISimulation,
  'subnetting': SubnetCalculator,
  'routing-basics': PacketFlowSimulation,
};

export default function TopicContent() {
  const { moduleId, topicId } = useParams<{ moduleId: string; topicId: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { completedTopics } = useSelector((s: RootState) => s.progress);
  const [expandedSections, setExpandedSections] = useState<Set<number>>(new Set([0]));
  const [showSimulation, setShowSimulation] = useState(false);
  const [showCLI, setShowCLI] = useState(false);

  const mod = getModuleById(moduleId!);
  const topic = mod?.topics.find(t => t.id === topicId);
  const content = topic ? topicContent[topic.content] : null;

  const isCompleted = completedTopics.includes(topicId || '');

  const topicIndex = mod?.topics.findIndex(t => t.id === topicId) ?? -1;
  const prevTopic = topicIndex > 0 ? mod?.topics[topicIndex - 1] : null;
  const nextTopic = topicIndex < (mod?.topics.length ?? 0) - 1 ? mod?.topics[topicIndex + 1] : null;

  const SimComponent = topic?.content ? simulations[topic.content] : null;

  const markComplete = () => {
    if (!isCompleted && topicId) {
      dispatch(completeTopic(topicId));
      dispatch(addXP(50));
    }
  };

  const toggleSection = (i: number) => {
    const next = new Set(expandedSections);
    if (next.has(i)) next.delete(i);
    else next.add(i);
    setExpandedSections(next);
  };

  if (!mod || !topic) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-slate-500">Topic not found</p>
        <button onClick={() => navigate('/modules')} className="mt-4 text-cyan-500 hover:text-cyan-400">
          Back to Modules
        </button>
      </div>
    );
  }

  const FallbackContent = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl p-6 border border-cyan-200 dark:border-cyan-800/30">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">{topic.title}</h2>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          This topic covers advanced networking concepts related to <strong>{topic.title}</strong> as part of the {mod.title} module.
          The content includes theory, configuration examples, and practical exercises to prepare you for the CCNA 200-301 exam.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {['Introduction', 'Theory', 'Configuration', 'Troubleshooting'].map(s => (
          <div key={s} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{s}</h3>
            <p className="text-sm text-slate-500">Detailed {s.toLowerCase()} content for {topic.title}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <button onClick={() => navigate('/modules')} className="hover:text-slate-900 dark:hover:text-white">Modules</button>
        <span>/</span>
        <button onClick={() => navigate(`/modules/${moduleId}`)} className="hover:text-slate-900 dark:hover:text-white">{mod.title}</button>
        <span>/</span>
        <span className="text-slate-800 dark:text-slate-200 font-medium">{topic.title}</span>
      </div>

      {/* Header */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <p className="text-slate-500 text-xs mb-1">Module {mod.number} · Topic {topicIndex + 1}</p>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{topic.title}</h1>
            {content && (
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 leading-relaxed">
                {content.intro.substring(0, 200)}...
              </p>
            )}
          </div>
          <div className="flex flex-col gap-2 flex-shrink-0">
            {isCompleted ? (
              <div className="flex items-center gap-1.5 bg-emerald-100 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-xl px-3 py-1.5 text-sm font-medium">
                <CheckCircle size={14} /> Completed
              </div>
            ) : (
              <button
                onClick={markComplete}
                className="flex items-center gap-1.5 bg-cyan-500 hover:bg-cyan-400 text-white rounded-xl px-3 py-1.5 text-sm font-medium transition-colors"
              >
                <CheckCircle size={14} /> Mark Complete
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Action tabs */}
      <div className="flex gap-2 flex-wrap">
        {SimComponent && (
          <button
            onClick={() => setShowSimulation(!showSimulation)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${showSimulation ? 'bg-cyan-500 text-white' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'}`}
          >
            <Play size={14} /> Interactive Simulation
          </button>
        )}
        {topic.hasLab && (
          <button
            onClick={() => navigate('/labs')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-purple-500/50 transition-all"
          >
            <FlaskConical size={14} /> Open Lab
          </button>
        )}
        {content?.cliExamples && (
          <button
            onClick={() => setShowCLI(!showCLI)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${showCLI ? 'bg-slate-800 text-green-400' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'}`}
          >
            <Terminal size={14} /> CLI Examples
          </button>
        )}
      </div>

      {/* Simulation */}
      <AnimatePresence>
        {showSimulation && SimComponent && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <SimComponent />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      {content ? (
        <div className="space-y-3">
          {/* Intro */}
          <div className="bg-gradient-to-br from-slate-50 to-cyan-50/50 dark:from-slate-800 dark:to-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
            <p className="text-slate-700 dark:text-slate-200 leading-relaxed">{content.intro}</p>
          </div>

          {/* Sections */}
          {content.sections.map((section, i) => (
            <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              <button
                onClick={() => toggleSection(i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
              >
                <h2 className="font-semibold text-slate-900 dark:text-white">{section.heading}</h2>
                {expandedSections.has(i) ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
              </button>
              <AnimatePresence>
                {expandedSections.has(i) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5">
                      <div className="prose prose-sm dark:prose-invert max-w-none">
                        <div className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line text-sm">
                          {section.body.split('\n').map((line, j) => {
                            if (line.startsWith('**') && line.endsWith('**')) {
                              return <p key={j} className="font-bold text-slate-900 dark:text-white mt-3 mb-1">{line.replace(/\*\*/g, '')}</p>;
                            }
                            if (line.startsWith('- ') || line.startsWith('• ')) {
                              return <p key={j} className="flex gap-2 mb-1"><span className="text-cyan-500 mt-1 flex-shrink-0">•</span><span>{line.substring(2).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</span></p>;
                            }
                            const boldLine = line.replace(/\*\*(.*?)\*\*/g, '<strong style="color:inherit;font-weight:600">$1</strong>');
                            return line.trim() ? <p key={j} className="mb-2" dangerouslySetInnerHTML={{ __html: boldLine }} /> : <br key={j} />;
                          })}
                        </div>
                      </div>
                      {section.table && (
                        <div className="mt-4 overflow-x-auto">
                          <table className="w-full text-xs border-collapse">
                            <thead>
                              <tr className="bg-slate-100 dark:bg-slate-700">
                                {section.table.headers.map(h => (
                                  <th key={h} className="text-left px-3 py-2 text-slate-700 dark:text-slate-200 font-semibold border border-slate-200 dark:border-slate-600">{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {section.table.rows.map((row, ri) => (
                                <tr key={ri} className="even:bg-slate-50 dark:even:bg-slate-700/30">
                                  {row.map((cell, ci) => (
                                    <td key={ci} className="px-3 py-2 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600">{cell}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                      {section.code && (
                        <div className="mt-4 bg-slate-900 rounded-xl p-4 overflow-x-auto">
                          <pre className="text-green-400 text-xs font-mono leading-relaxed whitespace-pre">{section.code}</pre>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          {/* CLI Examples */}
          {showCLI && content.cliExamples && (
            <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-700">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-700">
                <Terminal size={15} className="text-green-400" />
                <span className="text-green-400 text-sm font-medium">Cisco IOS CLI Examples</span>
              </div>
              {content.cliExamples.map((ex, i) => (
                <div key={i} className="p-4 border-b border-slate-800 last:border-0">
                  <p className="text-slate-400 text-xs mb-3">{ex.title}</p>
                  <div className="space-y-0.5">
                    {ex.commands.map((cmd, j) => (
                      <div key={j} className={`font-mono text-xs ${cmd.startsWith('!') ? 'text-slate-500' : cmd === '' ? 'h-2' : 'text-green-300'}`}>
                        {cmd}
                      </div>
                    ))}
                  </div>
                  {ex.output && (
                    <div className="mt-3 pt-3 border-t border-slate-700">
                      <p className="text-slate-500 text-xs mb-1">Sample Output:</p>
                      <pre className="text-cyan-300 text-xs font-mono">{ex.output}</pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Key Points */}
          <div className="bg-amber-50 dark:bg-amber-900/10 rounded-2xl p-5 border border-amber-200 dark:border-amber-800/30">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb size={16} className="text-amber-600 dark:text-amber-400" />
              <h3 className="font-semibold text-amber-800 dark:text-amber-300 text-sm">Key Exam Points</h3>
            </div>
            <ul className="space-y-2">
              {content.keyPoints.map((point, i) => (
                <li key={i} className="flex gap-2 text-sm text-amber-800 dark:text-amber-300">
                  <span className="text-amber-500 mt-0.5 flex-shrink-0">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Real World Example */}
          {content.realWorldExample && (
            <div className="bg-blue-50 dark:bg-blue-900/10 rounded-2xl p-5 border border-blue-200 dark:border-blue-800/30">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen size={16} className="text-blue-600 dark:text-blue-400" />
                <h3 className="font-semibold text-blue-800 dark:text-blue-300 text-sm">Real-World Example</h3>
              </div>
              <p className="text-sm text-blue-700 dark:text-blue-200 leading-relaxed">{content.realWorldExample}</p>
            </div>
          )}
        </div>
      ) : (
        <FallbackContent />
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => prevTopic && navigate(`/modules/${moduleId}/topic/${prevTopic.id}`)}
          disabled={!prevTopic}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:border-cyan-500/50 transition-all"
        >
          <ArrowLeft size={14} /> Previous
        </button>
        <button
          onClick={() => navigate(`/quiz/${moduleId}`)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm bg-cyan-500 hover:bg-cyan-400 text-white transition-colors"
        >
          Take Quiz
        </button>
        <button
          onClick={() => nextTopic && navigate(`/modules/${moduleId}/topic/${nextTopic.id}`)}
          disabled={!nextTopic}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:border-cyan-500/50 transition-all"
        >
          Next <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
