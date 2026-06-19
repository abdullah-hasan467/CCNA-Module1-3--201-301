import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, User, Cpu, Lightbulb, BookOpen, RefreshCw } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const networkingKnowledge: Record<string, string> = {
  'osi': `The OSI model has 7 layers (top to bottom):
7. Application - HTTP, DNS, DHCP, FTP, SSH
6. Presentation - SSL/TLS, JPEG, ASCII
5. Session - NetBIOS, RPC
4. Transport - TCP, UDP (PDU: Segment)
3. Network - IP, OSPF, BGP (PDU: Packet)
2. Data Link - Ethernet, 802.1Q, STP (PDU: Frame)
1. Physical - Cables, wireless, fiber (PDU: Bits)
Mnemonic: "All People Seem To Need Data Processing"`,

  'subnet': `Subnetting quick reference:
/24 = 255.255.255.0 = 254 hosts
/25 = 255.255.255.128 = 126 hosts
/26 = 255.255.255.192 = 62 hosts
/27 = 255.255.255.224 = 30 hosts
/28 = 255.255.255.240 = 14 hosts
/29 = 255.255.255.248 = 6 hosts
/30 = 255.255.255.252 = 2 hosts (WAN links)
Formula: 2^h - 2 (h = host bits)`,

  'ospf': `OSPF (Open Shortest Path First):
- Link-state protocol, uses Dijkstra's algorithm
- Administrative Distance: 110
- Metric: Cost = 100Mbps / Interface BW
- Area 0 = Backbone (all areas must connect here)
- DR/BDR election on multi-access networks
- Hello interval: 10s (30s on NBMA)
- Dead interval: 40s (120s on NBMA)
- Neighbor states: Down → Init → 2-Way → ExStart → Exchange → Loading → Full
Config: router ospf 1 / network x.x.x.x wildcard area 0`,

  'vlan': `VLANs (Virtual LANs):
- Create separate broadcast domains on one switch
- Access port: one VLAN, no tagging
- Trunk port: multiple VLANs, uses 802.1Q tagging
- Native VLAN: untagged traffic on trunk (default VLAN 1)
- DTP: Dynamic Trunking Protocol (Cisco proprietary)
Config: vlan 10 / name SALES / switchport access vlan 10
Trunk: switchport mode trunk / switchport trunk allowed vlan 10,20`,

  'stp': `Spanning Tree Protocol (STP):
- Prevents Layer 2 loops
- Root Bridge: lowest Bridge ID (priority + MAC)
- Default priority: 32768
- Port roles: Root, Designated, Alternate/Blocked
- 802.1D STP convergence: ~50 seconds
- 802.1w RSTP: ~1-6 seconds
- PVST+: per-VLAN STP (Cisco)
- BPDU Guard: disable ports that receive BPDUs`,

  'nat': `NAT (Network Address Translation):
- Static NAT: 1 private ↔ 1 public (permanent)
- Dynamic NAT: pool of public IPs
- PAT/NAT Overload: many private → 1 public (port translation)
Config PAT: ip nat inside source list ACL interface Gi0/0 overload
Inside interface: ip nat inside
Outside interface: ip nat outside
Verify: show ip nat translations`,

  'acl': `Access Control Lists (ACLs):
- Standard ACL (1-99): filter source IP only → place near destination
- Extended ACL (100-199): filter src/dst IP, protocol, ports → place near source
- Implicit deny: every ACL ends with "deny any"
- Wildcard mask: 0=match, 1=ignore (opposite of subnet mask)
- "host x.x.x.x" = exact match (0.0.0.0 wildcard)
- "any" = match all (255.255.255.255 wildcard)
Named ACL: ip access-list standard/extended NAME`,

  'dhcp': `DHCP (Dynamic Host Configuration Protocol):
- Port: UDP 67 (server), 68 (client)
- Process: DORA - Discover, Offer, Request, Acknowledge
- ip dhcp excluded-address x.x.x.x - exclude from pool
- ip dhcp pool NAME - create pool
- ip helper-address x.x.x.x - relay to remote DHCP server
Config: network x.x.x.x mask / default-router x.x.x.x / dns-server x.x.x.x`,

  'routing': `Routing fundamentals:
- Administrative Distance (lower = preferred):
  Connected=0, Static=1, eBGP=20, EIGRP=90, OSPF=110, RIP=120
- Longest prefix match: most specific route wins
- Static route: ip route network mask [next-hop/interface]
- Default route: ip route 0.0.0.0 0.0.0.0 next-hop
- show ip route - view routing table
- C=connected, S=static, O=OSPF, D=EIGRP, R=RIP`,

  'ipv6': `IPv6 Fundamentals:
- 128-bit addresses, written as 8 groups of hex (::1, FE80::1)
- Global Unicast: 2000::/3 (routable on internet)
- Link-Local: FE80::/10 (single segment, auto-configured)
- Unique Local: FC00::/7 (like RFC 1918 private)
- Multicast: FF00::/8
- Loopback: ::1/128
- EUI-64: generate interface ID from MAC (insert FF:FE, flip bit 7)
- SLAAC: Stateless Address Autoconfiguration`,

  'wireless': `Wireless standards:
- 802.11a: 5GHz, 54Mbps
- 802.11b: 2.4GHz, 11Mbps
- 802.11g: 2.4GHz, 54Mbps
- 802.11n (WiFi 4): 2.4/5GHz, 600Mbps
- 802.11ac (WiFi 5): 5GHz, 3.5Gbps
- 802.11ax (WiFi 6): 2.4/5/6GHz, 9.6Gbps
Security: WEP (broken) → WPA → WPA2 (AES-CCMP) → WPA3 (SAE)
WLC (Wireless LAN Controller) + CAPWAP for centralized management`,

  'security': `Network Security basics:
- AAA: Authentication, Authorization, Accounting (TACACS+, RADIUS)
- Port Security: limit MACs per port, violation modes: protect/restrict/shutdown
- DHCP Snooping: block rogue DHCP servers, mark trusted/untrusted ports
- Dynamic ARP Inspection (DAI): prevent ARP poisoning
- BPDU Guard: protect STP by disabling ports that receive BPDUs
- VPN: encrypt traffic over public internet
  Site-to-site: branch to branch via IPsec
  Remote access: individual users (SSL/TLS, IPsec)`,

  'tcp': `TCP vs UDP:
TCP (Transmission Control Protocol):
✓ Connection-oriented (SYN, SYN-ACK, ACK)
✓ Reliable delivery (acknowledgments, retransmission)
✓ Ordered delivery (sequence numbers)
✓ Flow control (window size)
Used by: HTTP/HTTPS, FTP, SSH, SMTP, Telnet

UDP (User Datagram Protocol):
✓ Connectionless, no handshake
✓ Lower overhead, faster
✗ No reliability guarantee
Used by: DNS, DHCP, TFTP, SNMP, NTP, streaming, gaming`,

  'sdn': `SDN (Software Defined Networking):
- Separates control plane from data plane
- Control plane: centralized in SDN controller
- Data plane: distributed on network hardware
- Northbound API: REST APIs for applications
- Southbound API: OpenFlow, NETCONF for devices
Cisco: DNA Center (intent-based networking)
REST API methods: GET (read), POST (create), PUT (update), DELETE (remove)
Data formats: JSON, YAML, XML`
};

