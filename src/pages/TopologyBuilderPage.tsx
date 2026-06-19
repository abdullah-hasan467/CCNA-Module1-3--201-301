import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Link, Network, RotateCcw, Save, Upload } from 'lucide-react';

interface Device {
  id: string;
  type: 'router' | 'switch' | 'pc' | 'server' | 'firewall' | 'cloud' | 'ap';
  label: string;
  ip?: string;
  x: number;
  y: number;
}

interface Connection {
  id: string;
  from: string;
  to: string;
  label?: string;
}

const deviceIcons: Record<string, string> = {
  router: '🔵',
  switch: '🔀',
  pc: '💻',
  server: '🖥️',
  firewall: '🔥',
  cloud: '☁️',
  ap: '📡',
};

const deviceColors: Record<string, string> = {
  router: 'bg-blue-500',
  switch: 'bg-purple-500',
  pc: 'bg-slate-500',
  server: 'bg-green-500',
  firewall: 'bg-red-500',
  cloud: 'bg-sky-500',
  ap: 'bg-orange-500',
};

const templates = [
  {
    name: 'Basic LAN',
    devices: [
      { id: 'r1', type: 'router', label: 'R1', ip: '192.168.1.1', x: 350, y: 100 },
      { id: 'sw1', type: 'switch', label: 'SW1', x: 250, y: 200 },
      { id: 'sw2', type: 'switch', label: 'SW2', x: 450, y: 200 },
      { id: 'pc1', type: 'pc', label: 'PC1', ip: '192.168.1.10', x: 150, y: 300 },
      { id: 'pc2', type: 'pc', label: 'PC2', ip: '192.168.1.11', x: 350, y: 300 },
      { id: 'srv1', type: 'server', label: 'Server', ip: '192.168.1.100', x: 550, y: 300 },
    ] as Device[],
    connections: [
      { id: 'c1', from: 'r1', to: 'sw1' },
      { id: 'c2', from: 'r1', to: 'sw2' },
      { id: 'c3', from: 'sw1', to: 'pc1' },
      { id: 'c4', from: 'sw1', to: 'pc2' },
      { id: 'c5', from: 'sw2', to: 'srv1' },
    ] as Connection[],
  },
  {
    name: 'VLAN Topology',
    devices: [
      { id: 'r1', type: 'router', label: 'R1 (Router on a Stick)', x: 350, y: 60 },
      { id: 'sw1', type: 'switch', label: 'SW1 (L2)', x: 350, y: 160 },
      { id: 'pc1', type: 'pc', label: 'PC-VLAN10', ip: '192.168.10.10', x: 150, y: 280 },
      { id: 'pc2', type: 'pc', label: 'PC-VLAN20', ip: '192.168.20.10', x: 550, y: 280 },
    ] as Device[],
    connections: [
      { id: 'c1', from: 'r1', to: 'sw1', label: 'Trunk' },
      { id: 'c2', from: 'sw1', to: 'pc1', label: 'Access VLAN10' },
      { id: 'c3', from: 'sw1', to: 'pc2', label: 'Access VLAN20' },
    ] as Connection[],
  },
  {
    name: 'OSPF Multi-Area',
    devices: [
      { id: 'r1', type: 'router', label: 'R1 (ABR)', x: 350, y: 100 },
      { id: 'r2', type: 'router', label: 'R2', x: 200, y: 220 },
      { id: 'r3', type: 'router', label: 'R3 (ABR)', x: 500, y: 220 },
      { id: 'r4', type: 'router', label: 'R4', x: 150, y: 340 },
      { id: 'r5', type: 'router', label: 'R5 (ASBR)', x: 580, y: 340 },
      { id: 'cloud', type: 'cloud', label: 'Internet', x: 700, y: 300 },
    ] as Device[],
    connections: [
      { id: 'c1', from: 'r1', to: 'r2', label: 'Area 0' },
      { id: 'c2', from: 'r1', to: 'r3', label: 'Area 0' },
      { id: 'c3', from: 'r2', to: 'r4', label: 'Area 1' },
      { id: 'c4', from: 'r3', to: 'r5', label: 'Area 2' },
      { id: 'c5', from: 'r5', to: 'cloud', label: 'BGP' },
    ] as Connection[],
  },
];

