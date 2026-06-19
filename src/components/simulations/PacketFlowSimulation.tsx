import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  type: 'pc' | 'router' | 'switch' | 'server';
  ip: string;
}

interface Packet {
  id: string;
  src: string;
  dst: string;
  x: number;
  y: number;
  progress: number;
  color: string;
  label: string;
}

const nodes: Node[] = [
  { id: 'pc', label: 'PC', x: 10, y: 50, type: 'pc', ip: '192.168.1.10' },
  { id: 'sw1', label: 'SW1', x: 28, y: 50, type: 'switch', ip: '192.168.1.1' },
  { id: 'r1', label: 'R1', x: 50, y: 50, type: 'router', ip: '192.168.1.254' },
  { id: 'r2', label: 'R2', x: 72, y: 50, type: 'router', ip: '10.0.0.2' },
  { id: 'server', label: 'Server', x: 90, y: 50, type: 'server', ip: '10.10.10.100' },
];

const links = [
  ['pc', 'sw1'],
  ['sw1', 'r1'],
  ['r1', 'r2'],
  ['r2', 'server'],
];

const packetColors = { http: '#06b6d4', arp: '#f97316', icmp: '#8b5cf6', tcp: '#22c55e' };

const steps = [
  { from: 'pc', to: 'sw1', type: 'arp', label: 'ARP Req', desc: 'PC broadcasts ARP: Who has 192.168.1.254?' },
  { from: 'sw1', to: 'r1', type: 'arp', label: 'ARP Req', desc: 'Switch floods ARP to all ports' },
  { from: 'r1', to: 'sw1', type: 'arp', label: 'ARP Rep', desc: 'Router replies: 192.168.1.254 is at AA:BB:CC:DD' },
  { from: 'sw1', to: 'pc', type: 'arp', label: 'ARP Rep', desc: 'Switch forwards ARP reply to PC' },
  { from: 'pc', to: 'sw1', type: 'tcp', label: 'TCP SYN', desc: 'PC sends TCP SYN to 10.10.10.100' },
  { from: 'sw1', to: 'r1', type: 'tcp', label: 'TCP SYN', desc: 'Switch forwards to Router 1' },
  { from: 'r1', to: 'r2', type: 'tcp', label: 'TCP SYN', desc: 'R1 routes packet to R2 (next hop)' },
  { from: 'r2', to: 'server', type: 'tcp', label: 'TCP SYN', desc: 'R2 delivers to destination network' },
  { from: 'server', to: 'r2', type: 'tcp', label: 'SYN-ACK', desc: 'Server replies with SYN-ACK' },
  { from: 'r2', to: 'r1', type: 'tcp', label: 'SYN-ACK', desc: 'R2 routes back' },
  { from: 'r1', to: 'sw1', type: 'tcp', label: 'SYN-ACK', desc: 'R1 delivers to LAN' },
  { from: 'sw1', to: 'pc', type: 'tcp', label: 'SYN-ACK', desc: 'Switch forwards to PC' },
  { from: 'pc', to: 'sw1', type: 'http', label: 'HTTP GET', desc: 'PC sends HTTP GET / request' },
  { from: 'sw1', to: 'r1', type: 'http', label: 'HTTP GET', desc: 'Forwarded through network' },
  { from: 'r1', to: 'r2', type: 'http', label: 'HTTP GET', desc: 'Routed to destination' },
  { from: 'r2', to: 'server', type: 'http', label: 'HTTP GET', desc: 'Delivered to web server!' },
];

const getNodePos = (id: string) => {
  const node = nodes.find(n => n.id === id);
  return node ? { x: node.x, y: node.y } : { x: 50, y: 50 };
};

const NodeIcon = ({ type }: { type: string }) => {
  const icons: Record<string, string> = {
    pc: '💻', router: '🔵', switch: '🔀', server: '🖥️'
  };
  return <span className="text-lg">{icons[type] || '📦'}</span>;
};

