import React, { useState } from 'react';

export default function SubnetCalculator() {
  const [ip, setIp] = useState('192.168.1.0');
  const [prefix, setPrefix] = useState(24);
  const [result, setResult] = useState<SubnetResult | null>(null);

  interface SubnetResult {
    network: string;
    broadcast: string;
    firstHost: string;
    lastHost: string;
    mask: string;
    hosts: number;
    binaryMask: string;
    binaryNetwork: string;
    cidr: string;
    subnets2: string[];
  }

  const ipToNum = (ip: string): number => {
    const parts = ip.split('.').map(Number);
    return (parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3];
  };

  const numToIp = (n: number): string => {
    return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
  };

  const numToBinary = (n: number): string => {
    return ((n >>> 0).toString(2).padStart(32, '0')).replace(/(.{8})/g, '$1.').slice(0, -1);
  };

  const calculate = () => {
    const networkNum = ipToNum(ip) & (-1 << (32 - prefix));
    const broadcastNum = networkNum | ((1 << (32 - prefix)) - 1);
    const maskNum = -1 << (32 - prefix);
    const hosts = Math.max(0, (1 << (32 - prefix)) - 2);

    const subnets: string[] = [];
    if (prefix < 30) {
      const halfPrefix = prefix + 1;
      const subnet1 = numToIp(networkNum);
      const subnet2 = numToIp(networkNum + (1 << (32 - halfPrefix)));
      subnets.push(`${subnet1}/${halfPrefix}`, `${subnet2}/${halfPrefix}`);
    }

    setResult({
      network: numToIp(networkNum),
      broadcast: numToIp(broadcastNum),
      firstHost: prefix < 31 ? numToIp(networkNum + 1) : numToIp(networkNum),
      lastHost: prefix < 31 ? numToIp(broadcastNum - 1) : numToIp(broadcastNum),
      mask: numToIp(maskNum >>> 0),
      hosts,
      binaryMask: numToBinary(maskNum >>> 0),
      binaryNetwork: numToBinary(networkNum),
      cidr: `${numToIp(networkNum)}/${prefix}`,
      subnets2: subnets,
    });
  };

  const presets = [
    { label: '/24 (Class C)', ip: '192.168.1.0', prefix: 24 },
    { label: '/25 (Half /24)', ip: '192.168.1.0', prefix: 25 },
    { label: '/26 (Quarter)', ip: '192.168.10.0', prefix: 26 },
    { label: '/27 (32 hosts)', ip: '10.0.0.0', prefix: 27 },
    { label: '/30 (WAN link)', ip: '172.16.0.0', prefix: 30 },
    { label: '/16 (Class B)', ip: '172.16.0.0', prefix: 16 },
  ];

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-4">
      <h3 className="font-bold text-slate-900 dark:text-white">Interactive Subnet Calculator</h3>

      {/* Presets */}
      <div className="flex gap-2 flex-wrap">
        {presets.map(p => (
          <button
            key={p.label}
            onClick={() => { setIp(p.ip); setPrefix(p.prefix); }}
            className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2 items-end flex-wrap">
        <div>
          <label className="text-xs text-slate-500 mb-1 block">IP Address</label>
          <input
            value={ip}
            onChange={e => setIp(e.target.value)}
            className="px-3 py-2 text-sm bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-800 dark:text-slate-200 w-40 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
          />
        </div>
        <div>
          <label className="text-xs text-slate-500 mb-1 block">Prefix Length: /{prefix}</label>
          <input
            type="range" min="1" max="32" value={prefix}
            onChange={e => setPrefix(Number(e.target.value))}
            className="w-32 accent-cyan-500"
          />
        </div>
        <button
          onClick={calculate}
          className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold rounded-xl text-sm transition-colors"
        >
          Calculate
        </button>
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              { label: 'Network Address', value: result.network, color: 'text-cyan-600 dark:text-cyan-400' },
              { label: 'Broadcast', value: result.broadcast, color: 'text-red-600 dark:text-red-400' },
              { label: 'First Host', value: result.firstHost, color: 'text-green-600 dark:text-green-400' },
              { label: 'Last Host', value: result.lastHost, color: 'text-green-600 dark:text-green-400' },
              { label: 'Subnet Mask', value: result.mask, color: 'text-slate-700 dark:text-slate-200' },
              { label: 'Usable Hosts', value: result.hosts.toLocaleString(), color: 'text-blue-600 dark:text-blue-400' },
            ].map(item => (
              <div key={item.label} className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3">
                <p className="text-xs text-slate-400 mb-0.5">{item.label}</p>
                <p className={`font-mono font-bold text-sm ${item.color}`}>{item.value}</p>
              </div>
            ))}
          </div>

          {/* Binary representation */}
          <div className="bg-slate-900 rounded-xl p-3 overflow-x-auto">
            <p className="text-slate-400 text-xs mb-2">Binary Representation:</p>
            <div className="font-mono text-xs space-y-1">
              <div className="flex gap-3">
                <span className="text-slate-500 w-16 flex-shrink-0">Network:</span>
                <span className="text-green-400">{result.binaryNetwork.split('.').map((octet, i) => (
                  <span key={i}>{i > 0 && '.'}{octet.substring(0, 32 - prefix < (4-i)*8 ? Math.max(0, 8-(32-prefix-(i*8 < 32-prefix ? 0 : 0))) : 8).split('').map((b, j) => {
                    const bit = (i * 8) + j;
                    return <span key={j} className={bit < prefix ? 'text-cyan-400' : 'text-orange-400'}>{b}</span>;
                  })}</span>
                ))}</span>
              </div>
              <div className="flex gap-3">
                <span className="text-slate-500 w-16 flex-shrink-0">Mask:</span>
                <span className="text-cyan-400">{result.binaryMask}</span>
              </div>
            </div>
            <div className="mt-2 flex gap-3 text-xs">
              <span className="flex items-center gap-1 text-cyan-400"><span className="w-2 h-2 bg-cyan-400 rounded-sm inline-block"></span> Network bits ({prefix})</span>
              <span className="flex items-center gap-1 text-orange-400"><span className="w-2 h-2 bg-orange-400 rounded-sm inline-block"></span> Host bits ({32-prefix})</span>
            </div>
          </div>

          {/* Subnetting further */}
          {result.subnets2.length > 0 && (
            <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-3 border border-blue-200 dark:border-blue-800/30">
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-300 mb-2">Split into 2 equal subnets (/{prefix + 1}):</p>
              <div className="flex gap-2 flex-wrap">
                {result.subnets2.map(s => (
                  <code key={s} className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded">{s}</code>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
