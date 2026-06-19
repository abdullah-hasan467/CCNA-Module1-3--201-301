import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { startLab, completeLab } from '../store/slices/labSlice';
import { motion } from 'framer-motion';
import { FlaskConical, Clock, ChevronRight, CheckCircle, BookOpen, Terminal } from 'lucide-react';

const labs = [
  {
    id: 'lab-basic-routing',
    title: 'Basic Static Routing',
    moduleId: 'module-08',
    description: 'Configure static routes between two routers to enable end-to-end connectivity',
    objectives: ['Configure interfaces with IP addresses', 'Add static routes', 'Verify connectivity with ping and traceroute'],
    difficulty: 'beginner',
    estimatedTime: 30,
    xpReward: 150,
    deviceType: 'router',
    steps: [
      { id: 's1', instruction: 'Enter privileged EXEC mode', command: 'enable', hint: 'Type: enable' },
      { id: 's2', instruction: 'Enter global config mode', command: 'configure terminal', hint: 'Type: configure terminal or conf t' },
      { id: 's3', instruction: 'Configure GigabitEthernet0/0 with 192.168.1.1/24', command: 'interface GigabitEthernet0/0\nip address 192.168.1.1 255.255.255.0\nno shutdown', hint: 'Use ip address command' },
      { id: 's4', instruction: 'Add a static route to 10.0.0.0/24 via 192.168.1.2', command: 'ip route 10.0.0.0 255.255.255.0 192.168.1.2', hint: 'ip route [network] [mask] [next-hop]' },
      { id: 's5', instruction: 'Verify routing table', command: 'show ip route', hint: 'show ip route' },
      { id: 's6', instruction: 'Test connectivity to 10.0.0.1', command: 'ping 10.0.0.1', hint: 'ping [ip-address]' },
    ],
  },
  {
    id: 'lab-vlan-config',
    title: 'VLAN Configuration',
    moduleId: 'module-05',
    description: 'Create VLANs, assign ports, and configure trunk links between switches',
    objectives: ['Create VLANs 10 and 20', 'Configure access and trunk ports', 'Verify VLAN database'],
    difficulty: 'intermediate',
    estimatedTime: 45,
    xpReward: 200,
    deviceType: 'switch',
    steps: [
      { id: 's1', instruction: 'Enter privileged mode', command: 'enable' },
      { id: 's2', instruction: 'Create VLAN 10 named SALES', command: 'configure terminal\nvlan 10\nname SALES' },
      { id: 's3', instruction: 'Create VLAN 20 named IT', command: 'vlan 20\nname IT\nexit' },
      { id: 's4', instruction: 'Configure Fa0/1 as access port in VLAN 10', command: 'interface FastEthernet0/1\nswitchport mode access\nswitchport access vlan 10' },
      { id: 's5', instruction: 'Configure Gi0/1 as trunk port', command: 'interface GigabitEthernet0/1\nswitchport mode trunk\nswitchport trunk allowed vlan 10,20' },
      { id: 's6', instruction: 'Verify VLAN configuration', command: 'show vlan brief' },
      { id: 's7', instruction: 'Verify trunk', command: 'show interfaces trunk' },
    ],
  },
  {
    id: 'lab-ospf-single',
    title: 'Single-Area OSPF',
    moduleId: 'module-09',
    description: 'Configure OSPF Area 0 on multiple routers and verify neighbor adjacencies',
    objectives: ['Enable OSPF process', 'Configure Router ID', 'Advertise networks', 'Verify neighbors'],
    difficulty: 'intermediate',
    estimatedTime: 60,
    xpReward: 250,
    deviceType: 'router',
    steps: [
      { id: 's1', instruction: 'Enter global config', command: 'configure terminal' },
      { id: 's2', instruction: 'Enable OSPF process 1 and set Router ID', command: 'router ospf 1\nrouter-id 1.1.1.1' },
      { id: 's3', instruction: 'Advertise all networks in Area 0', command: 'network 192.168.1.0 0.0.0.255 area 0\nnetwork 10.0.0.0 0.0.0.3 area 0' },
      { id: 's4', instruction: 'Set passive interface for LAN', command: 'passive-interface GigabitEthernet0/0' },
      { id: 's5', instruction: 'Adjust reference bandwidth for GigE', command: 'auto-cost reference-bandwidth 1000\nexit' },
      { id: 's6', instruction: 'Verify OSPF neighbors', command: 'show ip ospf neighbor' },
      { id: 's7', instruction: 'Check OSPF routes in routing table', command: 'show ip route ospf' },
    ],
  },
  {
    id: 'lab-acl-standard',
    title: 'Standard ACL',
    moduleId: 'module-11',
    description: 'Create and apply standard ACLs to control network access',
    objectives: ['Create standard ACL', 'Apply to interface', 'Test and verify'],
    difficulty: 'intermediate',
    estimatedTime: 30,
    xpReward: 150,
    deviceType: 'router',
    steps: [
      { id: 's1', instruction: 'Enter config mode', command: 'configure terminal' },
      { id: 's2', instruction: 'Create named ACL to block VLAN 10', command: 'ip access-list standard BLOCK_VLAN10\ndeny 192.168.10.0 0.0.0.255\npermit any' },
      { id: 's3', instruction: 'Apply ACL outbound on G0/1', command: 'interface GigabitEthernet0/1\nip access-group BLOCK_VLAN10 out\nexit' },
      { id: 's4', instruction: 'Verify ACL', command: 'show access-lists' },
    ],
  },
  {
    id: 'lab-nat-pat',
    title: 'NAT/PAT Configuration',
    moduleId: 'module-10',
    description: 'Configure PAT to allow multiple inside hosts to share a single public IP',
    objectives: ['Define inside/outside interfaces', 'Create ACL for NAT pool', 'Configure PAT', 'Verify translations'],
    difficulty: 'intermediate',
    estimatedTime: 45,
    xpReward: 200,
    deviceType: 'router',
    steps: [
      { id: 's1', instruction: 'Enter config mode', command: 'configure terminal' },
      { id: 's2', instruction: 'Create ACL for inside hosts', command: 'access-list 1 permit 192.168.1.0 0.0.0.255' },
      { id: 's3', instruction: 'Configure PAT overload', command: 'ip nat inside source list 1 interface GigabitEthernet0/0 overload' },
      { id: 's4', instruction: 'Mark outside interface', command: 'interface GigabitEthernet0/0\nip nat outside\nexit' },
      { id: 's5', instruction: 'Mark inside interface', command: 'interface GigabitEthernet0/1\nip nat inside\nexit' },
      { id: 's6', instruction: 'Verify NAT translations', command: 'show ip nat translations' },
    ],
  },
  {
    id: 'lab-dhcp-server',
    title: 'DHCP Server Configuration',
    moduleId: 'module-10',
    description: 'Configure a Cisco router as a DHCP server with relay support',
    objectives: ['Configure DHCP pool', 'Exclude static addresses', 'Set DHCP options', 'Verify bindings'],
    difficulty: 'beginner',
    estimatedTime: 25,
    xpReward: 120,
    deviceType: 'router',
    steps: [
      { id: 's1', instruction: 'Exclude static IPs from assignment', command: 'ip dhcp excluded-address 192.168.1.1 192.168.1.10' },
      { id: 's2', instruction: 'Create DHCP pool', command: 'ip dhcp pool LAN\nnetwork 192.168.1.0 255.255.255.0\ndefault-router 192.168.1.1\ndns-server 8.8.8.8 8.8.4.4\nlease 7' },
      { id: 's3', instruction: 'Verify DHCP pool', command: 'show ip dhcp binding' },
    ],
  },
];

