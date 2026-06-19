import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { addCLILine, setCLIMode, setHostname } from '../store/slices/labSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Copy, RotateCcw } from 'lucide-react';

interface CLIEmulatorProps {
  deviceType?: 'router' | 'switch';
  hostname?: string;
}

const processCommand = (cmd: string, mode: string, hostname: string, deviceType: string, state: any): {
  output: string[];
  newMode?: string;
  newHostname?: string;
} => {
  const c = cmd.trim().toLowerCase();
  const raw = cmd.trim();

  if (!c) return { output: [] };

  // Help
  if (c === '?' || c === 'help') {
    return { output: ['Available commands depend on mode. Type a command followed by ? for help.', 'Common: enable, configure terminal, show, interface, ip, exit, end, hostname'] };
  }

  // User exec mode
  if (mode === 'user') {
    if (c === 'enable' || c === 'en') return { output: [''], newMode: 'privileged' };
    if (c === 'exit' || c === 'logout') return { output: ['Connection closed.'] };
    if (c.startsWith('show version')) return { output: [
      'Cisco IOS Software, Version 15.2(4)M3, RELEASE SOFTWARE',
      'Compiled: CCNA Master Academy CLI Simulator',
      `${hostname} uptime is 1 day, 2 hours, 15 minutes`,
      deviceType === 'router' ? 'Cisco 2911 Series Router' : 'Cisco Catalyst 2960 Series Switch',
    ]};
    return { output: [`% Invalid input detected at '^' marker.`, `${hostname}> ${raw}`, '^', '% Unknown command'] };
  }

  // Privileged exec mode
  if (mode === 'privileged') {
    if (c === 'configure terminal' || c === 'conf t' || c === 'conf terminal') return { output: ['Enter configuration commands, one per line.  End with CNTL/Z.'], newMode: 'global' };
    if (c === 'exit' || c === 'disable') return { output: [''], newMode: 'user' };
    if (c === 'end') return { output: [''], newMode: 'privileged' };
    if (c === 'show ip interface brief' || c === 'sh ip int br') {
      return { output: [
        'Interface              IP-Address      OK? Method Status                Protocol',
        'GigabitEthernet0/0     192.168.1.1     YES manual up                    up      ',
        'GigabitEthernet0/1     10.0.0.1        YES manual up                    up      ',
        'GigabitEthernet0/2     unassigned      YES unset  administratively down down    ',
        'Loopback0              1.1.1.1         YES manual up                    up      ',
      ]};
    }
    if (c === 'show ip route' || c === 'sh ip route') {
      return { output: [
        'Codes: C - connected, S - static, R - RIP, O - OSPF',
        '       B - BGP, D - EIGRP, L - local',
        '',
        'Gateway of last resort is 10.0.0.2 to network 0.0.0.0',
        '',
        'C    192.168.1.0/24 is directly connected, GigabitEthernet0/0',
        'L    192.168.1.1/32 is directly connected, GigabitEthernet0/0',
        'C    10.0.0.0/30 is directly connected, GigabitEthernet0/1',
        'L    10.0.0.1/32 is directly connected, GigabitEthernet0/1',
        'S    172.16.0.0/16 [1/0] via 10.0.0.2',
        'S*   0.0.0.0/0 [1/0] via 10.0.0.2',
      ]};
    }
    if (c === 'show running-config' || c === 'sh run') {
      return { output: [
        'Building configuration...',
        '',
        'Current configuration : 1234 bytes',
        '!',
        `hostname ${hostname}`,
        '!',
        'interface GigabitEthernet0/0',
        ' ip address 192.168.1.1 255.255.255.0',
        ' no shutdown',
        '!',
        'interface GigabitEthernet0/1',
        ' ip address 10.0.0.1 255.255.255.252',
        ' no shutdown',
        '!',
        'router ospf 1',
        ' router-id 1.1.1.1',
        ' network 192.168.1.0 0.0.0.255 area 0',
        ' network 10.0.0.0 0.0.0.3 area 0',
        '!',
        'end',
      ]};
    }
    if (c === 'show vlan brief' || c === 'sh vlan br') {
      return { output: [
        'VLAN Name                             Status    Ports',
        '---- -------------------------------- --------- -------------------------------',
        '1    default                          active    Fa0/1, Fa0/2, Fa0/3, Fa0/4',
        '10   SALES                            active    Fa0/5, Fa0/6',
        '20   IT                               active    Fa0/7, Fa0/8',
        '99   MANAGEMENT                       active    ',
        '1002 fddi-default                     act/unsup ',
        '1003 token-ring-default               act/unsup ',
      ]};
    }
    if (c === 'show spanning-tree' || c === 'sh span') {
      return { output: [
        'VLAN0001',
        '  Spanning tree enabled protocol ieee',
        '  Root ID    Priority    32769',
        '             Address     0023.04ee.1234',
        '             This bridge is the root',
        '',
        '  Bridge ID  Priority    32769 (priority 32768 sys-id-ext 1)',
        '             Address     0023.04ee.1234',
        '             Hello Time   2 sec  Max Age 20 sec  Forward Delay 15 sec',
        '',
        'Interface           Role Sts Cost      Prio.Nbr Type',
        '------------------- ---- --- --------- -------- --------------------------------',
        'Fa0/1               Desg FWD 19        128.1    P2p',
        'Fa0/2               Desg FWD 19        128.2    P2p',
      ]};
    }
    if (c === 'show ip ospf neighbor' || c === 'sh ip ospf nei') {
      return { output: [
        'Neighbor ID     Pri   State           Dead Time   Address         Interface',
        '2.2.2.2           1   FULL/BDR        00:00:37    10.0.0.2        GigabitEthernet0/1',
        '3.3.3.3           1   FULL/DROTHER    00:00:32    192.168.1.5     GigabitEthernet0/0',
      ]};
    }
    if (c === 'show ip nat translations' || c === 'sh ip nat trans') {
      return { output: [
        'Pro Inside global      Inside local       Outside local      Outside global',
        'tcp 203.0.113.1:1025   192.168.1.10:1025  8.8.8.8:80         8.8.8.8:80',
        'tcp 203.0.113.1:1026   192.168.1.11:1026  8.8.4.4:443        8.8.4.4:443',
        '--- 203.0.113.1        192.168.1.100      ---                ---',
      ]};
    }
    if (c.startsWith('ping')) {
      const target = raw.split(' ')[1] || '127.0.0.1';
      return { output: [
        `Type escape sequence to abort.`,
        `Sending 5, 100-byte ICMP Echos to ${target}, timeout is 2 seconds:`,
        `!!!!!`,
        `Success rate is 100 percent (5/5), round-trip min/avg/max = 1/2/5 ms`,
      ]};
    }
    if (c.startsWith('traceroute') || c.startsWith('tracert')) {
      const target = raw.split(' ')[1] || '8.8.8.8';
      return { output: [
        `Tracing the route to ${target}`,
        `  1 192.168.1.254 2 msec 1 msec 2 msec`,
        `  2 10.0.0.2 5 msec 4 msec 5 msec`,
        `  3 172.16.0.1 8 msec 9 msec 8 msec`,
        `  4 ${target} 15 msec 14 msec 15 msec`,
      ]};
    }
    if (c === 'show version' || c === 'sh ver') {
      return { output: [
        'Cisco IOS Software, Version 15.2(4)M3',
        `${hostname} uptime is 3 days, 14 hours, 22 minutes`,
        deviceType === 'router' ? 'Cisco 2911 Router (revision 1.0) with 262144K/65536K bytes of memory.' : 'Cisco WS-C2960-24TC Switch',
        'Flash: 256MB | RAM: 512MB',
        'IOS release: 15.2(4)M3, Feature Set: IP BASE',
      ]};
    }
    if (c === 'copy running-config startup-config' || c === 'wr' || c === 'wr mem') {
      return { output: ['Building configuration...', '[OK]', 'Configuration saved.'] };
    }
    if (c === 'show access-lists' || c === 'sh access-lists') {
      return { output: [
        'Standard IP access list 10',
        '    10 permit 192.168.1.0, wildcard bits 0.0.0.255 (15 matches)',
        '    20 deny   10.0.0.0, wildcard bits 0.255.255.255',
        '    30 permit any (50 matches)',
      ]};
    }
    if (c === 'show ip dhcp binding' || c === 'sh ip dhcp bind') {
      return { output: [
        'IP address       Client-ID/              Lease expiration        Type',
        '                 Hardware address',
        '192.168.1.100    0100.1234.5678.9a       Jul 26 2025 12:00 AM    Automatic',
        '192.168.1.101    0100.abcd.ef01.23       Jul 26 2025 12:00 AM    Automatic',
        '192.168.1.102    0100.aaaa.bbbb.cc       Jul 26 2025 12:00 AM    Automatic',
      ]};
    }
    return { output: [`% Invalid input detected in '${raw}'.`, "Type 'show ?' for available show commands."] };
  }

  // Global config mode
  if (mode === 'global') {
    if (c === 'exit' || c === 'end') return { output: [''], newMode: 'privileged' };
    if (c.startsWith('hostname ')) {
      const newName = raw.split(' ')[1];
      return { output: [''], newHostname: newName };
    }
    if (c.startsWith('interface ') || c.startsWith('int ')) {
      const iface = raw.split(' ').slice(1).join(' ');
      return { output: [``], newMode: `interface:${iface}` };
    }
    if (c.startsWith('ip route ')) {
      return { output: [''] };
    }
    if (c.startsWith('router ospf ')) {
      return { output: [''], newMode: 'router' };
    }
    if (c.startsWith('vlan ')) {
      const vid = raw.split(' ')[1];
      return { output: [`${hostname}(config-vlan)#`], newMode: `vlan:${vid}` };
    }
    if (c.startsWith('access-list ') || c.startsWith('ip access-list')) {
      return { output: [''] };
    }
    if (c.startsWith('ip dhcp pool')) {
      return { output: [''], newMode: 'dhcp' };
    }
    if (c.startsWith('ip dhcp excluded-address')) {
      return { output: [''] };
    }
    if (c.startsWith('ip nat')) {
      return { output: [''] };
    }
    if (c.startsWith('no ')) {
      return { output: [''] };
    }
    if (c === 'do show ip interface brief') {
      return { output: [
        'Interface              IP-Address      OK? Method Status                Protocol',
        'GigabitEthernet0/0     192.168.1.1     YES manual up                    up      ',
        'GigabitEthernet0/1     10.0.0.1        YES manual up                    up      ',
      ]};
    }
    return { output: [`% Unknown command: '${raw}'`] };
  }

  // Interface config mode
  if (mode.startsWith('interface')) {
    if (c === 'exit') return { output: [''], newMode: 'global' };
    if (c === 'end') return { output: [''], newMode: 'privileged' };
    if (c.startsWith('ip address ')) return { output: [''] };
    if (c === 'no shutdown' || c === 'no shut') return { output: [`%LINK-5-CHANGED: Interface changed state to up`, `%LINEPROTO-5-UPDOWN: Line protocol changed state to up`] };
    if (c === 'shutdown') return { output: [`%LINK-5-CHANGED: Interface changed state to administratively down`] };
    if (c.startsWith('switchport mode')) return { output: [''] };
    if (c.startsWith('switchport access vlan')) return { output: [''] };
    if (c.startsWith('switchport trunk')) return { output: [''] };
    if (c.startsWith('description ')) return { output: [''] };
    if (c.startsWith('ip helper-address')) return { output: [''] };
    if (c.startsWith('ip ospf')) return { output: [''] };
    if (c.startsWith('ip access-group')) return { output: [''] };
    if (c.startsWith('ip nat')) return { output: [''] };
    if (c.startsWith('duplex') || c.startsWith('speed')) return { output: [''] };
    if (c.startsWith('channel-group')) return { output: [''] };
    return { output: [`% Unknown interface command: '${raw}'`] };
  }

  // Router (OSPF/BGP) config mode
  if (mode === 'router') {
    if (c === 'exit') return { output: [''], newMode: 'global' };
    if (c === 'end') return { output: [''], newMode: 'privileged' };
    if (c.startsWith('network ')) return { output: [''] };
    if (c.startsWith('router-id ')) return { output: [''] };
    if (c.startsWith('passive-interface')) return { output: [''] };
    if (c.startsWith('auto-cost')) return { output: [''] };
    if (c.startsWith('area ')) return { output: [''] };
    if (c.startsWith('default-information')) return { output: [''] };
    if (c.startsWith('redistribute')) return { output: [''] };
    return { output: [`% Unknown routing command: '${raw}'`] };
  }

  return { output: [`% Unknown command`] };
};