export default function PacketFlowSimulation() {
  const [currentStep, setCurrentStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const [packetProgress, setPacketProgress] = useState(0);
  const animRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = () => {
    setCurrentStep(0);
    setPacketProgress(0);
    setRunning(true);
  };

  const reset = () => {
    setRunning(false);
    setCurrentStep(-1);
    setPacketProgress(0);
    if (animRef.current) clearInterval(animRef.current);
  };

  useEffect(() => {
    if (!running || currentStep < 0) return;
    setPacketProgress(0);
    animRef.current = setInterval(() => {
      setPacketProgress(prev => {
        if (prev >= 100) {
          clearInterval(animRef.current!);
          setTimeout(() => {
            if (currentStep < steps.length - 1) {
              setCurrentStep(s => s + 1);
            } else {
              setRunning(false);
            }
          }, 200);
          return 100;
        }
        return prev + 5;
      });
    }, 30);
    return () => { if (animRef.current) clearInterval(animRef.current); };
  }, [currentStep, running]);

  const step = currentStep >= 0 && currentStep < steps.length ? steps[currentStep] : null;
  const fromPos = step ? getNodePos(step.from) : null;
  const toPos = step ? getNodePos(step.to) : null;

  let packetX = 50, packetY = 50;
  if (fromPos && toPos) {
    packetX = fromPos.x + (toPos.x - fromPos.x) * (packetProgress / 100);
    packetY = fromPos.y + (toPos.y - fromPos.y) * (packetProgress / 100);
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-slate-900 dark:text-white">Packet Flow — PC to Web Server</h3>
        <div className="flex items-center gap-2">
          <button onClick={running ? reset : start}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium ${running ? 'bg-red-500 text-white' : 'bg-cyan-500 text-white'}`}>
            {running ? <><Pause size={13} /> Stop</> : <><Play size={13} /> Animate</>}
          </button>
          <button onClick={reset} className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white">
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      {/* Network topology SVG */}
      <div className="relative bg-slate-50 dark:bg-slate-900 rounded-xl overflow-hidden mb-4" style={{ height: 140 }}>
        <svg className="absolute inset-0 w-full h-full">
          {links.map(([a, b]) => {
            const p1 = getNodePos(a);
            const p2 = getNodePos(b);
            return (
              <line
                key={`${a}-${b}`}
                x1={`${p1.x}%`} y1={`${p1.y}%`}
                x2={`${p2.x}%`} y2={`${p2.y}%`}
                stroke="#475569" strokeWidth="2" strokeDasharray="4,4"
              />
            );
          })}
          {/* Packet */}
          {step && (
            <motion.circle
              cx={`${packetX}%`}
              cy={`${packetY}%`}
              r="8"
              fill={packetColors[step.type as keyof typeof packetColors] || '#06b6d4'}
              opacity="0.9"
            />
          )}
        </svg>

        {/* Nodes */}
        {nodes.map(node => (
          <div
            key={node.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
              step && (step.from === node.id || step.to === node.id)
                ? 'border-cyan-400 bg-cyan-50 dark:bg-cyan-900/20 scale-110'
                : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
            }`}>
              <NodeIcon type={node.type} />
            </div>
            <p className="text-xs font-medium text-slate-700 dark:text-slate-200 mt-1">{node.label}</p>
            <p className="text-xs text-slate-400">{node.ip}</p>
          </div>
        ))}
      </div>

      {/* Step info */}
      <AnimatePresence mode="wait">
        {step ? (
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-3 rounded-xl"
            style={{ backgroundColor: (packetColors[step.type as keyof typeof packetColors] || '#06b6d4') + '15', borderLeft: `3px solid ${packetColors[step.type as keyof typeof packetColors]}` }}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: packetColors[step.type as keyof typeof packetColors] }}>
                {step.label}
              </span>
              <span className="text-xs text-slate-500">Step {currentStep + 1}/{steps.length}</span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200">{step.desc}</p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50 text-center text-sm text-slate-500"
          >
            Click "Animate" to see how a packet travels from PC to Web Server
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step list */}
      <div className="mt-3 flex gap-1 flex-wrap">
        {steps.map((s, i) => (
          <div
            key={i}
            className={`w-4 h-1.5 rounded-full transition-all ${
              i < currentStep ? 'bg-green-400' : i === currentStep ? 'bg-cyan-400' : 'bg-slate-200 dark:bg-slate-600'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
