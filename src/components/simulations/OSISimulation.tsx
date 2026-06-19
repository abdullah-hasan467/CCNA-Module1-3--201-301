import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, ChevronRight } from 'lucide-react';

const layers = [
  { num: 7, name: 'Application', color: '#06b6d4', desc: 'HTTP request: GET /index.html', pdu: 'Data' },
  { num: 6, name: 'Presentation', color: '#3b82f6', desc: 'Encrypt with TLS, encode as UTF-8', pdu: 'Data' },
  { num: 5, name: 'Session', color: '#8b5cf6', desc: 'Establish session (Session ID: 48f3a)', pdu: 'Data' },
  { num: 4, name: 'Transport', color: '#ec4899', desc: 'TCP SYN → SYN-ACK → ACK (Port 443)', pdu: 'Segment' },
  { num: 3, name: 'Network', color: '#f97316', desc: 'IP Header: Src 10.0.0.5 → Dst 93.184.216.34', pdu: 'Packet' },
  { num: 2, name: 'Data Link', color: '#84cc16', desc: 'Ethernet Frame: MAC AA:BB → MAC CC:DD', pdu: 'Frame' },
  { num: 1, name: 'Physical', color: '#94a3b8', desc: 'Transmit 01001000 01101001... (bits)', pdu: 'Bits' },
];

export default function OSISimulation() {
  const [activeLayer, setActiveLayer] = useState(-1);
  const [direction, setDirection] = useState<'down' | 'up'>('down');
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(800);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startEncapsulation = () => {
    setDirection('down');
    setActiveLayer(0);
    setRunning(true);
  };

  const reset = () => {
    setActiveLayer(-1);
    setRunning(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setActiveLayer(prev => {
        if (direction === 'down') {
          if (prev >= 6) {
            setTimeout(() => {
              setDirection('up');
              setActiveLayer(6);
            }, 500);
            return prev;
          }
          return prev + 1;
        } else {
          if (prev <= 0) {
            setRunning(false);
            return prev;
          }
          return prev - 1;
        }
      });
    }, speed);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, direction, speed]);

  const displayLayers = direction === 'down' ? layers : [...layers].reverse();
  const visibleLayers = direction === 'down' ? layers.slice(0, activeLayer + 1) : layers;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-slate-900 dark:text-white">OSI Model — Encapsulation/Decapsulation</h3>
        <div className="flex items-center gap-2">
          <select
            value={speed}
            onChange={e => setSpeed(Number(e.target.value))}
            className="text-xs bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1 text-slate-700 dark:text-slate-200"
          >
            <option value={1200}>Slow</option>
            <option value={800}>Normal</option>
            <option value={400}>Fast</option>
          </select>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={running ? reset : startEncapsulation}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium ${running ? 'bg-red-500 text-white' : 'bg-cyan-500 text-white'}`}
          >
            {running ? <><Pause size={13} /> Stop</> : <><Play size={13} /> Start</>}
          </motion.button>
          <button onClick={reset} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white">
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sender side */}
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Sender (Encapsulation ↓)</p>
          <div className="space-y-1">
            {layers.map((layer, i) => (
              <motion.div
                key={layer.num}
                animate={{
                  backgroundColor: activeLayer === i && direction === 'down'
                    ? layer.color + '33'
                    : 'transparent',
                  borderColor: activeLayer === i && direction === 'down'
                    ? layer.color
                    : 'transparent',
                }}
                className="flex items-center gap-3 p-2.5 rounded-xl border transition-all"
              >
                <div className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                  style={{ backgroundColor: layer.color }}>
                  {layer.num}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{layer.name}</p>
                  {activeLayer >= i && direction === 'down' && (
                    <motion.p
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-slate-500 dark:text-slate-400 truncate"
                    >
                      {layer.desc}
                    </motion.p>
                  )}
                </div>
                <span className="text-xs text-slate-400 flex-shrink-0">{layer.pdu}</span>
                {activeLayer === i && direction === 'down' && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: layer.color }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Receiver side */}
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Receiver (Decapsulation ↑)</p>
          <div className="space-y-1">
            {[...layers].reverse().map((layer, i) => {
              const receiverIndex = 6 - i;
              return (
                <motion.div
                  key={`recv-${layer.num}`}
                  animate={{
                    backgroundColor: activeLayer === receiverIndex && direction === 'up'
                      ? layer.color + '33'
                      : 'transparent',
                    borderColor: activeLayer === receiverIndex && direction === 'up'
                      ? layer.color
                      : 'transparent',
                  }}
                  className="flex items-center gap-3 p-2.5 rounded-xl border transition-all"
                >
                  <div className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: layer.color }}>
                    {layer.num}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{layer.name}</p>
                    {activeLayer <= receiverIndex && direction === 'up' && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs text-slate-500 dark:text-slate-400 truncate"
                      >
                        Remove {layer.name} header
                      </motion.p>
                    )}
                  </div>
                  <span className="text-xs text-slate-400 flex-shrink-0">{layer.pdu}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Packet visualization */}
      <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-700">
        <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Packet Structure</p>
        <div className="flex overflow-x-auto gap-1 pb-2">
          {layers.slice(0, Math.min(activeLayer + 1, 7)).reverse().map((layer, i) => (
            <motion.div
              key={layer.num}
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              className="flex-shrink-0 rounded px-2 py-1 text-xs text-white font-medium"
              style={{ backgroundColor: layer.color }}
            >
              {layer.pdu === 'Bits' ? '1010...' : `L${layer.num} Hdr`}
            </motion.div>
          ))}
          {activeLayer >= 0 && (
            <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded px-2 py-1 text-xs text-slate-500 min-w-16 text-center">
              Data
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