export default function TopologyBuilderPage() {
  const [devices, setDevices] = useState<Device[]>(templates[0].devices);
  const [connections, setConnections] = useState<Connection[]>(templates[0].connections);
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [connectMode, setConnectMode] = useState(false);
  const [connectFrom, setConnectFrom] = useState<string | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [deviceType, setDeviceType] = useState<Device['type']>('router');

  const addDevice = () => {
    const id = `dev-${Date.now()}`;
    setDevices(prev => [...prev, {
      id,
      type: deviceType,
      label: `${deviceType.charAt(0).toUpperCase() + deviceType.slice(1)}${prev.length + 1}`,
      x: 200 + Math.random() * 300,
      y: 150 + Math.random() * 200,
    }]);
  };

  const deleteDevice = (id: string) => {
    setDevices(prev => prev.filter(d => d.id !== id));
    setConnections(prev => prev.filter(c => c.from !== id && c.to !== id));
    setSelectedDevice(null);
  };

  const handleDeviceClick = (device: Device, e: React.MouseEvent) => {
    e.stopPropagation();
    if (connectMode) {
      if (!connectFrom) {
        setConnectFrom(device.id);
      } else if (connectFrom !== device.id) {
        const exists = connections.find(c =>
          (c.from === connectFrom && c.to === device.id) ||
          (c.from === device.id && c.to === connectFrom)
        );
        if (!exists) {
          setConnections(prev => [...prev, { id: `conn-${Date.now()}`, from: connectFrom, to: device.id }]);
        }
        setConnectFrom(null);
        setConnectMode(false);
      }
    } else {
      setSelectedDevice(device === selectedDevice ? null : device);
    }
  };

  const loadTemplate = (tpl: typeof templates[0]) => {
    setDevices(tpl.devices);
    setConnections(tpl.connections);
    setSelectedDevice(null);
  };

  const getDevicePos = (id: string) => {
    const d = devices.find(dev => dev.id === id);
    return d ? { x: d.x, y: d.y } : { x: 0, y: 0 };
  };

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Network size={22} className="text-cyan-500" /> Topology Builder
          </h1>
          <p className="text-slate-500 text-sm">Drag and drop network diagrams</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {templates.map(tpl => (
            <button key={tpl.name} onClick={() => loadTemplate(tpl)}
              className="text-xs px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 transition-all">
              {tpl.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Controls */}
        <div className="space-y-3">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4">
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3">Add Device</h3>
            <div className="grid grid-cols-2 gap-1.5 mb-3">
              {(['router', 'switch', 'pc', 'server', 'firewall', 'cloud', 'ap'] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setDeviceType(type)}
                  className={`flex items-center gap-1.5 p-2 rounded-xl text-xs font-medium capitalize transition-all ${deviceType === type ? 'bg-cyan-500 text-white' : 'bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600'}`}
                >
                  <span>{deviceIcons[type]}</span>{type}
                </button>
              ))}
            </div>
            <button onClick={addDevice}
              className="w-full py-2 bg-cyan-500 hover:bg-cyan-400 text-white rounded-xl text-sm font-medium flex items-center justify-center gap-1.5 transition-colors">
              <Plus size={14} /> Add {deviceType}
            </button>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4">
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3">Actions</h3>
            <div className="space-y-2">
              <button
                onClick={() => { setConnectMode(!connectMode); setConnectFrom(null); }}
                className={`w-full py-2 rounded-xl text-sm font-medium flex items-center justify-center gap-1.5 transition-all ${connectMode ? 'bg-orange-500 text-white' : 'border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300'}`}
              >
                <Link size={14} /> {connectMode ? (connectFrom ? 'Click destination' : 'Click source') : 'Connect Devices'}
              </button>
              <button onClick={() => { setDevices(templates[0].devices); setConnections(templates[0].connections); }}
                className="w-full py-2 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-xl text-sm flex items-center justify-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                <RotateCcw size={14} /> Reset
              </button>
            </div>
          </div>

          {/* Selected device info */}
          {selectedDevice && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4">
              <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3">Device Properties</h3>
              <div className="space-y-2">
                <div>
                  <label className="text-xs text-slate-400">Name</label>
                  <input
                    value={selectedDevice.label}
                    onChange={e => {
                      const updated = { ...selectedDevice, label: e.target.value };
                      setDevices(prev => prev.map(d => d.id === selectedDevice.id ? updated : d));
                      setSelectedDevice(updated);
                    }}
                    className="w-full px-2 py-1 mt-0.5 text-xs bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400">IP Address</label>
                  <input
                    value={selectedDevice.ip || ''}
                    onChange={e => {
                      const updated = { ...selectedDevice, ip: e.target.value };
                      setDevices(prev => prev.map(d => d.id === selectedDevice.id ? updated : d));
                      setSelectedDevice(updated);
                    }}
                    placeholder="e.g. 192.168.1.1"
                    className="w-full px-2 py-1 mt-0.5 text-xs bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  />
                </div>
                <button onClick={() => deleteDevice(selectedDevice.id)}
                  className="w-full py-1.5 bg-red-500 hover:bg-red-400 text-white rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors">
                  <Trash2 size={12} /> Delete Device
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Canvas */}
        <div className="lg:col-span-3 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden relative" style={{ height: 480 }}>
          {/* Grid background */}
          <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.3 }}>
            <defs>
              <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-slate-300 dark:text-slate-600" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Connections */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {connections.map(conn => {
              const from = getDevicePos(conn.from);
              const to = getDevicePos(conn.to);
              const midX = (from.x + to.x) / 2;
              const midY = (from.y + to.y) / 2;
              return (
                <g key={conn.id}>
                  <line
                    x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                    stroke="#64748b" strokeWidth="2" strokeDasharray="6,3"
                  />
                  {conn.label && (
                    <text x={midX} y={midY - 5} textAnchor="middle" fontSize="9" fill="#94a3b8">
                      {conn.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Devices */}
          {devices.map(device => (
            <motion.div
              key={device.id}
              drag
              dragMomentum={false}
              onDrag={(_, info) => {
                setDevices(prev => prev.map(d => d.id === device.id ? { ...d, x: d.x + info.delta.x, y: d.y + info.delta.y } : d));
                if (selectedDevice?.id === device.id) {
                  setSelectedDevice(prev => prev ? { ...prev, x: prev.x + info.delta.x, y: prev.y + info.delta.y } : prev);
                }
              }}
              style={{ position: 'absolute', left: device.x - 30, top: device.y - 35, zIndex: selectedDevice?.id === device.id ? 10 : 1 }}
              onClick={(e) => handleDeviceClick(device, e)}
              whileHover={{ scale: 1.05 }}
              className="cursor-pointer select-none"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all ${
                selectedDevice?.id === device.id
                  ? 'border-cyan-400 bg-cyan-50 dark:bg-cyan-900/20 scale-110'
                  : connectFrom === device.id
                  ? 'border-orange-400 bg-orange-50 dark:bg-orange-900/20'
                  : `border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800`
              }`}>
                <span className="text-2xl">{deviceIcons[device.type]}</span>
              </div>
              <div className="text-center mt-1">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-none">{device.label}</p>
                {device.ip && <p className="text-xs text-slate-400 font-mono leading-none mt-0.5">{device.ip}</p>}
              </div>
            </motion.div>
          ))}

          {/* Mode indicator */}
          {connectMode && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-xs px-3 py-1.5 rounded-full font-medium">
              {connectFrom ? 'Now click the destination device' : 'Click source device to start connection'}
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3">Device Legend</h3>
        <div className="flex flex-wrap gap-4">
          {Object.entries(deviceIcons).map(([type, icon]) => (
            <div key={type} className="flex items-center gap-1.5 text-xs text-slate-500">
              <span>{icon}</span>
              <span className="capitalize">{type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