export default function CLIEmulator({ deviceType = 'router', hostname: initHostname = 'Router' }: CLIEmulatorProps) {
  const dispatch = useDispatch();
  const { cliMode, hostname } = useSelector((s: RootState) => s.lab);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<string[]>([
    '\r\nWelcome to CCNA Master Academy CLI Simulator',
    'Cisco IOS Software, Version 15.2(4)M3',
    `${initHostname} uptime is 3 days, 14 hours`,
    '',
    `${initHostname}>`,
  ]);
  const [history, setHistory] = useState<string[]>([]);
  const [histIndex, setHistIndex] = useState(-1);
  const [localMode, setLocalMode] = useState<string>('user');
  const [localHostname, setLocalHostname] = useState(initHostname);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [output]);

  const getPrompt = () => {
    const base = localHostname;
    if (localMode === 'user') return `${base}>`;
    if (localMode === 'privileged') return `${base}#`;
    if (localMode === 'global') return `${base}(config)#`;
    if (localMode.startsWith('interface:')) {
      const iface = localMode.replace('interface:', '').replace('GigabitEthernet', 'Gi').replace('FastEthernet', 'Fa');
      return `${base}(config-if)#`;
    }
    if (localMode === 'router') return `${base}(config-router)#`;
    if (localMode.startsWith('vlan:')) return `${base}(config-vlan)#`;
    if (localMode === 'dhcp') return `${base}(dhcp-config)#`;
    return `${base}>`;
  };

  const handleSubmit = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const cmd = input.trim();
      const prompt = getPrompt();
      const newLines: string[] = [`${prompt} ${cmd}`];

      if (cmd) {
        setHistory(prev => [cmd, ...prev.slice(0, 49)]);
        setHistIndex(-1);

        const result = processCommand(cmd, localMode, localHostname, deviceType, {});
        newLines.push(...result.output);

        if (result.newMode !== undefined) setLocalMode(result.newMode);
        if (result.newHostname) {
          setLocalHostname(result.newHostname);
          dispatch(setHostname(result.newHostname));
        }

        const newMode = result.newMode || localMode;
        const newHost = result.newHostname || localHostname;
        if (!newLines[newLines.length - 1]?.endsWith('#') && !newLines[newLines.length - 1]?.endsWith('>')) {
          // prompt added separately
        }
      } else {
        newLines.push('');
      }

      setOutput(prev => [...prev, ...newLines]);
      setInput('');
    }
    if (e.key === 'ArrowUp') {
      const nextIndex = Math.min(histIndex + 1, history.length - 1);
      setHistIndex(nextIndex);
      setInput(history[nextIndex] || '');
    }
    if (e.key === 'ArrowDown') {
      const nextIndex = Math.max(histIndex - 1, -1);
      setHistIndex(nextIndex);
      setInput(nextIndex === -1 ? '' : history[nextIndex] || '');
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      // Simple tab completion hints
    }
  };

  const copyOutput = () => navigator.clipboard.writeText(output.join('\n'));
  const clearTerminal = () => setOutput([`${localHostname}> `]);

  return (
    <div className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-700" onClick={() => inputRef.current?.focus()}>
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <Terminal size={14} className="text-green-400 ml-1" />
          <span className="text-green-400 text-xs font-medium">{localHostname} — {deviceType.charAt(0).toUpperCase() + deviceType.slice(1)} CLI</span>
        </div>
        <div className="flex gap-2">
          <button onClick={copyOutput} className="p-1 text-slate-400 hover:text-white transition-colors" title="Copy output">
            <Copy size={13} />
          </button>
          <button onClick={clearTerminal} className="p-1 text-slate-400 hover:text-white transition-colors" title="Clear">
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      <div
        ref={outputRef}
        className="h-80 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
        style={{ scrollbarWidth: 'thin', scrollbarColor: '#334155 transparent' }}
      >
        {output.map((line, i) => (
          <div key={i} className={`${
            line.includes('Error') || line.includes('Invalid') || line.includes('Unknown') || line.includes('%')
              ? 'text-red-400'
              : line.includes('%LINK') || line.includes('%LINE') || line.includes('changed state')
              ? 'text-yellow-400'
              : line.includes('Success') || line.includes('Building') || line.includes('[OK]')
              ? 'text-green-400'
              : 'text-green-300'
          }`}>
            {line}
          </div>
        ))}
        <div className="flex items-center gap-0">
          <span className="text-green-400">{getPrompt()} </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleSubmit}
            className="flex-1 bg-transparent border-none outline-none text-green-300 font-mono text-xs caret-green-400"
            autoFocus
            spellCheck={false}
          />
        </div>
      </div>

      <div className="px-4 py-2 bg-slate-900 border-t border-slate-700">
        <p className="text-xs text-slate-500">
          Mode: <span className="text-cyan-400">{localMode}</span> | 
          Try: <span className="text-green-400 cursor-pointer" onClick={() => setInput('show ip route')}> show ip route</span>,
          <span className="text-green-400 cursor-pointer mx-1" onClick={() => setInput('configure terminal')}> conf t</span>,
          <span className="text-green-400 cursor-pointer" onClick={() => setInput('ping 8.8.8.8')}> ping 8.8.8.8</span>
        </p>
      </div>
    </div>
  );
}
