import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Play, Pause, Filter, ChevronDown, ChevronUp } from 'lucide-react';

interface PacketEntry {
  id: number;
  time: number;
  src: string;
  dst: string;
  protocol: string;
  length: number;
  info: string;
  layers: LayerInfo[];
}

interface LayerInfo {
  name: string;
  fields: Record<string, string>;
}

const samplePackets: Omit<PacketEntry, 'id'>[] = [
  {
    time: 0.000000,
    src: '192.168.1.10',
    dst: '192.168.1.1',
    protocol: 'ARP',
    length: 42,
    info: 'Who has 192.168.1.1? Tell 192.168.1.10',
    layers: [
      { name: 'Ethernet II', fields: { 'Dst MAC': 'ff:ff:ff:ff:ff:ff', 'Src MAC': 'aa:bb:cc:dd:ee:01', 'Type': '0x0806 (ARP)' } },
      { name: 'ARP', fields: { 'Hardware Type': 'Ethernet (1)', 'Protocol Type': 'IPv4 (0x0800)', 'Opcode': 'request (1)', 'Sender IP': '192.168.1.10', 'Target IP': '192.168.1.1' } },
    ],
  },
  {
    time: 0.000823,
    src: '192.168.1.1',
    dst: '192.168.1.10',
    protocol: 'ARP',
    length: 60,
    info: '192.168.1.1 is at aa:bb:cc:dd:ee:ff',
    layers: [
      { name: 'Ethernet II', fields: { 'Dst MAC': 'aa:bb:cc:dd:ee:01', 'Src MAC': 'aa:bb:cc:dd:ee:ff', 'Type': '0x0806 (ARP)' } },
      { name: 'ARP', fields: { 'Opcode': 'reply (2)', 'Sender MAC': 'aa:bb:cc:dd:ee:ff', 'Sender IP': '192.168.1.1', 'Target IP': '192.168.1.10' } },
    ],
  },
  {
    time: 0.001244,
    src: '192.168.1.10',
    dst: '8.8.8.8',
    protocol: 'DNS',
    length: 73,
    info: 'Standard query A cisco.com',
    layers: [
      { name: 'Ethernet II', fields: { 'Src MAC': 'aa:bb:cc:dd:ee:01', 'Dst MAC': 'aa:bb:cc:dd:ee:ff', 'Type': '0x0800 (IPv4)' } },
      { name: 'Internet Protocol v4', fields: { 'Version': '4', 'TTL': '64', 'Protocol': 'UDP (17)', 'Src': '192.168.1.10', 'Dst': '8.8.8.8' } },
      { name: 'UDP', fields: { 'Src Port': '49152', 'Dst Port': '53', 'Length': '51' } },
      { name: 'DNS', fields: { 'Transaction ID': '0x1234', 'Type': 'Query', 'Query': 'A cisco.com' } },
    ],
  },
  {
    time: 0.012839,
    src: '8.8.8.8',
    dst: '192.168.1.10',
    protocol: 'DNS',
    length: 89,
    info: 'Standard query response A 72.163.4.185',
    layers: [
      { name: 'Ethernet II', fields: { 'Type': '0x0800 (IPv4)' } },
      { name: 'Internet Protocol v4', fields: { 'Src': '8.8.8.8', 'Dst': '192.168.1.10', 'TTL': '118', 'Protocol': 'UDP (17)' } },
      { name: 'UDP', fields: { 'Src Port': '53', 'Dst Port': '49152' } },
      { name: 'DNS', fields: { 'Type': 'Response', 'Answer': 'cisco.com A 72.163.4.185', 'TTL': '300' } },
    ],
  },
  {
    time: 0.014567,
    src: '192.168.1.10',
    dst: '72.163.4.185',
    protocol: 'TCP',
    length: 74,
    info: '49153 → 443 [SYN] Seq=0 Win=64240 MSS=1460',
    layers: [
      { name: 'Ethernet II', fields: { 'Type': '0x0800 (IPv4)' } },
      { name: 'Internet Protocol v4', fields: { 'Src': '192.168.1.10', 'Dst': '72.163.4.185', 'TTL': '64', 'Protocol': 'TCP (6)' } },
      { name: 'TCP', fields: { 'Src Port': '49153', 'Dst Port': '443', 'Seq': '0', 'Flags': 'SYN', 'Window': '64240', 'MSS': '1460' } },
    ],
  },
  {
    time: 0.029012,
    src: '72.163.4.185',
    dst: '192.168.1.10',
    protocol: 'TCP',
    length: 74,
    info: '443 → 49153 [SYN, ACK] Seq=0 Ack=1',
    layers: [
      { name: 'Ethernet II', fields: { 'Type': '0x0800 (IPv4)' } },
      { name: 'Internet Protocol v4', fields: { 'Src': '72.163.4.185', 'Dst': '192.168.1.10', 'TTL': '56', 'Protocol': 'TCP (6)' } },
      { name: 'TCP', fields: { 'Src Port': '443', 'Dst Port': '49153', 'Flags': 'SYN, ACK', 'Seq': '0', 'Ack': '1' } },
    ],
  },
  {
    time: 0.029089,
    src: '192.168.1.10',
    dst: '72.163.4.185',
    protocol: 'TCP',
    length: 66,
    info: '49153 → 443 [ACK] Seq=1 Ack=1 (3-Way Handshake Complete)',
    layers: [
      { name: 'Internet Protocol v4', fields: { 'Src': '192.168.1.10', 'Dst': '72.163.4.185' } },
      { name: 'TCP', fields: { 'Flags': 'ACK', 'Seq': '1', 'Ack': '1' } },
    ],
  },
  {
    time: 0.029200,
    src: '192.168.1.10',
    dst: '72.163.4.185',
    protocol: 'TLS',
    length: 583,
    info: 'Client Hello (TLS 1.3)',
    layers: [
      { name: 'Internet Protocol v4', fields: { 'Src': '192.168.1.10', 'Dst': '72.163.4.185', 'Protocol': 'TCP (6)' } },
      { name: 'TCP', fields: { 'Src Port': '49153', 'Dst Port': '443', 'Flags': 'PSH, ACK' } },
      { name: 'TLS', fields: { 'Content Type': 'Handshake (22)', 'Record Version': 'TLS 1.0 (0x0301)', 'Handshake Type': 'Client Hello (1)', 'Negotiated Version': 'TLS 1.3' } },
    ],
  },
  {
    time: 0.048293,
    src: '192.168.1.10',
    dst: '192.168.1.1',
    protocol: 'OSPF',
    length: 68,
    info: 'Hello Packet (Router ID: 192.168.1.10)',
    layers: [
      { name: 'Ethernet II', fields: { 'Dst MAC': '01:00:5E:00:00:05 (All OSPF Routers)' } },
      { name: 'Internet Protocol v4', fields: { 'Src': '192.168.1.10', 'Dst': '224.0.0.5', 'Protocol': 'OSPF (89)', 'TTL': '1' } },
      { name: 'OSPF', fields: { 'Version': '2', 'Type': '1 (Hello)', 'Router ID': '192.168.1.10', 'Area ID': '0.0.0.0', 'Hello Interval': '10', 'Dead Interval': '40' } },
    ],
  },
  {
    time: 0.052010,
    src: '192.168.1.10',
    dst: '192.168.1.255',
    protocol: 'ICMP',
    length: 98,
    info: 'Echo (ping) request id=0x0001, seq=1/256, ttl=64',
    layers: [
      { name: 'Ethernet II', fields: { 'Type': '0x0800 (IPv4)' } },
      { name: 'Internet Protocol v4', fields: { 'Src': '192.168.1.10', 'Dst': '8.8.8.8', 'Protocol': 'ICMP (1)', 'TTL': '64' } },
      { name: 'ICMP', fields: { 'Type': '8 (Echo Request)', 'Code': '0', 'Identifier': '0x0001', 'Sequence': '1' } },
    ],
  },
];