export default function LabsPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? labs : labs.filter(l => l.difficulty === filter || l.moduleId.includes(filter));

  const diffColors: Record<string, string> = {
    beginner: 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400',
    intermediate: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400',
    advanced: 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400',
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Virtual Labs</h1>
        <p className="text-slate-500 mt-1">Hands-on Cisco IOS CLI practice with step-by-step guidance</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {['all', 'beginner', 'intermediate', 'advanced'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg capitalize transition-all ${filter === f ? 'bg-cyan-500 text-white' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'}`}>
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((lab, i) => (
          <motion.div
            key={lab.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -2 }}
            className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 hover:shadow-md hover:border-purple-500/30 transition-all cursor-pointer"
            onClick={() => navigate(`/labs/${lab.id}`)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <FlaskConical size={18} className="text-white" />
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${diffColors[lab.difficulty]}`}>{lab.difficulty}</span>
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-1">{lab.title}</h3>
            <p className="text-slate-500 text-xs leading-relaxed mb-3 line-clamp-2">{lab.description}</p>
            <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
              <span className="flex items-center gap-1"><Clock size={11} />{lab.estimatedTime}min</span>
              <span className="flex items-center gap-1"><BookOpen size={11} />{lab.steps.length} steps</span>
              <span className="flex items-center gap-1 text-cyan-500">{lab.xpReward} XP</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Terminal size={12} className="text-slate-400" />
                <span className="text-xs text-slate-400 capitalize">{lab.deviceType}</span>
              </div>
              <ChevronRight size={14} className="text-cyan-500" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export { labs };