const suggestedQuestions = [
  'Explain the OSI model layers',
  'How does OSPF neighbor formation work?',
  'What is subnetting and VLSM?',
  'How do VLANs work?',
  'Explain TCP vs UDP',
  'What is NAT/PAT?',
  'How does STP prevent loops?',
  'Explain DHCP DORA process',
];

const getResponse = (userMsg: string): string => {
  const msg = userMsg.toLowerCase();

  // Check knowledge base
  for (const [key, answer] of Object.entries(networkingKnowledge)) {
    if (msg.includes(key)) return answer;
  }

  // Context-aware responses
  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
    return `Hello! I'm your CCNA AI Assistant. I can help you understand networking concepts, explain protocols, help with subnetting, and prepare for the CCNA 200-301 exam. What would you like to learn today?`;
  }

  if (msg.includes('exam') || msg.includes('ccna') || msg.includes('pass')) {
    return `CCNA 200-301 Exam Tips:
✓ Focus heavily on: IPv4 addressing/subnetting, VLANs, OSPF, STP, Security
✓ Know all 7 OSI layers and their PDUs
✓ Memorize common port numbers (SSH=22, HTTP=80, HTTPS=443, DNS=53, DHCP=67/68)
✓ Practice subnetting until you can calculate in 30 seconds
✓ Understand the difference between TCP and UDP
✓ Know Administrative Distance values
✓ OSPF cost calculation and area design
✓ ACL placement rules (standard near destination, extended near source)
Passing score: 825/1000 (~82.5%)`;
  }

  if (msg.includes('port') && (msg.includes('number') || msg.includes('protocol'))) {
    return `Common Port Numbers for CCNA:
HTTP: 80 | HTTPS: 443 | FTP: 20/21
SSH: 22 | Telnet: 23 | SMTP: 25
DNS: 53 (UDP/TCP) | DHCP: 67/68 (UDP)
POP3: 110 | IMAP: 143
SNMP: 161/162 (UDP) | Syslog: 514 (UDP)
NTP: 123 (UDP) | TFTP: 69 (UDP)
BGP: 179 (TCP) | OSPF: Protocol 89
RIP: UDP 520`;
  }

  if (msg.includes('cisco') && msg.includes('command')) {
    return `Essential Cisco IOS Commands:
show ip route - View routing table
show ip interface brief - Interface status
show vlan brief - VLAN database
show interfaces trunk - Trunk ports
show spanning-tree - STP topology
show ip ospf neighbor - OSPF neighbors
show access-lists - ACL entries
show ip nat translations - NAT table
show ip dhcp binding - DHCP assignments
ping x.x.x.x - Test connectivity
traceroute x.x.x.x - Trace path
copy run start - Save config`;
  }

  if (msg.includes('private') || (msg.includes('ip') && msg.includes('range'))) {
    return `RFC 1918 Private IP Ranges:
Class A: 10.0.0.0/8 (10.0.0.0 - 10.255.255.255)
Class B: 172.16.0.0/12 (172.16.0.0 - 172.31.255.255)
Class C: 192.168.0.0/16 (192.168.0.0 - 192.168.255.255)
Loopback: 127.0.0.1 (tests local TCP/IP stack)
APIPA: 169.254.0.0/16 (assigned when DHCP fails)
These cannot be routed on the public internet - require NAT.`;
  }

  if (msg.includes('ethernet') || msg.includes('frame')) {
    return `Ethernet Frame Structure:
Preamble: 7 bytes (synchronization)
SFD: 1 byte (Start Frame Delimiter)
Destination MAC: 6 bytes
Source MAC: 6 bytes
EtherType: 2 bytes (0x0800=IPv4, 0x0806=ARP, 0x86DD=IPv6)
Data: 46-1500 bytes (payload)
FCS: 4 bytes (CRC error detection)
Total: 64-1518 bytes (1522 with 802.1Q tag)
Minimum: 64 bytes (padded if data < 46 bytes)`;
  }

  if (msg.includes('mac') || msg.includes('address')) {
    return `MAC Address:
- 48 bits (6 bytes), written in hex: 00:1A:2B:3C:4D:5E
- First 3 bytes: OUI (Organizationally Unique Identifier) - identifies manufacturer
- Last 3 bytes: Assigned by manufacturer (unique per device)
- Broadcast MAC: FF:FF:FF:FF:FF:FF
- Multicast MACs start with 01:00:5E (IPv4) or 33:33 (IPv6)
- Switches use MAC addresses for forwarding decisions (CAM table)
- Routers use IP addresses for routing decisions`;
  }

  return `I can help with that networking topic! Here are some areas I can explain in detail:

🌐 **OSI Model** - All 7 layers with protocols and PDUs
🔢 **IP Addressing** - IPv4/IPv6, subnetting, VLSM  
🔀 **Switching** - VLANs, STP, EtherChannel
🛣️ **Routing** - Static, OSPF, administrative distance
🔒 **Security** - ACLs, port security, VPNs, AAA
🌐 **Services** - DHCP, DNS, NAT, NTP, SNMP
📡 **Wireless** - 802.11 standards, WLC, WPA3
🤖 **Automation** - SDN, REST API, Python, Ansible

Try asking: "Explain OSPF" or "How does subnetting work?" or "What ports does DHCP use?"`;
};

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      content: `Welcome to CCNA AI Assistant! 👋\n\nI'm your intelligent networking tutor powered by a comprehensive CCNA knowledge base. I can help you:\n\n• Understand networking concepts from beginner to CCNA level\n• Explain protocols, topologies, and configurations\n• Help with subnetting calculations\n• Prepare for the CCNA 200-301 exam\n• Troubleshoot network issues\n\nWhat would you like to learn today?`,
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text?: string) => {
    const msg = text || input;
    if (!msg.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: msg,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getResponse(msg);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      }]);
      setIsTyping(false);
    }, 800 + Math.random() * 400);
  };

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
            <Bot size={20} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-slate-900 dark:text-white">CCNA AI Assistant</h1>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs text-slate-500">Online · Networking Expert</span>
            </div>
          </div>
        </div>
        <button onClick={() => setMessages([{id:'0',role:'assistant',content:'Chat cleared. Ask me anything about networking!',timestamp:new Date()}])}
          className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors">
          <RefreshCw size={16} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        {messages.map(msg => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-cyan-500' : 'bg-gradient-to-br from-green-500 to-emerald-600'}`}>
              {msg.role === 'user' ? <User size={16} className="text-white" /> : <Bot size={16} className="text-white" />}
            </div>
            <div className={`max-w-[80%] rounded-2xl p-4 ${
              msg.role === 'user'
                ? 'bg-cyan-500 text-white rounded-tr-sm'
                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-tl-sm'
            }`}>
              <pre className={`text-sm whitespace-pre-wrap font-sans leading-relaxed ${msg.role === 'user' ? 'text-white' : 'text-slate-700 dark:text-slate-200'}`}>
                {msg.content}
              </pre>
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
              <Bot size={16} className="text-white" />
            </div>
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl rounded-tl-sm p-4">
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <motion.div key={i} className="w-2 h-2 bg-slate-400 rounded-full"
                    animate={{ y: [-3, 0, -3] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions */}
      <div className="py-3 flex gap-2 overflow-x-auto scrollbar-hide">
        {suggestedQuestions.map(q => (
          <button
            key={q}
            onClick={() => sendMessage(q)}
            className="flex-shrink-0 text-xs px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full border border-slate-200 dark:border-slate-700 hover:border-cyan-500/50 transition-all whitespace-nowrap"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          placeholder="Ask about any networking topic..."
          className="flex-1 px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/50"
        />
        <button
          onClick={() => sendMessage()}
          disabled={!input.trim() || isTyping}
          className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-2xl flex items-center justify-center disabled:opacity-50 hover:opacity-90 transition-opacity"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