const protocolColors: Record<string, string> = {
  'ARP': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300',
  'DNS': 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300',
  'TCP': 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
  'UDP': 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
  'HTTP': 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300',
  'HTTPS': 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300',
  'TLS': 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300',
  'ICMP': 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/20 dark:text-cyan-300',
  'OSPF': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300',
};

export default function PacketAnalyzerPage() {
  const [packets] = useState<PacketEntry[]>(samplePackets.map((p, i) => ({ ...p, id: i + 1 })));
  const [selected, setSelected] = useState<PacketEntry | null>(null);
  const [filterProto, setFilterProto] = useState('');
  const [capturing, setCapturing] = useState(false);
  const [expandedLayer, setExpandedLayer] = useState<string | null>(null);

  const filtered = filterProto
    ? packets.filter(p => p.protocol.toLowerCase().includes(filterProto.toLowerCase()) || p.info.toLowerCase().includes(filterProto.toLowerCase()))
    : packets;

  return (
    <div className="max-w-6xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Activity size={22} className="text-cyan-500" /> Packet Analyzer
          </h1>
          <p className="text-slate-500 text-sm">Analyze network packets like Wireshark</p>
        </div>
        <button
          onClick={() => setCapturing(!capturing)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${capturing ? 'bg-red-500 text-white' : 'bg-green-500 text-white'}`}
        >
          {capturing ? <><Pause size={14} /> Stop Capture</> : <><Play size={14} /> Start Capture</>}
        </button>
      </div>

      {/* Filter */}
      <div className="flex gap-3 items-center">
        <div className="relative flex-1 max-w-sm">
          <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={filterProto}
            onChange={e => setFilterProto(e.target.value)}
            placeholder="Filter: tcp, dns, arp, icmp, ospf..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
          />
        </div>
        {['ARP', 'DNS', 'TCP', 'ICMP', 'OSPF', 'TLS'].map(p => (
          <button key={p} onClick={() => setFilterProto(filterProto === p ? '' : p)}
            className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-all ${filterProto === p ? 'bg-cyan-500 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}`}>
            {p}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Packet list */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="bg-slate-50 dark:bg-slate-700/50 px-3 py-2 grid grid-cols-12 gap-1 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">
            <span className="col-span-1">#</span>
            <span className="col-span-2">Time</span>
            <span className="col-span-3">Source</span>
            <span className="col-span-3">Destination</span>
            <span className="col-span-2">Proto</span>
            <span className="col-span-1">Len</span>
          </div>
          <div className="overflow-y-auto" style={{ maxHeight: '60vh' }}>
            {filtered.map(pkt => (
              <div
                key={pkt.id}
                onClick={() => setSelected(pkt === selected ? null : pkt)}
                className={`grid grid-cols-12 gap-1 px-3 py-2 text-xs cursor-pointer border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors ${selected?.id === pkt.id ? 'bg-cyan-50 dark:bg-cyan-900/20 border-l-2 border-l-cyan-400' : ''}`}
              >
                <span className="col-span-1 text-slate-400 font-mono">{pkt.id}</span>
                <span className="col-span-2 text-slate-400 font-mono">{pkt.time.toFixed(6)}</span>
                <span className="col-span-3 text-slate-700 dark:text-slate-200 truncate font-mono text-xs">{pkt.src}</span>
                <span className="col-span-3 text-slate-700 dark:text-slate-200 truncate font-mono text-xs">{pkt.dst}</span>
                <span className="col-span-2">
                  <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${protocolColors[pkt.protocol] || 'bg-slate-100 text-slate-700'}`}>{pkt.protocol}</span>
                </span>
                <span className="col-span-1 text-slate-400">{pkt.length}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Packet detail */}
        <div className="space-y-3">
          {selected ? (
            <>
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4">
                <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-2">Packet #{selected.id} Details</h3>
                <p className="text-xs text-slate-500 mb-3">{selected.info}</p>
                <div className="space-y-2">
                  {selected.layers.map(layer => (
                    <div key={layer.name} className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
                      <button
                        className="w-full flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-700/50 text-left"
                        onClick={() => setExpandedLayer(expandedLayer === layer.name ? null : layer.name)}
                      >
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{layer.name}</span>
                        {expandedLayer === layer.name ? <ChevronUp size={12} className="text-slate-400" /> : <ChevronDown size={12} className="text-slate-400" />}
                      </button>
                      <AnimatePresence>
                        {expandedLayer === layer.name && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: 'auto' }}
                            exit={{ height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="p-2">
                              {Object.entries(layer.fields).map(([k, v]) => (
                                <div key={k} className="flex gap-2 py-0.5 text-xs">
                                  <span className="text-slate-500 w-32 flex-shrink-0">{k}:</span>
                                  <span className="text-slate-700 dark:text-slate-200 font-mono">{v}</span>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hex dump */}
              <div className="bg-slate-900 rounded-2xl p-4">
                <p className="text-xs text-slate-400 mb-2 font-mono">Hex Dump (first 48 bytes)</p>
                <div className="font-mono text-xs leading-5">
                  <p className="text-green-400">0000  ff ff ff ff ff ff aa bb  cc dd ee 01 08 06 00 01</p>
                  <p className="text-green-400">0010  08 00 06 04 00 01 aa bb  cc dd ee 01 c0 a8 01 0a</p>
                  <p className="text-green-400">0020  00 00 00 00 00 00 c0 a8  01 01 00 00 00 00 00 00</p>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 text-center">
              <Activity size={40} className="text-slate-200 dark:text-slate-700 mx-auto mb-3" />
              <p className="text-slate-500 text-sm">Click any packet to see its details</p>
            </div>
          )}

          {/* Protocol statistics */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4">
            <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-3">Protocol Statistics</h3>
            {Object.entries(
              packets.reduce((acc, p) => ({ ...acc, [p.protocol]: (acc[p.protocol] || 0) + 1 }), {} as Record<string, number>)
            ).map(([proto, count]) => (
              <div key={proto} className="flex items-center gap-2 mb-1.5">
                <span className={`text-xs px-1.5 py-0.5 rounded font-medium w-14 text-center ${protocolColors[proto] || 'bg-slate-100 text-slate-700'}`}>{proto}</span>
                <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${(count / packets.length) * 100}%` }} />
                </div>
                <span className="text-xs text-slate-400">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
