export type TopicContentData = {
  title: string;
  intro: string;
  sections: ContentSection[];
  cliExamples?: CLIExample[];
  keyPoints: string[];
  realWorldExample?: string;
};

export type ContentSection = {
  heading: string;
  body: string;
  table?: TableData;
  code?: string;
  codeLanguage?: string;
};

export type CLIExample = {
  title: string;
  commands: string[];
  output?: string;
};

export type TableData = {
  headers: string[];
  rows: string[][];
};

export const topicContent: Record<string, TopicContentData> = {
  'networking-intro': {
    title: 'What is Computer Networking?',
    intro: 'A computer network is a collection of interconnected devices (computers, servers, routers, switches) that can share resources and communicate with each other. Networking is the backbone of the modern digital world — from browsing the web to streaming video to sending emails, every digital communication relies on a network.',
    sections: [
      {
        heading: 'Definition and Core Purpose',
        body: `A network exists to enable two fundamental capabilities:

**1. Resource Sharing**: Devices on a network can share hardware (printers, storage), software (applications), and data (files, databases) without needing to physically transfer media.

**2. Communication**: Users can exchange information in real time through email, messaging, video calls, and collaborative tools.

Modern networks range from two computers connected in a home to the global Internet, which connects billions of devices worldwide.`,
      },
      {
        heading: 'Why Networking Matters',
        body: `Without networking:
- Every computer would be an island — unable to share data without physical media
- The internet as we know it would not exist
- Cloud computing, streaming, online gaming, e-commerce — none of these would be possible
- Enterprise collaboration tools (email, video conferencing) could not function

Networking is fundamental to every modern IT system. As a network engineer, you are the person who designs, builds, manages, and troubleshoots these systems.`,
      },
      {
        heading: 'Network Components Overview',
        body: `Every network consists of:

**End Devices (Hosts)**: Computers, phones, servers, printers — devices that originate or consume data
**Intermediary Devices**: Routers, switches, firewalls — devices that forward data between end devices  
**Media**: The physical (or wireless) paths data travels — copper cables, fiber optic, radio waves
**Protocols**: The rules that govern communication — TCP/IP, HTTP, DNS, and many more

Understanding how these components interact is the foundation of networking.`,
      },
      {
        heading: 'Types of Networks by Size',
        body: `Networks are classified by geographic scope:

**PAN** (Personal Area Network): 1-10m. Bluetooth headphones to your phone.
**LAN** (Local Area Network): Up to 1km. Your home or office network.
**CAN** (Campus Area Network): Up to 5km. A university or corporate campus.
**MAN** (Metropolitan Area Network): Up to 50km. A city-wide network.
**WAN** (Wide Area Network): Unlimited. The Internet, or a company's global network.`,
        table: {
          headers: ['Type', 'Scale', 'Example', 'Typical Speed'],
          rows: [
            ['PAN', '1-10 meters', 'Bluetooth, USB', 'Up to 3 Mbps'],
            ['LAN', 'Building/Campus', 'Home/Office network', '1-100 Gbps'],
            ['MAN', 'City', 'Metro Ethernet', '100 Mbps - 10 Gbps'],
            ['WAN', 'Countries/Global', 'Internet', 'Varies (1 Mbps - 100 Gbps+)'],
          ],
        },
      },
      {
        heading: 'The History of Networking',
        body: `**1960s — ARPANET**: The US Department of Defense funded ARPANET, the predecessor to the Internet, to create a fault-tolerant communication network. First message sent in 1969.

**1970s — TCP/IP**: Vint Cerf and Bob Kahn developed TCP/IP, the protocol suite that would become the foundation of the Internet.

**1980s — Ethernet & PCs**: Ethernet (invented at Xerox PARC, standardized as IEEE 802.3) became the dominant LAN technology. Personal computers made networking mainstream.

**1990s — The World Wide Web**: Tim Berners-Lee invented HTTP and HTML at CERN in 1989. The World Wide Web launched in 1991, triggering explosive internet growth.

**2000s — Broadband & WiFi**: DSL and cable broadband replaced dial-up. 802.11 WiFi became ubiquitous.

**2010s — Cloud & Mobile**: Smartphones connected billions of new users. Cloud services (AWS, Azure, Google Cloud) transformed enterprise IT.

**2020s — SD-WAN, 5G, AI-Driven Networks**: Software-defined networking, 5G, and AI-based network management are the current frontiers.`,
      },
    ],
    keyPoints: [
      'A network connects devices to enable resource sharing and communication',
      'Networks are classified by size: PAN, LAN, CAN, MAN, WAN',
      'The Internet is the world\'s largest WAN, built on TCP/IP protocols',
      'ARPANET (1969) was the forerunner of today\'s internet',
      'Network engineers design, implement, and maintain these systems',
    ],
    realWorldExample: 'When you open a browser and type google.com, your computer uses DNS to resolve the name to an IP address, sends an HTTP request through your LAN to your router, which forwards it across the ISP\'s WAN to Google\'s servers. The response travels back the same way. All of this happens in milliseconds across multiple network types.',
  },

  'osi-model': {
    title: 'The OSI Model — All 7 Layers',
    intro: 'The OSI (Open Systems Interconnection) model is a conceptual framework that standardizes how different network systems communicate. Created by the International Organization for Standardization (ISO) in 1984, it divides network communication into 7 distinct layers, each with specific responsibilities.',
    sections: [
      {
        heading: 'Why the OSI Model?',
        body: `Before the OSI model, different vendors created proprietary, incompatible networking systems. IBM\'s network wouldn\'t communicate with DEC\'s network.

The OSI model solved this by:
- **Standardizing** how devices communicate across vendors
- **Breaking complexity** into manageable, understandable layers
- **Enabling troubleshooting** — "the problem is at Layer 3" pinpoints exactly where to look
- **Promoting interoperability** — any device implementing the same layer spec can communicate

Every networking certification (CCNA, CCNP, etc.) relies heavily on OSI model knowledge. It\'s the universal language of network troubleshooting.`,
      },
      {
        heading: 'Layer 1 — Physical Layer',
        body: `**Purpose**: Transmit raw bits over a physical medium.

**What it does**:
- Defines the electrical/optical signals that represent 0s and 1s
- Specifies cable types, connectors, pin layouts, voltage levels
- Deals with signal timing, modulation, and transmission rates

**Devices**: Hubs, repeaters, cables, fiber optic, wireless antennas

**PDU**: Bits

**Examples**: 
- Ethernet cable (1000BASE-T)
- Fiber optic (1000BASE-SX)  
- WiFi radio waves (802.11ac)
- Voltage levels (5V = 1, 0V = 0)

**Key protocols/standards**: RS-232, USB, DSL, 802.11 (physical layer), SONET`,
      },
      {
        heading: 'Layer 2 — Data Link Layer',
        body: `**Purpose**: Reliable node-to-node data transfer within a single network segment.

**What it does**:
- Frames data for transmission (adds header + trailer)
- MAC addressing — uniquely identifies devices on a local segment
- Error detection using CRC (Cyclic Redundancy Check) in the frame trailer
- Access control — who can transmit on the shared medium (CSMA/CD for Ethernet)
- Can be divided into two sublayers: LLC (Logical Link Control) and MAC

**Devices**: Switches, bridges, NICs (Network Interface Cards)

**PDU**: Frame

**Key protocols**: Ethernet (IEEE 802.3), WiFi (802.11), PPP, HDLC, 802.1Q (VLANs), STP (802.1D)`,
      },
      {
        heading: 'Layer 3 — Network Layer',
        body: `**Purpose**: Logical addressing and routing packets across multiple networks.

**What it does**:
- IP addressing — assigns logical addresses to devices (IPv4, IPv6)
- Routing — determines the best path to the destination
- Fragmentation — breaks large packets into smaller ones if needed
- Does NOT guarantee delivery (that\'s TCP\'s job at Layer 4)

**Devices**: Routers, Layer 3 switches

**PDU**: Packet

**Key protocols**: IPv4, IPv6, ICMP, OSPF, EIGRP, BGP, RIP`,
      },
      {
        heading: 'Layer 4 — Transport Layer',
        body: `**Purpose**: End-to-end communication and data reliability between applications.

**What it does**:
- **TCP** (Transmission Control Protocol): 
  - Connection-oriented (3-way handshake: SYN, SYN-ACK, ACK)
  - Reliable — acknowledgments, retransmission, sequencing
  - Flow control — prevents sender from overwhelming receiver
  - Used by: HTTP, HTTPS, FTP, SSH, SMTP, DNS (zone transfers)

- **UDP** (User Datagram Protocol):
  - Connectionless — no handshake, just send
  - Unreliable — no acknowledgments or retransmission
  - Faster, lower overhead
  - Used by: DNS (queries), DHCP, TFTP, SNMP, streaming, gaming

**PDU**: Segment (TCP) / Datagram (UDP)

**Port Numbers**: 
- Well-known ports: 0-1023 (HTTP=80, HTTPS=443, SSH=22)
- Registered ports: 1024-49151
- Dynamic/Private: 49152-65535`,
      },
      {
        heading: 'Layer 5 — Session Layer',
        body: `**Purpose**: Establish, manage, and terminate sessions between applications.

**What it does**:
- Creates and maintains a session (dialog) between two applications
- Handles session checkpointing and recovery
- Manages full-duplex or half-duplex communication
- Authentication at the session level

**Examples**: 
- NetBIOS
- RPC (Remote Procedure Call)
- SQL sessions
- NFS (Network File System)
- H.245 (used in VoIP call setup)

**Note**: In the TCP/IP model, Sessions are handled by the Application layer. Many modern protocols embed session management within themselves (e.g., TLS handles both presentation and session concerns).`,
      },
      {
        heading: 'Layer 6 — Presentation Layer',
        body: `**Purpose**: Data formatting, encryption, and compression.

**What it does**:
- **Translation**: Converts data between application format and network format
  - Character encoding: ASCII, Unicode (UTF-8)
  - Image formats: JPEG, PNG, GIF
  - Video formats: MPEG, H.264
- **Encryption/Decryption**: SSL/TLS encryption happens here
- **Compression**: Reduces data size for faster transmission

**Examples**:
- SSL/TLS (encryption)
- JPEG, GIF, PNG (image formatting)
- ASCII, Unicode (text encoding)
- MPEG, QuickTime (video encoding)

**Note**: In practice, most modern protocols integrate presentation functions directly (e.g., HTTPS handles encryption within the application layer).`,
      },
      {
        heading: 'Layer 7 — Application Layer',
        body: `**Purpose**: Interface between the network and end-user applications.

**What it does**:
- Provides services directly to user applications
- Handles application-specific protocols
- NOT the application itself (e.g., Chrome browser) but the protocol it uses (HTTP)

**Key protocols and ports**:
- HTTP (80) / HTTPS (443) — web browsing
- FTP (20/21) — file transfer
- SSH (22) — secure remote access
- Telnet (23) — unsecure remote access (avoid!)
- SMTP (25) — sending email
- DNS (53) — domain name resolution
- DHCP (67/68) — automatic IP configuration
- POP3 (110) — receiving email
- IMAP (143) — receiving email (more features than POP3)
- SNMP (161/162) — network management
- NTP (123) — time synchronization
- Syslog (514) — log messages`,
      },
      {
        heading: 'OSI Model Mnemonics',
        body: `Remember the 7 layers with these mnemonics:

**Top to Bottom (7→1)**:
"**A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing"
- **A**pplication, **P**resentation, **S**ession, **T**ransport, **N**etwork, **D**ata Link, **P**hysical

**Bottom to Top (1→7)**:
"**P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way"
- **P**hysical, **D**ata Link, **N**etwork, **T**ransport, **S**ession, **P**resentation, **A**pplication`,
        table: {
          headers: ['Layer', 'Name', 'PDU', 'Key Devices', 'Key Protocols'],
          rows: [
            ['7', 'Application', 'Data', 'Hosts', 'HTTP, DNS, DHCP, FTP, SSH'],
            ['6', 'Presentation', 'Data', 'Hosts', 'SSL/TLS, JPEG, ASCII'],
            ['5', 'Session', 'Data', 'Hosts', 'NetBIOS, RPC, SQL'],
            ['4', 'Transport', 'Segment/Datagram', 'Hosts', 'TCP, UDP'],
            ['3', 'Network', 'Packet', 'Router', 'IP, ICMP, OSPF, BGP'],
            ['2', 'Data Link', 'Frame', 'Switch, Bridge', 'Ethernet, 802.1Q, STP'],
            ['1', 'Physical', 'Bits', 'Hub, Repeater', 'RS-232, DSL, 802.11'],
          ],
        },
      },
    ],
    cliExamples: [
      {
        title: 'Troubleshoot Layer 3 connectivity with ping (ICMP)',
        commands: ['ping 192.168.1.1', 'ping 8.8.8.8'],
        output: 'Type escape sequence to abort.\nSending 5, 100-byte ICMP Echos to 192.168.1.1, timeout is 2 seconds:\n!!!!!\nSuccess rate is 100 percent (5/5), round-trip min/avg/max = 1/2/4 ms',
      },
      {
        title: 'Trace the path (Layer 3 routing)',
        commands: ['traceroute 8.8.8.8'],
        output: 'Tracing the route to 8.8.8.8\n  1 192.168.1.1 4 msec 2 msec 2 msec\n  2 10.0.0.1 10 msec 8 msec 9 msec\n  3 8.8.8.8 15 msec 14 msec 15 msec',
      },
    ],
    keyPoints: [
      'The OSI model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application',
      'Each layer has a specific PDU: Bits → Frames → Packets → Segments → Data',
      'Routers operate at Layer 3 (Network), Switches at Layer 2 (Data Link)',
      'TCP (Layer 4) provides reliable, ordered delivery; UDP provides fast, connectionless delivery',
      'The OSI model is a reference model — TCP/IP is the actual protocol suite used on the Internet',
      'Data encapsulation adds headers at each layer as data moves down; decapsulation strips them as it moves up',
    ],
    realWorldExample: 'When you visit https://cisco.com: Chrome (Layer 7, HTTP) → TLS encrypts the data (Layer 6) → TCP creates a session (Layer 5+4, SYN-SYN/ACK-ACK) → IP routes the packet to Cisco\'s server (Layer 3) → Ethernet frames carry it on each segment (Layer 2) → Electrical signals on the wire (Layer 1). Each layer adds its own header information.',
  },

  'ipv4-basics': {
    title: 'IPv4 Addressing Fundamentals',
    intro: 'IPv4 (Internet Protocol version 4) is the fourth revision of the Internet Protocol and has been the dominant addressing system for the Internet since the early 1980s. An IPv4 address is a 32-bit number that uniquely identifies a device on a network.',
    sections: [
      {
        heading: 'IPv4 Address Structure',
        body: `An IPv4 address consists of **32 binary bits**, written as four groups of 8 bits (octets) in **dotted decimal notation**.

**Example**: 192.168.10.25

In binary: 
11000000 . 10101000 . 00001010 . 00011001

Each octet can range from 0 to 255 (2^8 = 256 values).

The address has two parts:
- **Network Portion**: Identifies the network (determined by the subnet mask)
- **Host Portion**: Identifies the specific device within that network

For example, with 192.168.10.25/24:
- Network: 192.168.10 (first 24 bits)
- Host: 25 (last 8 bits)`,
      },
      {
        heading: 'IPv4 Address Classes',
        body: `Originally, IPv4 addresses were divided into classes (classful addressing):`,
        table: {
          headers: ['Class', 'First Octet Range', 'Default Mask', 'Network/Host Bits', 'Use'],
          rows: [
            ['A', '1-126', '255.0.0.0 (/8)', '8/24', 'Very large networks (16M+ hosts)'],
            ['B', '128-191', '255.255.0.0 (/16)', '16/16', 'Large networks (65K hosts)'],
            ['C', '192-223', '255.255.255.0 (/24)', '24/8', 'Small networks (254 hosts)'],
            ['D', '224-239', 'N/A', 'N/A', 'Multicast'],
            ['E', '240-255', 'N/A', 'N/A', 'Reserved/Experimental'],
          ],
        },
      },
      {
        heading: 'Special IPv4 Addresses',
        body: `**Loopback**: 127.0.0.0/8 (127.0.0.1 is most used) — traffic sent to self, never goes on the network. Used to test the TCP/IP stack.

**APIPA (Automatic Private IP Addressing)**: 169.254.0.0/16 — automatically assigned when DHCP fails. Indicates a problem with DHCP.

**Limited Broadcast**: 255.255.255.255 — sends to all hosts on local segment. Routers don't forward this.

**Directed Broadcast**: x.x.x.255 — sends to all hosts in a specific subnet. Usually blocked by routers.

**Network Address**: The first address in a subnet (all host bits = 0). Not assignable to a host.

**Private Addresses (RFC 1918)**:
- 10.0.0.0/8 (Class A private)
- 172.16.0.0/12 (Class B private)
- 192.168.0.0/16 (Class C private)`,
      },
      {
        heading: 'Binary-to-Decimal Conversion',
        body: `Each bit position in an octet has a positional value:

**Bit positions (left to right)**: 128, 64, 32, 16, 8, 4, 2, 1

**Example**: Convert 11000000 to decimal
= 128 + 64 + 0 + 0 + 0 + 0 + 0 + 0
= 192

**Example**: Convert 192 to binary
192 ÷ 2 = 96 r0
96 ÷ 2 = 48 r0
48 ÷ 2 = 24 r0
24 ÷ 2 = 12 r0
12 ÷ 2 = 6 r0
6 ÷ 2 = 3 r0
3 ÷ 2 = 1 r1
1 ÷ 2 = 0 r1
Reading remainders bottom-up: 11000000 = 192 ✓`,
      },
      {
        heading: 'Subnet Masks',
        body: `A subnet mask determines which portion of an IP address is the network part and which is the host part.

**Purpose**: 
- Defines the network boundary
- Allows subnetting (dividing a network into smaller subnetworks)

**Format**: 
- Dotted decimal: 255.255.255.0
- CIDR prefix notation: /24 (means 24 bits are set to 1)

**Rule**: Subnet mask bits are always contiguous 1s followed by 0s.
- Valid: 11111111.11111111.11111111.00000000 (255.255.255.0 = /24)
- Invalid: 11111111.10101010.11111111.00000000 (not contiguous)

**AND Operation**: 
To find the network address, AND the IP address with the subnet mask:
IP:   192.168.10.25  = 11000000.10101000.00001010.00011001
Mask: 255.255.255.0  = 11111111.11111111.11111111.00000000
                     AND =================================
Net:  192.168.10.0   = 11000000.10101000.00001010.00000000`,
      },
    ],
    cliExamples: [
      {
        title: 'Configure an IPv4 address on a Cisco interface',
        commands: [
          'Router(config)# interface GigabitEthernet0/0',
          'Router(config-if)# ip address 192.168.1.1 255.255.255.0',
          'Router(config-if)# no shutdown',
          'Router(config-if)# end',
          'Router# show ip interface brief',
        ],
        output: 'Interface              IP-Address      OK? Method Status                Protocol\nGigabitEthernet0/0     192.168.1.1     YES manual up                    up',
      },
    ],
    keyPoints: [
      'IPv4 addresses are 32 bits, written as 4 octets in dotted decimal (e.g., 192.168.1.1)',
      'The subnet mask determines the network and host portions',
      'Private IPs (RFC 1918): 10.x, 172.16-31.x, 192.168.x cannot be routed on the internet',
      '127.0.0.1 is the loopback address; 169.254.x.x is APIPA (DHCP failure)',
      'CIDR notation /24 means 24 network bits; 255.255.255.0 subnet mask',
    ],
    realWorldExample: 'When configuring a home router, you typically assign it 192.168.1.1/24 as the LAN gateway. All devices on your home network get 192.168.1.x addresses. Your router then uses NAT to translate these private addresses to a single public IP assigned by your ISP.',
  },

  'subnetting': {
    title: 'Subnetting — The Complete Guide',
    intro: 'Subnetting is the process of dividing a large network into smaller, more manageable subnetworks (subnets). It is one of the most critical skills for any network engineer and is heavily tested on the CCNA exam.',
    sections: [
      {
        heading: 'Why Subnetting?',
        body: `**Problems with flat (non-subnetted) networks**:
1. **Broadcast storms**: Every broadcast goes to every device. In a /16 network, that\'s 65,534 devices receiving every ARP request.
2. **Security**: All devices are in the same layer 2 domain — no segmentation.
3. **IP waste**: Class A/B networks waste millions of IP addresses.
4. **Troubleshooting complexity**: Hard to isolate problems in one large network.

**Subnetting solves these by**:
- Dividing broadcast domains → reduces broadcast traffic
- Enabling security policies per subnet
- Efficient IP address utilization
- Simplified troubleshooting`,
      },
      {
        heading: 'Subnetting Math',
        body: `**The formula**: Borrow bits from the host portion to create subnets.

**Number of subnets**: 2^n (where n = bits borrowed)
**Hosts per subnet**: 2^h - 2 (where h = remaining host bits; -2 for network and broadcast)

**Example**: Subnet 192.168.1.0/24 into 4 subnets

1. Need 4 subnets → 2^2 = 4, so borrow 2 bits
2. New prefix: /24 + 2 = /26
3. Hosts per subnet: 2^6 - 2 = 62 hosts

**The 4 subnets of 192.168.1.0/26**:
| Subnet | Network Address | Usable Range | Broadcast |
|--------|----------------|--------------|-----------|
| 1 | 192.168.1.0/26 | .1 - .62 | .63 |
| 2 | 192.168.1.64/26 | .65 - .126 | .127 |
| 3 | 192.168.1.128/26 | .129 - .190 | .191 |
| 4 | 192.168.1.192/26 | .193 - .254 | .255 |`,
      },
      {
        heading: 'The Subnet Cheat Sheet',
        body: `Memorize this table for the CCNA exam:`,
        table: {
          headers: ['Prefix', 'Subnet Mask', 'Hosts/Subnet', 'Subnets from /24', 'Block Size'],
          rows: [
            ['/24', '255.255.255.0', '254', '1', '256'],
            ['/25', '255.255.255.128', '126', '2', '128'],
            ['/26', '255.255.255.192', '62', '4', '64'],
            ['/27', '255.255.255.224', '30', '8', '32'],
            ['/28', '255.255.255.240', '14', '16', '16'],
            ['/29', '255.255.255.248', '6', '32', '8'],
            ['/30', '255.255.255.252', '2', '64', '4'],
            ['/31', '255.255.255.254', '2*', '128', '2'],
            ['/32', '255.255.255.255', '1 (host)', '256', '1'],
          ],
        },
      },
      {
        heading: 'VLSM — Variable Length Subnet Masking',
        body: `VLSM allows different subnets in the same network to have different prefix lengths, enabling efficient IP address allocation.

**Problem**: You have 192.168.1.0/24 and need:
- Subnet A: 60 hosts (Sales)
- Subnet B: 28 hosts (IT)  
- Subnet C: 12 hosts (Management)
- Subnet D: 2 hosts (WAN link)

**Solution with VLSM**:
1. Subnet A (60 hosts): Need /26 (62 hosts) → 192.168.1.0/26 (.1-.62)
2. Subnet B (28 hosts): Need /27 (30 hosts) → 192.168.1.64/27 (.65-.94)
3. Subnet C (12 hosts): Need /28 (14 hosts) → 192.168.1.96/28 (.97-.110)
4. Subnet D (2 hosts): Need /30 (2 hosts) → 192.168.1.112/30 (.113-.114)

Total used: 64+32+16+4 = 116 addresses out of 256 (45% utilization vs 25% with fixed /26)

**Rule**: Always start with the LARGEST subnet first to avoid address space fragmentation.`,
      },
    ],
    cliExamples: [
      {
        title: 'Verify subnet configuration',
        commands: ['Router# show ip interface brief', 'Router# show ip route', 'Router# show interfaces GigabitEthernet0/0'],
      },
    ],
    keyPoints: [
      'Subnetting divides a network into smaller broadcast domains',
      'Formula: Borrow n bits → 2^n subnets, 2^h-2 hosts (h = remaining host bits)',
      'VLSM allows different subnet sizes in the same network for efficient IP use',
      'Always subnet largest to smallest when using VLSM',
      '/30 (2 hosts) is used for point-to-point WAN links; /31 for special p-t-p (RFC 3021)',
      'Practice subnetting until you can do it in 30 seconds — it\'s critical for the exam',
    ],
    realWorldExample: 'An enterprise network with 172.16.0.0/16 might be subnetted into: 172.16.1.0/24 (HQ LAN), 172.16.2.0/24 (Remote office), 172.16.3.0/30 (WAN link between HQ and remote), 172.16.10.0/24 (DMZ/servers). Each subnet is a separate broadcast domain with specific security policies.',
  },

  'routing-basics': {
    title: 'How Routers Work — Routing Fundamentals',
    intro: 'Routing is the process of selecting the best path to forward packets from source to destination across one or more networks. Routers are Layer 3 devices that make these forwarding decisions based on the destination IP address in each packet.',
    sections: [
      {
        heading: 'Router Architecture',
        body: `A router has several key components:

**Interfaces**: Physical (and logical) ports that connect to different networks. Each interface has its own IP address in a different subnet.

**Routing Table (RIB - Routing Information Base)**: A database of known networks and how to reach them. The router consults this for every forwarding decision.

**Forwarding Table (FIB - Forwarding Information Base)**: The optimized version of the routing table used for actual fast-path forwarding.

**CPU (Control Plane)**: Runs routing protocols, processes management traffic, builds/maintains routing table.

**ASICs (Data Plane)**: High-speed dedicated chips that perform the actual packet forwarding at wire speed.

**RAM**: Stores routing table, running configuration, packet buffers.

**Flash**: Stores the IOS image and startup configuration.`,
      },
      {
        heading: 'The Routing Table',
        body: `Every entry in the routing table contains:
- **Network**: The destination network address
- **Subnet mask/prefix**: The network boundary
- **Next hop**: The IP address of the next router to forward to
- **Exit interface**: The local interface to forward out
- **Administrative Distance (AD)**: Trustworthiness of the routing source
- **Metric**: The cost of reaching the network via this route

**Route Types**:
- **C** — Directly Connected (AD: 0) — networks on the router\'s own interfaces
- **L** — Local (AD: 0) — the specific /32 IP of the router\'s interface (IOS 15+)
- **S** — Static (AD: 1) — manually configured by administrator
- **O** — OSPF (AD: 110) — learned via OSPF routing protocol
- **D** — EIGRP (AD: 90) — learned via EIGRP
- **R** — RIP (AD: 120) — learned via RIP
- **B** — BGP (iBGP: 200, eBGP: 20)`,
      },
      {
        heading: 'Administrative Distance',
        body: `When multiple routing sources provide routes to the same network, the router uses **Administrative Distance** to pick the most trustworthy source.

**Lower AD = More Preferred**`,
        table: {
          headers: ['Route Source', 'Default AD'],
          rows: [
            ['Directly Connected', '0'],
            ['Static Route', '1'],
            ['External BGP (eBGP)', '20'],
            ['EIGRP (Internal)', '90'],
            ['OSPF', '110'],
            ['IS-IS', '115'],
            ['RIP', '120'],
            ['EIGRP (External)', '170'],
            ['Internal BGP (iBGP)', '200'],
            ['Unknown/Unreachable', '255'],
          ],
        },
      },
      {
        heading: 'Longest Prefix Match',
        body: `When multiple routes match a destination IP, the router uses the **most specific** (longest prefix) match.

**Example routing table**:
192.168.1.0/24 via 10.0.0.1 (OSPF)
192.168.1.128/25 via 10.0.0.2 (OSPF)
0.0.0.0/0 via 10.0.0.3 (default)

**Packet destined for 192.168.1.200**:
- Does it match 192.168.1.0/24? YES (24-bit match)
- Does it match 192.168.1.128/25? YES (25-bit match)
- Does it match 0.0.0.0/0? YES (0-bit match)
- **Winner: /25 (longest match)** → forward via 10.0.0.2

**Practical importance**: Default routes (/0) match everything but lose to any more specific route. This is how default routing works — it\'s the "route of last resort."`,
      },
      {
        heading: 'Static Route Configuration',
        body: `Static routes are manually configured by the administrator. They are:
- More secure (no routing protocol overhead)
- Appropriate for small, stable networks
- Used for default routes
- Required when routing to stub networks (one path in/out)

**Syntax**: ip route [network] [mask] [next-hop or exit-interface] [AD]

**Types**:
- **Standard static**: ip route 10.1.1.0 255.255.255.0 192.168.1.2
- **Default static**: ip route 0.0.0.0 0.0.0.0 192.168.1.1
- **Floating static** (backup): ip route 10.1.1.0 255.255.255.0 192.168.2.2 **200** (AD higher than primary)`,
        code: `! Configure static route
Router(config)# ip route 192.168.2.0 255.255.255.0 10.0.0.2

! Configure default route (gateway of last resort)
Router(config)# ip route 0.0.0.0 0.0.0.0 10.0.0.1

! Floating static route (backup, higher AD)
Router(config)# ip route 192.168.2.0 255.255.255.0 10.0.1.2 200

! Verify
Router# show ip route
Router# show ip route static`,
        codeLanguage: 'cisco',
      },
    ],
    cliExamples: [
      {
        title: 'View the routing table',
        commands: ['Router# show ip route'],
        output: `Codes: C - connected, S - static, R - RIP, O - OSPF
Gateway of last resort is 10.0.0.1 to network 0.0.0.0

C    192.168.1.0/24 is directly connected, GigabitEthernet0/0
L    192.168.1.1/32 is directly connected, GigabitEthernet0/0
S    192.168.2.0/24 [1/0] via 10.0.0.2
O    10.10.10.0/24 [110/2] via 10.0.0.3, GigabitEthernet0/1
S*   0.0.0.0/0 [1/0] via 10.0.0.1`,
      },
    ],
    keyPoints: [
      'Routers make forwarding decisions based on destination IP addresses using the routing table',
      'Administrative Distance determines which routing source is most trusted (lower = better)',
      'Longest prefix match selects the most specific route',
      'Static routes: manually configured, AD=1, best for small/stub networks',
      'Dynamic routing protocols (OSPF, EIGRP) automatically discover and update routes',
      'The default route (0.0.0.0/0) is used when no more specific route matches',
    ],
    realWorldExample: 'An ISP router receives a packet for 8.8.8.8. It checks its routing table: it has a /20 route for 8.8.0.0/20 via one path, and a /24 route for 8.8.8.0/24 via another path. It forwards via the /24 (longest match), which takes the optimal path to Google\'s DNS server.',
  },

  'vlan-basics': {
    title: 'VLAN Fundamentals',
    intro: 'A VLAN (Virtual Local Area Network) is a logical grouping of devices regardless of their physical location, creating separate broadcast domains within a single physical switch infrastructure.',
    sections: [
      {
        heading: 'What is a VLAN?',
        body: `Without VLANs, every device connected to the same switch is in the same broadcast domain. This creates problems:
- All ARP requests, DHCP broadcasts, and other Layer 2 broadcasts go to every device
- No security segmentation — Finance and HR computers can communicate freely
- Difficult to implement quality of service policies

**VLANs solve this** by creating virtual separate switches within one physical switch:
- Each VLAN is its own broadcast domain
- VLANs provide security (devices in different VLANs can\'t communicate without a router)
- Logical grouping regardless of physical location (Finance users on floor 1 and floor 3 can be in the same VLAN)
- VLANs are implemented in IEEE 802.1Q standard`,
      },
      {
        heading: 'VLAN Types',
        body: `**Data VLAN** (User VLAN): Carries user-generated traffic. Most common type.

**Default VLAN**: VLAN 1. All switch ports belong to VLAN 1 by default. Cannot be deleted. Best practice: don\'t use VLAN 1 for user traffic.

**Native VLAN**: The VLAN that sends untagged traffic over a trunk link. Default is VLAN 1. Should be changed for security.

**Management VLAN**: Used for switch management traffic (SSH, Telnet, SNMP). Should be separate from user VLANs.

**Voice VLAN**: Dedicated VLAN for VoIP phones. Provides QoS and separation from data traffic.

**Reserved VLANs**: 1002-1005 (for older Token Ring and FDDI), 1006-4094 (extended range, requires VTP transparent mode or VTP v3).`,
      },
      {
        heading: 'Access Ports vs Trunk Ports',
        body: `**Access Port**: 
- Belongs to exactly ONE VLAN
- Connected to end devices (PCs, printers, phones)
- Frames are sent/received WITHOUT a VLAN tag
- Switch adds/removes VLAN tag internally

**Trunk Port**:
- Carries traffic for MULTIPLE VLANs
- Connected between switches, or switch to router/firewall
- Frames are tagged with the VLAN ID using 802.1Q
- Exception: Native VLAN traffic is untagged

**802.1Q Tag Structure** (4 bytes added to Ethernet frame):
- TPID (2 bytes): Always 0x8100 — identifies as 802.1Q tagged frame
- PCP (3 bits): Priority Code Point (QoS)
- DEI (1 bit): Drop Eligible Indicator
- VID (12 bits): VLAN ID (0-4095, 1-4094 usable)`,
      },
    ],
    cliExamples: [
      {
        title: 'Full VLAN configuration',
        commands: [
          '! Create VLANs',
          'Switch(config)# vlan 10',
          'Switch(config-vlan)# name SALES',
          'Switch(config-vlan)# exit',
          'Switch(config)# vlan 20',
          'Switch(config-vlan)# name IT',
          'Switch(config-vlan)# exit',
          '',
          '! Configure access port',
          'Switch(config)# interface GigabitEthernet0/1',
          'Switch(config-if)# switchport mode access',
          'Switch(config-if)# switchport access vlan 10',
          'Switch(config-if)# exit',
          '',
          '! Configure trunk port',
          'Switch(config)# interface GigabitEthernet0/24',
          'Switch(config-if)# switchport mode trunk',
          'Switch(config-if)# switchport trunk native vlan 99',
          'Switch(config-if)# switchport trunk allowed vlan 10,20',
          '',
          '! Verify',
          'Switch# show vlan brief',
          'Switch# show interfaces trunk',
        ],
      },
    ],
    keyPoints: [
      'VLANs create separate broadcast domains within a single physical switch',
      'VLANs provide security, performance, and flexibility',
      'Access ports belong to one VLAN; trunk ports carry multiple VLANs using 802.1Q',
      'Native VLAN traffic is sent untagged on trunks (security risk if misconfigured)',
      'Inter-VLAN routing requires a Layer 3 device (router or Layer 3 switch)',
      'VLAN 1 is the default — change native VLAN and management VLAN away from VLAN 1',
    ],
    realWorldExample: 'A hospital network uses VLANs: VLAN 10 (Medical devices), VLAN 20 (Patient records), VLAN 30 (Staff), VLAN 40 (Guest WiFi). Patient records are isolated from guest WiFi even though both connect to the same switches. ACLs on the router between VLANs ensure medical devices can\'t be reached from the guest network.',
  },

  'ospf-overview': {
    title: 'OSPF — Open Shortest Path First',
    intro: 'OSPF (Open Shortest Path First) is a link-state, interior gateway routing protocol standardized as RFC 2328 for IPv4 (OSPFv2) and RFC 5340 for IPv6 (OSPFv3). It is the most widely deployed enterprise routing protocol and heavily tested on the CCNA exam.',
    sections: [
      {
        heading: 'OSPF Characteristics',
        body: `**Protocol type**: Link-state (each router knows the complete network topology)
**Algorithm**: Dijkstra\'s Shortest Path First (SPF) algorithm
**Standard**: Open standard (RFC 2328 for v2, RFC 5340 for v3)
**Administrative Distance**: 110
**Metric**: Cost (based on interface bandwidth)
**Updates**: Triggered (only when topology changes), not periodic
**Convergence**: Fast (compared to RIP)
**Scalability**: Supports hierarchical design using areas
**Authentication**: MD5 and SHA authentication supported

**Advantages over RIP**:
- No hop count limit (RIP max = 15)
- Faster convergence
- Classless (supports VLSM/CIDR)
- Hierarchical design reduces database size and SPF calculations
- No routing loops (link-state protocols are loop-free by design)`,
      },
      {
        heading: 'OSPF Areas',
        body: `OSPF uses a **two-level hierarchy** to scale in large networks:

**Backbone Area (Area 0)**:
- The core of the OSPF network
- ALL other areas MUST connect to Area 0
- All inter-area traffic passes through Area 0
- Also called the backbone

**Non-Backbone Areas (Area 1, 2, 3...)**:
- Connect to Area 0 via ABRs
- Have their own link-state database
- Reduce SPF calculations — topology changes in Area 1 only trigger SPF recalculation in Area 1

**Router Roles**:
- **IR (Internal Router)**: All interfaces in same area
- **ABR (Area Border Router)**: Connects two or more areas (must include Area 0)
- **ASBR (AS Boundary Router)**: Redistributes routes from other protocols into OSPF
- **Backbone Router**: At least one interface in Area 0

**Benefits of multiple areas**:
- Smaller link-state databases per area
- Less frequent SPF calculations
- Summarization at ABRs reduces route table size`,
      },
      {
        heading: 'OSPF Neighbor Formation (Hello Protocol)',
        body: `OSPF routers discover neighbors using **Hello packets** sent to multicast 224.0.0.5 (all OSPF routers).

**Hello packet interval**: 10 seconds on broadcast/point-to-point, 30 seconds on NBMA networks
**Dead interval**: 4x Hello interval (40 or 120 seconds)

**Requirements to form adjacency**:
1. Same Area ID
2. Same subnet/prefix length
3. Same Hello and Dead timers
4. Same authentication type and password
5. Same MTU (on some implementations)
6. Unique Router IDs

**Neighbor States**:
1. **Down**: No Hellos received
2. **Init**: Hello received but my Router ID not in it
3. **2-Way**: Bidirectional — I see myself in neighbor\'s Hello; DR/BDR election here
4. **ExStart**: Master/slave negotiation using DBD
5. **Exchange**: DBD (Database Description) packets exchanged
6. **Loading**: LSR (Link State Request) and LSU (Link State Update) exchanged
7. **Full**: Link-state databases synchronized — NORMAL OPERATING STATE`,
      },
      {
        heading: 'DR and BDR Election',
        body: `On multi-access networks (Ethernet), OSPF elects a **Designated Router (DR)** and **Backup DR (BDR)** to reduce adjacencies.

Without DR/BDR: On a segment with N routers, you need N(N-1)/2 full adjacencies.
With DR/BDR: All routers form full adjacency ONLY with DR and BDR.

**Election process**:
1. Router with highest **OSPF priority** becomes DR (default priority = 1)
2. If tie, highest **Router ID** wins
3. Priority 0 = never become DR
4. Router ID = highest IP on loopback (preferred) or highest active interface IP; or manually configured

**Non-preemptive**: DR/BDR don\'t change when a higher priority router joins (election is sticky)

**Multicast addresses**:
- 224.0.0.5: All OSPF routers (DROthers send to this)
- 224.0.0.6: DR and BDR only (used for LSU updates to DR/BDR)`,
      },
      {
        heading: 'OSPF Cost Calculation',
        body: `OSPF metric = **Cost = Reference Bandwidth / Interface Bandwidth**

**Default reference bandwidth**: 100 Mbps (10^8 bps)

| Interface | Bandwidth | Default Cost |
|-----------|-----------|--------------|
| 10 Mbps (Ethernet) | 10 Mbps | 10 |
| 100 Mbps (FastEthernet) | 100 Mbps | **1** |
| 1 Gbps (GigabitEthernet) | 1000 Mbps | **1** |
| 10 Gbps | 10000 Mbps | **1** |

**Problem**: FastEthernet, GigEthernet, and 10GigE all have cost 1 with default reference bandwidth!

**Solution**: Change reference bandwidth:
\`\`\`
router ospf 1
 auto-cost reference-bandwidth 10000  ! 10 Gbps = cost 1
\`\`\`

**Path cost** = Sum of all interface costs from source to destination.
OSPF picks the path with the **lowest total cost**.`,
      },
    ],
    cliExamples: [
      {
        title: 'Single-area OSPF configuration',
        commands: [
          '! Enable OSPF',
          'Router(config)# router ospf 1',
          'Router(config-router)# router-id 1.1.1.1',
          '',
          '! Advertise networks (use wildcard mask)',
          'Router(config-router)# network 192.168.1.0 0.0.0.255 area 0',
          'Router(config-router)# network 10.0.0.0 0.0.0.3 area 0',
          '',
          '! Suppress OSPF on user-facing interfaces',
          'Router(config-router)# passive-interface GigabitEthernet0/1',
          '',
          '! Adjust reference bandwidth for Gigabit',
          'Router(config-router)# auto-cost reference-bandwidth 1000',
          '',
          '! Verify',
          'Router# show ip ospf neighbor',
          'Router# show ip ospf database',
          'Router# show ip route ospf',
        ],
        output: `Neighbor ID    Pri   State       Dead Time  Interface
2.2.2.2          1   FULL/DR     00:00:38  GigabitEthernet0/0`,
      },
    ],
    keyPoints: [
      'OSPF is a link-state protocol using Dijkstra\'s algorithm, AD=110',
      'All areas must connect to the backbone Area 0',
      'Routers exchange Hello packets to discover neighbors; must match area, timers, auth',
      'DR/BDR election reduces adjacencies on multi-access networks',
      'OSPF cost = Reference BW (100 Mbps default) / Interface BW',
      'Adjust reference bandwidth to differentiate GigE from FastEthernet',
      'Full adjacency is the goal — troubleshoot if stuck in 2-Way or Exchange states',
    ],
    realWorldExample: 'A bank with three buildings each runs OSPF. Each building is in its own area (Area 1, 2, 3). The core distribution switches act as ABRs connecting to Area 0 (the backbone). Route summarization at each ABR reduces the number of routes advertised, keeping routing tables small and SPF calculations fast.',
  },

  'dhcp': {
    title: 'DHCP — Dynamic Host Configuration Protocol',
    intro: 'DHCP (Dynamic Host Configuration Protocol) automates the assignment of IP addresses, subnet masks, default gateways, DNS servers, and other IP configuration to network hosts. Without DHCP, every device would need to be manually configured.',
    sections: [
      {
        heading: 'DHCP DORA Process',
        body: `DHCP uses a 4-step process called **DORA**:

**1. DISCOVER** (Client → Broadcast):
- Client has no IP, broadcasts to 255.255.255.255 (source: 0.0.0.0)
- "Is there a DHCP server out there?"
- UDP port 68 (client) → port 67 (server)

**2. OFFER** (Server → Broadcast/Unicast):
- Server offers an available IP: "You can have 192.168.1.100/24, GW 192.168.1.1, DNS 8.8.8.8"
- Multiple servers may offer; client takes first offer

**3. REQUEST** (Client → Broadcast):
- Client broadcasts to confirm it accepts the offer
- Also notifies other DHCP servers it didn\'t choose them

**4. ACKNOWLEDGE** (Server → Broadcast/Unicast):
- Server confirms the assignment
- Client can now use the IP address for the lease duration`,
      },
      {
        heading: 'DHCP Server Configuration on Cisco IOS',
        body: `A Cisco router can act as a DHCP server for connected networks.`,
        code: `! Exclude static IP addresses (don't assign these)
ip dhcp excluded-address 192.168.1.1 192.168.1.10

! Create DHCP pool
ip dhcp pool LAN_POOL
 network 192.168.1.0 255.255.255.0
 default-router 192.168.1.1
 dns-server 8.8.8.8 8.8.4.4
 domain-name example.com
 lease 7                          ! 7 days lease

! Verify
show ip dhcp binding              ! See assigned IPs
show ip dhcp pool                 ! Pool statistics
show ip dhcp server statistics    ! Server stats
debug ip dhcp server events       ! Real-time debugging`,
        codeLanguage: 'cisco',
      },
      {
        heading: 'DHCP Relay Agent',
        body: `**Problem**: DHCP DISCOVER is a broadcast — routers don\'t forward broadcasts!

**Solution**: DHCP Relay Agent (ip helper-address)

When a router interface receives a DHCP broadcast:
1. The router converts it to a unicast packet
2. Forwards it to the configured DHCP server
3. The server responds via unicast back to the router
4. Router relays the response to the client

**Configuration**:
\`\`\`
! On the interface facing the clients (not the server)
interface GigabitEthernet0/0
 ip helper-address 10.1.1.100    ! IP of DHCP server
\`\`\`

This allows one central DHCP server to serve multiple subnets.`,
      },
    ],
    cliExamples: [
      {
        title: 'Complete DHCP server setup with relay',
        commands: [
          '! On the DHCP Server Router:',
          'Router(config)# ip dhcp excluded-address 192.168.10.1 192.168.10.10',
          'Router(config)# ip dhcp pool VLAN10',
          'Router(dhcp-config)# network 192.168.10.0 255.255.255.0',
          'Router(dhcp-config)# default-router 192.168.10.1',
          'Router(dhcp-config)# dns-server 8.8.8.8',
          'Router(dhcp-config)# lease 1',
          '',
          '! On the relay router (where clients are):',
          'Router(config)# interface GigabitEthernet0/1',
          'Router(config-if)# ip helper-address 10.0.0.100',
        ],
      },
    ],
    keyPoints: [
      'DHCP automates IP address assignment using DORA: Discover, Offer, Request, Acknowledge',
      'DHCP operates on UDP port 67 (server) and port 68 (client)',
      'ip dhcp excluded-address prevents those IPs from being assigned',
      'ip helper-address relays DHCP broadcasts to a remote DHCP server',
      'DHCP lease time determines how long a client keeps its IP before renewal',
      'Stale DHCP bindings can cause issues — use clear ip dhcp binding * to reset',
    ],
    realWorldExample: 'When you connect to a hotel WiFi, your phone sends a DHCP Discover broadcast. The wireless controller relays it (ip helper-address) to a central DHCP server. The server assigns an IP from the hotel\'s guest VLAN pool, provides the gateway and DNS, and your phone gets online — all within milliseconds.',
  },

  'standard-acl': {
    title: 'Standard Access Control Lists',
    intro: 'An ACL (Access Control List) is an ordered list of permit and deny statements applied to a router interface to filter network traffic. Standard ACLs filter traffic based ONLY on the source IP address.',
    sections: [
      {
        heading: 'ACL Concepts',
        body: `**How ACLs work**:
1. Packets are compared to ACL entries **top-down** in order
2. First match wins — processing stops
3. If no match → **implicit deny** (all traffic denied)
4. ACLs are applied **inbound** or **outbound** on a specific interface

**Types of ACLs**:
- **Standard**: Filter source IP only (numbers 1-99, 1300-1999)
- **Extended**: Filter source/destination IP, protocol, and ports (100-199, 2000-2699)
- **Named**: More descriptive than numbered; can be edited

**Placement Rules**:
- **Standard ACL**: Place CLOSE TO DESTINATION (since it only checks source)
- **Extended ACL**: Place CLOSE TO SOURCE (to drop traffic early and save bandwidth)`,
      },
      {
        heading: 'Wildcard Masks',
        body: `ACLs use **wildcard masks** (inverse of subnet masks) to match a range of addresses.

**Rule**: 0 = match exactly, 1 = ignore (wildcard)

**Examples**:
- Match exact host: 192.168.1.5 **0.0.0.0** (or use keyword "host")
- Match /24 subnet: 192.168.1.0 **0.0.0.255**
- Match /25 subnet: 192.168.1.0 **0.0.0.127**
- Match all hosts: 0.0.0.0 **255.255.255.255** (or use keyword "any")

**Quick calculation**: Wildcard = 255.255.255.255 - Subnet Mask
For /26 (255.255.255.192): 255.255.255.255 - 255.255.255.192 = **0.0.0.63**`,
      },
      {
        heading: 'Standard ACL Configuration',
        body: `Standard ACL denies VLAN 10 (192.168.10.0/24) from accessing the server at 172.16.1.100.`,
        code: `! Numbered Standard ACL
Router(config)# access-list 10 deny 192.168.10.0 0.0.0.255
Router(config)# access-list 10 permit any

! Apply to interface (inbound on G0/0 = check traffic coming in)
Router(config)# interface GigabitEthernet0/0
Router(config-if)# ip access-group 10 in

! Named Standard ACL (preferred - easier to manage)
Router(config)# ip access-list standard BLOCK_VLAN10
Router(config-std-nacl)# deny 192.168.10.0 0.0.0.255
Router(config-std-nacl)# permit any

Router(config)# interface GigabitEthernet0/1
Router(config-if)# ip access-group BLOCK_VLAN10 out

! Verify
Router# show access-lists
Router# show ip interface GigabitEthernet0/0 | include access list`,
        codeLanguage: 'cisco',
      },
    ],
    cliExamples: [
      {
        title: 'Permit only specific hosts, deny rest',
        commands: [
          'Router(config)# access-list 50 permit host 192.168.1.10',
          'Router(config)# access-list 50 permit host 192.168.1.11',
          'Router(config)# access-list 50 deny any',
          'Router(config)# line vty 0 4',
          'Router(config-line)# access-class 50 in',
        ],
      },
    ],
    keyPoints: [
      'Standard ACLs filter on SOURCE IP only — numbers 1-99 and 1300-1999',
      'Place standard ACLs CLOSE TO THE DESTINATION to avoid blocking legitimate traffic',
      'Every ACL has an implicit "deny any" at the end',
      'Wildcard masks: 0=match, 1=ignore. Opposite of subnet mask',
      '"host x.x.x.x" = 0.0.0.0 wildcard; "any" = 255.255.255.255 wildcard',
      'Process top-down, first match wins — order matters!',
      'Named ACLs allow inserting/deleting specific lines without rewriting the whole ACL',
    ],
    realWorldExample: 'An internet router uses a standard ACL to restrict SSH management access (VTY lines) to only the administrator\'s workstation IP (192.168.1.5). Any other IP that tries to SSH into the router is blocked by the implicit deny at the end of the ACL.',
  },

  'sdn': {
    title: 'Software Defined Networking (SDN)',
    intro: 'SDN (Software Defined Networking) is a network architecture approach that separates the control plane from the data plane, centralizing network intelligence in a software controller. This enables programmatic network configuration and management.',
    sections: [
      {
        heading: 'Traditional vs SDN Architecture',
        body: `**Traditional Networking (Distributed Control Plane)**:
- Each device has its own control plane (CPU running routing protocols)
- Each device independently makes forwarding decisions
- Configuration is done device-by-device (CLI, SNMP)
- Changes require visiting each device individually

**Challenges**:
- Complex, error-prone manual configuration
- Slow to adapt to changing requirements
- Difficult to implement consistent policies across devices
- Limited visibility into network-wide state

**SDN Architecture (Centralized Control Plane)**:
- **Data Plane (Forwarding Plane)**: Remains on network hardware (ASIC-based, fast)
- **Control Plane**: Moved to a central SDN Controller
- **Management Plane**: Applications interact with controller via northbound APIs
- Controller communicates with devices via southbound APIs (OpenFlow, NETCONF)`,
      },
      {
        heading: 'SDN Controllers',
        body: `The SDN controller is the "brain" of the network:

**Northbound Interface (NBI)**: 
- REST APIs that applications use to program the network
- Enables automation, orchestration, and network-as-code

**Southbound Interface (SBI)**:
- Protocols used to communicate with network devices
- **OpenFlow**: Most common SDN southbound protocol (standardized by ONF)
- **NETCONF/YANG**: Configuration management protocol (RFC 6241)
- **RESTCONF**: REST-based version of NETCONF
- **BGP**: Used in some SDN architectures

**Examples of SDN Controllers**:
- Cisco DNA Center (enterprise)
- OpenDaylight (open-source)
- ONOS (open-source for service providers)
- VMware NSX (data center SDN)`,
      },
      {
        heading: 'REST API Fundamentals for Networks',
        body: `Network automation relies heavily on REST (Representational State Transfer) APIs.

**HTTP Methods (CRUD)**:
- GET → Read data (e.g., get router configuration)
- POST → Create data (e.g., add a new VLAN)
- PUT → Replace/Update data (e.g., change an interface IP)
- PATCH → Partial update
- DELETE → Remove data (e.g., delete a route)

**Headers**:
- Content-Type: application/json
- Authorization: Bearer {token}
- Accept: application/json

**Status Codes**:
- 200 OK: Successful GET
- 201 Created: Successful POST
- 204 No Content: Successful DELETE
- 400 Bad Request: Invalid request
- 401 Unauthorized: Authentication required
- 404 Not Found: Resource doesn\'t exist
- 500 Internal Server Error: Server-side problem`,
        code: `# Python example: Get device list from Cisco DNA Center
import requests
import json

BASE_URL = "https://sandboxdnac.cisco.com"

# Get auth token
auth_response = requests.post(
    f"{BASE_URL}/dna/system/api/v1/auth/token",
    auth=("admin", "Maglev123!"),
    headers={"Content-Type": "application/json"}
)
token = auth_response.json()["Token"]

# Get network devices
devices_response = requests.get(
    f"{BASE_URL}/dna/intent/api/v1/network-device",
    headers={
        "X-Auth-Token": token,
        "Content-Type": "application/json"
    }
)

devices = devices_response.json()["response"]
for device in devices:
    print(f"{device['hostname']}: {device['managementIpAddress']}")`,
        codeLanguage: 'python',
      },
    ],
    keyPoints: [
      'SDN separates control plane (decisions) from data plane (forwarding)',
      'Centralized controller enables network-wide visibility and consistent policy enforcement',
      'Northbound APIs (REST) allow applications to program the network',
      'Southbound APIs (OpenFlow, NETCONF) allow controller to configure devices',
      'Cisco DNA Center is an enterprise SDN controller using intent-based networking',
      'Network automation reduces human error and enables rapid configuration changes',
    ],
    realWorldExample: 'A large enterprise uses Cisco DNA Center to manage 500 switches. When a new VLAN policy is needed, the network admin defines it in DNA Center\'s GUI once. DNA Center automatically pushes the configuration to all relevant switches via APIs. What would take a week of manual CLI work is done in minutes.',
  },

  // ==================== MODULE 01: Additional Topics ====================
  'networking-history': {
    title: 'History of Networking',
    intro: 'The history of computer networking is a journey from isolated computers to a globally connected world. Understanding this evolution helps appreciate why modern networks are designed the way they are.',
    sections: [
      {
        heading: 'The Pre-Network Era (1950s-1960s)',
        body: `Before networks, computers were standalone machines. Data sharing required physical media:
- **Punch cards** (1940s-1960s): Programs and data were punched onto cards
- **Magnetic tape** (1950s): First reusable storage medium
- **Sneakernet**: Physically carrying disks/tapes between computers

**Problems**:
- One computer failure meant starting over
- Data duplication was rampant
- No real-time collaboration possible
- Resource sharing (printers, storage) was impossible`,
      },
      {
        heading: 'SAGE and SABRE (1950s)',
        body: `**SAGE (Semi-Automatic Ground Environment, 1958)**:
- First large-scale computer network
- US Air Force air defense system
- Connected radar stations across North America
- Used telephone lines for data transmission
- Introduced the concept of networked terminals

**SABRE (1960)**:
- First airline reservation system (IBM for American Airlines)
- Connected travel agents to central reservation database
- Real-time transaction processing
- Demonstrated commercial viability of networking`,
      },
      {
        heading: 'ARPANET (1969-1990)',
        body: `**The Birth of the Internet**:
- Funded by DARPA (US Defense Advanced Research Projects Agency)
- Goal: Create a fault-tolerant communications network that could survive nuclear attack
- Concept: Packet switching (breaking data into small packets, routing independently)

**Key Milestones**:
- **1969**: First ARPANET connection between UCLA and Stanford
  - First message: "LO" (system crashed before "LOGIN" was completed)
- **1971**: Ray Tomlinson invented email
- **1972**: First public demonstration of ARPANET
- **1973**: First international connections (UK, Norway)
- **1983**: Migration to TCP/IP protocol
- **1990**: ARPANET officially decommissioned, replaced by NSFNET`,
      },
      {
        heading: 'The TCP/IP Revolution (1970s-1980s)',
        body: `**The Protocol That Changed Everything**:
- Created by Vint Cerf and Bob Kahn (1974)
- "A Protocol for Packet Network Intercommunication"
- TCP: Reliable, connection-oriented delivery
- IP: Addressing and routing across networks

**Why TCP/IP Won**:
- Open standard (unlike proprietary protocols)
- Interoperable across vendors
- Scalable to global size
- Modular design (each layer independent)

**1983 - Flag Day**: ARPANET switched from NCP to TCP/IP
- This is considered the "birthday" of the modern Internet`,
      },
      {
        heading: 'Ethernet and LANs (1970s-1980s)',
        body: `**Ethernet (1973)**:
- Invented by Robert Metcalfe at Xerox PARC
- First practical LAN technology
- Original speed: 2.94 Mbps over thick coaxial cable
- Standardized as IEEE 802.3 in 1983

**Evolution**:
- 10BASE5 (thicknet): 10 Mbps, 500m max
- 10BASE2 (thinnet): 10 Mbps, cheaper, 185m max
- 10BASE-T (twisted pair): 1990s standard, 100m per segment
- 100BASE-TX (Fast Ethernet): 100 Mbps
- 1000BASE-T (Gigabit Ethernet): 1 Gbps
- Today: 10G, 40G, 100G, 400G Ethernet`,
      },
      {
        heading: 'The World Wide Web (1989-1995)',
        body: `**Tim Berners-Lee at CERN**:
- **1989**: Proposal for "WorldWideWeb"
- **1991**: First web server and browser went live
- Created: HTTP, HTML, URL system
- First website: info.cern.ch

**Mosaic Browser (1993)**:
- First graphical web browser
- Created by Marc Andreessen at NCSA
- Made the web accessible to non-technical users
- Sparked the internet boom

**Netscape vs. Microsoft (1995-1999)**:
- Browser wars drove rapid innovation
- Commerce moved online (Amazon, eBay launched)
- Dot-com boom and bust`,
      },
      {
        heading: 'Modern Era (2000-Present)',
        body: `**Broadband Revolution**:
- DSL and cable replaced dial-up
- Always-on internet became standard
- Speeds: 56 Kbps → 1 Gbps+ today

**Wireless Networking**:
- WiFi (802.11b 1999): 11 Mbps
- WiFi 5 (802.11ac 2014): Several Gbps
- WiFi 6 (802.11ax 2019): Better performance in crowded areas

**Mobile Internet**:
- 3G (2001): First mobile data
- 4G LTE (2009): True mobile broadband
- 5G (2019): Ultra-low latency, IoT-ready

**Cloud Computing**:
- AWS launched 2006
- Netflix, Spotify, Uber all depend on cloud
- Edge computing becoming mainstream`,
      },
    ],
    keyPoints: [
      'ARPANET (1969) was the predecessor to the Internet',
      'TCP/IP (1974) became the universal networking protocol',
      'Ethernet (1973) became the dominant LAN technology',
      'World Wide Web (1989) made the internet accessible to everyone',
      'Cloud and mobile (2000s+) made networking ubiquitous',
    ],
    realWorldExample: 'The COVID-19 pandemic in 2020 demonstrated how essential networking has become. Millions worked from home, attended school remotely, and communicated via video—all made possible by 50 years of networking evolution from ARPANET to modern cloud infrastructure.',
  },

  'internet-overview': {
    title: 'Internet Overview',
    intro: 'The Internet is the largest network in human history—a global system of interconnected computer networks using the TCP/IP protocol suite. Over 5 billion people use it daily, yet few understand how it actually works.',
    sections: [
      {
        heading: 'What is the Internet?',
        body: `**Definition**: A "network of networks" connecting billions of devices worldwide.

**Key Characteristics**:
- No central authority (distributed design)
- Uses TCP/IP protocols
- Packet-switched network
- Interconnected via routers and switches
- Uses various physical media (fiber, copper, wireless)

**Not to be confused with**:
- **The Web**: HTTP/HTTPS and web pages (runs ON the Internet)
- **Email**: SMTP/IMAP protocols (runs ON the Internet)
- **Apps**: Netflix, Zoom, etc. (use the Internet)`,
      },
      {
        heading: 'Internet Architecture',
        body: `The Internet uses a **tiered hierarchy** of networks:

**Tier 1 ISPs** (Internet Backbone):
- Own transcontinental fiber optic cables
- Connect continents and countries
- AT&T, Verizon, Level3, Telia, etc.
- Peer freely with each other (settlement-free peering)

**Tier 2 ISPs** (Regional):
- Connect to Tier 1 for transit
- Serve regional customers
- Peer with some networks
- Example: Spectrum, Comcast, regional providers

**Tier 3 ISPs** (Local):
- Internet Service Providers for end users
- Buy transit from Tier 2/Tier 1
- Examples: Local ISPs, business providers

**End Users**:
- Homes, businesses, mobile devices
- Connect via ISPs`,
      },
      {
        heading: 'How Data Travels Across the Internet',
        body: `**Example: Loading a webpage from google.com**

1. **DNS Resolution**: Your device asks DNS "What's google.com's IP?"
2. **TCP Connection**: Your browser opens a TCP connection to Google's server
3. **HTTP Request**: Your browser sends "GET /" request
4. **Routing**: Each packet travels through multiple routers
5. **HTTP Response**: Google's server sends the webpage
6. **Rendering**: Your browser displays the page

**Typical path**:
Your PC → Home router → ISP modem → ISP network → Tier 2 ISP → Tier 1 backbone → Google's ISP → Google's servers

**Each hop**: Router looks at destination IP, consults routing table, forwards to next hop`,
      },
      {
        heading: 'Internet Standards Organizations',
        body: `**IETF (Internet Engineering Task Force)**:
- Develops and promotes Internet standards
- Produces RFCs (Request for Comments) = standards documents
- Open, volunteer-based organization
- Example standards: TCP/IP, HTTP, IPv6, DNS

**ICANN (Internet Corporation for Assigned Names and Numbers)**:
- Manages the DNS root zone
- Coordinates IP address allocation
- Oversees domain name system
- Non-profit organization

**IANA (Internet Assigned Numbers Authority)**:
- Department of ICANN
- Manages root zone, IP allocation, protocol numbers
- Assigns port numbers and protocol types

**Regional Internet Registries (RIRs)**:
- ARIN (North America)
- RIPE NCC (Europe, Middle East)
- APNIC (Asia-Pacific)
- LACNIC (Latin America)
- AFRINIC (Africa)`,
      },
      {
        heading: 'Internet Protocols Overview',
        body: `The Internet runs on a suite of protocols:

**Core Protocols**:
- IP (IPv4/IPv6): Addressing and routing
- TCP: Reliable data delivery
- UDP: Fast, connectionless delivery
- ICMP: Error messages (ping uses this)

**Application Protocols**:
- HTTP/HTTPS: Web browsing
- DNS: Name resolution
- SMTP/IMAP: Email
- FTP/SFTP: File transfer
- SSH: Secure remote access

**Routing Protocols**:
- BGP: Routing between ISPs (the "glue" of the Internet)
- OSPF/EIGRP: Enterprise routing`,
        table: {
          headers: ['Layer', 'Protocol', 'Purpose'],
          rows: [
            ['Application', 'HTTP, DNS, SMTP', 'User applications'],
            ['Transport', 'TCP, UDP', 'End-to-end delivery'],
            ['Network', 'IP, ICMP', 'Routing across networks'],
            ['Data Link', 'Ethernet, WiFi', 'Local delivery'],
            ['Physical', 'Fiber, Copper, Radio', 'Physical transmission'],
          ],
        },
      },
      {
        heading: 'Internet Exchange Points (IXPs)',
        body: `**What is an IXP?**:
- Physical location where networks interconnect
- Reduces latency and costs
- Enables peering between networks
- Major IXPs: AMS-IX (Amsterdam), DE-CIX (Frankfurt), LINX (London), Equinix (global)

**How IXPs Work**:
1. Networks connect to IXP infrastructure
2. They can peer directly with other networks
3. Traffic takes shorter paths
4. No transit costs for peered traffic

**Benefits**:
- Faster performance (shorter routes)
- Lower costs (avoid transit fees)
- Redundancy (multiple paths)
- Improves overall Internet efficiency`,
      },
    ],
    keyPoints: [
      'The Internet is a network of networks using TCP/IP protocols',
      'Hierarchical structure: Tier 1 (backbone), Tier 2 (regional), Tier 3 (local ISPs)',
      'No single entity controls the Internet—it\'s distributed by design',
      'BGP is the protocol that "glues" the Internet together between ISPs',
      'ICANN coordinates domain names and IP allocation globally',
    ],
    realWorldExample: 'When you watch Netflix, data travels from Netflix\'s servers through their ISP, through peering points, to your ISP, and to your home. Netflix uses Content Delivery Networks (CDNs) to cache content locally, reducing the distance data must travel and improving streaming quality.',
  },

  'network-types': {
    title: 'Network Types: LAN, WAN, MAN',
    intro: 'Networks are classified by their geographic scope, speed, ownership, and purpose. Understanding these distinctions helps you design and troubleshoot networks effectively.',
    sections: [
      {
        heading: 'LAN - Local Area Network',
        body: `**Definition**: A network covering a small geographic area—a single building, office, home, or campus.

**Characteristics**:
- High speed (100 Mbps to 100+ Gbps)
- Low latency (sub-millisecond)
- Privately owned and managed
- Limited geographic scope (up to ~1 km)
- Uses Ethernet, WiFi technologies
- No recurring cost for bandwidth

**Use Cases**:
- Office networks
- Home networks
- School/university campuses
- Data center networks

**Components**:
- Switches (core, distribution, access)
- Routers (for WAN connectivity)
- Access points (for WiFi)
- End devices (PCs, printers, servers)`,
      },
      {
        heading: 'WAN - Wide Area Network',
        body: `**Definition**: A network spanning large geographic areas—cities, countries, or continents.

**Characteristics**:
- Lower speeds than LAN (varies widely)
- Higher latency (tens to hundreds of milliseconds)
- Leased from service providers (monthly cost)
- Geographic span: unlimited
- Uses carrier networks (MPLS, fiber, satellite)
- Interconnects multiple LANs

**WAN Technologies**:
- **MPLS**: Multi-Protocol Label Switching (private corporate WAN)
- **Leased Lines**: Dedicated circuits (T1/E1, T3/E3, fiber)
- **Internet VPN**: Encrypted tunnels over public Internet
- **SD-WAN**: Software-defined WAN (modern approach)
- **Cellular**: 4G/5G for mobile/M2M connectivity

**Enterprise Use Cases**:
- Connect branch offices to headquarters
- Cloud connectivity
- Remote worker access
- Inter-datacenter connections`,
      },
      {
        heading: 'MAN - Metropolitan Area Network',
        body: `**Definition**: A network covering a metropolitan area—a city or large campus.

**Characteristics**:
- Larger than LAN, smaller than WAN
- City-scale (5-50 km diameter)
- Often fiber-based for high speed
- Can be owned or leased
- Typical speeds: 100 Mbps to 10 Gbps

**Common MAN Implementations**:
- **Metro Ethernet**: Ethernet over fiber in a city
- **Cable TV Networks**: DOCSIS-based high-speed internet
- **Municipal Networks**: City-owned fiber networks
- **Regional ISP Networks** connecting to backbone

**Use Cases**:
- Interconnecting branch offices within a city
- Municipal services (traffic, police, libraries)
- University campuses spread across a city
- Healthcare networks connecting hospitals`,
      },
      {
        heading: 'Comparison Table',
        body: `Key differences between network types:`,
        table: {
          headers: ['Feature', 'LAN', 'MAN', 'WAN'],
          rows: [
            ['Geographic Scope', 'Building/Campus', 'City/Metro', 'Countries/Globe'],
            ['Typical Speed', '1-100+ Gbps', '100 Mbps-10 Gbps', '1 Mbps-100+ Gbps'],
            ['Latency', '< 1 ms', '1-10 ms', '10-200+ ms'],
            ['Ownership', 'Private', 'Private/ISP', 'ISP (leased)'],
            ['Cost Model', 'Capital expense', 'Operating expense', 'Monthly recurring'],
            ['Technology', 'Ethernet/WiFi', 'Fiber, Metro-E', 'MPLS, Internet, SD-WAN'],
            ['Error Rate', 'Very Low', 'Low', 'Higher'],
          ],
        },
      },
      {
        heading: 'Hybrid and Modern Networks',
        body: `**Campus Area Networks (CAN)**:
- Multi-building complex with centralized data center
- High-speed backbone between buildings
- Example: University campus, corporate headquarters

**Storage Area Networks (SAN)**:
- Dedicated network for block storage
- High-speed (8-128 Gbps Fibre Channel)
- Provides storage to servers, not end users
- Example: Data center storage network

**Software-Defined WAN (SD-WAN)**:
- Modern WAN architecture
- Uses multiple transport types (MPLS, Internet, LTE)
- Software selects best path per application
- Reduces costs, improves performance

**Cloud Networks**:
- Virtual networks in cloud providers
- Virtual PCs, elastic scaling
- Global reach with regional deployment
- Example: Azure VNet, AWS VPC`,
      },
    ],
    keyPoints: [
      'LAN: High-speed, privately owned, building-scale',
      'WAN: Lower-speed, leased, global-scale, provided by ISPs',
      'MAN: Middle ground—city-scale networks, often fiber-based',
      'LAN uses Ethernet/WiFi; WAN uses MPLS, Internet, leased lines',
      'Modern networks blur boundaries—SD-WAN, cloud, hybrid networks',
    ],
    realWorldExample: 'A bank uses LAN technology (Ethernet switches, WiFi) within each branch. MAN fiber connects all branches in a city to a regional data center. WAN (MPLS and backup Internet VPN) connects the regional data centers to headquarters. This layered approach balances speed, cost, and reliability.',
  },

  'network-types-advanced': {
    title: 'Network Types: PAN, CAN, SAN, SOHO',
    intro: 'Beyond the major network types (LAN, WAN, MAN), several specialized network categories serve specific purposes and scales.',
    sections: [
      {
        heading: 'PAN - Personal Area Network',
        body: `**Definition**: A network centered around an individual person, typically within 10 meters.

**Characteristics**:
- Very short range (1-10 meters)
- Low power consumption
- Personal device connectivity
- Wired or wireless

**Technologies**:
- **Bluetooth**: Wireless audio, peripherals (10m range)
- **Bluetooth LE**: IoT, wearables, beacons
- **Zigbee/Z-Wave**: Smart home devices
- **USB**: Wired personal connections
- **NFC**: Near-field communication (contactless payments, <10cm)
- **Infrared**: Legacy remotes (line-of-sight)

**Use Cases**:
- Wireless headphones/speakers
- Smartwatch to phone sync
- Keyboard/mouse connections
- Fitness trackers
- Smart home hub to devices
- Apple AirTag/Tile trackers

**IEEE 802.15**: Standard for WPANs (Wireless PANs)`,
      },
      {
        heading: 'CAN - Campus Area Network',
        body: `**Definition**: An interconnection of LANs within a limited geographic area (campus), owned by a single organization.

**Characteristics**:
- Spans multiple buildings
- High-speed backbone
- Centrally managed
- Owned by the organization
- Typical size: 1-5 kilometers

**Architecture**:
- **Core Layer**: High-speed backbone (10G-100G)
- **Distribution Layer**: Aggregation, routing
- **Access Layer**: End-user connectivity

**Design Examples**:
- University campus: Academic buildings, dorms, libraries
- Corporate campus: Multiple office buildings
- Hospital complex: Main hospital + clinics
- Military base: Multiple facilities

**Implementation**:
- Fiber optic backbone between buildings
- Switches at each layer
- Redundant paths for availability
- Central data center`,
      },
      {
        heading: 'SAN - Storage Area Network',
        body: `**Definition**: A dedicated high-speed network that provides access to consolidated, block-level data storage.

**NOT to be confused with**:
- NAS (Network Attached Storage): File-level storage on general network
- DAS (Direct Attached Storage): Storage directly connected to server

**Characteristics**:
- Block-level storage (appears as local disk to servers)
- Very high speed (8-256 Gbps)
- Extremely low latency
- Separate from production network
- Fiber-optic based (typically)

**Technologies**:
- **Fibre Channel (FC)**: Original SAN protocol
  - Speeds: 8GFC, 16GFC, 32GFC, 64GFC, 128GFC
  - Uses FC-specific switches and cabling

- **iSCSI**: SCSI over IP (runs on Ethernet)
  - Lower cost than FC
  - Uses standard Ethernet switches
  - Speeds: 1G, 10G, 25G, 100G

- **FCoE**: Fibre Channel over Ethernet

**Use Cases**:
- Enterprise databases
- Virtualization (VMware, Hyper-V)
- High-performance computing
- Backup infrastructure`,
      },
      {
        heading: 'SOHO - Small Office/Home Office',
        body: `**Definition**: Networks designed for small businesses or home offices with minimal IT complexity.

**Characteristics**:
- 1-10 users
- Simple, plug-and-play equipment
- Limited budget ($100-500 for equipment)
- Often no dedicated IT staff
- Consumer-grade equipment acceptable

**Typical Components**:
- **Router/Firewall/Switch**: All-in-one device (Netgear, ASUS, TP-Link)
- **WiFi Access Point**: Integrated in router
- **Modem**: From ISP (cable, DSL, fiber)
- **Switch**: Small 5-8 port if needed
- **NAS**: Optional for file sharing/backup

**SOHO Challenges**:
- Limited security expertise
- Consumer equipment reliability
- No backup power (usually)
- ISP-dependent for WAN
- Often neglected updates

**SOHO Networking Best Practices**:
- Change default admin passwords
- Enable WPA3/WPA2-PSK
- Update firmware regularly
- Use a separate guest network
- Consider a small business firewall (Meraki GO, Ubiquiti)`,
      },
      {
        heading: 'Enterprise Networks',
        body: `**Definition**: Large-scale networks for organizations with hundreds to thousands of users across multiple locations.

**Characteristics**:
- Multi-site (HQ + branches)
- Professional network management
- High availability requirements
- Advanced security
- Dedicated network team

**Enterprise Architecture (Three-Tier)**:
1. **Core Layer**: High-speed backbone, no policies
2. **Distribution/Aggregation Layer**: Routing, policies, VLANs
3. **Access Layer**: End-user connectivity

**Technologies**:
- Redundant links (OSPF, EIGRP)
- VLANs and VRFs
- Enterprise firewalls (Palo Alto, Fortinet, Cisco)
- WAN: MPLS, SD-WAN
- Wi-Fi controllers (Meraki, Aruba)
- Network monitoring (SolarWinds, PRTG)

**Managed Services**:
- Often outsourced network management
- 24/7 NOC (Network Operations Center)
- SLAs (Service Level Agreements)`,
      },
    ],
    keyPoints: [
      'PAN: Personal range (Bluetooth, USB), individual-centric',
      'CAN: Campus-scale, high-speed backbone, single organization',
      'SAN: Block storage network, Fibre Channel or iSCSI, separate from LAN',
      'SOHO: Simple all-in-one networks for small offices, consumer equipment',
      'Enterprise: Complex multi-tier networks with professional management',
    ],
    realWorldExample: 'A university uses a CAN to connect academic buildings (fiber backbone), SANs for research data center storage, PAN technologies for student wearables, SOHO setups in faculty homes for remote work, and enterprise-grade security and management across all systems.',
  },

  'enterprise-networks': {
    title: 'Enterprise & Cloud Networks',
    intro: 'Enterprise networks connect thousands of users, applications, and services across multiple locations. Cloud networks provide on-demand, scalable infrastructure. Understanding both is essential for modern network engineering.',
    sections: [
      {
        heading: 'Enterprise Network Architecture',
        body: `**Three-Tier Hierarchical Model**:

**1. Core Layer (Backbone)**:
- Purpose: High-speed transport between distribution switches
- Characteristics: No policies, fastest switching, redundancy
- Devices: High-end switches (Cisco Catalyst 9000, Nexus)
- Design: Full mesh, redundant links

**2. Distribution/Aggregation Layer**:
- Purpose: Routing, policy enforcement, VLANs
- Characteristics: L3 switching, ACLs, QoS
- Devices: Layer 3 switches
- Design: Connects to core and multiple access switches

**3. Access Layer**:
- Purpose: End-user device connectivity
- Characteristics: Port security, PoE, VLAN assignment
- Devices: Access switches, wireless access points
- Design: Connects users, printers, phones

**Collapsed Core**: Small-medium enterprises may combine core + distribution into a single layer to reduce cost and complexity.`,
      },
      {
        heading: 'Enterprise Design Principles',
        body: `**Redundancy**:
- Dual uplinks at each layer
- Multiple physical paths
- Redundant power, cooling
- Geographic redundancy (DR site)

**Modularity**:
- Each layer independently manageable
- Changes don't ripple across network
- Scalable by adding modules

**Resiliency**:
- Fast convergence (sub-second)
- Graceful degradation
- No single point of failure

**Security Zones**:
- Inside (trusted) vs Outside (untrusted)
- DMZ (public services)
- Guest network isolation
- Segmentation via VRF, VRF-Lite`,
      },
      {
        heading: 'Data Center Networks',
        body: `**Spine-Leaf Architecture** (Modern DC Design):

**Spine Switches**:
- High-capacity backbone switches
- Connect to all leaf switches
- No direct server connections

**Leaf Switches**:
- Connect to all spines
- Connect to servers/storage
- Provide L2/L3 connectivity

**Benefits**:
- Any leaf-to-leaf path: exactly 2 hops
- Predictable latency
- Easy to scale (add spines or leaves)
- Perfect for virtualization and containers

**Traditional vs Spine-Leaf**:
- Traditional: Hierarchical, varying hop counts
- Spine-Leaf: Flat, consistent 2-hop east-west traffic`,
      },
      {
        heading: 'Cloud Networking',
        body: `**Cloud Service Models**:

**IaaS (Infrastructure as a Service)**:
- Virtual machines, storage, networks
- You manage OS and above
- Examples: AWS EC2, Azure VMs, Google Compute
- Network: Virtual networks (VPC/VNet), load balancers, VPNs

**PaaS (Platform as a Service)**:
- Managed runtime environment
- You deploy applications
- Examples: AWS Elastic Beanstalk, Azure App Service
- Network: Auto-scaling, built-in load balancing

**SaaS (Software as a Service)**:
- Complete application delivered
- You just use the software
- Examples: Office 365, Salesforce, Google Workspace
- Network: CDN distribution, anycast IP

**Cloud Network Features**:
- VPC/VNet: Isolated virtual networks
- Subnets: Regional or availability zone deployment
- Security groups/NACLs: Virtual firewalls
- Load balancers: Distribute traffic
- Direct Connect/ExpressRoute: Dedicated connection to cloud
- VPN: Encrypted tunnel to cloud`,
      },
      {
        heading: 'Hybrid and Multi-Cloud',
        body: `**Hybrid Cloud**:
- On-premises + public cloud
- Workloads split between environments
- Connected via VPN or dedicated circuit

**Use Cases**:
- Cloud bursting (overflow to cloud)
- Disaster recovery in cloud
- Development in cloud, production on-prem
- Compliance requirements (data residency)

**Multi-Cloud**:
- Using multiple cloud providers
- AWS + Azure + Google Cloud
- Avoid vendor lock-in
- Best-of-breed services

**Challenges**:
- Network connectivity between clouds
- Security consistent across environments
- IP address management (overlapping ranges)
- Monitoring across platforms
- Data movement costs

**Solutions**:
- Cloud interconnect
- SD-WAN with cloud gateways
- Cloud network management platforms`,
      },
      {
        heading: 'Enterprise vs Cloud Networking',
        body: `Key differences between enterprise and cloud network management:`,
        table: {
          headers: ['Aspect', 'Enterprise', 'Cloud'],
          rows: [
            ['Control', 'Full control', 'Shared responsibility'],
            ['Hardware', 'Physical devices', 'Virtual'],
            ['Provisioning', 'Days/weeks', 'Minutes'],
            ['Scaling', 'Manual, planned', 'Automatic, elastic'],
            ['Cost Model', 'CapEx', 'OpEx'],
            ['Maintenance', 'Your team', 'Provider managed'],
            ['Security', 'You control everything', 'Shared responsibility model'],
          ],
        },
      },
    ],
    keyPoints: [
      'Enterprise: Three-tier architecture (core, distribution, access) for reliability',
      'Data center: Spine-leaf design for predictable, scalable east-west traffic',
      'Cloud: IaaS provides virtual networks; VPC/VNet is your isolated network',
      'Hybrid cloud: On-premises + public cloud connected via VPN/dedicated circuit',
      'Cloud networking is software-defined—resources provisioned in minutes',
    ],
    realWorldExample: 'A manufacturing company has on-premises data centers for ERP and MES systems (low latency requirement), runs DR in Azure (cost-effective), uses AWS for analytics and IoT processing, and connects branches via SD-WAN. This hybrid architecture leverages each platform\'s strengths.',
  },

  'network-components': {
    title: 'Network Components',
    intro: 'Every network consists of various hardware and software components working together. Understanding what each component does is fundamental to network engineering.',
    sections: [
      {
        heading: 'End Devices (Hosts)',
        body: `**Definition**: Devices that originate or terminate network communications—the "users" of the network.

**Types of End Devices**:
- **Computers**: Desktops, laptops, workstations
- **Servers**: Web, email, database, file servers
- **Mobile Devices**: Smartphones, tablets
- **IoT Devices**: Sensors, cameras, smart appliances
- **Printers**: Network-connected printers
- **VoIP Phones**: IP phones
- **Smart TVs/Media Devices**: Streaming devices

**Network Interface**:
Each end device has a **Network Interface Card (NIC)**:
- MAC address (Layer 2 identity)
- IP address (Layer 3 identity)
- Connects to network media (Ethernet, WiFi)

**End Device Role**:
- **Client**: Requests services (web browser)
- **Server**: Provides services (web server)
- **Peer**: Both client and server (P2P apps)`,
      },
      {
        heading: 'Intermediary Devices',
        body: `**Definition**: Devices that connect end devices and forward data through the network.

**Switch (Layer 2)**:
- Operates at Data Link layer (L2)
- Uses MAC addresses for forwarding
- Creates separate collision domains per port
- Floods broadcasts to all ports
- Ports: 8, 24, 48, 96+ per switch

**Router (Layer 3)**:
- Operates at Network layer (L3)
- Uses IP addresses for routing
- Separates broadcast domains
- Routes between networks
- Interfaces: 2, 4, 8, or modular

**Layer 3 Switch**:
- Switch + Router combined
- L2 switching within VLANs
- L3 routing between VLANs
- Used for inter-VLAN routing

**Firewall**:
- Enforces security policies
- Filters traffic based on rules
- Stateful inspection
- Can be L3, L4, or L7
- Types: Next-gen (NGFW), UTM, Web App Firewall

**Wireless Access Point (AP)**:
- Provides WiFi connectivity
- Bridges wireless to wired network
- Supports multiple SSIDs
- Often powered by PoE`,
      },
      {
        heading: 'Hub vs Switch vs Router',
        body: `Understanding the evolution from hub to switch to router:`,
        table: {
          headers: ['Feature', 'Hub', 'Switch', 'Router'],
          rows: [
            ['Layer', 'Physical (L1)', 'Data Link (L2)', 'Network (L3)'],
            ['Intelligence', 'None (repeater)', 'MAC learning', 'IP routing'],
            ['Collision Domain', 'Single', 'Per port', 'Per interface'],
            ['Broadcast Domain', 'Single', 'Single per VLAN', 'Per interface'],
            ['Forwarding', 'To all ports', 'To specific port', 'To next hop'],
            ['Address', 'None', 'MAC address', 'IP address'],
            ['Use Today', 'Legacy only', 'LAN switching', 'WAN interconnection'],
          ],
        },
      },
      {
        heading: 'Network Media',
        body: `**Copper Cables**:
- Twisted pair (UTP/STP): Cat5e (1G), Cat6 (10G@55m), Cat6a (10G@100m)
- Coaxial: Cable internet, legacy Ethernet
- Direct Attach: Short-reach 10G+ in data centers

**Fiber Optic**:
- Single-mode fiber (SMF): Long distance, laser-based
- Multi-mode fiber (MMF): Short distance, LED/VCSEL based
- Connectors: LC, SC, ST, MPO

**Wireless Media**:
- WiFi (802.11 a/b/g/n/ac/ax): LAN wireless
- Cellular (4G/5G): Mobile internet
- Microwave: Point-to-point links
- Satellite: Remote/rural connectivity

**Media Selection Criteria**:
- Distance requirements
- Bandwidth needs
- Environmental factors
- Cost constraints
- Future scalability`,
      },
      {
        heading: 'Network Services Devices',
        body: `**DHCP Server**:
- Automatically assigns IP configuration
- Can be on router, switch, or dedicated server

**DNS Server**:
- Resolves hostnames to IP addresses
- Critical for internet functionality

**Proxy Server**:
- Intermediary for requests
- Can cache, filter, or anonymize

**Load Balancer**:
- Distributes traffic across multiple servers
- Layer 4 (transport) or Layer 7 (application)
- Improves availability and performance

**VPN Concentrator**:
- Aggregates VPN connections
- Remote access and site-to-site VPNs

**Wireless LAN Controller (WLC)**:
- Centrally manages multiple APs
- Handles roaming, authentication, RF management

**Network Management System (NMS)**:
- SNMP-based monitoring
- Configuration management
- Performance monitoring
- Examples: SolarWinds, PRTG, Cisco Prime`,
      },
    ],
    keyPoints: [
      'End devices (hosts) originate/terminate data; intermediaries forward it',
      'Hub: Dumb repeater; Switch: MAC-based L2 forwarding; Router: IP-based L3 routing',
      'Switches create separate collision domains; routers create separate broadcast domains',
      'Media: Copper (UTP), Fiber (SMF/MMF), Wireless (WiFi, cellular)',
      'Service devices provide specialized functions (DHCP, DNS, load balancing, VPN)',
    ],
    realWorldExample: 'A typical office floor has PCs and VoIP phones (end devices) connected to access switches (intermediaries), aggregated to distribution switches, which connect to the core and via routers/firewalls to WAN and internet. Wireless APs provide mobile connectivity. A WLC manages all APs. All IP addresses come from a DHCP server. Every device is monitored by an NMS.',
  },

  'topologies': {
    title: 'Network Topologies',
    intro: 'Network topology refers to the physical or logical arrangement of nodes and connections in a network. The topology affects performance, scalability, fault tolerance, and complexity.',
    sections: [
      {
        heading: 'Physical vs Logical Topology',
        body: `**Physical Topology**: The actual layout of cables, devices, and connections.
- How devices are physically connected
- Can be observed by looking at the wiring

**Logical Topology**: How data flows between devices, regardless of physical layout.
- Abstract view of data paths
- May differ from physical appearance

**Example**:
A star network where all devices connect to a central switch is physically a star. But if the switch internally creates a logical bus or ring for traffic flow, the logical topology differs from physical. In modern Ethernet, logical and physical are typically the same (star).`,
      },
      {
        heading: 'Star Topology',
        body: `**Description**: All devices connect to a central device (switch or hub).

**Advantages**:
- Easy to add/remove devices (no network disruption)
- Single cable failure only affects one device
- Easy to troubleshoot
- Centralized management
- Most common modern topology

**Disadvantages**:
- Central device is single point of failure
- Limited by central device capacity (ports, bandwidth)
- Cable usage higher than bus topology

**Variations**:
- **Extended Star**: Multiple star networks connected via backbone
- **Hierarchical Star**: Multi-tier star (core-distribution-access)

**Applications**:
- Ethernet LANs (most common)
- WiFi networks (AP as center)
- Corporate networks

**Redundancy**: Two-star networks with dual-homed devices provide fault tolerance.`,
      },
      {
        heading: 'Mesh Topology',
        body: `**Description**: Each device connects directly to every other device.

**Full Mesh**:
- Every node connects to every other node
- n(n-1)/2 connections needed
- Maximum redundancy (multiple paths)
- Highest cost and complexity

**Partial Mesh**:
- Only some nodes interconnected
- Common in WAN environments
- Balances redundancy and cost

**Wireless Mesh Networks**:
- Access points wirelessly connect to each other
- Self-healing (reroutes around failures)
- Used for large outdoor coverage

**Advantages**:
- Excellent redundancy and fault tolerance
- Multiple paths for load balancing
- No single point of failure

**Disadvantages**:
- Complex to implement and manage
- Expensive (many cables/interfaces)
- Difficult to scale

**Use Cases**:
- WAN backbones (Internet backbone is mesh)
- High-availability data centers
- Military/critical infrastructure
- Wireless mesh for outdoor deployments`,
      },
      {
        heading: 'Bus Topology',
        body: `**Description**: All devices connect to a single shared cable (bus).

**How it Works**:
- All devices see all traffic
- Terminators at both ends absorb signals
- Only one device can transmit at a time

**Historical Context**:
- Original Ethernet (10BASE5, 10BASE2) used bus topology
- Coaxial cable backbone with vampire taps or T-connectors

**Advantages**:
- Least cable required
- Simple to understand
- Inexpensive for small networks

**Disadvantages**:
- Cable break brings down entire network
- Difficult to troubleshoot
- Limited scalability
- Performance degrades with more devices
- No redundancy

**Status**: Largely obsolete—modern Ethernet uses star topology.

**Remnants**: Still found in legacy industrial networks and some cable TV systems.`,
      },
      {
        heading: 'Ring Topology',
        body: `**Description**: Devices connected in a closed loop; data travels in one direction.

**Token Ring (IEEE 802.5)**:
- A "token" circulates the ring
- Only the device with the token can transmit
- Prevents collisions
- IBM's answer to Ethernet (now obsolete)
- Speed: 4 Mbps, 16 Mbps

**Fiber Distributed Data Interface (FDDI)**:
- Dual counter-rotating rings
- 100 Mbps over fiber
- Self-healing (primary ring fails, secondary activates)
- Used in backbone networks in 1990s

**Advantages**:
- Equal access to all devices
- No collisions (token-based)
- Deterministic (predictable performance)

**Disadvantages**:
- One device failure can break the ring
- Complex troubleshooting
- Adding/removing devices disrupts network
- Slower than modern Ethernet

**Modern Usage**:
- SONET/SDH: Ring-based optical transport
- Some industrial control systems
- Rare in LANs (Ethernet dominates)`,
      },
      {
        heading: 'Hybrid Topologies',
        body: `**Definition**: Combination of two or more basic topologies.

**Star-Bus Hybrid**:
- Multiple star networks connected by a bus backbone
- Common in large networks

**Star-Ring Hybrid**:
- Star networks connected in a ring
- Provides ring redundancy with star manageability

**Tree Topology**:
- Hierarchical star-star composition
- Root node, intermediate nodes, leaf nodes
- Example: Core → Distribution → Access hierarchy

**Mesh-Star Hybrid**:
- Core devices in full mesh (high redundancy)
- Edge devices in star (cost-effective)

**Most Enterprise Networks Are Hybrid**:
- Core: Mesh for redundancy
- Distribution: Partial mesh
- Access: Star
- WAN: Partial mesh connecting sites`,
      },
      {
        heading: 'Topology Comparison',
        body: `Summary of topology characteristics:`,
        table: {
          headers: ['Topology', 'Redundancy', 'Scalability', 'Complexity', 'Use Case'],
          rows: [
            ['Star', 'Low* (SPOF)', 'High', 'Low', 'Modern LANs'],
            ['Full Mesh', 'Highest', 'Low (expensive)', 'High', 'Backbone, critical'],
            ['Partial Mesh', 'Medium', 'Medium', 'Medium', 'WAN, data center'],
            ['Bus', 'None', 'Low', 'Low', 'Legacy Ethernet'],
            ['Ring', 'Low-Medium', 'Low', 'High', 'SONET/SDH'],
            ['Hybrid', 'Configurable', 'High', 'Varies', 'Enterprise'],
          ],
        },
      },
    ],
    keyPoints: [
      'Physical topology = actual wiring; logical topology = data flow',
      'Star: Most common, simple, central device is single point of failure',
      'Mesh: Maximum redundancy, expensive, used in backbones and DCs',
      'Bus and Ring: Legacy topologies, largely obsolete (replaced by star)',
      'Enterprise networks use hybrid topologies (mesh core, star access)',
    ],
    realWorldExample: 'A modern enterprise network uses hybrid topology: Full mesh between core switches (four 100G links each = maximum redundancy), partial mesh from distribution to core (dual uplinks), and star topology from access switches to end devices. WAN connections form a partial mesh for backup paths. This provides redundancy where needed while controlling costs at the edge.',
  },

  'tcpip-model': {
    title: 'TCP/IP Model',
    intro: 'The TCP/IP model (also called the Internet Protocol Suite) is the practical implementation that powers the Internet. Unlike the OSI model\'s 7 layers, TCP/IP uses 4 layers, mapping directly to real-world protocols.',
    sections: [
      {
        heading: 'TCP/IP vs OSI Model',
        body: `**Key Difference**: OSI is a reference model for understanding; TCP/IP is the actual protocol suite used on the Internet.

**OSI Model** (7 layers): Application → Presentation → Session → Transport → Network → Data Link → Physical

**TCP/IP Model** (4 layers): Application → Transport → Internet → Network Access`,
        table: {
          headers: ['OSI Layer', 'TCP/IP Layer', 'Protocols'],
          rows: [
            ['Application (L7)', 'Application', 'HTTP, FTP, DNS, SMTP, SSH'],
            ['Presentation (L6)', 'Application', 'SSL/TLS, JPEG, ASCII'],
            ['Session (L5)', 'Application', 'NetBIOS, RPC'],
            ['Transport (L4)', 'Transport', 'TCP, UDP'],
            ['Network (L3)', 'Internet', 'IP, ICMP, OSPF'],
            ['Data Link (L2)', 'Network Access', 'Ethernet, WiFi, PPP'],
            ['Physical (L1)', 'Network Access', 'Cables, RF, Fiber'],
          ],
        },
      },
      {
        heading: 'Application Layer',
        body: `**Purpose**: Provides network services directly to end-user applications.

**Characteristics**:
- Combines OSI layers 5, 6, and 7
- Application-specific protocols
- User interaction point

**Key Protocols**:
- **HTTP/HTTPS** (80/443): Web browsing
- **DNS** (53): Domain name resolution
- **DHCP** (67/68): IP address assignment
- **SMTP** (25): Email sending
- **IMAP** (143) / POP3** (110): Email receiving
- **FTP** (20/21): File transfer
- **SSH** (22): Secure remote access
- **Telnet** (23): Unsecure remote access (avoid)
- **SNMP** (161/162): Network management
- **NTP** (123): Time synchronization

**Application Layer Process**:
1. Application prepares data
2. Protocol encapsulates data with header
3. Passes to Transport layer

**Example**: HTTP request includes method (GET/POST), URL, headers, and body.`,
      },
      {
        heading: 'Transport Layer',
        body: `**Purpose**: Provides end-to-end communication between applications on different hosts.

**TCP (Transmission Control Protocol)**:
- Connection-oriented (3-way handshake)
- Reliable delivery (acknowledgments, retransmission)
- Ordered delivery (sequence numbers)
- Flow control (windowing)
- Congestion control
- Port Numbers: Identify applications

**TCP Header Fields**:
- Source/Destination Port (16 bits each)
- Sequence Number (32 bits)
- Acknowledgment Number (32 bits)
- Flags: SYN, ACK, FIN, RST, PSH, URG
- Window (flow control)
- Checksum

**UDP (User Datagram Protocol)**:
- Connectionless (no handshake)
- Unreliable (no guarantees)
- Faster, lower overhead
- No ordering or flow control

**Use TCP for**:
- Web (HTTP), Email (SMTP, IMAP)
- File Transfer (FTP, SCP)
- SSH, Telnet
- When reliability matters more than speed

**Use UDP for**:
- DNS queries
- DHCP, SNMP, NTP
- VoIP, Video streaming
- Gaming (real-time)
- When speed matters more than reliability`,
      },
      {
        heading: 'Internet Layer',
        body: `**Purpose**: Logical addressing and routing packets across networks.

**IP (Internet Protocol)**:
- **IPv4**: 32-bit addresses, 4.3 billion addresses
- **IPv6**: 128-bit addresses, 340 undecillion addresses

**IP Functions**:
- Addressing: Source and destination IPs
- Routing: Hop-by-hop delivery
- Fragmentation: Split packets if MTU exceeded
- TTL (Time to Live): Prevent infinite loops

**IP Header Fields**:
- Version (IPv4/IPv6)
- Source IP Address
- Destination IP Address
- TTL (decremented at each router)
- Protocol (TCP=6, UDP=17, ICMP=1)
- Header Checksum

**ICMP (Internet Control Message Protocol)**:
- Error reporting
- Diagnostic tools: ping (Echo Request/Reply), traceroute
- Messages: Destination Unreachable, Time Exceeded, Redirect

**Other Internet Layer Protocols**:
- **ARP**: IP to MAC resolution (on same network)
- **OSPF, EIGRP**: Routing protocols
- **IPsec**: Security for IP`,
      },
      {
        heading: 'Network Access Layer',
        body: `**Purpose**: Physical transmission and link-layer framing.

**Combines OSI L1 (Physical) and L2 (Data Link)**.

**Physical Transmission**:
- Encoding signals on media
- Signaling (voltage, light, radio waves)
- Physical media: Copper, fiber, wireless

**Data Link Functions**:
- Framing: Pack header + data + trailer
- MAC addressing: Source/destination MAC
- Error detection: FCS (CRC)
- Media access control: CSMA/CD (Ethernet), CSMA/CA (WiFi)

**Ethernet Frame**:
| Preamble | SFD | Dst MAC | Src MAC | Type | Data | FCS |
|----------|-----|---------|---------|------|------|-----|
| 7 bytes  | 1   | 6       | 6       | 2    | 46-1500 | 4 |

**Link Layer Protocols**:
- **Ethernet (IEEE 802.3)**: Dominant wired LAN
- **WiFi (IEEE 802.11)**: Wireless LAN
- **PPP**: Point-to-point Protocol (WAN links)
- **HDLC**: Cisco serial default

**ARP Process**:
1. Host knows destination IP, needs MAC
2. Broadcasts ARP request: "Who has 192.168.1.5?"
3. Owner replies with MAC: "192.168.1.5 is at aa:bb:cc:dd:ee:ff"
4. Requestor caches entry in ARP table`,
      },
      {
        heading: 'Encapsulation and Decapsulation',
        body: `**Encapsulation** (Sending):
Data moves DOWN the stack, adding headers at each layer.

1. **Application**: User data "Hello"
2. **Transport**: TCP header (ports, seq) → "TCP Segment"
3. **Internet**: IP header (src/dst IP) → "IP Packet"
4. **Network Access**: Ethernet header (MACs) + trailer (FCS) → "Frame"
5. **Physical**: Converted to bits/signals on wire

**Decapsulation** (Receiving):
Data moves UP the stack, stripping headers at each layer.

1. **Physical**: Receive signals, convert to bits → Frame
2. **Network Access**: Strip Ethernet header, check FCS → IP Packet
3. **Internet**: Strip IP header, check destination IP → TCP Segment
4. **Transport**: Strip TCP header, reassemble data → Data
5. **Application**: Deliver data to application

**Analogy**: Encapsulation is like putting a letter in an envelope (transport), putting that in a larger envelope (IP), putting that in a shipping box (Ethernet). Each handler only sees their layer's "envelope".`,
      },
    ],
    keyPoints: [
      'TCP/IP has 4 layers vs OSI\'s 7—practical, not theoretical',
      'Application layer = OSI L5-7 combined; HTTP, DNS, SMTP live here',
      'Transport layer: TCP (reliable) or UDP (fast); ports identify apps',
      'Internet layer: IP addressing and routing; IPv4 and IPv6',
      'Network Access layer: Ethernet, WiFi, MAC addressing, physical media',
    ],
    realWorldExample: 'When you load google.com: Chrome (App layer) sends HTTP GET → TCP adds ports, sequence (Transport) → IP adds source/dest IPs, routing (Internet) → Ethernet adds MAC addresses, FCS (Network Access) → Electrical signals on your Ethernet cable (Physical). At Google: reverse process. Each layer only knows its peer layer on the other end.',
  },

  'encapsulation': {
    title: 'Encapsulation & Decapsulation',
    intro: 'Encapsulation and decapsulation are the fundamental processes by which data moves through the network stack. Each layer adds its own header during encapsulation and removes it during decapsulation.',
    sections: [
      {
        heading: 'The Encapsulation Process',
        body: `**Definition**: Adding protocol headers and trailers as data moves DOWN the stack from application to physical layer.

**Step-by-Step Process**:

**1. Application Layer**:
- User data is created: "Hello World"
- Application protocol adds header (e.g., HTTP headers)
- Result: Data

**2. Transport Layer**:
- TCP or UDP header added
- Includes: Source Port, Destination Port (identifying applications)
- TCP adds: Sequence Number, ACK Number, Flags, Window
- Result: Segment (TCP) or Datagram (UDP)

**3. Network Layer**:
- IP header added
- Includes: Source IP, Destination IP, TTL, Protocol field
- Result: Packet

**4. Data Link Layer**:
- Frame header added: Source MAC, Destination MAC, EtherType
- Frame trailer added: FCS (Frame Check Sequence, CRC-32)
- Result: Frame

**5. Physical Layer**:
- Frame converted to bits (0s and 1s)
- Encoded as signals on medium (voltage, light, radio)
- Result: Bits on the wire/air`,
      },
      {
        heading: 'PDUs at Each Layer',
        body: `**Protocol Data Units (PDUs)** are the named data units at each layer:`,
        table: {
          headers: ['Layer', 'PDU Name', 'What\'s Added'],
          rows: [
            ['Application (L7)', 'Data', 'Application header'],
            ['Transport (L4)', 'Segment', 'TCP/UDP header (ports)'],
            ['Network (L3)', 'Packet', 'IP header (IPs, TTL)'],
            ['Data Link (L2)', 'Frame', 'MAC header + FCS trailer'],
            ['Physical (L1)', 'Bits', 'Encoded signals'],
          ],
        },
        body: `**Remember**: "Some People Fear Birthdays" = Segment, Packet, Frame, Bits

**Segment**: TCP data with ports and sequencing
**Packet**: IP data with source/destination IPs
**Frame**: Ethernet data with MACs and FCS
**Bits**: Raw binary on the wire`,
      },
      {
        heading: 'The Decapsulation Process',
        body: `**Definition**: Removing protocol headers as data moves UP the stack from physical to application layer.

**Step-by-Step Process**:

**1. Physical Layer**:
- Receive signals on interface
- Convert to bits
- Check synchronization

**2. Data Link Layer**:
- Read source/destination MAC
- Check FCS (CRC error detection)
- Remove Ethernet header and trailer
- Pass IP packet to Network layer

**3. Network Layer**:
- Read source/destination IP
- Check TTL (decremented; if 0, discard and send ICMP)
- Check if destination IP = this device
- Remove IP header
- Pass TCP segment to Transport layer

**4. Transport Layer**:
- Read destination port (which application?)
- TCP: Verify sequence, send ACK if needed
- Reassemble segments if needed
- Remove TCP header
- Pass data to Application layer

**5. Application Layer**:
- Data delivered to appropriate application
- Application processes data`,
      },
      {
        heading: 'Frame Structure Example',
        body: `**Ethernet II Frame (Standard for IP traffic)**:

| Field | Size | Purpose |
|-------|------|---------|
| Preamble | 7 bytes | Synchronization pattern |
| SFD | 1 byte | Start Frame Delimiter |
| Destination MAC | 6 bytes | Recipient\'s MAC address |
| Source MAC | 6 bytes | Sender\'s MAC address |
| EtherType | 2 bytes | Protocol (0x0800=IPv4, 0x86DD=IPv6, 0x0806=ARP) |
| Data | 46-1500 bytes | IP Packet (padded if needed) |
| FCS | 4 bytes | CRC-32 error check |

**Minimum frame size**: 64 bytes (smaller = collision fragment)
**Maximum frame size**: 1518 bytes (1522 with 802.1Q VLAN tag)

**Why 46 bytes minimum data?**
- If IP packet < 46 bytes, padding is added
- Ensures collision detection works correctly (CSMA/CD timing)`,
      },
      {
        heading: 'IP Packet Structure',
        body: `**IPv4 Header (20 bytes minimum)**:

| Field | Bits | Purpose |
|-------|------|---------|
| Version | 4 | IPv4 (4) or IPv6 (6) |
| IHL | 4 | Header Length (5 = 20 bytes) |
| DS Field | 8 | QoS (DSCP + ECN) |
| Total Length | 16 | Packet size (bytes) |
| Identification | 16 | Fragmentation ID |
| Flags | 3 | Fragmentation flags |
| Fragment Offset | 13 | Fragment position |
| TTL | 8 | Time to Live (decremented per hop) |
| Protocol | 8 | Upper layer (6=TCP, 17=UDP, 1=ICMP) |
| Header Checksum | 16 | Header integrity |
| Source IP | 32 | Sender\'s IP address |
| Destination IP | 32 | Recipient\'s IP address |
| Options | Variable | Rarely used |

**TTL Purpose**: Prevents packets from looping forever. Each router decrements TTL; when it reaches 0, packet is dropped and ICMP Time Exceeded sent back.`,
      },
      {
        heading: 'TCP Segment Structure',
        body: `**TCP Header (20 bytes minimum)**:

| Field | Bits | Purpose |
|-------|------|---------|
| Source Port | 16 | Sending application |
| Destination Port | 16 | Receiving application |
| Sequence Number | 32 | Data ordering |
| Acknowledgment Number | 32 | Received data acknowledgment |
| Header Length | 4 | TCP header size |
| Reserved | 6 | Future use |
| Flags | 6 | Control flags |
| Window | 16 | Flow control |
| Checksum | 16 | Segment integrity |
| Urgent Pointer | 16 | Urgent data location |
| Options | Variable | MSS, timestamps, etc. |

**TCP Flags**:
- **SYN**: Synchronize (connection start)
- **ACK**: Acknowledgment
- **FIN**: Finish (connection close)
- **RST**: Reset (abort connection)
- **PSH**: Push (deliver immediately)
- **URG**: Urgent (priority data)`,
      },
    ],
    keyPoints: [
      'Encapsulation: Data moves DOWN, adding headers at each layer',
      'Decapsulation: Data moves UP, removing headers at each layer',
      'PDUs: Data → Segment → Packet → Frame → Bits',
      'Each layer only knows its peer layer (layer independence)',
      'FCS in layer 2 provides error detection; checksum in L3/L4 provides integrity',
    ],
    realWorldExample: 'A web server sending "Hello" to a client: The string "Hello" (5 bytes) gets wrapped in a TCP segment (adds 20+ bytes), then IP packet (adds 20 bytes), then Ethernet frame (adds 14+4 bytes). On the wire, a 5-byte message becomes ~63 bytes minimum. Encapsulation adds significant overhead but enables reliable, routed communication.',
  },

  'pdus': {
    title: 'PDUs: Segment, Packet, Frame, Bits',
    intro: 'Protocol Data Units (PDUs) are the named data units at each layer of the networking stack. Understanding PDUs is critical for troubleshooting and understanding how data travels through a network.',
    sections: [
      {
        heading: 'What is a PDU?',
        body: `**Definition**: A PDU (Protocol Data Unit) is the unit of data at a specific layer of the OSI or TCP/IP model.

**Key Concept**: Each layer wraps the PDU from the layer above it.

- Layer 4 PDU = Segment/Datagram (wraps Data)
- Layer 3 PDU = Packet (wraps Segment)
- Layer 2 PDU = Frame (wraps Packet)
- Layer 1 PDU = Bits (raw signals)

**Mnemonic**: "Some People Fear Birthdays" = **S**egment, **P**acket, **F**rame, **B**its`,
      },
      {
        heading: 'Layer 4 PDU: Segment / Datagram',
        body: `**TCP Segment** (for TCP):
\`\`\`
+--------+--------+--------+--------+--------+
| Source | Dest   | Seq    | Ack    | Flags  | ...
| Port   | Port   | Number | Number |        |
+--------+--------+--------+--------+--------+
|                 Data (from App layer)       |
+---------------------------------------------+
\`\`\`

**Contains**:
- Source Port + Destination Port: Identify applications
- Sequence Number: For ordering
- Acknowledgment Number: For reliability
- Flags: SYN, ACK, FIN, RST, PSH, URG
- Window: Flow control
- Data: From application layer

**UDP Datagram** (for UDP):
- Source/Destination Port only
- Length, Checksum
- No sequencing or acknowledgment

**Size Consideration**:
- Maximum Segment Size (MSS): Typically 1460 bytes
- MSS = MTU (1500) - IP header (20) - TCP header (20)`,
      },
      {
        heading: 'Layer 3 PDU: Packet',
        body: `**IP Packet Structure**:
\`\`\`
+--------+--------+--------+--------+
| Version| IHL    | DS     | Total   |
| (4)    |        | Field  | Length  |
+--------+--------+--------+--------+
| Identification |Flags| Frag   |
|                |     | Offset |
+--------+--------+--------+--------+
| TTL    |Protocol| Header Checksum |
+--------+--------+-----------------+
|     Source IP Address            |
+---------------------------------+
|   Destination IP Address         |
+---------------------------------+
| Options (if any) | Padding      |
+---------------------------------+
|     TCP Segment / UDP Datagram   |
+---------------------------------+
\`\`\`

**Key Fields**:
- Source IP: Where packet came from
- Destination IP: Where packet is going
- TTL: Max hops before discard (prevents loops)
- Protocol: What's inside (6=TCP, 17=UDP, 1=ICMP)

**Routing Decision**: Routers use the Destination IP to forward packets.`,
      },
      {
        heading: 'Layer 2 PDU: Frame',
        body: `**Ethernet Frame Structure**:
\`\`\`
+----------+-----+-----------+-----------+------+---------+-----+
| Preamble | SFD | Dst MAC   | Src MAC   | Type | Data    | FCS |
| (7 bytes)| (1) | (6 bytes) | (6 bytes) | (2)  | (46-    | (4) |
+----------+-----+-----------+-----------+------+--1500)--+-----+
                        |<- IP Packet goes here ->|
\`\`\`

**Frame Fields**:
- **Preamble + SFD**: 8 bytes total, synchronization
- **Destination MAC**: Who the frame is for (L2 address)
- **Source MAC**: Who sent the frame
- **EtherType**: What's inside (0x0800=IPv4, 0x0806=ARP, 0x86DD=IPv6)
- **Data**: IP Packet (padded to minimum 46 bytes if needed)
- **FCS**: Frame Check Sequence (CRC-32 for error detection)

**Frame Size**:
- Minimum: 64 bytes (without preamble)
- Maximum: 1518 bytes (1522 with 802.1Q VLAN tag)
- Jumbo frames: Up to 9000 bytes (non-standard)

**Switch Operation**: Switches use Destination MAC to forward frames.`,
      },
      {
        heading: 'Layer 1 PDU: Bits',
        body: `**Bits are the physical representation of data**:
- Binary: 0s and 1s
- Represented physically as voltage, light, or radio waves

**Encoding Methods**:
- **NRZ (Non-Return to Zero)**: 1=high voltage, 0=low
- **Manchester**: Transition at bit center indicates value
- **4B/5B, 8B/10B**: More efficient encoding (Gigabit Ethernet)
- **64B/66B**: Used in 10G+ Ethernet

**Physical Media**:
- **Copper (UTP)**: Voltage levels (e.g., +1V = 1, -1V = 0)
- **Fiber**: Light on = 1, light off = 0
- **Wireless**: Radio wave modulation (phase, amplitude, frequency)

**Speed Example**:
- 1 Gbps = 1 billion bits per second
- At this rate, transmitting 1500-byte frame takes 12 microseconds`,
      },
      {
        heading: 'PDU Size Summary',
        body: `Headers and trailers add overhead to user data:`,
        table: {
          headers: ['Layer', 'PDU', 'Header/Trailer Size', 'Max Data Size'],
          rows: [
            ['L4 (TCP)', 'Segment', '20+ bytes', '~1460 bytes (MSS)'],
            ['L4 (UDP)', 'Datagram', '8 bytes', '65,507 bytes'],
            ['L3 (IPv4)', 'Packet', '20+ bytes', '65,515 bytes'],
            ['L2 (Ethernet)', 'Frame', '18 bytes (14+4)', '1500 bytes'],
            ['L1', 'Bits', 'N/A', 'N/A'],
          ],
        },
        body: `**Efficiency**:
- Ethernet MTU = 1500 bytes of IP payload
- TCP MSS = 1460 bytes of application data
- Efficiency of TCP over Ethernet: 1460/1538 = ~95% (including all headers)`,
      },
    ],
    keyPoints: [
      'PDU = Protocol Data Unit at each layer',
      'Segment (L4): TCP/UDP header + Data, identified by ports',
      'Packet (L3): IP header + Segment, identified by source/destination IPs',
      'Frame (L2): MAC header + Packet + FCS, identified by MAC addresses',
      'Bits (L1): Physical signals on the medium',
    ],
    realWorldExample: 'When you ping a server: ping creates an ICMP Echo Request (L4 equivalent) → IP wraps it in a packet with your IP and the server IP → Ethernet wraps it in a frame with your MAC and the gateway MAC → bits travel on wire. The server receives bits, unframes, unpackets, and responds identically.',
  },

  'protocols-core': {
    title: 'Key Protocols: ARP, ICMP, TCP, UDP',
    intro: 'Understanding the core protocols is fundamental to network engineering. ARP resolves addresses, ICMP reports errors, TCP provides reliable delivery, and UDP provides fast, connectionless delivery.',
    sections: [
      {
        heading: 'ARP - Address Resolution Protocol',
        body: `**Problem**: IP addresses are for routing (L3), but delivery within a network segment requires MAC addresses (L2). How do you find the MAC for an IP?

**Solution**: ARP broadcasts a request: "Who has IP X? Tell me your MAC."

**ARP Process**:
1. Device wants to send to IP 192.168.1.5
2. Checks ARP cache (arp -a or show ip arp)
3. If not cached, broadcasts ARP Request: "Who has 192.168.1.5? Tell 192.168.1.10"
4. Owner of 192.168.1.5 replies (unicast): "192.168.1.5 is at aa:bb:cc:dd:ee:ff"
5. Requester caches entry (typically 4 hours)

**ARP Packet Fields**:
- Sender MAC Address
- Sender IP Address
- Target MAC Address (00:00:00:00:00:00 in request)
- Target IP Address

**ARP Commands**:
\`\`\`
# Windows
arp -a                     # View ARP cache
arp -d                     # Clear ARP cache
netsh interface ip delete arpcache

# Cisco IOS
show ip arp                # View ARP table
clear arp-cache            # Clear ARP table
\`\`\`

**Gratuitous ARP**: A device announces its own IP-MAC mapping without being asked. Used for duplicate IP detection and high-availability failover (new primary announces it now owns the VIP).`,
      },
      {
        heading: 'ICMP - Internet Control Message Protocol',
        body: `**Purpose**: Report errors and diagnostic information at Layer 3.

**Key Characteristics**:
- IP Protocol 1
- Used by network for error reporting
- Used by ping and traceroute utilities
- Does NOT carry user data

**Common ICMP Types**:
- **Type 0 (Echo Reply)**: Response to ping
- **Type 3 (Destination Unreachable)**: Can't reach destination
  - Code 0: Network unreachable
  - Code 1: Host unreachable
  - Code 3: Port unreachable (firewall blocked)
- **Type 8 (Echo Request)**: Ping request
- **Type 11 (Time Exceeded)**: TTL expired (traceroute uses this)
- **Type 5 (Redirect)**: Router informs of better route

**Ping Uses ICMP**:
\`\`\`
C:\\> ping 8.8.8.8
Pinging 8.8.8.8 with 32 bytes of data:
Reply from 8.8.8.8: bytes=32 time=14ms TTL=117
Reply from 8.8.8.8: bytes=32 time=15ms TTL=117
\`\`\`

**Traceroute Uses ICMP TTL Exceeded**:
1. Send packet with TTL=1
2. First router decrements TTL to 0, sends ICMP Time Exceeded
3. Identify first hop IP
4. Repeat with TTL=2, 3, 4... until destination reached

**Security Note**: ICMP can be abused for reconnaissance. Many firewalls block or rate-limit ICMP.`,
      },
      {
        heading: 'TCP - Transmission Control Protocol',
        body: `**Purpose**: Reliable, connection-oriented, ordered delivery.

**TCP Characteristics**:
- Connection-oriented (requires setup)
- Reliable (guaranteed delivery)
- Ordered (sequence numbers)
- Flow control (windowing)
- Congestion control
- Error detection (checksum)

**Three-Way Handshake**:
\`\`\`
Client                    Server
   |                         |
   |-------- SYN ----------->| (1. Request connection)
   |                         |
   |<------ SYN, ACK --------| (2. Acknowledge + Accept)
   |                         |
   |-------- ACK ----------->| (3. Acknowledge acceptance)
   |                         |
   |<======= DATA EXCHANGE =>| (4. Connection established)
\`\`\`

**Flags**:
- SYN: Synchronize sequence numbers (connection start)
- ACK: Acknowledgment field is valid
- FIN: Finish (graceful close)
- RST: Reset (abort connection immediately)

**Four-Way Teardown**:
\`\`\`
Client                    Server
   |-------- FIN ----------->|
   |<------ ACK -------------|
   |<------ FIN -------------|
   |-------- ACK ----------->|
\`\`\`

**Sequence Numbers**: Each byte of data is numbered. Receiver acknowledges the next expected byte.

**Window Size**: Flow control—how many bytes the receiver can accept before ACK.

**Use Cases**: Web (HTTP), Email (SMTP), File Transfer (FTP), Remote Access (SSH)`,
      },
      {
        heading: 'UDP - User Datagram Protocol',
        body: `**Purpose**: Fast, connectionless, best-effort delivery.

**UDP Characteristics**:
- Connectionless (just send it)
- Unreliable (no guarantees)
- No ordering
- No flow control
- Minimal header (8 bytes)
- Faster than TCP

**UDP Header** (8 bytes only):
- Source Port (16 bits)
- Destination Port (16 bits)
- Length (16 bits)
- Checksum (16 bits)

**No handshake**—just send the datagram.

**TCP vs UDP Comparison**:`,
        table: {
          headers: ['Feature', 'TCP', 'UDP'],
          rows: [
            ['Connection', 'Connection-oriented', 'Connectionless'],
            ['Reliability', 'Guaranteed delivery', 'Best effort'],
            ['Ordering', 'Ordered', 'No ordering'],
           ['Flow Control', 'Yes (windowing)', 'No'],
            ['Overhead', 'High (20+ bytes)', 'Low (8 bytes)'],
            ['Speed', 'Slower', 'Faster'],
            ['Use Case', 'Files, web, email', 'Streaming, gaming, DNS'],
          ],
        },
        body: `**Use UDP When**:
- Speed > Reliability (VoIP, video streaming)
- Small, quick queries (DNS)
- Multicast/broadcast (DHCP, streaming)
- Real-time applications (gaming)

**Use TCP When**:
- Data integrity is critical (file transfer)
- Ordered delivery needed (web pages)
- Connections matter (SSH, email)`,
      },
    ],
    keyPoints: [
      'ARP: Resolves IP to MAC address within a network (broadcast request, unicast reply)',
      'ICMP: Error reporting and diagnostics (ping, traceroute use ICMP)',
      'TCP: Reliable, connection-oriented, ordered (3-way handshake, acknowledgments)',
      'UDP: Fast, connectionless, unreliable (just send it, no guarantees)',
      'Choose TCP for reliability; UDP for speed/real-time',
    ],
    realWorldExample: 'When you open a website: DNS uses UDP (quick query) → TCP handshake with web server → HTTP request over TCP → TCP ensures the page loads completely. When you stream video: Initial metadata uses TCP → Video data uses UDP (some frames dropped is OK, speed matters). VoIP exclusively uses UDP (latency kills voice quality).',
  },

  'protocols-app': {
    title: 'Application Protocols: HTTP, FTP, DNS, DHCP',
    intro: 'Application layer protocols provide network services directly to users and applications. These protocols define how web pages, files, names, and addresses are exchanged.',
    sections: [
      {
        heading: 'HTTP/HTTPS - Web Browsing',
        body: `**HTTP (Hypertext Transfer Protocol)**:
- Port 80 (unencrypted)
- Request/response protocol
- Text-based headers
- Stateless (each request independent)

**HTTPS (HTTP Secure)**:
- Port 443
- TLS/SSL encryption
- Same as HTTP but encrypted

**HTTP Methods**:
- GET: Retrieve resource
- POST: Submit data
- PUT: Update resource
- DELETE: Remove resource
- HEAD: Get headers only

**HTTP Request Example**:
\`\`\`
GET /index.html HTTP/1.1
Host: www.example.com
User-Agent: Mozilla/5.0
Accept: text/html
\`\`\`

**HTTP Response Codes**:
- **2xx Success**: 200 OK, 201 Created
- **3xx Redirect**: 301 Moved Permanently, 302 Found
- **4xx Client Error**: 400 Bad Request, 404 Not Found, 403 Forbidden
- **5xx Server Error**: 500 Internal Server Error, 503 Service Unavailable

**HTTPS Connection**:
1. TCP handshake (SYN, SYN-ACK, ACK)
2. TLS handshake (certificate exchange, key negotiation)
3. HTTP over encrypted tunnel`,
      },
      {
        heading: 'FTP - File Transfer Protocol',
        body: `**Purpose**: Transfer files between client and server.

**Ports**:
- Port 21: Control connection (commands)
- Port 20: Data connection (file transfer, active mode)
- Passive mode: Server opens random high port for data

**FTP Modes**:
- **Active Mode**: Client opens port, connects to server port 20
  - Problem: Client firewall may block incoming connections
- **Passive Mode**: Server opens port, client connects
  - Better for firewalls

**FTP Commands**:
- USER, PASS: Authentication
- LIST: List files
- RETR: Retrieve (download) file
- STOR: Store (upload) file
- CWD: Change directory
- QUIT: Disconnect

**FTP vs TFTP**:`,
        table: {
          headers: ['Feature', 'FTP', 'TFTP'],
          rows: [
            ['Port', '21 (control), 20 (data)', '69'],
            ['Protocol', 'TCP', 'UDP'],
            ['Authentication', 'Yes', 'No'],
            ['Features', 'Directory listing, multiple files', 'Just get/put'],
            ['Use Case', 'User file transfer', 'IOS upgrades, PXE boot'],
          ],
        },
      },
      {
        heading: 'DNS - Domain Name System',
        body: `**Purpose**: Resolve human-readable names to IP addresses.

**Why DNS Exists**:
- Humans remember names (google.com)
- Networks use IPs (142.250.190.78)
- DNS bridges this gap

**DNS Hierarchy**:
\`\`\`
. (root)
├── com
│   ├── google.com
│   └── example.com
└── org
    └── wikipedia.org
\`\`\`

**DNS Record Types**:
- **A**: Hostname → IPv4 address
- **AAAA**: Hostname → IPv6 address
- **CNAME**: Alias (www → server.example.com)
- **MX**: Mail server for domain
- **NS**: Nameserver for domain
- **PTR**: Reverse lookup (IP → hostname)
- **TXT**: Text records (SPF, DKIM, verification)
- **SRV**: Service location

**DNS Query Process**:
\`\`\`
1. Check local cache
2. If not cached, query local DNS server (recursive)
3. Local server queries root servers
4. Root refers to TLD server (.com server)
5. TLD refers to authoritative server (example.com)
6. Authoritative server returns IP
7. Response cached for TTL duration
\`\`\`

**DNS Commands**:
\`\`\`
nslookup google.com
dig google.com
host google.com
\`\`\``,
      },
      {
        heading: 'DHCP - Dynamic Host Configuration Protocol',
        body: `**Purpose**: Automatically assign IP configuration.

**DHCP Options Provided**:
- IP Address (and which address)
- Subnet Mask
- Default Gateway
- DNS Servers
- Domain Name
- Lease Time
- NTP Servers
- Option 150 (TFTP server for VoIP)

**DORA Process**:
\`\`\`
Client                          Server
   |                              |
   |--- DISCOVER (broadcast) --->| "Is there a DHCP server?"
   |                              |
   |<-- OFFER (unicast/bcast) ---| "You can have 192.168.1.100"
   |                              |
   |--- REQUEST (broadcast) ----->| "I'd like that IP please"
   |                              |
   |<-- ACK (unicast/bcast) ------| "Confirmed, lease for 24 hours"
\`\`\`

**DHCP Lease Lifecycle**:
- T1 (50% lease): Client tries to renew with original server
- T2 (87.5% lease): Client broadcasts for any server
- If lease expires: Address released, client must get new lease

**DHCP Configuration on Cisco**:
\`\`\`
ip dhcp excluded-address 192.168.1.1 192.168.1.10
ip dhcp pool LAN1
 network 192.168.1.0 255.255.255.0
 default-router 192.168.1.1
 dns-server 8.8.8.8 8.8.4.4
 lease 7
\`\`\``,
      },
    ],
    keyPoints: [
      'HTTP (80) / HTTPS (443): Web browsing, request/response, stateless',
      'FTP (20/21): File transfer, requires authentication, TCP-based',
      'DNS (53): Name-to-IP resolution, hierarchical, cached',
      'DHCP (67/68): Automatic IP configuration, DORA process',
      'Port numbers identify applications; know the common ones by heart',
    ],
    realWorldExample: 'Your laptop boots up and needs internet access: DHCP assigns IP, gateway, DNS → When you type a URL, DNS resolves it to an IP → Your browser opens a TCP connection to port 443 → TLS handshake occurs → HTTP GET request travels over the encrypted channel → Server responds with the webpage → All in under a second.',
  },

  'protocols-mgmt': {
    title: 'Management Protocols: SSH, SNMP, NTP, Syslog',
    intro: 'Network management protocols allow administrators to configure, monitor, and troubleshoot network devices. These protocols are essential for maintaining enterprise networks.',
    sections: [
      {
        heading: 'SSH - Secure Shell',
        body: `**Purpose**: Encrypted remote command-line access to network devices and servers.

**Port**: 22 (TCP)

**SSH vs Telnet**:`,
        table: {
          headers: ['Feature', 'SSH', 'Telnet'],
          rows: [
            ['Port', '22', '23'],
            ['Encryption', 'Yes', 'No'],
            ['Authentication', 'Password + Key', 'Password only'],
            ['Security', 'Secure', 'Insecure (plaintext)'],
            ['Use Today', 'Standard', 'Never (legacy only)'],
          ],
        },
        body: `**SSH Features**:
- Encrypted session (data, passwords secure)
- Public key authentication (passwordless login)
- SCP/SFTP: Secure file transfer over SSH
- Port forwarding (tunneling)
- X11 forwarding (GUI over SSH)

**SSH Key Authentication**:
\`\`\`
# Generate key pair
ssh-keygen -t rsa -b 4096

# Copy public key to server
ssh-copy-id user@server

# Now login without password
ssh user@server
\`\`\`

**Cisco IOS SSH Configuration**:
\`\`\`
! Set domain name (required for RSA keys)
ip domain-name example.com

! Generate RSA keys
crypto key generate rsa modulus 2048

! Configure VTY for SSH only
line vty 0 4
 transport input ssh
 login local

! Create local user
username admin secret MyPassword123
\`\`\``,
      },
      {
        heading: 'SNMP - Simple Network Management Protocol',
        body: `**Purpose**: Monitor and manage network devices remotely.

**Ports**:
- UDP 161: Queries (NMS → Agent)
- UDP 162: Traps (Agent → NMS)

**SNMP Components**:
- **NMS (Network Management System)**: The manager (e.g., SolarWinds, PRTG)
- **Agent**: Software on managed devices
- **MIB (Management Information Base)**: Database of objects to query

**SNMP Operations**:
- **GET**: Retrieve value (NMS asks for CPU usage)
- **GET-NEXT**: Traverse MIB tree
- **SET**: Change value (e.g., shut down interface)
- **WALK**: Retrieve entire subtree
- **TRAP**: Agent sends alert to NMS (port down)
- **INFORM**: Acknowledged trap

**SNMP Versions**:`,
        table: {
          headers: ['Version', 'Security', 'Notes'],
          rows: [
            ['v1', 'Community string (cleartext)', 'Legacy, avoid'],
            ['v2c', 'Community string (cleartext)', 'Most common, community = password'],
            ['v3', 'Encryption + Authentication', 'Most secure, use in production'],
          ],
        },
        body: `**Cisco SNMP Configuration**:
\`\`\`
! SNMPv2c (read-only)
snmp-server community public RO

! SNMPv2c (read-write - careful!)
snmp-server community private RW

! SNMPv3 (secure)
snmp-server group ADMINGROUP v3 priv
snmp-server user admin ADMINGROUP v3 auth sha AuthPass123 priv aes 128 PrivPass123

! Send traps to NMS
snmp-server host 10.1.1.100 version 2c public
\`\`\``,
      },
      {
        heading: 'NTP - Network Time Protocol',
        body: `**Purpose**: Synchronize clocks across all network devices.

**Why Time Matters**:
- Log correlation (troubleshooting)
- Authentication (Kerberos requires <5 min skew)
- Security certificates (CRL, validity)
- Scheduled tasks
- Legal/compliance requirements

**Port**: UDP 123

**NTP Stratum**: Hierarchy of time sources
- **Stratum 0**: Atomic clocks, GPS (authoritative)
- **Stratum 1**: Servers directly connected to Stratum 0
- **Stratum 2**: Servers synced to Stratum 1
- **Stratum 3-15**: Cascaded down
- **Stratum 16**: Unsynchronized

**Cisco NTP Configuration**:
\`\`\`
! Use public NTP servers
ntp server 0.pool.ntp.org
ntp server 1.pool.ntp.org
ntp server 2.pool.ntp.org

! Authenticate NTP (optional but recommended)
ntp authenticate
ntp authentication-key 1 md5 NtpKey123
ntp trusted-key 1
ntp server 10.1.1.1 key 1

! Verify
show ntp associations
show ntp status
show clock detail
\`\`\`

**Best Practice**: Use internal NTP server synced to GPS/atomic clock, all devices sync to internal server.`,
      },
      {
        heading: 'Syslog - System Logging',
        body: `**Purpose**: Centralize log messages from network devices.

**Port**: UDP 514 (TCP optional)

**Architecture**:
- Devices (senders) generate syslog messages
- Syslog server receives and stores messages
- Messages can be filtered, searched, analyzed

**Syslog Severity Levels** (0-7, lower = more critical):`,
        table: {
          headers: ['Level', 'Keyword', 'Description', 'Example'],
          rows: [
            ['0', 'Emergency', 'System unusable', 'Kernel panic'],
            ['1', 'Alert', 'Immediate action needed', 'Hardware failure'],
            ['2', 'Critical', 'Critical condition', 'disk full'],
            ['3', 'Error', 'Error conditions', 'Interface down'],
            ['4', 'Warning', 'Warning conditions', 'High CPU'],
            ['5', 'Notice', 'Normal but significant', 'User login'],
            ['6', 'Informational', 'Informational', 'Config change'],
            ['7', 'Debug', 'Debugging messages', 'Detailed packet info'],
          ],
        },
        body: `**Cisco Syslog Configuration**:
\`\`\`
! Send to syslog server
logging 10.1.1.100

! Set severity level (0-7)
logging trap informational

! Include timestamp
service timestamps log datetime msec

! Source interface for syslog
logging source-interface Loopback0

! Verify
show logging
show logging | include error
\`\`\`

**Syslog Message Example**:
\`\`\`
Jun 18 10:30:45.123: %LINK-3-UPDOWN: Interface GigabitEthernet0/1, changed state to up
\`\`\``,
      },
    ],
    keyPoints: [
      'SSH (22): Encrypted remote access, replace Telnet immediately',
      'SNMP (161/162): Network monitoring, v3 for security (encryption)',
      'NTP (123): Time synchronization, essential for logs and authentication',
      'Syslog (514): Centralized logging, severity levels 0-7',
      'All management protocols should use secure versions (SSH not Telnet, SNMPv3 not v2)',
    ],
    realWorldExample: 'During a network incident, SSH allows secure remote access to troubleshoot. SNMP monitors interface utilization. Syslog shows when the link went down (timestamp from NTP). Correlating logs across 50 devices is only possible if all clocks are synchronized via NTP.',
  },

  // ==================== MODULE 02: Network Media & Interfaces ====================
  'copper-media': {
    title: 'Copper Media: UTP, STP, Coaxial',
    intro: 'Copper cables remain the most common network media for LAN connections due to low cost and ease of installation. Understanding copper media types is essential for designing and troubleshooting networks.',
    sections: [
      {
        heading: 'UTP - Unshielded Twisted Pair',
        body: `**UTP Structure**:
- 4 pairs of copper wires, twisted together
- No shielding (hence "unshielded")
- Each pair has different twist rate to reduce crosstalk
- Encased in PVC jacket

**Why Twisted?**:
- Each pair is twisted at different rates
- Twisting cancels electromagnetic interference (EMI)
- Reduces crosstalk between pairs

**UTP Categories**:`,
        table: {
          headers: ['Category', 'Max Speed', 'Max Distance', 'Typical Use'],
          rows: [
            ['Cat 5', '100 Mbps', '100m', 'Legacy, obsolete'],
            ['Cat 5e', '1 Gbps', '100m', 'Most common, GigE'],
            ['Cat 6', '1 Gbps (10G@55m)', '100m', 'Modern standard'],
            ['Cat 6a', '10 Gbps', '100m', 'Data centers'],
            ['Cat 7', '10 Gbps', '100m', 'Shielded, specialized'],
            ['Cat 8', '25-40 Gbps', '30m', 'Data center only'],
          ],
        },
      },
      {
        heading: 'STP - Shielded Twisted Pair',
        body: `**STP Structure**:
- Twisted pairs with foil or braided shield
- Shield reduces EMI/RFI interference
- Typically used in electrically noisy environments

**Types of Shielding**:
- **F/UTP**: Foil shield around all pairs (overall shield)
- **U/FTP**: Foil around each individual pair
- **S/FTP**: Braided shield overall + foil per pair
- **F/FTP**: Foil overall + foil per pair

**When to Use STP**:
- Near high EMI sources (motors, generators, fluorescent lights)
- Industrial environments
- Medical facilities (MRI, X-ray)
- Security requirements (shielded reduces radiation)

**Trade-offs**:
- More expensive than UTP
- Heavier, less flexible
- Grounding required for shield to work
- Connector must be shielded too (connect to ground)

**Common Standards**: IBM Token Ring used STP; modern Ethernet rarely uses STP except in special environments.`,
      },
      {
        heading: 'Coaxial Cable',
        body: `**Coax Structure**:
- Central copper conductor
- Insulating layer
- Braided metal shield (blocks interference)
- Outer plastic jacket

**Types**:

**Thicknet (10BASE5)**:
- 10 Mbps, 500m max segment
- 0.5" thick, stiff cable
- Vampire taps to connect
- Historical (1980s Ethernet)

**Thinnet (10BASE2)**:
- 10 Mbps, 185m max segment
- 0.25" RG-58 cable
- BNC connectors
- Historical (1990s Ethernet)

**Modern Coax Applications**:
- **Cable Internet (DOCSIS)**:
  - HFC (Hybrid Fiber Coax) networks
  - DOCSIS 3.1: Up to 10 Gbps downstream
  - RG-6 or RG-11 cable
- **Satellite TV**
- **Cellular antenna feeds**

**Coax Standards**:
- RG-6: Cable TV, satellite (75Ω)
- RG-11: Thick, long runs (75Ω)
- RG-58: Legacy Ethernet (50Ω)`,
      },
      {
        heading: 'UTP Color Codes and Pinouts',
        body: `**T568A Wiring**:
| Pin | Color |
|-----|-------|
| 1 | White/Green |
| 2 | Green |
| 3 | White/Orange |
| 4 | Blue |
| 5 | White/Blue |
| 6 | Orange |
| 7 | White/Brown |
| 8 | Brown |

**T568B Wiring** (More common):
| Pin | Color |
|-----|-------|
| 1 | White/Orange |
| 2 | Orange |
| 3 | White/Green |
| 4 | Blue |
| 5 | White/Blue |
| 6 | Green |
| 7 | White/Brown |
| 8 | Brown |

**Key Wires**:
- Pins 1,2: Transmit pair (Orange in T568B)
- Pins 3,6: Receive pair (Green in T568B)
- Pins 4,5: Used for PoE (Blue pair)
- Pins 7,8: Used for PoE (Brown pair)

**Standard**: T568B is the de facto standard (most common). Use T568B unless T568A is already in place.`,
      },
      {
        heading: 'Cable Testing and Standards',
        body: `**TIA/EIA-568 Standards**:
- Defines cabling standards for commercial buildings
- Specifies cable performance, installation practices

**Cable Test Parameters**:
- **Wire Map**: Continuity, correct pinout
- **Length**: Must be ≤ 100m (328 feet)
- **Attenuation**: Signal loss over distance
- **NEXT**: Near-End Crosstalk (unwanted signal coupling)
- **FEXT**: Far-End Crosstalk
- **ACR**: Attenuation-to-Crosstalk Ratio
- **Return Loss**: Impedance mismatch
- **Propagation Delay**: Time for signal to travel
- **Delay Skew**: Timing difference between pairs

**Test Equipment**:
- **Wire Map Tester**: Basic continuity
- **Certification Scanner**: Full testing (Fluke DTX)
- **Time Domain Reflectometer (TDR)**: Locate cable faults

**Test Results**:
- PASS: Cable meets category spec
- FAIL: Problem detected (correct and retest)
- WARN: In spec but marginal`,
      },
    ],
    keyPoints: [
      'UTP: Unshielded, twisted pairs cancel interference, most common, Cat5e/6',
      'STP: Shielded, for noisy environments, requires proper grounding',
      'Coax: Central conductor + shield, modern use: cable internet, RF',
      'T568B is the most common wiring standard',
      'Maximum UTP length: 100 meters total (patch + horizontal + patch)',
    ],
    realWorldExample: 'An office building uses Cat6a UTP for horizontal cabling from telecommunications room to each desk workstation. The data center uses Cat8 for 40G server connections and STP for cabling near the electrical room (high EMI). Cable TV overlay uses coax for video distribution.',
  },

  'fiber-optics': {
    title: 'Fiber Optics: SMF, MMF, SFP',
    intro: 'Fiber optic cables transmit data as light pulses through glass or plastic fibers. They offer higher bandwidth, longer distances, and immunity to electromagnetic interference compared to copper.',
    sections: [
      {
        heading: 'How Fiber Optics Work',
        body: `**Principle**: Light travels through fiber by total internal reflection.
- Light enters the fiber core
- Cladding (lower refractive index) keeps light in core
- Light bounces off core-cladding boundary
- Travels long distances with minimal loss

**Components**:
- **Core**: Thin glass/plastic center where light travels
- **Cladding**: Outer layer that reflects light back into core
- **Buffer/Coating**: Protective outer layer
- **Strengthening fibers**: Aramid yarn (Kevlar) for strength
- **Jacket**: Outer protective cover`,
      },
      {
        heading: 'Single-Mode Fiber (SMF)',
        body: `**Characteristics**:
- Core diameter: 8-10 microns
- Single light path (hence "single-mode")
- Uses laser light source
- Jacket color: Yellow

**Advantages**:
- Very long distance (up to 100+ km without repeater)
- Higher bandwidth capacity
- Less signal attenuation
- Used for WAN, MAN, long backbone runs

**Disadvantages**:
- More expensive (laser source required)
- Alignment critical (tiny core)
- Fewer connector options

**SMF Standards**:
| Standard | Speed | Max Distance |
|----------|-------|--------------|
| 1000BASE-LX | 1 Gbps | 5 km |
| 10GBASE-LR | 10 Gbps | 10 km |
| 10GBASE-ER | 10 Gbps | 40 km |
| 100GBASE-LR4 | 100 Gbps | 10 km |
| 100GBASE-ER4 | 100 Gbps | 40 km |

**Use When**: Distance > 550m or long-haul backbone`,
      },
      {
        heading: 'Multi-Mode Fiber (MMF)',
        body: `**Characteristics**:
- Core diameter: 50 or 62.5 microns (much larger)
- Multiple light paths (modes)
- Uses LED or VCSEL light source
- Jacket color: Orange (OM1/OM2) or Aqua/Violet (OM3/OM4)

**MMF Grades**:`,
        table: {
          headers: ['Grade', 'Core', 'Source', '1G Max', '10G Max'],
          rows: [
            ['OM1', '62.5µm', 'LED', '300m', '33m'],
            ['OM2', '50µm', 'LED', '500m', '82m'],
            ['OM3', '50µm', 'VCSEL', '550m', '300m'],
            ['OM4', '50µm', 'VCSEL', '550m', '400m (550m OM4+)'],
            ['OM5', '50µm', 'VCSEL', '550m', '400m'],
          ],
        },
        body: `**Advantages**:
- Less expensive (LED/VCSEL source)
- Easier alignment (larger core)
- Good for short runs (data centers, buildings)

**Disadvantages**:
- Distance limited (modes disperse over distance)
- Lower bandwidth capacity

**Use When**: Within building or data center (distance < 550m)`,
      },
      {
        heading: 'Fiber Connectors',
        body: `**Common Fiber Connectors**:

**SC (Subscriber Connector)**:
- Square, push-pull connector
- Used on older equipment
- Still common in patch panels

**LC (Lucent Connector)**:
- Small form factor (half SC size)
- Most common in modern equipment
- Push-pull latch
- SFP modules use LC

**ST (Straight Tip)**:
- Round, bayonet-style
- Legacy, rarely used now
- Fiber Token Ring, FDDI

**MPO/MTP (Multi-fiber Push-On)**:
- 12 or 24 fibers in one connector
- Used for 40G/100G parallel optics
- Required for breakout cables

**Connector Loss**:
- LC: ~0.2 dB loss
- SC: ~0.2 dB loss
- MPO: ~0.35 dB loss`,
      },
      {
        heading: 'SFP/SFP+/QSFP Transceivers',
        body: `**SFP (Small Form-factor Pluggable)**:
- Hot-swappable transceiver
- Supports 100 Mbps to 1 Gbps
- Used for copper or fiber
- SFP-1G series

**SFP+**:
- Enhanced SFP for 10 Gbps
- Same physical size as SFP
- SFP-10G series (LR, SR, etc.)

**QSFP (Quad SFP)**:
- 4 channels
- QSFP+ for 40 Gbps (4x10G)
- QSFP28 for 100 Gbps (4x25G)
- QSFP56 for 200 Gbps

**Common SFP Types**:
| Type | Media | Speed | Distance |
|------|-------|-------|----------|
| SFP-1000BASE-T | Cat5e | 1 Gbps | 100m |
| SFP-1000BASE-SX | MMF | 1 Gbps | 550m |
| SFP-1000BASE-LX | SMF/MMF | 1 Gbps | 5km/550m |
| SFP-10G-SR | MMF | 10 Gbps | 400m |
| SFP-10G-LR | SMF | 10 Gbps | 10km |
| SFP-10G-ER | SMF | 10 Gbps | 40km |

**Compatibility**: Check switch SFP compatibility list before purchasing. Some vendors lock out third-party SFPs.`,
      },
    ],
    keyPoints: [
      'SMF: Small core, laser, long distance (>550m), yellow jacket',
      'MMF: Large core, LED/VCSEL, short distance, orange/aqua jacket',
      'OM3/OM4 MMF: Most common for data centers (10G at 300-400m)',
      'LC connector: Most common modern connector',
      'SFP/SFP+/QSFP: Hot-swappable transceivers for various speeds/media',
    ],
    realWorldExample: 'A campus network uses MMF (OM4, aqua) for intra-building runs up to 400m at 10 Gbps. Between buildings, SMF with 10GBASE-LR provides 10km distance with plenty of margin for future 100G upgrades. Each building switch has SFP+ ports, with different SFPs selected based on distance requirements.',
  },

  'cable-standards': {
    title: 'Cable Standards: T568A, T568B',
    intro: 'The T568A and T568B standards define the color-coding and pin assignments for RJ-45 connectors on twisted-pair cables. Consistency in wiring is critical for network reliability.',
    sections: [
      {
        heading: 'T568A Standard',
        body: `**Pin Assignments**:`,
        table: {
          headers: ['Pin', 'Color', 'Pair'],
          rows: [
            ['1', 'White/Green', '3'],
            ['2', 'Green', '3'],
            ['3', 'White/Orange', '2'],
            ['4', 'Blue', '1'],
            ['5', 'White/Blue', '1'],
            ['6', 'Orange', '2'],
            ['7', 'White/Brown', '4'],
            ['8', 'Brown', '4'],
          ],
        },
        body: `**Background**:
- Originally the Federal standard (US government)
- Matches the original AT&T 258A color code
- Less common in modern installations

**When Used**:
- Government/military installations
- Legacy installations
- When specified by contract`,
      },
      {
        heading: 'T568B Standard',
        body: `**Pin Assignments**:`,
        table: {
          headers: ['Pin', 'Color', 'Pair'],
          rows: [
            ['1', 'White/Orange', '2'],
            ['2', 'Orange', '2'],
            ['3', 'White/Green', '3'],
            ['4', 'Blue', '1'],
            ['5', 'White/Blue', '1'],
            ['6', 'Green', '3'],
            ['7', 'White/Brown', '4'],
            ['8', 'Brown', '4'],
          ],
        },
        body: `**Background**:
- Based on AT&T 258A wiring
- Most commonly used standard
- Industry de facto standard

**Key Wires**:
- **Pins 1 & 2**: Transmit (+ and -) - Orange pair
- **Pins 3 & 6**: Receive (+ and -) - Green pair
- **Pins 4 & 5**: Not used for data (PoE pair 1)
- **Pins 7 & 8**: Not used for data (PoE pair 2)

**Use T568B When**:
- New installations (standard practice)
- Commercial buildings
- When no specific standard is mandated`,
      },
      {
        heading: 'T568A vs T568B',
        body: `**Key Difference**:
The orange and green pairs are swapped between A and B.

**What\'s the Same**:
- Blue and Brown pairs are identical
- The pinout order follows the same pattern
- Either will work for Ethernet if both ends match

**What Happens When You Mix A and B?**:
- Creating a crossover cable (orange pair and green pair swap)
- A-to-B connection reverses TX and RX
- Modern devices with Auto-MDIX will auto-correct`,
        table: {
          headers: ['Aspect', 'T568A', 'T568B'],
          rows: [
            ['Pair on Pins 1-2', 'Green', 'Orange'],
            ['Pair on Pins 3-6', 'Orange', 'Green'],
            ['Usage', 'Federal/legacy', 'Commercial/modern'],
            ['Popularity', '~10%', '~90%'],
          ],
        },
        body: `**Important**: Pick ONE standard and stick to it throughout your entire network. Mixing standards creates headaches.`,
      },
      {
        heading: 'Ethernet Wire Pairs',
        body: `**10BASE-T and 100BASE-TX**:
- Only use 2 pairs (Pins 1,2,3,6)
- Pins 4,5,7,8 not used for data

**1000BASE-T (Gigabit Ethernet)**:
- Uses ALL 4 pairs
- Bidirectional on each pair
- Auto-negotiates speed

**PoE Pairs**:
- **Alternative A**: Power on data pairs (1,2,3,6)
- **Alternative B**: Power on spare pairs (4,5,7,8)
- GigE: Power can be on any pairs

**Ethernet Speed and Pairs**:
| Speed | Pairs Used | Pins |
|-------|------------|------|
| 10 Mbps | 2 | 1,2,3,6 |
| 100 Mbps | 2 | 1,2,3,6 |
| 1000 Mbps | 4 | 1-8 |

**Note**: This is why 1000BASE-T requires Cat5e or better on all 4 pairs—speed tests often fail on improperly punched-down cables even if 100M works.`,
      },
      {
        heading: 'Cabling Best Practices',
        body: `**Consistency Rules**:
1. **Choose ONE standard** (T568B recommended)
2. **Document your standard** in network records
3. **Label both ends** of every cable
4. **Test every cable** after termination

**Termination Tips**:
- Maintain twists to within 1/2" of termination
- Don't untwist more than necessary
- Keep jacket in connector by at least 1/8"
- Use quality RJ-45 connectors
- Crimp firmly with proper tool

**Testing After Termination**:
\`\`\`
1. Visual inspection (correct color code, full insertion)
2. Wire map test (continuity, correct pins)
3. Length test (<100m total channel)
4. Certification test (if required)
\`\`\`

**Patch Panel vs Wall Jack**:
- Patch Panel: Use same standard on both sides
- Wall Jack: Standard on back, same standard on front
- Patch Cable: Same standard on both ends

**Documentation**:
- Record jack numbers
- Note cable runs
- Keep as-built drawings updated`,
      },
    ],
    keyPoints: [
      'T568A and T568B differ in orange/green pair positions',
      'T568B is the most common standard (~90% of installations)',
      'Pick one standard and use it everywhere—consistency matters',
      'Gigabit Ethernet uses all 4 pairs; 10/100 use only 2 pairs',
      'Maintain twists close to termination; test every cable',
    ],
    realWorldExample: 'A contractor terminates 500 Ethernet jacks in a new office building. They consistently use T568B throughout. When a single jack is incorrectly terminated to T568A, the user complains of network issues. A wire map tester reveals the mismatch, and the jack is corrected to match the building standard.',
  },

  'cable-types': {
    title: 'Straight-Through, Crossover, Console',
    intro: 'Different cable types connect different device types. While modern auto-sensing has made this distinction less critical, understanding cable types helps in troubleshooting and legacy environments.',
    sections: [
      {
        heading: 'Straight-Through Cables',
        body: `**Definition**: Same pinout on both ends (T568A-T568A or T568B-T568B)

**Purpose**: Connect unlike devices

**Standard Connections**:
- PC to Switch
- Router to Switch
- Switch to Router (different device types)
- Server to Switch
- PC to Hub (legacy)
- Wall jack to patch panel

**Pinout**:
\`\`\`
Pin 1: White/Orange <-> White/Orange (TX+)
Pin 2: Orange <-> Orange (TX-)
Pin 3: White/Green <-> White/Green (RX+)
Pin 6: Green <-> Green (RX-)
\`\`\`

**Why "Straight-Through"**: The wire from pin 1 on one end goes to pin 1 on the other end, 2 to 2, etc.`,
      },
      {
        heading: 'Crossover Cables',
        body: `**Definition**: T568A on one end, T568B on the other end (or manually cross pins)

**Purpose**: Connect like devices (both transmit on the same pins)

**Crossover Connections**:
- Switch to Switch
- Router to Router
- PC to PC
- Hub to Hub (legacy)

**Pinout**:
\`\`\`
End A (T568B)         End B (T568A)
Pin 1: TX+     <->    Pin 3: RX+
Pin 2: TX-     <->    Pin 6: RX-
Pin 3: RX+     <->    Pin 1: TX+
Pin 6: RX-     <->    Pin 2: TX-
\`\`\`

**The Crossover**: TX pair on End A connects to RX pair on End B, and vice versa.

**Modern Reality**: Almost all modern switches and NICs have **Auto-MDIX** (Automatic Medium-Dependent Interface Crossover):
- Automatically detects cable type
- Internally crosses TX/RX if needed
- Eliminates need for crossover cables in most cases

**When Crossover Still Matters**:
- Legacy equipment without Auto-MDIX
- Some older managed switches with Auto-MDIX disabled
- Direct PC-to-PC file transfers (older PCs)
- Troubleshooting connectivity issues`,
      },
      {
        heading: 'Console Cables',
        body: `**Purpose**: Connect to a Cisco device's console port for CLI access (even before network configuration)

**Console Port**:
- RJ-45 or DB-9 (older)
- Always present on Cisco devices
- Used for initial configuration
- Out-of-band management
- Emergency access when network is down

**Cisco Console Cable Types**:

**1. Rollover Cable (RJ-45 to RJ-45)**:
- All pins reversed: 1↔8, 2↔7, 3↔6, 4↔5
- "Flat" cable (not twisted pair inside)
- Light blue color (Cisco standard)
- Connects to RJ-45 console port
- Requires USB-to-serial adapter for modern PCs

**2. USB Console Cable**:
- USB Type-A to Cisco USB console port
- Modern replacement for serial console
- Appears as virtual COM port
- Often preferred for laptops (no serial port)

**Console Pinout** (RJ-45):
| Signal | PC Side | Console Port Side |
|--------|---------|-------------------|
| RTS | Pin 7 | Pin 2 |
| DTR | Pin 4 | Pin 1 |
| TxD | Pin 3 | Pin 6 |
| GND | Pin 5 | Pin 5 |
| RxD | Pin 2 | Pin 3 |
| DSR | Pin 1 | Pin 8 |
| CTS | Pin 8 | Pin 4 |

**Console Settings**:
\`\`\`
Baud Rate: 9600 (default)
Data Bits: 8
Parity: None
Stop Bits: 1
Flow Control: None
\`\`\``,
      },
      {
        heading: 'Cable Type Decision Flow',
        body: `**Quick Decision Guide**:

\`\`\`
Connecting device A to device B
        |
        v
Are they the SAME device type? (PC-PC, Switch-Switch, Router-Router)
   |
   +-- YES --> Use crossover cable (or Auto-MDIX will handle it)
   |
   +-- NO --> Use straight-through cable
\`\`\`

**The Modern Answer**: Just use straight-through cables. Auto-MDIX handles the rest.

**Device Categories for Cable Selection**:
- **PC Class**: PC, laptop, server, router (DTE)
- **Switch Class**: Switch, hub, bridge (DCE)

**Rule (Pre-Auto-MDIX)**: Same-same = crossover; different-different = straight-through`,
      },
      {
        heading: 'Auto-MDIX Details',
        body: `**What Auto-MDIX Does**:
- Detects the far-end configuration
- Automatically swaps transmit and receive pairs if needed
- Works regardless of cable type used

**Auto-MDIX Requirements**:
- Speed must be auto-negotiated (not hard-coded)
- Both devices must support Auto-MDIX
- Cable pairs must have continuity (won't work with a broken wire)

**When Auto-MDIX Doesn't Work**:
- Speed/duplex is manually configured (disables Auto-MDIX on Cisco)
- One device doesn't support it (very old equipment)
- Faulty cable (broken pairs)

**Cisco Configuration**:
\`\`\`
! Auto-MDIX is ON by default when speed/duplex is auto

! Check status
show controller ethernet-controller

! Force disable (if needed)
interface GigabitEthernet0/1
 no duplex auto
 no speed auto
 ! Auto-MDIX is now disabled
\`\`\`

**Troubleshooting Tip**: If a link won't come up, try a crossover cable. Or check if Auto-MDIX is disabled by speed/duplex manual configuration.`,
      },
    ],
    keyPoints: [
      'Straight-through: Same pinout on both ends (T568B-T568B), connects unlike devices',
      'Crossover: T568A-T568B, connects like devices (switch-switch)',
      'Console: Rollover cable for out-of-band management, 9600 baud',
      'Auto-MDIX eliminates crossover cable need on modern equipment',
      'Use straight-through cables by default; let Auto-MDIX handle the rest',
    ],
    realWorldExample: 'You need to connect two switches. With modern switches, a straight-through cable works because both switches have Auto-MDIX—the switches detect each other and internally cross the TX/RX pairs. In a data center with older switches, you label crossover cables with colored tape to distinguish them, avoiding confusion during troubleshooting.',
  },

  'poe': {
    title: 'PoE and PoE+',
    intro: 'Power over Ethernet (PoE) delivers electrical power along with data over standard Ethernet cabling. This eliminates the need for separate power supplies for devices like IP phones, cameras, and wireless access points.',
    sections: [
      {
        heading: 'What is PoE?',
        body: `**Definition**: Deliver DC power over Ethernet cabling alongside data.

**Components**:
- **PSE (Power Sourcing Equipment)**: Device that provides power (switch or injector)
- **PD (Powered Device)**: Device that receives power (phone, camera, AP)

**Benefits**:
- Simplified installation (one cable for data and power)
- Lower installation cost (no electrical work needed)
- Flexible device placement (AP on ceiling, camera outdoors)
- Centralized power management
- UPS for PoE switch = UPS for all PoE devices

**Applications**:
- Wireless Access Points
- IP Phones (VoIP)
- IP Security Cameras
- IoT Devices
- Digital Signage
- Point-of-Sale Terminals`,
      },
      {
        heading: 'PoE Standards',
        body: `**IEEE 802.3af (PoE, Type 1)**:
- Max power from PSE: 15.4W
- Max power at PD: 12.95W
- Voltage: 44-57V DC
- Current: Up to 350mA
- Year: 2003

**IEEE 802.3at (PoE+, Type 2)**:
- Max power from PSE: 30W
- Max power at PD: 25.5W
- Voltage: 50-57V DC
- Current: Up to 600mA
- Year: 2009
- Backwards compatible with 802.3af

**IEEE 802.3bt (PoE++, Type 3 and Type 4)**:
- **Type 3 (Up to 60W PSE, 51W PD)**
- **Type 4 (Up to 100W PSE, 71W PD)**
- Year: 2018
- Uses all 4 pairs`,
        table: {
          headers: ['Standard', 'Name', 'PSE Power', 'PD Power', 'Pairs Used'],
          rows: [
            ['802.3af', 'PoE', '15.4W', '12.95W', '2 (Alt A) or 2 (Alt B)'],
            ['802.3at', 'PoE+', '30W', '25.5W', '2 pairs'],
            ['802.3bt (Type 3)', 'PoE++', '60W', '51W', '4 pairs'],
            ['802.3bt (Type 4)', 'PoE++', '100W', '71W', '4 pairs'],
          ],
        },
      },
      {
        heading: 'PoE Power Methods',
        body: `**Alternative A (End-span)**:
- Power carried on data pairs (1,2 and 3,6)
- Common on PoE switches
- Works with 10/100/1000 Mbps

**Alternative B (Mid-span)**:
- Power carried on spare pairs (4,5 and 7,8)
- Used by PoE injectors
- Works with 10/100 Mbps (spare pairs in those speeds)
- For GigE, injectors must use Alternative A

**Power Negotiation**:
1. PSE detects PD by checking for 25kΩ signature resistance
2. PD identifies power class (how much power it needs)
3. PSE delivers power if sufficient capacity available
4. Link established, communication begins

**Power Classes**:
| Class | PD Power Range | Max Power |
|-------|-----------------|-----------|
| 0 | Default | 12.95W |
| 1 | 0.44W - 3.84W | 3.84W |
| 2 | 3.84W - 6.49W | 6.49W |
| 3 | 6.49W - 12.95W | 12.95W |
| 4 | 12.95W - 25.5W | 25.5W (PoE+) |`,
      },
      {
        heading: 'Cisco PoE Configuration',
        body: `**View PoE Status**:
\`\`\`
Switch# show power inline
Module   Available     Used     Remaining
           (Watts)    (Watts)    (Watts)
1           370.0      55.0       315.0

Interface  Admin  Oper       Power Device Class
--------- ----- ----- ---------- ---------------- ----------
Gi1/0/1    auto   on         6.3  IP Phone 7965     2
Gi1/0/2    auto   on        15.4  AIR-AP3802I      3
Gi1/0/3    static on        30.0  Cisco IP Camera   4
\`\`\`

**Configure PoE on Interface**:
\`\`\`
interface GigabitEthernet0/1
 ! Default: auto (detect and power if valid PD)
 power inline auto

 ! Never provide power on this port
 power inline never

 ! Always provide max power (for non-standard equipment)
 power inline static max 30000  ! 30W in milliwatts

 ! Set power consumption limit
 power inline consumption 15400  ! 15.4W
\`\`\`

**PoE Budget**:
- Switch has limited total PoE power (PoE budget)
- Example: 48-port switch, 370W budget
- If all ports need 15.4W: 370/15.4 = 24 ports at most
- Plan your PoE budget; may need external power supply`,
      },
      {
        heading: 'PoE Troubleshooting',
        body: `**Common Issues**:

**1. PoE Budget Exceeded**:
- Too many PoE devices, not enough power
- Some ports won't power on
- Solution: Upgrade power supply or reduce devices

**2. Incompatible Device**:
- Legacy (pre-802.3af) PoE devices
- May need "power inline static" command
- Or passive PoE injector

**3. Cable Issues**:
- Long cables (near 100m) drop voltage
- Poor quality UTP causes voltage drop
- Use Cat5e or Cat6 for PoE

**4. Class Mismatch**:
- Device requests class 4, but switch PoE+ port is PoE only
- Device may not power on or work in degraded mode

**Commands for Troubleshooting**:
\`\`\`
! Detailed PoE status per port
show power inline detail

! PoE controller status
show power inline police

! Test PoE with TDR
test cable-diagnostics tdr interface gi0/1
\`\`\``,
      },
    ],
    keyPoints: [
      'PoE (802.3af): 15.4W PSE, 12.95W PD — sufficient for phones, standard cameras',
      'PoE+ (802.3at): 30W PSE, 25.5W PD — for PTZ cameras, video phones',
      'PoE++ (802.3bt): Up to 100W — for digital signage, pan-tilt-zoom cameras',
      'Power delivered on data pairs (Alt A) or spare pairs (Alt B)',
      'Check PoE budget—switch can\'t power all ports at max power',
    ],
    realWorldExample: 'A company installs 30 IP phones and 10 wireless APs, each requiring 15.4W (total 616W). They select a PoE switch with 750W PoE budget, leaving headroom. During a later expansion, they add more cameras requiring PoE+ (30W each). They upgrade the switch\'s power supply to support the higher PoE budget.',
  },

  'wireless-standards': {
    title: 'Wireless Standards: 802.11 a/b/g/n/ac/ax',
    intro: 'WiFi standards have evolved dramatically since the original 802.11 specification. Each new standard brings faster speeds, better range, and improved efficiency. Understanding these standards is essential for wireless network design.',
    sections: [
      {
        heading: 'WiFi Generations Overview',
        body: `**WiFi Naming Convention**:
- IEEE uses 802.11[letter] naming (technical)
- Wi-Fi Alliance uses "WiFi X" (consumer-friendly)
- Example: 802.11ax = "WiFi 6"`,
        table: {
          headers: ['Standard', 'WiFi Name', 'Year', 'Frequency', 'Max Speed'],
          rows: [
            ['802.11', 'WiFi 0', '1997', '2.4 GHz', '2 Mbps'],
            ['802.11a', '-', '1999', '5 GHz', '54 Mbps'],
            ['802.11b', '-', '1999', '2.4 GHz', '11 Mbps'],
            ['802.11g', '-', '2003', '2.4 GHz', '54 Mbps'],
            ['802.11n', 'WiFi 4', '2009', '2.4/5 GHz', '600 Mbps'],
            ['802.11ac', 'WiFi 5', '2014', '5 GHz', '3.5+ Gbps'],
            ['802.11ax', 'WiFi 6', '2019', '2.4/5/6 GHz', '9.6 Gbps'],
            ['802.11ax (6 GHz)', 'WiFi 6E', '2020', '6 GHz', '9.6 Gbps'],
          ],
        },
      },
      {
        heading: '802.11a - 5 GHz Pioneer',
        body: `**Key Specifications**:
- Frequency: 5 GHz band only
- Speed: Up to 54 Mbps
- Channels: 20 MHz wide (non-overlapping)
- Modulation: OFDM
- Range: ~35m indoor, ~120m outdoor

**Advantages** (2003 era):
- Less interference (5 GHz less crowded at the time)
- More non-overlapping channels (8+)
- Higher throughput

**Disadvantages**:
- Less wall penetration (higher frequency)
- More expensive
- Compatible devices were rare

**Legacy Status**: Today, 802.11a only devices are obsolete. Modern 5 GHz support is via 802.11n/ac/ax.`,
      },
      {
        heading: '802.11b and 802.11g - 2.4 GHz Era',
        body: `**802.11b**:
- Frequency: 2.4 GHz
- Speed: Up to 11 Mbps
- Modulation: DSSS, CCK
- Range: Good wall penetration
- Channels: 14 (3 non-overlapping in US/Canada)

**802.11g**:
- Frequency: 2.4 GHz
- Speed: Up to 54 Mbps
- Modulation: OFDM (like 802.11a)
- Range: Similar to 802.11b
- Backwards compatible with 802.11b

**2.4 GHz Challenges**:
- Only 3 non-overlapping channels (1, 6, 11 in US)
- Crowded spectrum (Bluetooth, microwave ovens, baby monitors)
- Lower throughput than 5 GHz

**Channel Overlap**:
\`\`\`
Channel:  1  6  11   (non-overlapping)
Spectrum: |  |  |
          +--+--+---  channel 1
            +--+-----  channel 6
               +--+--  channel 11
\`\`\``,
      },
      {
        heading: '802.11n (WiFi 4) - First Dual Band',
        body: `**Key Specifications**:
- Frequency: 2.4 GHz AND 5 GHz (dual-band)
- Speed: Up to 600 Mbps (4 spatial streams)
- MIMO: Up to 4x4:4 (4 spatial streams)
- Channel Width: 20 MHz or 40 MHz
- Year: 2009

**Key Technologies Introduced**:
- **MIMO**: Multiple-Input Multiple-Output (multiple antennas)
- **Channel Bonding**: Combine two 20 MHz channels to 40 MHz
- **Frame Aggregation**: Send multiple frames in one transmission
- **Short Guard Interval**: Reduces overhead

**Speed Calculation**:
- 1 stream at 40 MHz, short GI: ~150 Mbps
- 2 streams: ~300 Mbps
- 3 streams: ~450 Mbps
- 4 streams: ~600 Mbps

**Practical Performance**: Real-world speeds ~100-150 Mbps due to half-duplex, protocol overhead, and interference.

**Longevity**: Still in wide use today. Many IoT devices only support 2.4 GHz 802.11n.`,
      },
      {
        heading: '802.11ac (WiFi 5) - The Gigabit Standard',
        body: `**Key Specifications**:
- Frequency: 5 GHz ONLY (2.4 GHz falls back to n)
- Speed: Up to 3.5 Gbps (Wave 2, multi-user)
- MIMO: Up to 8 spatial streams
- Channel Width: 20, 40, 80, 160 MHz
- Year: 2014

**Key Features**:
- **Wider Channels**: 80 MHz and 160 MHz channels
- **More Spatial Streams**: Up to 8x streams
- **256-QAM**: Higher modulation (more bits per symbol)
- **MU-MIMO (Wave 2)**: Multiple users simultaneously (downlink only)
- **Beamforming**: Direct signal to client (explicit beamforming)

**Wave 1 vs Wave 2**:`,
        table: {
          headers: ['Feature', 'Wave 1', 'Wave 2'],
          rows: [
            ['Max Speed', '1.3 Gbps', '3.5 Gbps'],
            ['Spatial Streams', '3', '4'],
            ['MU-MIMO', 'No', 'Yes (downlink)'],
            ['Channels', '80 MHz max', '160 MHz'],
          ],
        },
        body: `**Real-World**: Most Wave 2 APs deliver 400-800 Mbps to single client. MU-MIMO benefits noticeable only with multiple active clients.`,
      },
      {
        heading: '802.11ax (WiFi 6/6E) - The Efficiency Standard',
        body: `**Key Specifications**:
- Frequency: 2.4 GHz, 5 GHz, and 6 GHz (WiFi 6E)
- Speed: Up to 9.6 Gbps theoretical
- Channel Width: Up to 160 MHz
- Year: 2019 (WiFi 6), 2020 (WiFi 6E)

**Key Technologies**:
- **OFDMA**: Orthogonal Frequency Division Multiple Access
  - Divide channel into resource units
  - Multiple users simultaneously in same channel
  - Huge efficiency improvement for many clients
- **MU-MIMO Uplink**: Multi-user MIMO now works both directions
- **1024-QAM**: 10 bits per symbol (25% more than 256-QAM)
- **BSS Coloring**: Reduces interference in dense environments
- **Target Wake Time (TWT)**: IoT devices sleep longer, wake less

**WiFi 6E (6 GHz Band)**:
- Additional 1200 MHz spectrum (US)
- Up to seven 160 MHz channels (no overlap, no DFS)
- No legacy devices (clean spectrum, no interference)
- Higher transmit power allowed

**OFDMA vs MU-MIMO**:
- OFDMA: Best for many small frames (low bandwidth clients)
- MU-MIMO: Best for fewer high-bandwidth streams

**Real-World Benefits**:
- Stadiums, airports, conference halls see major improvements
- Dense apartment complexes benefit significantly
- Gaming latency reduced (OFDMA parallel transmission)
- IoT battery life extended (TWT)`,
      },
    ],
    keyPoints: [
      'WiFi 4 (802.11n): First dual-band, MIMO, up to 600 Mbps',
      'WiFi 5 (802.11ac): 5 GHz, MU-MIMO, up to 3.5 Gbps, still dominant',
      'WiFi 6 (802.11ax): OFDMA, better battery (TWT), up to 9.6 Gbps',
      'WiFi 6E: 6 GHz band, clean spectrum, high bandwidth',
      'Speed = Channel Width × Streams × Modulation × Coding Rate',
    ],
    realWorldExample: 'An enterprise upgrades from WiFi 5 to WiFi 6. In their dense office with 100+ concurrent users per floor, WiFi 6\'s OFDMA allows multiple clients to transmit simultaneously in the same channel, reducing latency during peak hours from 50ms to 10ms. The CFO\'s video calls no longer freeze during quarterly town halls.',
  },

  'wireless-freq': {
    title: 'Wireless Frequencies & Signal Propagation',
    intro: 'Wireless signals are radio waves that behave according to the laws of physics. Understanding frequency, wavelength, and signal propagation is critical for designing reliable wireless networks.',
    sections: [
      {
        heading: 'Frequency vs Wavelength',
        body: `**Frequency (f)**: How many wave cycles per second, measured in Hertz (Hz)
- WiFi 2.4 GHz = 2.4 billion cycles per second
- WiFi 5 GHz = 5 billion cycles per second

**Wavelength (λ)**: Physical distance of one wave cycle
- Formula: λ = c / f (where c = speed of light)
- 2.4 GHz wavelength: ~12.5 cm
- 5 GHz wavelength: ~6 cm

**Relationship**:
- Higher frequency → Shorter wavelength
- Lower frequency → Longer wavelength

**Practical Implications**:
- 2.4 GHz (longer wavelength): Better wall penetration, longer range
- 5 GHz (shorter wavelength): Less penetration, shorter range, more capacity`,
      },
      {
        heading: 'Signal Propagation Phenomena',
        body: `**Absorption**: Signal energy absorbed by material
- Walls, furniture, people absorb RF energy
- Water is excellent absorber (human bodies are ~60% water)
- Result: Signal weakens through materials

**Reflection**: Signal bounces off smooth surfaces
- Metal, glass, concrete walls reflect signals
- Multipath: Multiple reflected signals arrive at receiver
- Can cause interference (constructive/destructive)

**Refraction**: Signal bends as it passes through different media
- Through windows, walls with different density
- Signal path changes direction

**Diffraction**: Signal bends around obstacles
- Signal "bends" around corners, edges
- Allows coverage behind obstacles

**Scattering**: Signal spreads when hitting rough surfaces
- Rough walls, foliage scatter signals
- Reduces signal strength

**Free Space Path Loss**: Signal weakens with distance
- Inverse square law
- Doubling distance = 6 dB loss (quarter the power)`,
      },
      {
        heading: 'The Fresnel Zone',
        body: `**Definition**: The elliptical area around the direct line-of-sight path that must be clear for proper signal propagation.

**Why It Matters**:
- It's not enough for the direct path to be clear
- Obstacles in the Fresnel zone cause signal loss
- More important for outdoor point-to-point links

**Fresnel Zone Radius**:
- ~60% of zone must be clear for acceptable signal
- Formula (approximate): r = 8.656 × √(d / f)
  - r = radius in meters
  - d = distance in km
  - f = frequency in GHz

**Example**:
- 5 GHz link, 1 km distance
- Fresnel zone radius: 8.656 × √(1/5) = 3.87 meters
- Need 60% clear: ~2.3 meters clear zone

**Practical Application**:
- Outdoor wireless bridges need antenna height planning
- Trees growing into Fresnel zone degrade link over time`,
      },
      {
        heading: 'Signal Strength Measurements',
        body: `**RSSI (Received Signal Strength Indicator)**:
- Vendor-specific signal strength metric
- Not standardized across vendors
- Higher (less negative) = stronger signal

**Signal-to-Noise Ratio (SNR)**:
- SNR = Signal Strength - Noise Floor
- Measured in dB
- Higher SNR = Better performance

**Typical WiFi Values**:`,
        table: {
          headers: ['Signal Level', 'Quality', 'Expected Speed'],
          rows: [
            ['-30 dBm', 'Excellent (right next to AP)', 'Max speed'],
            ['-50 dBm', 'Excellent', 'Max speed'],
            ['-60 dBm', 'Good', 'High speed'],
            ['-70 dBm', 'Acceptable', 'Moderate speed'],
            ['-80 dBm', 'Weak', 'Low speed'],
            ['-90 dBm', 'Very weak', 'Unreliable'],
          ],
        },
        body: `**Noise Floor**: Background RF energy in environment
- Typical: -90 to -100 dBm
- Microwave ovens, Bluetooth devices add noise
- Higher noise floor = Lower SNR`,
      },
      {
        heading: 'Antenna Types',
        body: `**Omnidirectional**:
- Radiates in 360° horizontal pattern (donut-shaped)
- Dipole antenna (classic "rubber duck")
- Gain measured in dBi (relative to isotropic antenna)
- Typical gain: 2-6 dBi
- Use: General indoor coverage

**Directional (Unidirectional)**:
- Focuses energy in specific direction
- Types: Yagi, Panel, Parabolic Dish
- Higher gain: 8-30+ dBi
- Use: Point-to-point links, coverage focus

**MIMO Antennas**:
- Multiple antennas (2x2, 3x3, 4x4)
- Each antenna can transmit/receive independently
- Beam forming: Phase multiple antennas to focus signal

**Antenna Polarity**:
- Vertical polarization: Most common, antenna points up
- Horizontal polarization: Antenna lies flat
- Cross-polarization = ~20 dB loss
- Match polarity between transmitter and receiver

**Antenna Gain vs Power**:
- Higher gain = More focused = More range in one direction
- BUT also more directional (smaller coverage area)
- EIRP (Effective Isotropic Radiated Power) = Tx Power + Antenna Gain - Cable Loss`,
      },
    ],
    keyPoints: [
      'Higher frequency (5 GHz) = Shorter wavelength = Less penetration = More capacity',
      'Propagation: Absorption, reflection, refraction, diffraction, scattering',
      'Fresnel zone: Elliptical area around line-of-sight must be clear for outdoor links',
      'Measurements: RSSI (signal strength), SNR (signal quality), dBm (power)',
      '-70 dBm minimum for reliable WiFi; higher (less negative) = better',
    ],
    realWorldExample: 'A warehouse installs WiFi but finds dead zones near metal shelving (reflection) and cold storage (signal absorbed by moisture). They replace omnidirectional APs with directional panel antennas focused down aisles, and install APs outside cold storage with antennas pointing through the doorway. Coverage improves dramatically by understanding and working with propagation physics.',
  },

  // ==================== MODULE 03: IP Addressing & Subnetting ====================
  'binary-system': {
    title: 'Binary Number System',
    intro: 'Binary (base-2) is the foundational number system for all computing and networking. IP addresses, subnet masks, and MAC addresses all rely on binary representation. Mastering binary is essential for subnetting.',
    sections: [
      {
        heading: 'Binary vs Decimal',
        body: `**Decimal (Base-10)**:
- Uses 10 digits: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9
- Position values: 1, 10, 100, 1000... (powers of 10)
- Example: 423 = 4×100 + 2×10 + 3×1

**Binary (Base-2)**:
- Uses 2 digits: 0 and 1
- Position values: 1, 2, 4, 8, 16, 32, 64, 128... (powers of 2)
- Example: 1011 = 1×8 + 0×4 + 1×2 + 1×1 = 11

**Bit**: Single binary digit (0 or 1)
**Byte (Octet)**: 8 bits (0-255 in decimal)`,
      },
      {
        heading: 'Binary Position Values',
        body: `In an 8-bit octet, each position has a value:`,
        table: {
          headers: ['Position', 'Value', 'Binary 1 Example'],
          rows: [
            ['7th bit (rightmost)', '1', '1'],
            ['6th bit', '2', '10'],
            ['5th bit', '4', '100'],
            ['4th bit', '8', '1000'],
            ['3rd bit', '16', '10000'],
            ['2nd bit', '32', '100000'],
            ['1st bit', '64', '1000000'],
            ['0th bit (leftmost)', '128', '10000000'],
          ],
        },
        body: `**Remember**: Powers of 2
128, 64, 32, 16, 8, 4, 2, 1

**Tip**: Memorize these values—they're used in every subnetting calculation.`,
      },
      {
        heading: 'Decimal to Binary Conversion',
        body: `**Method 1: Division (Long Way)**
Convert 172 to binary:
1. 172 ÷ 2 = 86 remainder 0
2. 86 ÷ 2 = 43 remainder 0
3. 43 ÷ 2 = 21 remainder 1
4. 21 ÷ 2 = 10 remainder 1
5. 10 ÷ 2 = 5 remainder 0
6. 5 ÷ 2 = 2 remainder 1
7. 2 ÷ 2 = 1 remainder 0
8. 1 ÷ 2 = 0 remainder 1

Read remainders bottom-up: 10101100 = 172 ✓

**Method 2: Subtraction (Fast Way)**
Convert 172 to binary:
1. Can we subtract 128? Yes → 172-128=44, bit=1
2. Can we subtract 64 from 44? No, bit=0
3. Can we subtract 32 from 44? Yes → 44-32=12, bit=1
4. Can we subtract 16 from 12? No, bit=0
5. Can we subtract 8 from 12? Yes → 12-8=4, bit=1
6. Can we subtract 4 from 4? Yes → 4-4=0, bit=1
7. Can we subtract 2 from 0? No, bit=0
8. Can we subtract 1 from 0? No, bit=0

Result: 10101100 = 172 ✓

**Practice until this becomes automatic.**`,
      },
      {
        heading: 'Binary to Decimal Conversion',
        body: `**Method: Add up the position values where there's a 1**

Example: Convert 11000000 to decimal
- Position 7 (128): 1 → 128
- Position 6 (64): 1 → 64
- Position 5 (32): 0 → 0
- Position 4 (16): 0 → 0
- Position 3 (8): 0 → 0
- Position 2 (4): 0 → 0
- Position 1 (2): 0 → 0
- Position 0 (1): 0 → 0

Sum: 128 + 64 = 192

Example: Convert 11111111 to decimal
Sum: 128+64+32+16+8+4+2+1 = 255

**All 0s = 0; All 1s = 255 (important for subnet masks!)**`,
      },
      {
        heading: 'IP Address in Binary',
        body: `**Example**: 192.168.10.25

Convert each octet to binary:
- 192 = 11000000
- 168 = 10101000
- 10 = 00001010
- 25 = 00011001

Full binary: 11000000.10101000.00001010.00011001

**Practical Use**:
- Subnetting: AND operation between IP and mask
- Calculating network addresses
- Determining if IPs are in same subnet

**Hexadecimal** (for MAC and IPv6):
- Base-16: 0-9, A-F
- Each hex digit = 4 binary bits
- Example: AF = 1010 1111 = 175 decimal
- MAC example: AA:BB:CC:DD:EE:FF`,
      },
      {
        heading: 'Binary Operations for Networking',
        body: `**AND Operation**:
- Used to find network address
- 1 AND 1 = 1
- 1 AND 0 = 0
- 0 AND 1 = 0
- 0 AND 0 = 0

Example:
IP: 192.168.10.25 = 11000000.10101000.00001010.00011001
Mask: 255.255.255.0 = 11111111.11111111.11111111.00000000
         AND         = 11000000.10101000.00001010.00000000
Network: 192.168.10.0

**OR Operation** (for broadcast):
- 1 OR 1 = 1
- 1 OR 0 = 1
- 0 OR 1 = 1
- 0 OR 0 = 0

To get broadcast: Set all host bits to 1
Network: 192.168.10.0/24 → Broadcast: 192.168.10.255

**NOT Operation** (inverse):
- NOT 1 = 0
- NOT 0 = 1

Used to get wildcard mask from subnet mask:`,
        table: {
          headers: ['Subnet Mask', 'Binary', 'Wildcard'],
          rows: [
            ['255.255.255.0', '11111111.11111111.11111111.00000000', '0.0.0.255'],
            ['255.255.255.192', '11111111.11111111.11111111.11000000', '0.0.0.63'],
          ],
        },
      },
    ],
    keyPoints: [
      'Binary uses only 0 and 1; each position is a power of 2',
      'Position values: 128, 64, 32, 16, 8, 4, 2, 1 (memorize these)',
      'Each octet of IPv4: 8 bits, range 0-255',
      'Convert quickly using the subtraction method (128, 64, 32...)',
      'AND operation between IP and mask gives network address',
    ],
    realWorldExample: 'When asked if 192.168.10.50/24 and 192.168.11.50/24 are in the same network, you convert to binary, AND with the /24 mask (24 ones), and see the results differ. The first is in 192.168.10.0 network, the second in 192.168.11.0. They cannot communicate without a router.',
  },

  'ip-classes': {
    title: 'IP Address Classes',
    intro: 'IP address classes were the original method for determining network and host portions of an IP address. While classful addressing is largely obsolete (replaced by CIDR), understanding classes remains important for the CCNA exam and legacy systems.',
    sections: [
      {
        heading: 'Classful Addressing Overview',
        body: `**Original Design**: IP addresses were divided into classes A, B, C, D, and E based on the first few bits.

**Why Classes Existed**:
- Pre-CIDR era (before 1993)
- Simpler routing decisions
- Automatic network/host division
- Wasteful of IP addresses

**Today**: Classful addressing is obsolete for routing, but still referenced in:
- RFC 1918 private address definitions
- Loopback addresses
- Multicast addressing
- Exam questions`,
      },
      {
        heading: 'Class A Networks',
        body: `**First Octet Range**: 1-126 (binary begins with 0)

**Default Mask**: 255.0.0.0 (/8)

**Structure**:
- Network: 8 bits (first octet)
- Host: 24 bits (remaining three octets)

**Properties**:
- Number of networks: 126 (0 and 127 reserved)
- Hosts per network: 2^24 - 2 = 16,777,214

**Example**: 10.0.0.0/8 (private)
- Network: 10.0.0.0
- Range: 10.0.0.1 - 10.255.255.254
- Broadcast: 10.255.255.255

**Who Got Class A**:
- Early internet era: Large organizations
- MIT, Xerox, Apple, US DoD, HP
- Today: Only available through transfers`,
      },
      {
        heading: 'Class B Networks',
        body: `**First Octet Range**: 128-191 (binary begins with 10)

**Default Mask**: 255.255.0.0 (/16)

**Structure**:
- Network: 16 bits (first two octets)
- Host: 16 bits (remaining two octets)

**Properties**:
- Number of networks: 2^14 = 16,384
- Hosts per network: 2^16 - 2 = 65,534

**Example**: 172.16.0.0/16 (private)
- Network: 172.16.0.0
- Range: 172.16.0.1 - 172.16.255.254
- Broadcast: 172.16.255.255

**Who Got Class B**:
- Medium to large organizations
- Universities, corporations`,
      },
      {
        heading: 'Class C Networks',
        body: `**First Octet Range**: 192-223 (binary begins with 110)

**Default Mask**: 255.255.255.0 (/24)

**Structure**:
- Network: 24 bits (first three octets)
- Host: 8 bits (last octet)

**Properties**:
- Number of networks: 2^21 = 2,097,152
- Hosts per network: 2^8 - 2 = 254

**Example**: 192.168.1.0/24 (private)
- Network: 192.168.1.0
- Range: 192.168.1.1 - 192.168.1.254
- Broadcast: 192.168.1.255

**Most Common**: Class C is the most common default for small networks.`,
      },
      {
        heading: 'Class D and E',
        body: `**Class D - Multicast (224-239)**:
- Binary begins with 1110
- No default subnet mask
- Used for multicast groups
- Examples:
  - 224.0.0.1: All hosts on local subnet
  - 224.0.0.5: OSPF routers
  - 224.0.0.9: RIPv2
  - 224.0.0.10: EIGRP
- Multicast: One sender to many receivers

**Class E - Reserved (240-255)**:
- Binary begins with 1111
- Reserved for experimental use
- Not routable on the Internet
- 255.255.255.255: Limited broadcast (all hosts on segment)`,
      },
      {
        heading: 'Summary Table',
        body: `Quick reference for IP classes:`,
        table: {
          headers: ['Class', 'First Octet', 'Default Mask', 'Network Bits', 'Host Bits', 'Networks', 'Hosts/Net'],
          rows: [
            ['A', '1-126', '255.0.0.0', '8', '24', '126', '16M'],
            ['B', '128-191', '255.255.0.0', '16', '16', '16K', '65K'],
            ['C', '192-223', '255.255.255.0', '24', '8', '2M', '254'],
            ['D', '224-239', 'N/A', 'Multicast', '-', '-', '-'],
            ['E', '240-255', 'Reserved', '-', '-', '-', '-'],
          ],
        },
        body: `**Note**: 127.x.x.x is reserved for loopback (127.0.0.1 = localhost).`,
      },
      {
        heading: 'Special Addresses',
        body: `**Reserved Address Ranges**:

**Network Address**: First address in subnet (all host bits = 0)
- Not assignable to hosts
- Example: 192.168.1.0 in /24

**Broadcast Address**: Last address in subnet (all host bits = 1)
- Not assignable to hosts
- Example: 192.168.1.255 in /24

**Loopback**: 127.0.0.0/8
- Internal testing, not transmitted
- 127.0.0.1 most common

**Private Addresses (RFC 1918)**:
- 10.0.0.0/8 (Class A private)
- 172.16.0.0/12 (Class B private, 172.16-31)
- 192.168.0.0/16 (Class C private)
- Not routable on Internet; NAT required

**APIPA**: 169.254.0.0/16
- Automatic assignment when DHCP fails
- Indicates DHCP problem`,
      },
    ],
    keyPoints: [
      'Class A: 1-126, /8 mask, millions of hosts per network',
      'Class B: 128-191, /16 mask, 65,534 hosts per network',
      'Class C: 192-223, /24 mask, 254 hosts per network',
      'Class D (224-239): Multicast, no mask',
      'Class E (240-255): Reserved/experimental',
    ],
    realWorldExample: 'A company using classful addressing planning would request a Class B network for 50,000 employees (wasteful but simple). With CIDR, they can request exactly the space they need, like a /16 or /17. Today, all blocks are allocated via CIDR, but knowing classes helps understand why private ranges are where they are in the number space.',
  },

  'public-private': {
    title: 'Public vs Private IP Addresses',
    intro: 'Public IP addresses are globally unique and routable on the Internet. Private IP addresses are reserved for internal use and require Network Address Translation (NAT) to access the Internet.',
    sections: [
      {
        heading: 'Public IP Addresses',
        body: `**Definition**: Globally unique addresses assigned by ISPs and registries.

**Characteristics**:
- Routable on the public Internet
- Must be unique worldwide
- Assigned by RIRs (Regional Internet Registries) to ISPs
- ISPs assign to end users (static or dynamic)

**Who Needs Public IPs**:
- Servers accessible from Internet (web, email, DNS)
- Routers with Internet connections
- Services that need to be reached externally
- Any device that must be uniquely addressable globally

**Getting Public IPs**:
1. Your ISP provides (usually dynamic for residential)
2. Business accounts: static public IP(s)
3. Large organizations: Request block from RIR via ISP
4. Direct allocation for very large networks

**Public IP Cost**:
- ISP monthly fee for static IPs
- /29 (5 usable): ~$10-50/month
- /28 (13 usable): ~$50-100/month
- Larger blocks: Dedicated circuits, higher cost`,
      },
      {
        heading: 'Private IP Addresses (RFC 1918)',
        body: `**RFC 1918 Private Address Ranges**:

**Class A Private**: 10.0.0.0/8
- Range: 10.0.0.0 - 10.255.255.255
- ~16 million addresses
- Used by large enterprises

**Class B Private**: 172.16.0.0/12
- Range: 172.16.0.0 - 172.31.255.255
- ~1 million addresses (172.16.0.0 to 172.31.255.255)
- Used by medium organizations

**Class C Private**: 192.168.0.0/16
- Range: 192.168.0.0 - 192.168.255.255
- ~65,536 addresses
- Used by small offices, home networks, most SOHO routers

**Key Rules**:
- Not routable on the public Internet
- Can be reused in every organization
- Must be translated (NAT) to reach Internet
- No cost (free to use)`,
      },
      {
        heading: 'NAT: Bridging Private to Public',
        body: `**Network Address Translation (NAT)**:
- Translates private IPs to public IP
- Required for private networks to reach Internet
- Conserves public IP addresses

**Types of NAT**:

**Static NAT**: 1-to-1 mapping
- One private IP → One public IP
- Used for servers that need inbound access
- Example: Web server 192.168.1.10 → Public 203.0.113.10

**Dynamic NAT**: Pool-based mapping
- Private IP → Public IP from pool
- Used when fewer public IPs than private hosts
- First come, first served

**PAT (NAT Overload)**: Many-to-1 mapping
- Multiple private IPs → One public IP
- Uses port numbers to differentiate
- Most common for home/small business
- Example: Home router translates 50 devices to one ISP-assigned IP

**NAT Example**:
\`\`\`
Internal: 192.168.1.100:5000 → NAT → Public: 203.0.113.5:45000
Response: 203.0.113.5:45000 → NAT → 192.168.1.100:5000
\`\`\``,
      },
      {
        heading: 'Why Private IPs Exist',
        body: `**Problem Solved**: IPv4 address exhaustion

**History**:
- IPv4 has only ~4.3 billion addresses
- Early Internet gave out public IPs freely
- Running out fast by 1990s

**RFC 1918 (1996)**:
- Reserved private address space
- Organizations could use internal IPs
- NAT to reach Internet
- One public IP serves thousands of devices

**Benefits**:
- Conserves public IP addresses
- No cost for address space
- All organizations can use same ranges
- Security benefit: Internal hosts not directly reachable

**Drawbacks**:
- Breaks end-to-end connectivity model
- Complex troubleshooting
- Some protocols don't work well with NAT
- IPv6 eliminates need for NAT`,
      },
      {
        heading: 'Address Selection Guidelines',
        body: `**Use Private IPs When**:
- Internal workstation/LAN networks
- Server-to-server communication (internal)
- Private WAN links (MPLS, VPN)
- Development/testing environments
- IoT devices

**Use Public IPs When**:
- Web servers accessible from Internet
- Mail servers (MX records point here)
- DNS servers (public resolution)
- Any service needing outside access
- VPN endpoints

**Best Practices**:
1. Use private IPs for all internal networks
2. Maintain consistent addressing scheme
3. Document address allocation
4. Plan for growth
5. Use VLSM for efficiency
6. Reserve addresses for future use

**Overlapping Private Addresses**:
- Problem: Two companies merge, both use 192.168.1.0/24
- Solutions:
  - Renumber one network (best but painful)
  - NAT between merged networks (NAT inside-to-inside)
  - Use unique private ranges (10.x, 172.x)`,
      },
    ],
    keyPoints: [
      'Public IPs: Globally unique, routable, assigned by ISPs',
      'Private IPs (RFC 1918): 10.x, 172.16-31.x, 192.168.x, not Internet routable',
      'NAT translates private to public for Internet access',
      'PAT (NAT overload): Many devices share one public IP',
      'Use private IPs internally; reserve public IPs for Internet-facing services',
    ],
    realWorldExample: 'A company has 500 employees with 192.168.x.x private addresses. Their ISP provides 5 public IPs. One public IP is used for PAT (all employees can browse Internet). Two public IPs are static NAT for their web server and email server. Two public IPs are reserved for future VPN gateways. NAT efficiently shares the limited public IPs across the organization.',
  },

  'subnet-masks': {
    title: 'Subnet Masks & CIDR',
    intro: 'Subnet masks define the boundary between the network and host portions of an IP address. CIDR notation provides a compact way to express subnet masks and enables flexible, efficient IP addressing.',
    sections: [
      {
        heading: 'What is a Subnet Mask?',
        body: `**Definition**: A 32-bit number that identifies which portion of an IP address is network and which is host.

**Rules**:
- Network portion bits are ALL 1s
- Host portion bits are ALL 0s
- Must be contiguous (no 0s then 1s)

**Example**: Subnet mask 255.255.255.0
Binary: 11111111.11111111.11111111.00000000
- First 24 bits = network (1s)
- Last 8 bits = host (0s)

**Purpose**:
- Define network boundary
- Enable subnetting
- Determine if destination is local or remote`,
      },
      {
        heading: 'CIDR Notation',
        body: `**CIDR (Classless Inter-Domain Routing)**:
- Expresses subnet mask as /N where N = number of 1 bits
- Compact notation

**Examples**:`,
        table: {
          headers: ['CIDR', 'Binary Mask', 'Decimal Mask', 'Network Bits', 'Host Bits'],
          rows: [
            ['/8', '11111111.00000000.00000000.00000000', '255.0.0.0', '8', '24'],
            ['/16', '11111111.11111111.00000000.00000000', '255.255.0.0', '16', '16'],
            ['/24', '11111111.11111111.11111111.00000000', '255.255.255.0', '24', '8'],
            ['/25', '11111111.11111111.11111111.10000000', '255.255.255.128', '25', '7'],
            ['/26', '11111111.11111111.11111111.11000000', '255.255.255.192', '26', '6'],
            ['/27', '11111111.11111111.11111111.11100000', '255.255.255.224', '27', '5'],
            ['/28', '11111111.11111111.11111111.11110000', '255.255.255.240', '28', '4'],
            ['/29', '11111111.11111111.11111111.11111000', '255.255.255.248', '29', '3'],
            ['/30', '11111111.11111111.11111111.11111100', '255.255.255.252', '30', '2'],
            ['/32', '11111111.11111111.11111111.11111111', '255.255.255.255', '32', '0 (host)'],
          ],
        },
      },
      {
        heading: 'Calculating Network Address',
        body: `**Method**: IP Address AND Subnet Mask = Network Address

**Example**: 192.168.10.25/24
\`\`\`
IP:    11000000.10101000.00001010.00011001 (192.168.10.25)
Mask:  11111111.11111111.11111111.00000000 (255.255.255.0)
       --------------------------------
AND:   11000000.10101000.00001010.00000000 (192.168.10.0) ← Network Address
\`\`\`

**Host Portion**: All zeros = Network Address
**Host Portion**: All ones = Broadcast Address

**Quick Method**:
For /24: Network is IP with last octet = 0
- 192.168.10.25/24 → Network: 192.168.10.0

For /16: Network is IP with last two octets = 0
- 172.16.50.75/16 → Network: 172.16.0.0

**Non-Octet Boundary (/25, /26, etc.)**:
- Must use binary AND or magic number method`,
      },
      {
        heading: 'Magic Number Method',
        body: `**Key Insight**: Magic number = 256 - interesting octet value

**Interesting Octet**: The octet where network/host boundary falls (not 0 or 255)

**Magic Numbers**:`,
        table: {
          headers: ['CIDR', 'Interesting Octet', 'Magic Number', 'Subnets', 'Hosts'],
          rows: [
            ['/24', '4th: 0 or 255 (no interest)', '256', '1', '254'],
            ['/25', '4th: 128', '128', '2', '126'],
            ['/26', '4th: 192', '64', '4', '62'],
            ['/27', '4th: 224', '32', '8', '30'],
            ['/28', '4th: 240', '16', '16', '14'],
            ['/29', '4th: 248', '8', '32', '6'],
            ['/30', '4th: 252', '4', '64', '2'],
          ],
        },
        body: `**Example**: Network for 192.168.10.75/26?
1. /26 means magic number = 64
2. The 4th octet is interesting (mask 255.255.255.192)
3. Calculate: 75 ÷ 64 = 1, remainder 11
4. Network = 64 × 1 = 64
5. Network address: 192.168.10.64

**Verify** (binary):
192.168.10.75 = ... 01001011
255.255.255.192 = ... 11000000
AND result = ... 01000000 = 64 ✓`,
      },
      {
        heading: 'Determining Local vs Remote',
        body: `**Decision Process** (for sending packet):
1. What is my IP and subnet mask?
2. What is destination IP?
3. AND my IP with my mask → My network
4. AND destination IP with my mask → Their network?
5. If same network → Send directly (ARP, L2)
6. If different network → Send to default gateway (router)

**Example**:
- My IP: 192.168.1.10/24
- Destination: 192.168.1.50
- My network: 192.168.1.0
- Destination network: 192.168.1.0
- Same! → Local, use ARP

**Example**:
- My IP: 192.168.1.10/24
- Destination: 192.168.2.50
- My network: 192.168.1.0
- Destination network: 192.168.2.0
- Different! → Remote, send to gateway

**This is why hosts need a default gateway!**`,
      },
    ],
    keyPoints: [
      'Subnet mask: 1s = network bits, 0s = host bits; must be contiguous',
      'CIDR /N = N network bits (mask has N leading 1s)',
      'Network Address = IP AND Mask (host bits all 0)',
      'Broadcast Address = IP OR inverse mask (host bits all 1)',
      'Magic number = 256 - Interesting octet value; calculate network quickly',
    ],
    realWorldExample: 'A host with IP 192.168.10.75/26 receives a packet for 192.168.10.130. It calculates: My network is 192.168.10.64 (magic number 64: 75÷64=1, network=64). Destination network: 130÷64=2, network=128. Different networks! The host sends the packet to its default gateway instead of ARPing directly.',
  },

  'vlsm': {
    title: 'VLSM - Variable Length Subnet Masking',
    intro: 'VLSM allows different subnets within the same network to have different subnet masks. This enables efficient IP address allocation by matching subnet size to actual requirements.',
    sections: [
      {
        heading: 'Why VLSM?',
        body: `**Fixed-Length Subnet Masks (FLSM) Problem**:
- All subnets must be same size
- Small offices waste addresses
- Large departments don't have enough

**Example Problem**:
Network: 192.168.1.0/24
Requirements:
- LAN A: 60 hosts
- LAN B: 25 hosts
- WAN Link: 2 hosts

**Without VLSM** (all must be same size):
- Use /26 (62 hosts) for all
- 192.168.1.0/26, 192.168.1.64/26, 192.168.1.128/26
- WAN link wastes 60 addresses!

**With VLSM**:
- LAN A: /26 (62 hosts)
- LAN B: /27 (30 hosts)
- WAN Link: /30 (2 hosts)
- Efficient!`,
      },
      {
        heading: 'VLSM Design Process',
        body: `**Step-by-Step Method**:

**1. List Requirements**:
- Order from largest to smallest
- Include current needs + growth

**2. Allocate Largest First**:
- Start with largest subnet
- Assign the first block
- Move to next largest

**3. Continue Down**:
- Each allocation splits remaining space
- Never skip—use block size appropriate to need

**Example**:
192.168.1.0/24 to subnet:
- 60 hosts → need /26 (64 addresses)
- 25 hosts → need /27 (32 addresses)
- 10 hosts → need /28 (16 addresses)
- 2 hosts (WAN) → need /30 (4 addresses)

**Allocation**:
1. 60 hosts: 192.168.1.0/26 (0-63)
2. 25 hosts: 192.168.1.64/27 (64-95)
3. 10 hosts: 192.168.1.96/28 (96-111)
4. 2 hosts: 192.168.1.112/30 (112-115)
5. Remaining: 192.168.1.116/30+ free for future`,
      },
      {
        heading: 'VLSM Calculation Example',
        body: `**Full Example**:
Network: 172.16.0.0/16
Requirements:
- HQ: 400 users
- Branch 1: 100 users
- Branch 2: 50 users
- Branch 3: 25 users
- 4 WAN links: 2 hosts each

**Step 1: Determine prefix lengths**
- HQ (400): Need 2^9-2=510 → /23 (512 addresses)
- Branch 1 (100): Need 2^7-2=126 → /25 (128)
- Branch 2 (50): Need 2^6-2=62 (too small), use /26 (64) (too small actually), use /26 which gives 62 hosts - still too small for 50+... Let's recalculate:

**Corrected**:
- HQ (400): 400 < 510 → /23
- Branch 1 (100): 100 < 126 → /25
- Branch 2 (50): 50 < 62 → /26
- Branch 3 (25): 25 < 30 → /27
- WAN (2): /30

**Step 2: Allocate sequentially**
1. HQ: 172.16.0.0/23 (0.0 - 1.255)
2. Branch 1: 172.16.2.0/25 (2.0 - 2.127)
3. Branch 2: 172.16.2.128/26 (2.128 - 2.191)
4. Branch 3: 172.16.2.192/27 (2.192 - 2.223)
5. WAN 1: 172.16.2.224/30 (2.224 - 2.227)
6. WAN 2: 172.16.2.228/30 (2.228 - 2.231)
7. WAN 3: 172.16.2.232/30 (2.232 - 2.235)
8. WAN 4: 172.16.2.236/30 (2.236 - 2.239)

**Used**: 2 subnets into /23 (512) + remaining allocations = well under 65,536

**Remaining**: 172.16.2.240+/?? available`,
      },
      {
        heading: 'VLSM Verification',
        body: `**How to Verify**:
- Check that allocations don't overlap
- Ensure enough addresses for requirements
- Confirm proper sizing

**Verification Table**:`,
        table: {
          headers: ['Subnet', 'Network', 'Broadcast', 'Range', 'Usable', 'Required'],
          rows: [
            ['/23', '172.16.0.0', '172.16.1.255', '.0.0-.1.255', '510', '400'],
            ['/25', '172.16.2.0', '172.16.2.127', '.2.0-.2.127', '126', '100'],
            ['/26', '172.16.2.128', '172.16.2.191', '.2.128-.2.191', '62', '50'],
            ['/27', '172.16.2.192', '172.16.2.223', '.2.192-.2.223', '30', '25'],
          ],
        },
        body: `**Visual Layout**:
\`\`\`
172.16.0.0/23   |============================| 512 addresses (HQ)
172.16.2.0/25   |=========|                    128 addresses (B1)
172.16.2.128/26 |======|                         64 addresses (B2)
172.16.2.192/27 |===|                            32 addresses (B3)
WAN links: | | | |                               4x 4 addresses each
\`\`\``,
      },
      {
        heading: 'VLSM Best Practices',
        body: `**1. Largest First**: Always allocate largest subnets first
- Prevents fragmentation
- Ensures large blocks are available

**2. Document Everything**:
- Use spreadsheet or IPAM tool
- Note allocation purpose
- Track remaining space

**3. Leave Room for Growth**:
- Don't fill 100% of address space
- Reserve blocks for expansion
- Consider future acquisitions

**4. Use Consistent Patterns**:
- /30 for all WAN links
- /24 or /25 for user LANs
- /28 for small segments

**5. Apply Standards**:
- Same VLAN = Same subnet structure across sites
- Simplifies management and troubleshooting

**6. Consider Route Summarization**:
- Group subnets by region or building
- Enables efficient routing tables`,
      },
    ],
    keyPoints: [
      'VLSM allows different subnet sizes in the same network',
      'Always allocate largest subnets first to prevent fragmentation',
      'Formula: 2^h - 2 = usable hosts; borrow bits for network',
      'Document all allocations with IPAM tool or spreadsheet',
      'VLSM enables efficient IP address utilization critical for IPv4 conservation',
    ],
    realWorldExample: 'An ISP allocates 203.0.113.0/24 to a customer. The customer uses VLSM: /27 for each branch office (10 branches = 320 addresses used), /28 for small offices (5 offices = 80 addresses), /30 for inter-office WAN links (20 addresses). Without VLSM, each subnet would need /27 wasting hundreds of addresses. VLSM saved the customer from needing a larger block.',
  },

  'summarization': {
    title: 'Route Summarization & Supernetting',
    intro: 'Route summarization aggregates multiple routes into a single advertisement, reducing routing table size and improving network efficiency. Supernetting extends this concept to beyond classful boundaries.',
    sections: [
      {
        heading: 'Why Summarize Routes?',
        body: `**Problems Without Summarization**:
- Every subnet in routing table = large tables
- More CPU for route lookups
- More memory needed
- Slower convergence
- More routing updates

**Benefits of Summarization**:
- Smaller routing tables
- Faster route lookups
- Less routing traffic
- Faster convergence
- Easier troubleshooting

**Where to Summarize**:
- ABR in OSPF (inter-area)
- Branch routers advertising to core
- ISP advertising customer networks
- Anywhere subnet count can be reduced`,
      },
      {
        heading: 'Route Summarization Rules',
        body: `**Requirements**:
1. Subnets must be contiguous
2. Subnets must follow binary boundaries
3. Summary covers all subnets in range
4. May also cover extra addresses (be aware)

**Method**:
1. List all subnets in binary
2. Find common prefix bits (same across all)
3. The summary: common bits + zeros for varying bits

**Example**: Summarize these routes
- 192.168.1.0/24
- 192.168.2.0/24
- 192.168.3.0/24
- 192.168.4.0/24

Wait, these don't summarize neatly! Let's try:
- 192.168.0.0/24
- 192.168.1.0/24

Binary:
- 192.168.00000000.0
- 192.168.00000001.0

Common bits: first 23 bits same
Summary: 192.168.0.0/23 (covers 192.168.0.0 and 192.168.1.0)`,
      },
      {
        heading: 'Summarization Examples',
        body: `**Example 1**: Summarize four /24 networks
- 10.1.0.0/24
- 10.1.1.0/24
- 10.1.2.0/24
- 10.1.3.0/24

Binary third octet:
00000000 (0)
00000001 (1)
00000010 (2)
00000011 (3)

Common: First 22 bits (10.1.00)
Summary: 10.1.0.0/22

**Verification**: /22 covers:
- 10.1.0.0 to 10.1.3.255 ✓

**Example 2**: Summarize with bit-count method
Routes: 172.16.8.0/24 to 172.16.15.0/24 (8 networks)

Third octet: 8, 9, 10, 11, 12, 13, 14, 15
Binary: 00001000 to 00001111

Common bits: First 21 bits (00001... in third octet)
Summary: 172.16.8.0/21

**Block size**: 2^(32-21) = 2048 addresses = 8 × /24 ✓`,
      },
      {
        heading: 'Supernetting',
        body: `**Definition**: Advertising a prefix shorter than the classful boundary.

**Example**:
- Class C default: /24
- Supernet: 192.168.0.0/22 (shorter than /24)
- A single route covers 4 Class C networks

**Supernet vs Summary**:
- Summary: General term for aggregating routes
- Supernet: Specifically routes with prefix SHORTER than classful default

**Use Cases**:
- ISP route advertisements (multiple customers)
- BGP route aggregation
- CIDR allocation from RIR to ISP

**Example**:
ISP assigned: 203.0.113.0/24, 203.0.114.0/24, 203.0.115.0/24, 203.0.116.0/24
ISP advertises single route: 203.0.112.0/21 to Internet
- Covers .112 to .119 (8 networks)
- Some addresses not used, but advertisement accepted

**Routing Table Benefits**:
- Without supernet: 4 routes
- With supernet: 1 route
- Internet gets one entry for entire ISP allocation`,
      },
      {
        heading: 'OSPF and EIGRP Summarization',
        body: `**OSPF Summarization**:

**At ABR** (Inter-area):
\`\`\`
Router(config-router)# area 1 range 192.168.0.0 255.255.252.0
! Summarizes Area 1 routes into Area 0
\`\`\`

**ASBR Summary**:
\`\`\`
Router(config-router)# summary-address 10.0.0.0 255.0.0.0
! Summarizes external routes
\`\`\`

**EIGRP Summarization**:
\`\`\`
! On interface facing other routers
Router(config-if)# ip summary-address eigrp 1 192.168.0.0 255.255.252.0
\`\`\`

**Best Practices**:
- Summarize at ABR only (OSPF)
- EIGRP can summarize at any interface
- Test thoroughly—a bad summary can cause routing loops
- Always verify summary covers only intended networks`,
      },
    ],
    keyPoints: [
      'Summarization reduces routing table size by aggregating networks',
      'Common prefix method: Find bits shared by all subnets',
      'Supernetting = prefix shorter than classful default',
      'OSPF: Summarize at ABR with "area X range"',
      'EIGRP: Summarize on interface with "ip summary-address"',
    ],
    realWorldExample: 'A multinational company has 50 branch offices, each advertising 5 subnets to headquarters. Without summarization, HQ routing table has 250 routes. By summarizing each branch office into a single /20, the HQ table drops to 50 routes, improving performance and simplifying troubleshooting. A problem in one branch shows as one summary route in HQ, and traceroute leads directly to the branch router.',
  },

  'ipv6-basics': {
    title: 'IPv6 Fundamentals',
    intro: 'IPv6 was developed to solve IPv4 address exhaustion. With 340 undecillion addresses and simplified header, IPv6 is the future of Internet addressing. Every network engineer must understand IPv6.',
    sections: [
      {
        heading: 'Why IPv6?',
        body: `**IPv4 Limitations**:
- Only ~4.3 billion addresses
- Exhausted (IANA ran out in 2011)
- NAT is a workaround, not a solution
- Complex header, limited extensibility

**IPv6 Solutions**:
- 128-bit addresses: 340 undecillion (3.4×10^38)
- No NAT needed (every device can have public IP)
- Simplified header for faster processing
- Built-in security (IPsec mandatory)
- Auto-configuration (SLAAC)`,
      },
      {
        heading: 'IPv6 Address Format',
        body: `**128 bits**: 32 hexadecimal digits, 8 groups of 4

**Format**: xxxx:xxxx:xxxx:xxxx:xxxx:xxxx:xxxx:xxxx

**Example**: 2001:0db8:85a3:0000:0000:8a2e:0370:7334

**Simplification Rules**:
1. Leading zeros in each group can be omitted
   - 2001:db8:85a3:0:0:8a2e:370:7334

2. One consecutive group of all zeros can be replaced with ::
   - 2001:db8:85a3::8a2e:370:7334

**Important**: Can only use :: ONCE per address (it would be ambiguous otherwise)

**Examples**:
- ::1 = 0000:0000:0000:0000:0000:0000:0000:0001 (loopback)
- :: = 0000:0000:0000:0000:0000:0000:0000:0000 (unspecified)
- fe80::1 = fe80:0000:0000:0000:0000:0000:0000:0001`,
      },
      {
        heading: 'IPv6 Address Structure',
        body: `**Prefix Length**: Same as CIDR in IPv4

**Global Unicast Address** (equivalent to public IPv4):
\`\`\`
|       48 bits         | 16 bits  |    64 bits     |
|      Global Prefix    | Subnet ID| Interface ID   |
|    (assigned by ISP)  | (site)   | (host)         |
\`\`\`

**Example**: 2001:db8:1234:5678::/64
- Global prefix: 2001:db8:1234 (48 bits)
- Subnet ID: 5678 (16 bits)
- Interface ID: :: (64 bits, to be assigned)

**Typical Allocation**:
- ISP gets /32 from RIR
- Customer gets /48 or /56 from ISP
- /48 = 65,536 subnets available
- /56 = 256 subnets available
- Each subnet is /64 (standard subnet size)`,
      },
      {
        heading: 'IPv6 Prefix Notation',
        body: `**IPv6 uses /prefix notation like IPv4 CIDR**:

| Prefix | Description |
|--------|-------------|
| /128 | Single host |
| /127 | Point-to-point link (RFC 6164) |
| /64 | Standard subnet (SLAAC uses this) |
| /56 | Small business (256 subnets) |
| /48 | Enterprise (65,536 subnets) |
| /32 | ISP allocation |
| /0 | Default route |

**Unlike IPv4**: IPv6 subnet is almost always /64
- Interface ID is 64 bits
- SLAAC uses 64-bit interface ID
- Don't use VLSM on interface ID—use subnet ID bits`,
      },
      {
        heading: 'IPv6 vs IPv4 Comparison',
        body: `Side-by-side comparison:`,
        table: {
          headers: ['Feature', 'IPv4', 'IPv6'],
          rows: [
            ['Address Length', '32 bits', '128 bits'],
            ['Notation', 'Decimal octets', 'Hexadecimal groups'],
            ['Example', '192.168.1.1', '2001:db8::1'],
            ['Total Addresses', '~4.3 billion', '3.4×10^38'],
            ['Subnet Mask', '255.255.255.0', '/64 (prefix only)'],
            ['Loopback', '127.0.0.1', '::1'],
            ['Private IPs', 'RFC 1918', 'Unique Local FC00::/7'],
            ['Auto-config', 'DHCP', 'SLAAC + DHCPv6'],
            ['Broadcast', 'Yes', 'No (uses multicast)'],
            ['IPsec', 'Optional', 'Mandatory'],
            ['NAT', 'Common', 'Not needed'],
          ],
        },
      },
    ],
    keyPoints: [
      'IPv6: 128-bit address, written as 8 groups of hex digits',
      'Simplify: Drop leading zeros, use :: for one group of all zeros',
      'Standard subnet: /64 (64-bit network ID, 64-bit interface ID)',
      'No NAT needed—every device can have a globally unique address',
      '/48 provides 65,536 subnets; /64 is standard subnet size',
    ],
    realWorldExample: 'An ISP assigns 2001:db8:1234::/48 to a customer. The customer allocates: 2001:db8:1234:1::/64 for VLAN 1, 2001:db8:1234:2::/64 for VLAN 2, etc. Each subnet has 2^64 (18 quintillion) addresses—more than the entire IPv4 internet. No address conservation needed; subnet design is simplified.',
  },

  'ipv6-types': {
    title: 'IPv6 Address Types',
    intro: 'IPv6 has several address types serving different purposes. Unlike IPv4, IPv6 has no broadcast—multicast handles one-to-many communication.',
    sections: [
      {
        heading: 'IPv6 Address Types Overview',
        body: `**Three Main Types**:
1. **Unicast**: One-to-one (to a single interface)
2. **Multicast**: One-to-many (to a group)
3. **Anycast**: One-to-nearest (to the closest of multiple)

**No Broadcast!** IPv6 eliminates broadcast, using multicast instead.

**Scope**: IPv6 addresses have scope (where they're valid)
- Link-local: Only on local segment
- Unique local: Within organization
- Global: Internet-wide`,
      },
      {
        heading: 'Global Unicast Addresses',
        body: `**Range**: 2000::/3 (2000:0000... to 3FFF:FFFF...)

**Purpose**: Public, routable addresses (like public IPv4)

**Structure**:
\`\`\`
|  48 bits     | 16 bits   |    64 bits      |
| Global Prefix| Subnet ID | Interface ID    |
\`\`\`

**Example**: 2001:db8:academy:classroom:host

**Characteristics**:
- Assigned by ISP or RIR
- Routable globally
- Hierarchical allocation
- Currently: 2000::/3 is assigned

**Special Allocations**:
- 2001:0db8::/32: Documentation (RFC 3849) — like 192.0.2.x in IPv4
- 2001::/32: Reserved for examples and testing`,
      },
      {
        heading: 'Link-Local Addresses',
        body: `**Range**: FE80::/10 (FE80:0000... to FEBF:FFFF...)

**Purpose**: Communication only on the local link (same broadcast domain)

**Characteristics**:
- Auto-configured on every IPv6 interface
- Not routable (routers never forward)
- Must be unique on local link only
- Used for neighbor discovery (ND), router discovery

**Structure**:
\`\`\`
FE80:: + 54 zeros + Interface ID (64 bits)
\`\`\`

**Example**:
Interface MAC: 00:11:22:33:44:55
Interface ID (EUI-64): 0211:22ff:fe33:4455
Link-local: fe80::0211:22ff:fe33:4455

**When to Use**:
- Router advertisements
- Neighbor discovery
- First hop connectivity
- Never for reaching other networks

**Cisco Configuration**:
\`\`\`
interface GigabitEthernet0/0
 ipv6 enable           ! Enables IPv6, creates link-local
 ipv6 address fe80::1 link-local   ! Manual link-local
\`\`\``,
      },
      {
        heading: 'Unique Local Addresses (ULA)',
        body: `**Range**: FC00::/7 (FC00:: to FDFF::)

**Purpose**: Private addressing—like RFC 1918 for IPv4

**Characteristics**:
- Not routable on the public Internet
- Unique (globally, if properly generated)
- Can be routed within organization
- For internal services, VPNs, private networks

**Structure**:
\`\`\`
| 7 bits |   40 bits   | 16 bits  |   64 bits   |
| Prefix | Global ID   | Subnet   | Interface ID |
\`\`\`

**Generating Global ID**:
- Should be randomly generated (pseudo-random)
- Ensures uniqueness even when networks merge

**Example**: FD12:3456:789A:1::/64

**When to Use**:
- Internal-only services
- Lab/test environments
- Private WAN links
- When global addresses not available

**ULA vs Link-Local**:
- ULA: Can route within org, intended for communication
- Link-local: Cannot route, only for local discovery`,
      },
      {
        heading: 'Multicast Addresses',
        body: `**Range**: FF00::/8

**Purpose**: One-to-many communication (replaces IPv4 broadcast)

**Structure**:
\`\`\`
| 8 bits | 4 bits | 4 bits |   112 bits   |
| FF     | Flags  | Scope  | Group ID     |
\`\`\`

**Scope Values**:
- 1: Interface-local
- 2: Link-local (most common)
- 5: Site-local
- 8: Organization-local
- E: Global

**Common Multicast Addresses**:`,
        table: {
          headers: ['Address', 'Purpose', 'Scope'],
          rows: [
            ['FF02::1', 'All IPv6 nodes on link', 'Link-local'],
            ['FF02::2', 'All IPv6 routers on link', 'Link-local'],
            ['FF02::5', 'All OSPFv3 routers', 'Link-local'],
            ['FF02::a', 'All EIGRP routers', 'Link-local'],
            ['FF02::1:2', 'All DHCPv6 servers/relays', 'Link-local'],
            ['FF02::1:FFxx:xxxx', 'Solicited-node multicast', 'Link-local'],
          ],
        },
        body: `**Solicited-Node Multicast**:
- Used for Neighbor Discovery (replaces ARP)
- FF02::1:FF + last 24 bits of target address
- Example: For address 2001:db8::1234, solicited-node is FF02::1:FF00:1234`,
      },
      {
        heading: 'Special IPv6 Addresses',
        body: `**Unspecified Address**: ::
- All zeros
- Used as source before address assigned
- Cannot be destination

**Loopback Address**: ::1
- Like 127.0.0.1 in IPv4
- Local testing only
- Never forwarded

**IPv4-Mapped IPv6 Address**: ::FFFF:192.168.1.1
- Represents IPv4 address in IPv6 format
- Used in dual-stack applications

**IPv4-Compatible (Deprecated)**: ::192.168.1.1
- Obsolete, do not use`,
        table: {
          headers: ['Name', 'Address', 'Purpose'],
          rows: [
            ['Unspecified', '::', 'Source before address assigned'],
            ['Loopback', '::1', 'Local testing'],
            ['Link-local', 'FE80::/10', 'Local link only'],
            ['Unique Local', 'FC00::/7', 'Private (like RFC 1918)'],
            ['Global Unicast', '2000::/3', 'Public Internet'],
            ['Multicast', 'FF00::/8', 'One-to-many'],
          ],
        },
      },
    ],
    keyPoints: [
      'Global Unicast (2000::/3): Public, routable addresses',
      'Link-Local (FE80::/10): Auto-configured, local only, not routable',
      'Unique Local (FC00::/7): Private, like RFC 1918',
      'Multicast (FF00::/8): One-to-many, replaces broadcast',
      ':: = unspecified; ::1 = loopback',
    ],
    realWorldExample: 'When you enable IPv6 on a Cisco router interface, it automatically configures a link-local address (FE80::...). Routers send Router Advertisements to FF02::1 (all nodes). Hosts listen and auto-configure their global addresses via SLAAC. When a host needs to reach a neighbor, it uses Neighbor Solicitation to the neighbor\'s solicited-node multicast address (FF02::1:FFxx:xxxx). No ARP, no broadcast.',
  },

  'eui64-slaac': {
    title: 'EUI-64 & SLAAC',
    intro: 'EUI-64 is a method to generate a 64-bit interface identifier from a MAC address. SLAAC (Stateless Address Autoconfiguration) uses EUI-64 or other methods to automatically configure IPv6 addresses without a DHCP server.',
    sections: [
      {
        heading: 'EUI-64 Process',
        body: `**Problem**: MAC is 48 bits; Interface ID needs 64 bits.

**Solution**: Insert FFFE in the middle of the MAC

**Steps**:
1. Split MAC into two 24-bit halves
2. Insert FFFE between them
3. Flip the 7th bit (Universal/Local bit)

**Example**:
MAC: 00:11:22:33:44:55

Step 1: Split → 00:11:22 | 33:44:55
Step 2: Insert FFFE → 00:11:22:FF:FE:33:44:55
Step 3: Flip 7th bit → 02:11:22:FF:FE:33:44:55
        (First byte 00 → 02, binary 00000000 → 00000010)

Interface ID: 0211:22FF:FE33:4455

**The 7th Bit**:
- 0 = Globally unique (U bit)
- 1 = Locally administered (L bit)
- EUI-64 flips this: 00 → 02, 02 → 00, etc.`,
      },
      {
        heading: 'SLAAC - Stateless Address Autoconfiguration',
        body: `**How SLAAC Works**:

1. **Router Solicitation (RS)**: Host sends to FF02::2 (all routers)
   "I need network information"

2. **Router Advertisement (RA)**: Router responds to FF02::1 (all nodes)
   - Prefix (e.g., 2001:db8:academy::/64)
   - Prefix length
   - Default gateway (router's link-local address)
   - Flags indicating SLAAC availability

3. **Address Formation**: Host creates IPv6 address:
   - Prefix (from RA) + Interface ID (EUI-64 or random)
   - Example: 2001:db8:academy:0211:22ff:fe33:4455

4. **Duplicate Address Detection (DAD)**:
   - Host checks if address is in use
   - Sends Neighbor Solicitation to its own address
   - If no response, address is unique (proceed)

**Advantages of SLAAC**:
- No DHCP server needed
- Automatic configuration
- Truly stateless (no server state)
- Fast, simple

**Disadvantages**:
- No DNS server assignment (traditional SLAAC)
- No tracking of address assignments
- Privacy concerns (MAC in address)`,
      },
      {
        heading: 'SLAAC Options and Flags',
        body: `**RA Flags**:
- **Managed (M)**: 1 = Use DHCPv6 for addresses
- **Other (O)**: 1 = Use DHCPv6 for other info (DNS)
- **Autonomous (A)**: 1 = Use SLAAC (host forms address)

**Combinations**:`,
        table: {
          headers: ['M flag', 'O flag', 'A flag', 'Result'],
          rows: [
            ['0', '0', '1', 'SLAAC only (no DNS)'],
            ['0', '1', '1', 'SLAAC + DNS via DHCPv6'],
            ['1', '0', '0', 'DHCPv6 only (stateful)'],
            ['1', '1', '0', 'DHCPv6 (stateful) + Other info'],
          ],
        },
        body: `**Cisco Configuration**:
\`\`\`
interface GigabitEthernet0/0
 ipv6 address 2001:db8:academy::/64
 ! RA flags
 no ipv6 nd managed-config-flag   ! M=0
 ipv6 nd other-config-flag        ! O=1
 ! Result: SLAAC + DNS from DHCPv6
\`\`\``,
      },
      {
        heading: 'IPv6 Privacy Extensions',
        body: `**Problem with EUI-64**: MAC address embedded in IPv6 address
- Privacy concern (hardware tracked)
- User location can be tracked across networks

**Solution**: Privacy Extensions (RFC 4941)
- Generate random interface ID
- Change periodically
- Use for outgoing connections
- Original EUI-64 address still for inbound

**Random Interface ID**:
\`\`\`
Temporary address: 2001:db8:academy:9f3:27cd:8a4e:1234:5678
                 (random 64 bits after prefix)
\`\`\`

**Cisco Configuration**:
\`\`\`
! Enable privacy extensions
ipv6 unicast-routing
interface GigabitEthernet0/0
 ipv6 address 2001:db8:academy::/64
 ipv6 nd ra suppress all    ! Disable RA on this interface
 ipv6 privacy extensions enable
\`\`\`

**Windows Check**:
\`\`\`
ipconfig /all
! Look for "IPv6 Address (Preferred)" - shows both fixed and temporary
\`\`\``,
      },
      {
        heading: 'DHCPv6 vs SLAAC',
        body: `**Comparison**:`,
        table: {
          headers: ['Feature', 'SLAAC', 'DHCPv6 Stateless', 'DHCPv6 Stateful'],
          rows: [
            ['Address Assignment', 'Host forms', 'Host forms', 'DHCP assigns'],
            ['DNS Assignment', 'No', 'DHCP', 'DHCP'],
            ['Server Required', 'No', 'Yes', 'Yes'],
            ['Address Tracking', 'No', 'No', 'Yes'],
            ['Prefix From', 'RA', 'RA', 'DHCP'],
            ['Use Case', 'Simple networks', 'Need DNS tracking', 'Full control needed'],
          ],
        },
        body: `**Recommendation**:
- Small networks: SLAAC (simplest)
- Enterprise: SLAAC + DHCPv6 for DNS (best of both)
- High security: DHCPv6 stateful (full control)`,
      },
    ],
    keyPoints: [
      'EUI-64: Insert FFFE in middle of MAC, flip 7th bit for 64-bit interface ID',
      'SLAAC: Host gets prefix from RA, forms address with EUI-64 or random',
      'DAD: Duplicate Address Detection ensures uniqueness before use',
      'Privacy Extensions: Random interface ID to prevent tracking',
      'M/O/A flags in RA indicate whether to use DHCPv6',
    ],
    realWorldExample: 'A company deploys IPv6. They configure routers to send RAs with M=0, O=1, A=1. Hosts use SLAAC to generate their own addresses, then query DHCPv6 for DNS server addresses. The DHCPv6 server doesn\'t need to track address leases—it only provides DNS info. This gives auto-configuration benefits of SLAAC with proper DNS resolution.',
  },

  'ipv6-dhcp': {
    title: 'IPv6 DHCP & Transition',
    intro: 'DHCPv6 provides stateful address configuration for IPv6 networks. Transition mechanisms enable IPv4 and IPv6 to coexist during the migration period.',
    sections: [
      {
        heading: 'DHCPv6 Overview',
        body: `**Purpose**: Assign IPv6 addresses and configuration parameters

**Differences from DHCPv4**:
- Uses IPv6 transport
- Messages different (Solicit, Advertise, Request, Reply)
- No broadcast (uses multicast FF02::1:2)
- Option-based extensibility
- Supports prefix delegation

**DHCPv6 Message Types**:
- **Solicit**: Client finds servers (multicast to FF02::1:2)
- **Advertise**: Server offers configuration
- **Request**: Client requests addresses
- **Confirm**: Client checks if still valid
- **Renew**: Extend lease
- **Rebind**: New server request
- **Reply**: Server response
- **Release**: Client releases address
- **Decline**: Address conflict`,
      },
      {
        heading: 'DHCPv6 Configuration',
        body: `**Cisco DHCPv6 Server Configuration**:
\`\`\`
! Enable IPv6 routing
ipv6 unicast-routing

! Create DHCP pool
ipv6 dhcp pool IPV6_POOL
 address prefix 2001:db8:academy::/64 lifetime 86400 86400
 dns-server 2001:4860:4860::8888
 domain-name example.com

! Apply to interface
interface GigabitEthernet0/0
 ipv6 address 2001:db8:academy::1/64
 ipv6 nd other-config-flag        ! O flag = 1
 ipv6 dhcp server IPV6_POOL
\`\`\`

**For Stateful DHCPv6** (M flag = 1):
\`\`\`
interface GigabitEthernet0/0
 ipv6 address 2001:db8:academy::1/64
 ipv6 nd managed-config-flag       ! M flag = 1
 ipv6 nd prefix 2001:db8:academy::/64 no-advertise
 ! Clients get addresses from DHCPv6 only
 ipv6 dhcp server IPV6_POOL
\`\`\``,
      },
      {
        heading: 'IPv4 to IPv6 Transition',
        body: `**Dual Stack**:
- Run IPv4 and IPv6 simultaneously
- Each device speaks both protocols
- Prefer IPv6 when both available
- Gradual migration path

**Tunneling**:
- Carry IPv6 over IPv4 networks
- Types: 6to4, Teredo, ISATAP, Manual tunnels
- Used when IPv6 path isn't available

**Translation**:
- Convert between IPv4 and IPv6
- NAT64/DNS64 for IPv6-only clients to reach IPv4 servers
- Used when one side is v4-only, other is v6-only`,
        table: {
          headers: ['Method', 'Description', 'Use Case'],
          rows: [
            ['Dual Stack', 'Both protocols running', 'Transition phase'],
            ['Tunneling', 'IPv6 in IPv4 packets', 'Islands of IPv6'],
            ['NAT64', 'Translate v6↔v4', 'v6-only network accessing v4 internet'],
          ],
        },
      },
      {
        heading: 'Dual Stack Configuration',
        body: `**Cisco Dual Stack**:
\`\`\`
interface GigabitEthernet0/0
 ! IPv4 configuration
 ip address 192.168.1.1 255.255.255.0

 ! IPv6 configuration
 ipv6 address 2001:db8:academy::1/64
 ipv6 enable

! Both protocols active
\`\`\`

**Benefits**:
- Gradual migration
- IPv4 devices still work
- IPv6 devices use native v6
- Services can be accessed via either

**Challenges**:
- Double the configuration
- Double the troubleshooting
- Two routing tables
- Security for both`,
      },
      {
        heading: 'NAT64 and DNS64',
        body: `**Problem**: IPv6-only client needs to reach IPv4-only server

**Solution**: NAT64 + DNS64

**DNS64**:
- IPv6-only client queries DNS for server.example.com
- DNS64 synthesizes AAAA record from A record
- Returns fake IPv6 address (e.g., 64:ff9b::c0a8:101)

**NAT64**:
- IPv6 client sends to synthesized IPv6
- NAT64 gateway translates to IPv4
- Sends to real IPv4 server
- Translates response back

**Cisco NAT64 Configuration**:
\`\`\`
! Enable NAT64
interface GigabitEthernet0/0
 ipv6 nat enable
!
interface GigabitEthernet0/1
 ip nat inside
 ipv6 nat enable

! NAT64 prefix
ipv6 nat prefix 64:ff9b::/96
\`\`\`

**Use Cases**:
- IPv6-only mobile networks
- ISPs moving to IPv6-only
- Access legacy IPv4 services`,
      },
    ],
    keyPoints: [
      'DHCPv6: Similar to DHCP but uses Solicit/Advertise/Request/Reply',
      'Stateful DHCPv6 (M flag): DHCP assigns addresses',
      'Stateless DHCPv6 (O flag): SLAAC for addresses, DHCP for DNS',
      'Dual stack: Run IPv4 and IPv6 together for migration',
      'NAT64/DNS64: IPv6-only clients reach IPv4 servers',
    ],
    realWorldExample: 'A mobile carrier deploys IPv6-only to its cellular customers. NAT64 gateways allow users to reach IPv4-only content on the Internet. DNS64 synthesizes AAAA records for IPv4-only domain names. Users get native IPv6 connectivity for all IPv6-content and translated access to remaining IPv4 content—all transparently.',
  },

  // ==================== MODULE 04: Ethernet & Switching ====================
  'mac-address': {
    title: 'MAC Address Deep Dive',
    intro: 'A MAC (Media Access Control) address is a unique identifier assigned to network interfaces. Understanding MAC addresses is fundamental to Layer 2 networking and Ethernet switching.',
    sections: [
      {
        heading: 'MAC Address Structure',
        body: `**Length**: 48 bits (6 bytes)

**Format**: Hexadecimal, commonly written as:
- Colon-separated: 00:11:22:33:44:55
- Hyphen-separated: 00-11-22-33-44-55
- Cisco dot-notation: 0011.2233.4455

**Binary**: 00000000 00010001 00100010 00110011 01000100 01010101

**Two Parts**:
- **First 3 bytes (24 bits)**: OUI (Organizationally Unique Identifier)
- **Last 3 bytes (24 bits)**: Device identifier (assigned by manufacturer)

**OUI Lookup**:
- Check IEEE database
- Identifies manufacturer (Cisco, Intel, Apple, etc.)`,
      },
      {
        heading: 'MAC Address Types',
        body: `**Unicast MAC**: First octet's LSB = 0
- Identifies a single device
- Unique per interface
- Example: 00:11:22:33:44:55

**Multicast MAC**: First octet's LSB = 1
- Identifies a group of devices
- Example: 01:00:5e:xx:xx:xx (IPv4 multicast mapping)
- Example: 33:33:xx:xx:xx:xx (IPv6 multicast mapping)

**Broadcast MAC**: FF:FF:FF:FF:FF:FF
- All 48 bits set to 1
- Received and processed by all devices
- Not forwarded by routers

**OUI Bits**:
- Bit 1 (LSB of first octet): Unicast (0) or Multicast (1)
- Bit 2 (second LSB): Globally unique (0) or Locally administered (1)

**Locally Administered**:
- MAC changed by software
- Example: Virtual machines, virtual NICs
- Second bit of first octet = 1`,
      },
      {
        heading: 'Cisco MAC Address Formats',
        body: `**Cisco Uses Three Formats**:

**1. Colon format** (common):
\`\`\`
00:11:22:33:44:55
\`\`\`

**2. Hyphen format**:
\`\`\`
00-11-22-33-44-55
\`\`\`

**3. Dot format** (Cisco IOS preferred):
\`\`\`
0011.2233.4455
\`\`\`

**Viewing MAC Addresses**:
\`\`\`
Switch# show mac address-table
          Mac Address Table
-------------------------------------------

Vlan    Mac Address       Type        Ports
----    -----------       --------    -----
 1      0011.2233.4455    DYNAMIC     Gi0/1
 1      00aa.bbcc.ddee    STATIC      Gi0/2
\`\`\`

**Cisco OUI**: 00:00:0C, 00:1A:2B, etc. (identifies Cisco equipment)`,
      },
      {
        heading: 'MAC Address Table (CAM Table)',
        body: `**CAM**: Content Addressable Memory

**Purpose**: Maps MAC addresses to switch ports

**Entry Types**:
- **Dynamic**: Learned from incoming frames
- **Static**: Manually configured
- **Secure**: Port security entries

**Learning Process**:
1. Frame arrives on port
2. Switch reads source MAC
3. Adds MAC → Port to table (if not exists)
4. Timer starts (default 5 minutes)
5. If frame with that source seen again, timer resets

**Forwarding Decision**:
1. Frame arrives with destination MAC
2. Switch looks up MAC in table
3. Found? Forward to that port only
4. Not found? Flood to all ports (except source)
5. Broadcast? Flood to all ports (except source)

**Aging Timer**:
- Default: 300 seconds (5 minutes)
- Configurable: \`\`\`mac address-table aging-time 600\`\`\`
- Purpose: Remove stale entries for moved devices`,
      },
      {
        heading: 'Viewing MAC Information',
        body: `**Cisco Commands**:
\`\`\`
! View MAC table
show mac address-table

! Filter by VLAN
show mac address-table vlan 10

! Find specific MAC
show mac address-table address 0011.2233.4455

! View interface MAC
show interfaces GigabitEthernet0/1 | include address

! View MAC statistics
show mac address-table count
\`\`\`

**Sample Output**:
\`\`\`
          Mac Address Table
-------------------------------------------

Vlan    Mac Address       Type        Ports
----    -----------       --------    -----
   1    0001.0234.5678    DYNAMIC     Gi0/1
  10    00aa.bb11.2233    DYNAMIC     Gi0/2
  20    1122.3344.5566    STATIC      Gi0/3
Total Mac Addresses for this criterion: 3
\`\`\`

**Troubleshooting**:
- Duplicate MAC entries → Misconfiguration or attack
- MAC not appearing after frames → Port security or filtering
- MAC moving between ports → Device moved or loop`,
      },
    ],
    keyPoints: [
      'MAC: 48-bit unique identifier, 6 bytes in hexadecimal',
      'First 3 bytes = OUI (manufacturer); Last 3 bytes = device identifier',
      'Unicast LSB=0; Multicast LSB=1; Broadcast = FF:FF:FF:FF:FF:FF',
      'CAM table maps MACs to ports for Layer 2 forwarding',
      'Dynamic entries age out (300s default); static entries persist',
    ],
    realWorldExample: 'A user complains network is slow. You check the switch MAC table and find their MAC address on port Gi0/5. But another entry shows the same MAC on Gi0/7—a duplicate MAC! Investigation reveals a virtual machine clone with the same MAC causing address flapping between ports, disrupting connectivity.',
  },

  'ethernet-frame': {
    title: 'Ethernet Frame Structure',
    intro: 'Ethernet frames encapsulate data for transmission on local networks. Understanding the frame structure is essential for troubleshooting Layer 2 issues and interpreting packet captures.',
    sections: [
      {
        heading: 'Ethernet II Frame Format',
        body: `**Standard frame (DIX Ethernet)**: The most common format for IP traffic.

| Field | Bytes | Description |
|-------|-------|-------------|
| Preamble | 7 | Synchronization (10101010...) |
| SFD | 1 | Start Frame Delimiter (10101011) |
| Destination MAC | 6 | Recipient's MAC address |
| Source MAC | 6 | Sender's MAC address |
| EtherType | 2 | Protocol identifier |
| Data (Payload) | 46-1500 | IP packet or other data |
| FCS | 4 | Frame Check Sequence (CRC) |

**Total**: 64-1518 bytes (excluding preamble)

**Minimum frame**: 64 bytes (including header+trailer)
**Maximum frame**: 1518 bytes (1522 with 802.1Q VLAN tag)`,
      },
      {
        heading: 'Field Details',
        body: `**Preamble + SFD (8 bytes total)**:
- Not counted in frame size
- Preamble: 7 bytes of 10101010 (sync pattern)
- SFD: 1 byte of 10101011 (marks start of frame)
- Receivers synchronize their clocks

**Destination MAC (6 bytes)**:
- Who the frame is for
- Unicast: Specific device
- Multicast: Group of devices (01xx.xxxx.xxxx)
- Broadcast: All devices (FFFF.FFFF.FFFF)

**Source MAC (6 bytes)**:
- Who sent the frame
- Always unicast

**EtherType (2 bytes)**:
- Identifies payload protocol
- 0x0800: IPv4
- 0x0806: ARP
- 0x86DD: IPv6
- 0x8100: 802.1Q VLAN tag
- < 1500: IEEE 802.3 length (rarely used)

**Data (46-1500 bytes)**:
- Minimum 46 bytes (if smaller, padding added)
- Maximum 1500 bytes (MTU)
- Typically an IP packet

**FCS (4 bytes)**:
- CRC-32 error check
- Calculated over entire frame
- Receiver recalculates and compares`,
      },
      {
        heading: '802.1Q VLAN Tagged Frame',
        body: `When VLAN tagging is added (trunk ports), 4 bytes are inserted:

| Field | Bytes | Description |
|-------|-------|-------------|
| Destination MAC | 6 | Recipient's MAC |
| Source MAC | 6 | Sender's MAC |
| **Tag Protocol ID** | 2 | 0x8100 (identifies tagged frame) |
| **Tag Control Info** | 2 | Priority + VLAN ID |
| EtherType | 2 | Protocol (0x0800 for IPv4) |
| Data | 46-1500 | Payload |
| FCS | 4 | CRC |

**Tag Control Info (2 bytes)**:
- Priority (3 bits): QoS (0-7, 7 highest)
- DEI (1 bit): Drop Eligible Indicator
- VLAN ID (12 bits): 1-4094

**Result**: Maximum frame becomes 1522 bytes (called "baby giant")`,
      },
      {
        heading: 'Frame Size Rules',
        body: `**Minimum frame**: 64 bytes (after preamble)
- < 64 bytes: Runt frame (collision fragment or error)
- Why 64? Ethernet CSMA/CD collision detection time

**Maximum frame**: 1518 bytes (standard)
- 1522 bytes with 802.1Q tag
- Jumbo frames: Up to 9000 bytes (non-standard, supported by many switches)

**Why Minimum 46 bytes Data?**:
- Header: 14 bytes
- Trailer (FCS): 4 bytes
- Minimum = 64 - 14 - 4 = 46 bytes
- If data < 46, padding is added

**MTU (Maximum Transmission Unit)**:
- Maximum payload size (not including L2 header)
- Ethernet default MTU: 1500 bytes
- IP header: 20 bytes
- TCP header: 20 bytes
- Maximum TCP data per frame: 1500 - 20 - 20 = 1460 bytes (MSS)`,
      },
      {
        heading: 'Interpreting a Packet Capture',
        body: `**Wireshark**:

Frame 1: 64 bytes (Preamble not shown)
  Ethernet II:
    Destination: ff:ff:ff:ff:ff:ff (Broadcast)
    Source: 00:11:22:33:44:55
    Type: 0x0806 (ARP)
  ARP:
    Hardware type: Ethernet (1)
    Protocol type: IPv4 (0x0800)
    Operation: Request (1)
    Sender MAC: 00:11:22:33:44:55
    Sender IP: 192.168.1.10
    Target MAC: 00:00:00:00:00:00
    Target IP: 192.168.1.1

**Common Frame Types**:
- ARP: 64 bytes (includes padding)
- IP Unicast: 64-1518 bytes
- IPv6: Minimum 86 bytes (IPv6 header alone is 40 bytes)`,
      },
    ],
    keyPoints: [
      'Ethernet II: 14-byte header + 46-1500 data + 4-byte FCS = 64-1518 bytes',
      'EtherType 0x0800=IPv4, 0x86DD=IPv6, 0x0806=ARP',
      '802.1Q adds 4 bytes (TPID + TCI), max frame 1522 bytes',
      'Minimum 64 bytes; Runt frames < 64 bytes indicate errors',
      'FCS is CRC-32 for error detection; frame invalid if mismatch',
    ],
    realWorldExample: 'A network analyzer shows runt frames (38 bytes) on a segment. Looking at the capture, they are TCP SYN packets with no data. Without padding, the frame would be 54 bytes—but it\'s 38. Something is truncating frames. Investigation reveals a faulty NIC driver causing incomplete frame transmission.',
  },

  'cam-table': {
    title: 'CAM Table & Switch Learning',
    intro: 'The CAM (Content Addressable Memory) table, also called the MAC address table, is how switches know where to forward frames. Understanding switch learning is fundamental to Layer 2 troubleshooting.',
    sections: [
      {
        heading: 'What is CAM?',
        body: `**CAM = Content Addressable Memory**
- Special memory that searches by content, not by address
- "What port is MAC X on?" → Instant lookup
- Also called TCAM (Ternary CAM) when it can match 0, 1, or X (don't care)

**CAM Table Contains**:
- MAC Address
- VLAN
- Port (interface)
- Entry Type (Dynamic, Static, Secure)
- Age timer

**Why Fast Lookup Matters**:
- Switch may have 48+ ports
- Must decide where to forward EVERY frame
- Nanosecond-level decisions required
- CAM enables hardware-based forwarding`,
      },
      {
        heading: 'Switch Learning Process',
        body: `**Three Actions**: LEARN, FORWARD, FLOOD

**Learning**:
1. Frame arrives on port (e.g., Gi0/1)
2. Switch reads SOURCE MAC address
3. If MAC not in table:
   - Add entry: MAC → Port mapping
   - Start aging timer (300s default)
4. If MAC already in table on different port:
   - Update port to new location
   - Device moved!
5. If MAC already on same port:
   - Refresh aging timer

**Forwarding**:
1. Frame arrives with DESTINATION MAC
2. Switch looks up MAC in CAM table
3. Found on single port? Forward to that port only
4. This is the typical case for most frames

**Flooding**:
Send frame to ALL ports except source when:
- Destination MAC not in table (unknown unicast)
- Destination is broadcast (FF:FF:FF:FF:FF:FF)
- Destination is multicast (not IGMP snooping aware)`,
      },
      {
        heading: 'CAM Table Entry Types',
        body: `**Dynamic**:
- Learned automatically from incoming frames
- Ages out after 300 seconds (default) if not refreshed
- Most entries are dynamic

**Static**:
- Manually configured
- Never ages out
- Takes priority over dynamic
- Configuration:
\`\`\`
mac address-table static 0011.2233.4455 vlan 1 interface Gi0/10
\`\`\`

**Secure**:
- Created by port security feature
- Learned dynamically then made permanent (sticky)
- Or statically configured for port security
- Configuration:
\`\`\`
interface Gi0/1
 switchport port-security
 switchport port-security mac-address sticky
\`\`\``,
      },
      {
        heading: 'CAM Table Overflow Attack',
        body: `**Attack Description**:
1. Attacker sends frames with thousands of fake source MACs
2. CAM table fills up with bogus entries
3. Switch can\'t learn new MACs (table full)
4. Switch enters "fail-open" mode
5. Floods ALL frames (becomes hub-like)
6. Attacker can sniff all traffic

**Prevention**:
- **Port Security**: Limit MACs per port
- **DHCP Snooping**: Trust only DHCP server ports
- **Dynamic ARP Inspection**: Validate ARP
- **IEEE 802.1X**: Authenticate before access

**Port Security Configuration**:
\`\`\`
interface Gi0/1
 switchport mode access
 switchport access vlan 10
 switchport port-security
 switchport port-security maximum 2
 switchport port-security violation shutdown
\`\`\``,
      },
      {
        heading: 'Viewing and Managing CAM',
        body: `**View Commands**:
\`\`\`
! All MACs
show mac address-table

! By VLAN
show mac address-table vlan 10

! By interface
show mac address-table interface Gi0/1

! By MAC address
show mac address-table address 0011.2233.4455

! Count entries
show mac address-table count

! Aging time
show mac address-table aging-time
\`\`\`

**Clear Commands**:
\`\`\`
! Clear all dynamic entries
clear mac address-table dynamic

! Clear specific MAC
clear mac address-table dynamic address 0011.2233.4455

! Clear by interface
clear mac address-table dynamic interface Gi0/1
\`\`\`

**Configuration**:
\`\`\`
! Change aging time (seconds)
mac address-table aging-time 600

! Static entry
mac address-table static 0011.2233.4455 vlan 1 interface Gi0/10
\`\`\``,
      },
    ],
    keyPoints: [
      'CAM table maps MAC addresses to switch ports',
      'Three actions: Learn (from source MAC), Forward (known dest), Flood (unknown/broadcast)',
      'Dynamic entries age out after 300s by default',
      'CAM overflow attack floods table, switch becomes hub-like',
      'Port security prevents CAM overflow by limiting MACs per port',
    ],
    realWorldExample: 'A user moves from cubicle A to cubicle B. Their laptop MAC was learned on port Gi0/5. When they plug into port Gi0/8, the switch sees the source MAC and updates the CAM table to map MAC to Gi0/8. The entry ages out after 5 minutes if the laptop is off. Next day, first frame from laptop re-learns MAC to whatever port it\'s plugged into.',
  },

  'switching-process': {
    title: 'Layer 2 Switching Process',
    intro: 'Layer 2 switching forwards frames based on MAC addresses within a single broadcast domain. Understanding the switching process is essential for troubleshooting Layer 2 connectivity.',
    sections: [
      {
        heading: 'Frame Switching Cycle',
        body: `**Complete Process**:

1. **Frame Reception**: Frame arrives on ingress port
   - Physical layer decodes bits
   - Frame check sequence verified

2. **Ingress Processing**:
   - Read source MAC → Learn (update CAM table)
   - Apply ingress ACLs if configured
   - Apply VLAN membership, port security

3. **Forwarding Decision**:
   - Lookup destination MAC in CAM table
   - Determine egress port(s)

4. **Egress Processing**:
   - Apply egress ACLs if configured
   - Apply QoS, queuing

5. **Frame Transmission**: Forward to egress port(s)`,
      },
      {
        heading: 'Forwarding Methods',
        body: `**Store-and-Forward** (Most common, default on Cisco):
- Receive entire frame
- Verify FCS (CRC check)
- If valid, forward; if error, discard
- Latency = receive entire frame + processing
- Benefit: Error detection, no forwarding bad frames

**Cut-Through**:
- Start forwarding as soon as destination MAC read
- Only first 6 bytes after src MAC needed
- Lowest latency
- No error detection (forwards runts, bad FCS)
- Rarely used today (Store-and-Forward dominates)

**Fragment-Free** (Modified cut-through):
- Read first 64 bytes before forwarding
- Filters runts (collision fragments)
- Better than cut-through, still fast

**Comparison**:`,
        table: {
          headers: ['Method', 'Latency', 'Error Check', 'Use Case'],
          rows: [
            ['Store-and-Forward', 'Highest', 'Full (FCS)', 'Standard, error detection'],
            ['Cut-Through', 'Lowest', 'None', 'Ultra-low latency DC'],
            ['Fragment-Free', 'Low', 'Partial (runts)', 'Compromise'],
          ],
        },
      },
      {
        heading: 'Switching Modes',
        body: `**Layer 2 Switching**:
- Based on MAC address
- Within same VLAN
- Uses CAM table
- Fast hardware forwarding

**Layer 3 Switching (Routing)**:
- Based on IP address
- Between VLANs
- Uses routing table (FIB)
- Hardware-based routing (CEF)

**Multilayer Switching (MLS)**:
- Both L2 and L3
- L2 within VLAN, L3 between VLANs
- Cisco Catalyst switches

**Cisco Express Forwarding (CEF)**:
- Builds FIB from routing table
- Builds adjacency table (layer 2 info)
- Enables hardware-based forwarding
- Very fast, used on all modern Cisco routers/switches`,
      },
      {
        heading: 'Unknown Unicast Handling',
        body: `**Scenario**: Frame arrives with dest MAC not in CAM table

**Why Unknown?**:
- Destination isn\'t active yet (booting)
- Destination moved, table not updated
- CAM table overflow
- Security feature filtering

**Switch Action**: FLOOD
- Send frame to ALL ports in same VLAN
- Except the source port
- Destination receives and responds
- Response allows switch to learn dest MAC
- Subsequent frames forwarded correctly

**Troubleshooting**:
- Excessive flooding = slow performance
- Cause: MAC not learning, port security, table overflow
- Check: \`\`\`show mac address-table\`\`\`
- Check: \`\`\`show port-security interface X\`\`\``,
      },
      {
        heading: 'Broadcast vs Multicast Handling',
        body: `**Broadcast Frames** (FF:FF:FF:FF:FF:FF):
- Always flooded to all ports in VLAN
- Never forwarded to other VLANs
- Never forwarded to router (except for some special cases)

**Multicast Frames** (01:xx:xx:xx:xx:xx or 33:33:xx:xx:xx:xx):
- Default: Flooded to all ports in VLAN (like broadcast)
- **IGMP Snooping**: Learn which ports want which multicast
- Forward only to ports with interested receivers
- Reduces multicast flooding

**IGMP Snooping**:
\`\`\`
! Enable globally
ip igmp snooping

! Per VLAN
ip igmp snooping vlan 10
ip igmp snooping vlan 10 querier
\`\`\`

**Benefit**: Multicast video stream isn\'t sent to ports without receivers`,
      },
    ],
    keyPoints: [
      'Switching: Receive → Learn (src MAC) → Lookup (dst MAC) → Forward/Flood',
      'Store-and-forward: Verify FCS, discard errors; cut-through: Lowest latency',
      'Unknown unicast: Flood to all ports (VLAN), wait for response to learn',
      'Broadcast: Always flood to all ports in VLAN',
      'IGMP snooping: Multicast only to ports with interested receivers',
    ],
    realWorldExample: 'A new server boots up. First ARP request is broadcast, flooded to all ports. Server responds, switch learns server MAC on connected port. Subsequent frames to server are forwarded directly without flooding. In a busy network, flooding is minimal after initial learning reduces unknown unicast.',
  },

  'domains': {
    title: 'Broadcast vs Collision Domains',
    intro: 'Understanding broadcast and collision domains is fundamental to network design. Each serves a different purpose in segmenting network traffic.',
    sections: [
      {
        heading: 'Collision Domain',
        body: `**Definition**: A network segment where devices share the same medium and must contend for access. Only ONE device can transmit at a time without causing a collision.

**Historical Context**:
- Hubs created a single collision domain for ALL connected devices
- All devices had to wait their turn
- CSMA/CD (Carrier Sense Multiple Access / Collision Detection)

**Modern Context**:
- Switch: Each port is its OWN collision domain
- Full duplex eliminates collisions (each direction has own wire pair)
- Collisions only occur on half-duplex links

**Device Behavior**:
| Device | Collision Domain Effect |
|--------|------------------------|
| Hub | All ports share ONE collision domain |
| Switch | Each port: separate collision domain |
| Router | Each interface: separate collision domain |

**Key Point**: Switches ELIMINATE most collision domain problems by providing dedicated collision domain per port.`,
      },
      {
        heading: 'Broadcast Domain',
        body: `**Definition**: A network segment where broadcast frames are flooded to all devices within that segment.

**Broadcast Traffic**:
- ARP requests: "Who has IP X?"
- DHCP Discover
- IPv6 Neighbor Discovery
- Some IPv4 multicast

**Device Behavior**:`,
        table: {
          headers: ['Device', 'Broadcast Domain Effect'],
          rows: [
            ['Hub', 'Passes all broadcasts'],
            ['Switch (no VLANs)', 'Single broadcast domain (all ports)'],
            ['Switch (with VLANs)', 'Each VLAN = separate broadcast domain'],
            ['Router', 'Separates broadcast domains (per interface)'],
          ],
        },
        body: `**Key Point**: Only ROUTERS and VLANs separate broadcast domains. Switches (without VLANs) forward broadcasts to all ports.`,
      },
      {
        heading: 'Comparison',
        body: `**Collision Domains** handle:
- Media access contention
- Performance impact when many devices transmit
- Relevant on half-duplex links

**Broadcast Domains** handle:
- Broadcast/multicast flooding
- ARP/DHCP scope
- Network segmentation
- Relevant to L3 boundary`,
        table: {
          headers: ['Aspect', 'Collision Domain', 'Broadcast Domain'],
          rows: [
            ['Separated by', 'Switch (each port)', 'Router, VLAN'],
            ['Contains', 'One device (switch port)', 'All devices in VLAN'],
            ['Issue', 'Collisions (half-duplex)', 'Broadcast storms'],
            ['Modern relevance', 'Low (full duplex)', 'High (VLAN design)'],
          ],
        },
      },
      {
        heading: 'Counting Domains',
        body: `**Example Network**:
\`\`\`
[Router]
   |
[Switch 1]---[Hub]---[PC1, PC2, PC3]
   |
[Switch 2]---[PC4, PC5, PC6]
\`\`\`

**Collision Domains**:
- Router interface to Switch1: 1
- Switch1: 1 port per device = 5 (to router, switch2, hub, and 2 more)
- Actually: Hub combines 3 PCs into 1 collision domain
- Count: Router (1) + Switch1 ports (4) + Switch2 ports (4) = 9 collision domains

**Broadcast Domains**:
- Router separates left and right sides
- Two broadcast domains (one per router interface)
- Switch1 + Hub + PCs = 1 broadcast domain
- Switch2 + PCs = 1 broadcast domain
- Count: 2 broadcast domains`,
      },
      {
        heading: 'Design Implications',
        body: `**Too Large Broadcast Domain Problems**:
- Broadcast storms affect everyone
- ARP storms
- DHCP exhaustion
- Difficulty isolating problems
- Security concerns (everyone sees broadcasts)

**Design Rules**:
- Keep broadcast domains < 500 hosts (guideline)
- Use VLANs to segment by function, department, security zone
- Place router/L3 switch for inter-VLAN routing
- Consider multicast where appropriate

**VLAN Benefits**:
- Separate broadcast domains WITHOUT separate switches
- Logical grouping regardless of physical location
- Security between VLANs
- Reduced broadcast traffic

**Subnet ↔ VLAN Relationship**:
- One VLAN = One IP subnet (standard practice)
- Allows hierarchical design
- Router provides inter-VLAN routing`,
      },
    ],
    keyPoints: [
      'Collision domain: Where devices contend to transmit (one at a time)',
      'Broadcast domain: Where broadcasts are flooded (all devices receive)',
      'Switch: Each port = 1 collision domain; all ports = 1 broadcast domain (if no VLANs)',
      'Router: Each interface = separate broadcast domain',
      'VLAN: Creates separate broadcast domains within a switch',
    ],
    realWorldExample: 'A 500-user flat network suffers broadcast storms—every ARP request goes to all 500 devices. The network is segmented into 5 VLANs of 100 users each. Now broadcasts stay within their VLAN, reducing unnecessary traffic by 80% per segment. Each VLAN is its own subnet, with a Layer 3 switch handling inter-VLAN routing.',
  },

  'traffic-types': {
    title: 'Unknown Unicast, Broadcast, Multicast',
    intro: 'Different traffic types behave differently on a network. Understanding these behaviors is essential for network design and troubleshooting.',
    sections: [
      {
        heading: 'Unknown Unicast',
        body: `**Definition**: Unicast frame destined for a MAC address not yet in the switch\'s CAM table.

**Behavior**: Flooded to all ports in the VLAN (except source)

**Why Unknown?**:
- Destination device hasn\'t sent any traffic yet
- CAM table entry aged out
- CAM table overflow
- Device was recently connected

**Example Sequence**:
1. New PC boots on port Gi0/1
2. PC sends DHCP Discover (broadcast) → Switch learns PC MAC
3. Server responds → Switch learns server MAC
4. But if a device sends to PC before PC\'s MAC is learned...
5. That frame is "unknown unicast" and flooded

**Network Impact**:
- Brief burst of flooding during device boot
- If persistent: problem (CAM overflow attack?)`,
      },
      {
        heading: 'Broadcast',
        body: `**Definition**: Frame sent to ALL devices (FF:FF:FF:FF:FF:FF)

**Behavior**: Flooded to all ports in the VLAN/broadcast domain

**Uses**:
- ARP: "Who has IP X?"
- DHCP Discover: "Is there a DHCP server?"
- IPv6 Neighbor Discovery: Similar to ARP
- Some routing protocol hellos

**Problems**:
- Broadcast storms (loop amplifies exponentially)
- Excessive broadcasts impact all hosts
- CPU interrupt on every host receives broadcast

**Broadcast Storm Mitigation**:
- Storm control: \`\`\`storm-control broadcast level 10\`\`\`
- Break up broadcast domains with VLANs
- Fix loops with STP

**Measuring**:
\`\`\`show interface Gi0/1 | include broadcast
show storm-control
\`\`\``,
      },
      {
        heading: 'Multicast',
        body: `**Definition**: Frame sent to a GROUP of interested devices (01:xx:xx:xx:xx:xx for IPv4, 33:33:xx:xx:xx:xx for IPv6)

**Behavior**:
- Default: Flooded like broadcast
- With IGMP Snooping: Forward only to interested ports
- With PIM/IGMP routing: Can cross VLANs/networks

**Uses**:
- Video streaming (IPTV)
- Audio conferencing
- Routing protocols (OSPF, EIGRP)
- Application data distribution

**MAC Address Mapping**:
- IPv4 Multicast: 224.0.0.5 → 01:00:5e:00:00:05
- IPv6 Multicast: FF02::5 → 33:33:00:00:00:05

**IGMP Snooping**:
- Switch learns which ports want which multicast
- Forward only to those ports
- Reduces unnecessary traffic

**IGMP Snooping Config**:
\`\`\`
ip igmp snooping
ip igmp snooping vlan 10
\`\`\``,
      },
      {
        heading: 'Traffic Type Comparison',
        body: `**Quick Reference**:`,
        table: {
          headers: ['Type', 'MAC Address', 'Destined For', 'Switch Behavior'],
          rows: [
            ['Known Unicast', 'Specific MAC', 'One device', 'Forward to specific port'],
            ['Unknown Unicast', 'Specific MAC (unknown)', 'One device', 'Flood all ports'],
            ['Broadcast', 'FF:FF:FF:FF:FF:FF', 'All devices', 'Flood all ports'],
            ['Multicast (default)', '01:xx:xx:xx:xx:xx', 'Group', 'Flood all ports'],
            ['Multicast (IGMP snooping)', '01:xx:xx:xx:xx:xx', 'Group', 'Forward to interested ports'],
          ],
        },
      },
      {
        heading: 'Troubleshooting Traffic Issues',
        body: `**Excessive Unknown Unicast Flooding**:
- Check CAM table: \`\`\`show mac address-table\`\`\`
- Check for port security violations
- Check for MAC flapping: \`\`\`show logging | include flapping\`\`\`

**Broadcast Storm**:
- Check STP: \`\`\`show spanning-tree\`\`\`
- Check for loop: Physical loop without STP blocking?
- Check storm control counters

**Multicast Flooding**:
- Check IGMP snooping: \`\`\`show ip igmp snooping\`\`\`
- Check for querier (router) presence
- Verify multicast routers forwarding correctly

**Storm Control**:
\`\`\`
interface Gi0/1
 storm-control broadcast level 10.00
 storm-control multicast level 10.00
 storm-control action trap    ! Send SNMP trap
 storm-control action shutdown ! Or shut down port
\`\`\``,
      },
    ],
    keyPoints: [
      'Unknown Unicast: Dest MAC not in CAM, flooded to all ports',
      'Broadcast: FF:FF:FF:FF:FF:FF, always flooded to all ports in VLAN',
      'Multicast: Group address, can be optimized with IGMP snooping',
      'Storms: Excessive broadcasts/multicasts from loops or attacks',
      'Storm control: Limits broadcast/multicast rates per port',
    ],
    realWorldExample: 'A video streaming server sends IPTV as multicast. Without IGMP snooping, the stream floods to all ports, consuming bandwidth on links to users not watching. With IGMP snooping enabled, the switch learns which ports have joined the IGMP group, forwarding video only to interested users. Bandwidth is preserved for other traffic.',
  },

  // ==================== MODULE 05: VLANs - Additional Topics ====================
  'vlan-types': {
    title: 'VLAN Types and Use Cases',
    intro: 'Understanding the different types of VLANs and when to use each is critical for designing secure, scalable networks. Each VLAN type serves a specific purpose in enterprise deployments.',
    sections: [
      {
        heading: 'Data VLANs',
        body: `**Data VLANs** carry user-generated traffic and are the most common type.

**Best Practices**:
- Separate departments into different VLANs (Finance, HR, Engineering)
- Use meaningful VLAN names for documentation
- Avoid using VLAN 1 for user traffic
- Plan VLAN numbering scheme (e.g., VLAN 10-19 for floor 1, 20-29 for floor 2)

**Example**:
- VLAN 10: Sales (192.168.10.0/24)
- VLAN 20: Engineering (192.168.20.0/24)
- VLAN 30: HR (192.168.30.0/24)`,
      },
      {
        heading: 'Voice VLANs',
        body: `**Voice VLANs** are dedicated for VoIP (Voice over IP) traffic.

**Why separate Voice VLAN?**:
- QoS (Quality of Service) can be applied to voice traffic
- Voice traffic is delay-sensitive; separating it ensures quality
- Security — voice traffic isolated from data
- IP phones need DHCP Option 150 (TFTP server for config)

**How it works**:
- IP phone connects to switch port
- Phone tags voice traffic with Voice VLAN ID
- Phone passes data traffic untagged (connected PC)
- Switch port is configured for both VLANs

**Configuration**:
\`\`\`
interface GigabitEthernet0/1
 switchport mode access
 switchport access vlan 10        ! Data VLAN for PC
 switchport voice vlan 110         ! Voice VLAN for phone
\`\`\``,
      },
      {
        heading: 'Management VLANs',
        body: `**Management VLAN**: Used exclusively for network device management (SSH, SNMP, HTTPs access to switches, routers, WLCs).

**Security Considerations**:
- Should NOT be the same as user data VLANs
- Only network administrators should have access
- Apply ACLs to restrict management access
- Use out-of-band management network when possible

**Configuration**:
\`\`\`
! Create management VLAN
vlan 99
 name MGMT

! Assign SVI for management
interface Vlan99
 ip address 10.99.99.10 255.255.255.0
 no shutdown

! Secure access with ACL
access-list 10 permit 10.99.99.0 0.0.0.255
line vty 0 4
 access-class 10 in
\`\`\``,
      },
      {
        heading: 'Native VLAN',
        body: `**Native VLAN**: Traffic on this VLAN is sent UNTAGGED over trunk links.

**Default**: VLAN 1 (security risk)

**Security Risk**: VLAN Hopping Attack
- Attacker on access port in native VLAN can send untagged frames
- If trunk port exists, frames traverse trunk untagged
- Attacker can send double-tagged frames to jump VLANs

**Best Practices**:
1. Change native VLAN from default 1 to unused VLAN
2. Use a dedicated, unused VLAN as native (e.g., VLAN 999)
3. Prune native VLAN from user access ports
4. Some recommend shutting down native VLAN entirely

\`\`\`
! Configure a dedicated native VLAN
interface GigabitEthernet0/24
 switchport trunk native vlan 999
 switchport trunk allowed vlan 10,20,30  ! 999 not in allowed list
\`\`\``,
      },
    ],
    keyPoints: [
      'Data VLANs carry user traffic; separate by department/function',
      'Voice VLANs enable QoS for VoIP and separate voice from data',
      'Management VLANs should be isolated from user traffic',
      'Native VLAN traffic is untagged - change from default VLAN 1 for security',
      'Never use VLAN 1 for production traffic',
    ],
    realWorldExample: 'A university campus uses VLAN 10-50 for student dorms per building, VLAN 100-130 for faculty offices, VLAN 200 for voice, VLAN 999 for management, and VLAN 999 as native VLAN (unused). ACLs prevent students from accessing faculty VLANs.',
  },

  'port-types': {
    title: 'Access Ports vs Trunk Ports',
    intro: 'Understanding the difference between access and trunk ports is fundamental to VLAN configuration. Access ports connect end devices, while trunk ports carry traffic between network devices.',
    sections: [
      {
        heading: 'Access Port Characteristics',
        body: `**Access Port**:
- Belongs to exactly ONE VLAN
- Connects to end devices (PCs, printers, servers)
- Frames sent/received UNTAGGED
- Switch internally adds/removes VLAN tags

**Configuration**:
\`\`\`
interface GigabitEthernet0/1
 description *** End User PC ***
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
 spanning-tree bpduguard enable
\`\`\`

**Access Port States**:
- static access: Manually configured VLAN
- dynamic access: VLAN assigned by Vlan Management Policy Server (VMPS) - legacy`,
      },
      {
        heading: 'Trunk Port Characteristics',
        body: `**Trunk Port**:
- Carries traffic for MULTIPLE VLANs
- Connects switches, routers, firewalls
- Frames are TAGGED with 802.1Q header (except native VLAN)
- Used for inter-switch links, router-on-a-stick, server virtualization

**Configuration**:
\`\`\`
interface GigabitEthernet0/24
 description *** Trunk to Core Switch ***
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30
 switchport trunk native vlan 999
\`\`\``,
      },
      {
        heading: 'Trunk Negotiation (DTP)',
        body: `**DTP (Dynamic Trunking Protocol)**: Cisco proprietary protocol that negotiates trunking.

**DTP Modes**:
- \`switchport mode trunk\`: Unconditionally trunk, sends DTP
- \`switchport mode dynamic desirable\`: Actively tries to form trunk
- \`switchport mode dynamic auto\`: Passively waits for trunk (default on many switches)
- \`switchport mode access\`: Never trunk, ignores DTP
- \`switchport nonegotiate\`: Disable DTP (use with manual trunk config)

**Security**:
- Disable DTP on access ports: \`switchport mode access\`
- Use \`switchport nonegotiate\` on manual trunks
- DTP can be exploited for VLAN hopping attacks`,
      },
      {
        heading: 'Allowed VLAN List',
        body: `**Pruning VLANs from Trunks**:
- Not all VLANs need to traverse every trunk
- Use \`switchport trunk allowed vlan\` to restrict

**Commands**:
\`\`\`
! Allow specific VLANs
switchport trunk allowed vlan 10,20,30

! Add VLAN to existing list
switchport trunk allowed vlan add 40

! Remove VLAN from list
switchport trunk allowed vlan remove 20

! Allow all VLANs (reset)
switchport trunk allowed vlan all
\`\`\`

**VTP Pruning**: Automatically removes VLANs from trunks if no ports in that VLAN exist downstream.`,
      },
    ],
    cliExamples: [
      {
        title: 'Configure Access and Trunk Ports',
        commands: [
          '! Access port for end user',
          'interface GigabitEthernet0/1',
          ' switchport mode access',
          ' switchport access vlan 10',
          ' spanning-tree portfast',
          '',
          '! Trunk port to core switch',
          'interface GigabitEthernet0/24',
          ' switchport trunk encapsulation dot1q',
          ' switchport mode trunk',
          ' switchport trunk allowed vlan 10,20,30',
          ' switchport trunk native vlan 999',
          '',
          '! Verify trunk',
          'show interfaces trunk',
          'show interfaces gigabitEthernet 0/24 switchport',
        ],
      },
    ],
    keyPoints: [
      'Access ports connect end devices to ONE VLAN; traffic is untagged',
      'Trunk ports carry multiple VLANs between switches; traffic is 802.1Q tagged',
      'Native VLAN traffic is untagged on trunks - security consideration',
      'Use switchport mode access to disable DTP on access ports',
      'Prune unused VLANs from trunks to reduce broadcast traffic',
    ],
    realWorldExample: 'In a hospital, each nursing station has an access switch. Ports connecting to medical devices are configured as access ports in VLAN 10 (Medical). The uplink to the core is a trunk carrying VLAN 10, 20 (Admin), and 30 (Guest WiFi). Trunk pruning removes VLAN 30 from links to ICU since guest WiFi is not allowed there.',
  },

  'dot1q': {
    title: '802.1Q Trunking',
    intro: 'IEEE 802.1Q is the industry standard for VLAN tagging on Ethernet networks. It enables traffic from multiple VLANs to traverse a single physical link while maintaining VLAN separation.',
    sections: [
      {
        heading: '802.1Q Frame Structure',
        body: `802.1Q adds a **4-byte tag** to the Ethernet frame after the Source MAC address.

**Original Frame (untagged)**:
\`\`\`
| Dst MAC | Src MAC | Type | Data | FCS |
|   6B    |   6B    |  2B  | 46-1500B | 4B |
\`\`\`

**Tagged Frame**:
\`\`\`
| Dst MAC | Src MAC | 802.1Q Tag | Type | Data | FCS |
|   6B    |   6B    |     4B      |  2B  | 46-1500B | 4B |
\`\`\`

**Tag Fields (4 bytes)**:
1. **TPID (Tag Protocol ID)**: 2 bytes, always 0x8100
2. **TCI (Tag Control Info)**: 2 bytes
   - PCP (Priority Code Point): 3 bits - QoS priority (0-7)
   - DEI (Drop Eligible Indicator): 1 bit - for congestion
   - VID (VLAN ID): 12 bits - VLAN number (0-4095)`,
      },
      {
        heading: 'VID Values',
        body: `**VLAN ID (VID)**: 12 bits = 4096 possible values

| VLAN ID | Usage |
|---------|-------|
| 0 | Reserved - indicates priority only |
| 1 | Default VLAN - all ports start here |
| 2-1001 | Normal range VLANs |
| 1002-1005 | Reserved (FDDI, Token Ring defaults) |
| 1006-4094 | Extended range VLANs |
| 4095 | Reserved |

**Normal vs Extended Range**:
- **Normal (1-1005)**: Stored in vlan.dat flash file, VTP manageable
- **Extended (1006-4094)**: Requires VTP transparent mode or VTP v3`,
      },
      {
        heading: 'Trunk Configuration',
        body: `**Cisco Trunk Configuration**:
\`\`\`
! Create VLANs first
vlan 10
 name SALES
vlan 20
 name IT

! Configure trunk interface
interface GigabitEthernet0/24
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10,20
 switchport trunk native vlan 99
\`\`\`

**Important Notes**:
- \`switchport trunk encapsulation\` required on older switches (2950, 3550)
- Newer switches (2960, 3650, 3850) only support dot1q, command not needed
- ISL (Inter-Switch Link) is legacy Cisco-proprietary, now obsolete`,
      },
    ],
    cliExamples: [
      {
        title: 'Verify 802.1Q Trunk',
        commands: [
          'show interfaces trunk',
          '',
          '! Sample output:',
          'Port      Mode         Encapsulation  Status   Native vlan',
          'Gi0/24    on           802.1q         trunking 99',
          '',
          'Port      Vlans allowed on trunk',
          'Gi0/24    10,20',
          '',
          'Port      Vlans allowed and active in management domain',
          'Gi0/24    10,20',
          '',
          'show interfaces gigabitethernet 0/24 switchport',
        ],
      },
    ],
    keyPoints: [
      '802.1Q adds 4 bytes to Ethernet frame after Source MAC',
      'VID is 12 bits: 1-4094 usable, 1 is default, 1006+ is extended range',
      'PCP (Priority Code Point) provides QoS tagging (0-7)',
      'Native VLAN traffic is sent untagged',
      'ISL is obsolete; 802.1Q is the modern standard',
    ],
    realWorldExample: 'A data center server with multiple virtual machines uses 802.1Q trunking to the physical switch. The server NIC is configured as a trunk, and each VM is assigned a VLAN ID. Traffic from VM1 (VLAN 10) and VM2 (VLAN 20) are tagged appropriately, keeping them isolated while using the same physical network connection.',
  },

  'native-vlan': {
    title: 'Native VLAN Security',
    intro: 'The native VLAN is a unique 802.1Q concept that sends traffic untagged over trunk links. This feature can be exploited for VLAN hopping attacks if not properly secured.',
    sections: [
      {
        heading: 'What is Native VLAN?',
        body: `**Native VLAN**: Traffic on this VLAN traverses trunk links UNTAGGED.

**Purpose**:
- Backward compatibility with non-802.1Q devices
- Carry legacy protocols that don\'t understand tagging
- Control plane traffic in some implementations

**Default**: VLAN 1

**How it works**:
- Switch sending: Strips 802.1Q tag from native VLAN frames
- Switch receiving: Untagged frames are assigned to native VLAN
- Tagged frames destined for native VLAN are dropped (some implementations)`,
      },
      {
        heading: 'VLAN Hopping Attack',
        body: `**Attack Type 1: Double Tagging (Double Encapsulation)**
Attacker sends a frame with two 802.1Q tags:
\`\`\`
| Outer Tag (Native VLAN) | Inner Tag (Target VLAN) | Payload |
\`\`\`

1. Attacker sends double-tagged frame from access port in native VLAN
2. First switch strips outer tag (native VLAN = untagged)
3. Frame forwarded through trunk with inner tag intact
4. Second switch sees inner tag, forwards to target VLAN

**Result**: Attacker jumps from one VLAN to another!

**Attack Type 2: Native VLAN Mismatch**
- If trunk ports have different native VLANs, traffic leaks between them
- Traffic enters one VLAN, exits another

**Mitigation**:
1. Set native VLAN to an unused VLAN ID
2. Prune native VLAN from trunk allowed list
3. Ensure native VLAN matches on both ends of trunk`,
      },
      {
        heading: 'Securing Native VLAN',
        body: `**Best Practices**:

**1. Change from Default**:
\`\`\`
interface GigabitEthernet0/24
 switchport trunk native vlan 999
\`\`\`

**2. Use Unused VLAN**:
\`\`\`
vlan 999
 name NATIVE_UNUSED
 state suspend     ! Disable the VLAN
\`\`\`

**3. Prune from Trunk**:
\`\`\`
switchport trunk allowed vlan 10,20,30
! VLAN 999 (native) not in allowed list
\`\`\`

**4. Force Tagging** (some switches):
\`\`\`
vlan dot1q tag native
! Tags all traffic including native VLAN
\`\`\`

**5. Verify Configuration**:
\`\`\`
show interfaces trunk | include Native
show spanning-tree vlan 999
\`\`\``,
      },
    ],
    keyPoints: [
      'Native VLAN traffic is untagged on trunk links',
      'Default native VLAN 1 should be changed for security',
      'VLAN hopping attacks exploit native VLAN to jump between VLANs',
      'Use unused VLAN ID as native VLAN and prune it from trunks',
      'Always verify native VLAN matches on both ends of a trunk',
    ],
    realWorldExample: 'A penetration tester discovers the native VLAN is still set to the default VLAN 1. They craft double-tagged packets from a compromised host in VLAN 1, allowing them to inject traffic into the server VLAN. The network team changes native VLAN to 999, suspends it, and prunes it from all trunks, eliminating the attack vector.',
  },

  'dtp': {
    title: 'DTP - Dynamic Trunking Protocol',
    intro: 'DTP (Dynamic Trunking Protocol) is a Cisco proprietary protocol that negotiates trunk formation between two connected switch ports. While convenient, DTP can be exploited for attacks and should be disabled in secure environments.',
    sections: [
      {
        heading: 'DTP Overview',
        body: `**Purpose**: Dynamically negotiate whether a link should be a trunk or access port.

**Protocol Details**:
- Cisco proprietary (not IEEE standard)
- Uses multicast destination MAC: 01-00-0C-CC-CC-CC
- Sends DTP frames every 30 seconds (default)
- Negotiates 802.1Q or ISL encapsulation

**DTP Frame Contents**:
- Domain name (VTP domain)
- Trunk mode the port is configured for
- Administators want to trunk or not`,
      },
      {
        heading: 'DTP Modes',
        body: `| Mode | DTP Frames Sent | Behavior |
|------|-----------------|----------|
| \`trunk\` | Yes | Unconditionally becomes trunk, sends DTP |
| \`dynamic desirable\` | Yes | Actively tries to form trunk |
| \`dynamic auto\` | Yes (passive) | Waits for neighbor to initiate trunk |
| \`access\` | No | Never becomes trunk, ignores DTP |
| \`nonegotiate\` | No | Trunking status fixed, no DTP sent |

**Trunk Formation Matrix**:
| Side A \\ Side B | trunk | dynamic desirable | dynamic auto | access |
|------------------|-------|-------------------|--------------|--------|
| trunk | Trunk | Trunk | Trunk | Access |
| dynamic desirable | Trunk | Trunk | Trunk | Access |
| dynamic auto | Trunk | Trunk | No Trunk | Access |
| access | Access | Access | Access | Access |`,
      },
      {
        heading: 'DTP Security Risk',
        body: `**VLAN Hopping via DTP**:
1. Attacker connects to switch port configured as \`dynamic auto\` or \`dynamic desirable\`
2. Attacker device sends DTP frames claiming to be a switch
3. Switch port negotiates into trunk mode
4. Attacker now has access to all VLANs on trunk

**Mitigation**:
- Disable DTP on all user-facing ports: \`switchport mode access\`
- Use \`switchport nonegotiate\` on manually configured trunks
- Disable DTP globally: \`no dtp\` (some IOS versions)`,
      },
      {
        heading: 'Configuration',
        body: `**Disable DTP on Access Port**:
\`\`\`
interface GigabitEthernet0/1
 switchport mode access
 switchport access vlan 10
! DTP automatically disabled in access mode
\`\`\`

**Disable DTP on Trunk Port**:
\`\`\`
interface GigabitEthernet0/24
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport nonegotiate    ! Disable DTP
 switchport trunk allowed vlan 10,20,30
\`\`\`

**Verify DTP Status**:
\`\`\`
show dtp interface gigabitethernet 0/24
show interfaces gigabitethernet 0/24 switchport | include Negotiation
\`\`\``,
      },
    ],
    keyPoints: [
      'DTP is Cisco proprietary protocol for trunk negotiation',
      'Dynamic auto + dynamic desirable = trunk forms',
      'DTP can be exploited for VLAN hopping attacks',
      'Disable DTP with switchport mode access (user ports) or switchport nonegotiate (trunks)',
      'Best practice: Manually configure trunk mode and disable DTP',
    ],
    realWorldExample: 'A contractor connects a rogue switch to an available wall port. The port is in dynamic auto mode. The rogue switch sends DTP frames, and the legitimate switch port becomes a trunk. The contractor now has access to all corporate VLANs. After remediation, all access ports are configured with switchport mode access, and trunks with switchport nonegotiate.',
  },

  'voice-vlan': {
    title: 'Voice VLAN Configuration',
    intro: 'Voice VLANs provide quality of service and security separation for VoIP traffic. Configuring voice VLANs allows a single switch port to support both an IP phone and a connected PC.',
    sections: [
      {
        heading: 'Voice VLAN Architecture',
        body: `**Typical Deployment**:
\`\`\`
[Switch] ---- [IP Phone] ---- [PC]
\`\`\`

- IP phone connects directly to switch port
- PC connects to IP phone\'s data port
- Phone tags voice traffic with Voice VLAN
- PC sends untagged data traffic
- Switch port configured for BOTH VLANs

**Port Configuration**:
\`\`\`
interface GigabitEthernet0/1
 switchport mode access
 switchport access vlan 10        ! Data VLAN
 switchport voice vlan 110        ! Voice VLAN
\`\`\`

**Traffic Flow**:
- Phone tags its own packets with VLAN 110
- PC traffic is untagged (assigned to VLAN 10)
- Switch accepts both tagged (voice) and untagged (data)`,
      },
      {
        heading: 'QoS for Voice',
        body: `**Why QoS matters for Voice**:
- Voice is extremely delay-sensitive (150ms one-way max recommended)
- Jitter (variation in delay) causes choppy audio
- Packet loss above 1% degrades call quality
- Voice packets must have priority over data

**Layer 2 QoS (802.1Q PCP field)**:
\`\`\`
PCP Value | Traffic Type
----------|-------------
    0     | Best Effort (default data)
    1     | Background
    2     | Spare
    3     | Best Effort (Alternate)
    4     | Controlled Load
    5     | Voice (Expedited Forwarding)
    6     | Network Control
    7     | Internetwork Control
\`\`\`

**Auto-QoS Configuration**:
\`\`\`
interface GigabitEthernet0/1
 switchport access vlan 10
 switchport voice vlan 110
 auto qos voip cisco-phone     ! Enable AutoQoS
 spanning-tree portfast
\`\`\``,
      },
      {
        heading: 'CDP/LLDP-MED for Phones',
        body: `**CDP (Cisco Discovery Protocol)**:
- Cisco phones use CDP to discover voice VLAN
- Switch sends CDP packet with Voice VLAN ID
- Phone auto-configures itself

**LLDP-MED (Media Endpoint Discovery)**:
- IEEE standard, vendor-neutral
- Used by non-Cisco phones (Avaya, Polycom, etc.)

**Configuration**:
\`\`\`
! Enable CDP (required for Cisco phones)
cdp run
interface GigabitEthernet0/1
 cdp enable

! Enable LLDP-MED for non-Cisco phones
lldp run
lldp med-tlv-select network-policy
\`\`\``,
      },
    ],
    cliExamples: [
      {
        title: 'Complete Voice VLAN Configuration',
        commands: [
          '! Create VLANs',
          'vlan 10',
          ' name DATA',
          'vlan 110',
          ' name VOICE',
          '',
          '! Configure voice port',
          'interface GigabitEthernet0/1',
          ' description *** IP Phone + PC ***',
          ' switchport mode access',
          ' switchport access vlan 10',
          ' switchport voice vlan 110',
          ' auto qos voip cisco-phone',
          ' spanning-tree portfast',
          '',
          '! Verify',
          'show interfaces gigabitethernet 0/1 switchport',
          'show vlan brief | include Gi0/1',
        ],
      },
    ],
    keyPoints: [
      'Voice VLAN separates VoIP traffic for QoS and security',
      'Switch port carries both data VLAN (untagged) and voice VLAN (tagged)',
      'PCP value 5 is used for voice traffic priority',
      'Auto-QoS simplifies QoS configuration for voice',
      'CDP/LLDP-MED informs phones of voice VLAN configuration',
    ],
    realWorldExample: 'A call center has 200 agents, each with an IP phone and PC. Voice VLAN 110 prioritizes call traffic with QoS PCP 5. Data VLAN 10 handles PC traffic. This separation ensures crystal-clear calls even when agents download large files.',
  },

  'router-on-stick': {
    title: 'Router-on-a-Stick Inter-VLAN Routing',
    intro: 'Router-on-a-Stick (ROAS) is a method for enabling communication between VLANs using a single router interface. The router interface is configured with subinterfaces, each subinterface handling one VLAN.',
    sections: [
      {
        heading: 'Architecture',
        body: `**Physical Setup**:
\`\`\`
[Switch] ===Trunk=== [Router]
   |                    |
   |--- VLAN 10         |--- G0/0.10 (192.168.10.1)
   |--- VLAN 20         |--- G0/0.20 (192.168.20.1)
   |--- VLAN 30         |--- G0/0.30 (192.168.30.1)
\`\`\`

**Key Concepts**:
- Single physical link between switch and router
- Trunk carries all VLAN traffic
- Router has ONE physical interface, MULTIPLE subinterfaces
- Each subinterface = Default gateway for one VLAN

**When to Use**:
- Small networks with limited router interfaces
- Budget constraints (fewer interfaces needed)
- Branch offices`,
      },
      {
        heading: 'Subinterface Configuration',
        body: `**Subinterface Naming**: \`G0/0.VLANID\` (convention, not required)

**Configuration Steps**:
1. Create subinterface with VLAN ID
2. Configure 802.1Q encapsulation
3. Assign IP address (becomes default gateway)

\`\`\`
! Physical interface - no IP, just trunk
interface GigabitEthernet0/0
 no ip address
 no shutdown

! Subinterface for VLAN 10
interface GigabitEthernet0/0.10
 encapsulation dot1q 10
 ip address 192.168.10.1 255.255.255.0

! Subinterface for VLAN 20
interface GigabitEthernet0/0.20
 encapsulation dot1q 20
 ip address 192.168.20.1 255.255.255.0

! Subinterface for VLAN 30
interface GigabitEthernet0/0.30
 encapsulation dot1q 30
 ip address 192.168.30.1 255.255.255.0
\`\`\`

**Native VLAN Subinterface** (if needed):
\`\`\`
interface GigabitEthernet0/0.99
 encapsulation dot1q 99 native   ! Note: native keyword
 ip address 192.168.99.1 255.255.255.0
\`\`\``,
      },
      {
        heading: 'Switch Configuration',
        body: `**Switch side must configure trunk**:
\`\`\`
interface GigabitEthernet0/24
 description *** Trunk to Router ***
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30
\`\`\`

**Important Notes**:
- Native VLAN must match on both router and switch
- VLANs must exist on switch before traffic can pass
- Router does NOT need VLANs configured like switch`,
      },
    ],
    cliExamples: [
      {
        title: 'Complete Router-on-a-Stick Configuration',
        commands: [
          '!--- SWITCH CONFIGURATION ---',
          'vlan 10',
          ' name SALES',
          'vlan 20',
          ' name IT',
          '',
          'interface GigabitEthernet0/1',
          ' switchport mode access',
          ' switchport access vlan 10',
          '',
          'interface GigabitEthernet0/2',
          ' switchport mode access',
          ' switchport access vlan 20',
          '',
          'interface GigabitEthernet0/24',
          ' switchport trunk encapsulation dot1q',
          ' switchport mode trunk',
          ' switchport trunk allowed vlan 10,20',
          '',
          '!--- ROUTER CONFIGURATION ---',
          'interface GigabitEthernet0/0',
          ' no ip address',
          ' no shutdown',
          '',
          'interface GigabitEthernet0/0.10',
          ' encapsulation dot1q 10',
          ' ip address 192.168.10.1 255.255.255.0',
          '',
          'interface GigabitEthernet0/0.20',
          ' encapsulation dot1q 20',
          ' ip address 192.168.20.1 255.255.255.0',
          '',
          '! Verify',
          'show ip route',
          'show ip interface brief',
        ],
      },
    ],
    keyPoints: [
      'ROAS uses one physical router interface with multiple subinterfaces',
      'Each subinterface has: encapsulation dot1q VLAN_ID + IP address',
      'Subinterface IP is the default gateway for that VLAN',
      'Switch-to-router link must be a trunk carrying all VLANs',
      'Limited scalability: single link is a bottleneck and single point of failure',
    ],
    realWorldExample: 'A small office has 3 departments with 20 users each. A single router with one GigabitEthernet interface is used. ROAS provides inter-VLAN routing between Sales (VLAN 10), Engineering (VLAN 20), and Finance (VLAN 30). Total cost: one router, one switch, no extra interfaces needed.',
  },

  'l3-switch': {
    title: 'Layer 3 Switch Inter-VLAN Routing',
    intro: 'Layer 3 switches combine switching and routing capabilities, enabling high-performance inter-VLAN routing without a separate router. SVIs (Switch Virtual Interfaces) serve as default gateways for each VLAN.',
    sections: [
      {
        heading: 'L3 Switch vs Router-on-a-Stick',
        body: `**Router-on-a-Stick Limitations**:
- Single physical link = bottleneck
- All inter-VLAN traffic traverses one interface
- Bandwidth limited to interface speed (1Gbps)
- Router is single point of failure

**Layer 3 Switch Advantages**:
- Routing happens in hardware (ASICs), not software
- Much faster than software-based routing
- No need for external router
- Can route between VLANs internally
- SVI bandwidth = switch fabric speed (multiple Gbps)

**Use Cases**:
- Enterprise campus networks
- Data center core/distribution
- Anywhere high-speed inter-VLAN routing is needed`,
      },
      {
        heading: 'SVI Configuration',
        body: `**SVI (Switch Virtual Interface)**: Virtual Layer 3 interface representing a VLAN.

**Configuration Steps**:
1. Enable IP routing globally
2. Create VLANs
3. Create SVI for each VLAN
4. Assign IP address to each SVI

\`\`\`
! Enable routing on Layer 3 switch
ip routing

! Create VLANs
vlan 10
 name SALES
vlan 20
 name IT

! Create SVIs (default gateways)
interface Vlan10
 ip address 192.168.10.1 255.255.255.0
 no shutdown

interface Vlan20
 ip address 192.168.20.1 255.255.255.0
 no shutdown

! Access ports
interface GigabitEthernet0/1
 switchport mode access
 switchport access vlan 10
\`\`\``,
      },
      {
        heading: 'Routed Ports and Port-Channel',
        body: `**Routed Port**: Physical interface that routes rather than switches.

**Convert Switch Port to Routed**:
\`\`\`
interface GigabitEthernet0/24
 no switchport              ! Make it a routed port
 ip address 10.0.0.1 255.255.255.252
\`\`\`

**Routed Port-Channel (L3 EtherChannel)**:
\`\`\`
interface Port-channel1
 no switchport
 ip address 10.0.0.1 255.255.255.252

interface range GigabitEthernet0/23-24
 no switchport
 channel-group 1 mode active
\`\`\`

**Use Case**: Connect distribution layer L3 switch to core router via high-speed routed link.`,
      },
    ],
    cliExamples: [
      {
        title: 'Layer 3 Switch Routing Configuration',
        commands: [
          '! Enable routing globally',
          'ip routing',
          '',
          '! Create VLANs',
          'vlan 10',
          ' name SALES',
          'vlan 20',
          ' name IT',
          '',
          '! Configure SVIs (default gateways)',
          'interface Vlan10',
          ' description *** Sales Gateway ***',
          ' ip address 192.168.10.1 255.255.255.0',
          ' no shutdown',
          '',
          'interface Vlan20',
          ' description *** IT Gateway ***',
          ' ip address 192.168.20.1 255.255.255.0',
          ' no shutdown',
          '',
          '! Configure access ports',
          'interface range GigabitEthernet0/1-10',
          ' switchport mode access',
          ' switchport access vlan 10',
          '',
          '! Configure routed uplink to core',
          'interface GigabitEthernet0/48',
          ' no switchport',
          ' ip address 10.0.0.1 255.255.255.252',
          '',
          '! Static default route to core',
          'ip route 0.0.0.0 0.0.0.0 10.0.0.2',
          '',
          '! Verify routing',
          'show ip route',
          'show ip interface brief | include Vlan',
        ],
      },
    ],
    keyPoints: [
      'L3 switches route in hardware (ASICs), much faster than software routing',
      'SVI (interface Vlan X) is the default gateway for each VLAN',
      'Must enable ip routing globally on L3 switch',
      'no switchport converts a port from switching to routing mode',
      'Prefer L3 switching over ROAS for enterprise networks',
    ],
    realWorldExample: 'A university building has 500 users across 10 VLANs. A Layer 3 switch at the distribution layer routes between VLANs at hardware speed. Each VLAN has an SVI as its gateway. Inter-VLAN traffic never leaves the building, keeping latency low and bandwidth high.',
  },

  // ==================== MODULE 06: Spanning Tree Protocol ====================
  'stp-why': {
    title: 'Why STP? Preventing Layer 2 Loops',
    intro: 'Spanning Tree Protocol (STP) is critical for preventing broadcast storms and bridge loops in networks with redundant paths. Without STP, a single broadcast frame could loop forever, crashing the network.',
    sections: [
      {
        heading: 'The Problem: Layer 2 Loops',
        body: `**Redundant Topology** (without STP):
\`\`\`
    [Switch A]
    /        \\
[Switch B]-- [Switch C]
\`\`\`

Redundant links provide fault tolerance BUT create a loop!

**What happens without STP**:

**1. Broadcast Storm**:
- Host sends broadcast (ARP request)
- Switch A floods to B and C
- Switch B floods to C, C floods to B
- Frame loops endlessly, multiplied exponentially
- Each switch copies frame to all ports
- CPU spikes to 100%, network crashes

**2. MAC Table Instability**:
- Frame arrives on different ports
- Switch constantly updates MAC table
- MAC address flaps between ports
- Forwarding becomes unpredictable

**3. Duplicate Frames**:
- Unicast frames loop back to sender
- Receiver gets multiple copies
- Applications receive duplicate data`,
      },
      {
        heading: 'The Solution: STP',
        body: `**Spanning Tree Protocol (STP)**: IEEE 802.1D

**Goal**: Create a loop-free logical topology from any physical topology.

**How STP Works**:
1. Elect a **Root Bridge** (central reference point)
2. Calculate shortest path to Root Bridge from each switch
3. **Block** ports that would create loops
4. Only **forward** on ports in the shortest path

**Result**:
- Active topology is a tree (no loops)
- All switches can reach each other
- If a link fails, blocked ports can transition to forwarding

**Key Concept**: STP logically blocks ports, not physically disconnects them.

**STP Standards**:
- **802.1D**: Original STP (slow convergence, 30-50 seconds)
- **802.1w**: RSTP — Rapid STP (sub-second convergence)
- **802.1s**: MST — Multiple Spanning Tree (multiple instances)
- **Cisco PVST+**: Per-VLAN STP (separate STP per VLAN)`,
      },
      {
        heading: 'BPDU: Bridge Protocol Data Unit',
        body: `**BPDU**: Frames exchanged between switches to build spanning tree.

**BPDU Types**:
- **Configuration BPDU**: Sent by Root Bridge, relayed by others
- **TCN BPDU**: Topology Change Notification, sent when topology changes

**BPDU Fields**:
\`\`\`
| Field | Purpose |
|-------|---------|
| Root Bridge ID | Bridge ID of root (lowest wins) |
| Root Path Cost | Total cost to reach root |
| Bridge ID | Sending switch's ID |
| Port ID | Port sending BPDU |
| Hello Time | Interval between BPDUs (default 2s) |
| Max Age | BPDU valid for 20 seconds |
| Forward Delay | Time in listening/learning (15s) |
\`\`\`

**Multicast Destination**: 01:80:C2:00:00:00 (all bridges)

**BPDU Flow**:
- Root Bridge sends Configuration BPDUs every 2 seconds
- Other switches relay, updating path cost
- Each switch builds its view of the topology`,
      },
    ],
    keyPoints: [
      'Layer 2 loops cause broadcast storms, MAC instability, and duplicate frames',
      'STP creates a loop-free logical topology by blocking certain ports',
      'Root Bridge is the central reference; all paths calculated to it',
      'BPDUs carry STP information between switches every 2 seconds',
      'Blocked ports become forwarding if active path fails (failover)',
    ],
    realWorldExample: 'A network admin connects a new switch with two uplinks to the core without STP. The network crashes in seconds from a broadcast storm. With STP enabled (default on Cisco), one uplink is blocked, preventing the loop while providing redundancy.',
  },

  'stp-operation': {
    title: 'STP (802.1D) Operation',
    intro: 'Original STP (IEEE 802.1D) establishes a loop-free topology through a series of elections and calculations. Understanding its operation is essential for troubleshooting.',
    sections: [
      {
        heading: 'Root Bridge Election',
        body: `**Root Bridge**: The switch with the lowest Bridge ID becomes the Root.

**Bridge ID Structure (8 bytes)**:
\`\`\`
| Priority (2 bytes) | MAC Address (6 bytes) |
\`\`\`

**Election Process**:
1. All switches start as Root Bridge (claim to be root)
2. Exchange BPDUs with Bridge ID
3. Switch with lowest Bridge ID wins
4. Lower priority wins first
5. If priority tie, lower MAC address wins

**Default Priority**: 32768

**Priority Values**: Must be multiples of 4096 (0, 4096, 8192... 61440)

**To make a switch Root**:
\`\`\`
spanning-tree vlan 1 priority 4096  ! Lowest priority wins
! OR
spanning-tree vlan 1 root primary   ! Auto-sets to 24576 or lower
\`\`\``,
      },
      {
        heading: 'Port Cost Calculation',
        body: `**Root Path Cost**: Cumulative cost of all links to reach Root Bridge.

**Path Cost Table (802.1D-1998)**:
\`\`\`
| Speed | Cost |
|-------|------|
| 10 Mbps | 100 |
| 100 Mbps | 19 |
| 1 Gbps | 4 |
| 10 Gbps | 2 |
\`\`\`

**Revised Cost (802.1t)**:
\`\`\`
| Speed | Cost |
|-------|------|
| 100 Mbps | 200000 |
| 1 Gbps | 20000 |
| 10 Gbps | 2000 |
\`\`\`

**Path Calculation**:
1. Root Bridge has cost 0
2. Each hop adds the port cost
3. Lower cost path is preferred

**Override Default Cost**:
\`\`\`
interface GigabitEthernet0/1
 spanning-tree cost 50
\`\`\``,
      },
      {
        heading: 'Port Roles',
        body: `**Root Port**:
- On non-Root switches
- Port with lowest cost to Root Bridge
- Forwarding state
- Only ONE per switch

**Designated Port**:
- On each network segment
- Port that forwards traffic for that segment
- Lowest cost to Root wins
- Forwarding state
- All ports on Root Bridge are Designated

**Non-Designated Port**:
- Neither Root nor Designated
- Blocked state
- Prevents loops

**Alternate Port** (RSTP term):
- Backup path to Root
- Blocked until failover`,
      },
      {
        heading: 'Port States (802.1D)',
        body: `**5 States**:

| State | Forwards Data? | Learns MAC? | Duration |
|-------|---------------|-------------|----------|
| Blocking | No | No | Indefinite (until elected) |
| Listening | No | No | 15 seconds |
| Learning | No | Yes | 15 seconds |
| Forwarding | Yes | Yes | Active |
| Disabled | No | No | Administratively down |

**State Transitions**:
1. **Blocking**: Port starts here; listens for BPDUs
2. **Listening**: Port selected for forwarding; not learning yet
3. **Learning**: MAC learning active; not forwarding
4. **Forwarding**: Normal operation

**Convergence Time**: 30-50 seconds (too slow for modern networks)`,
      },
    ],
    keyPoints: [
      'Lowest Bridge ID (Priority + MAC) wins Root Bridge election',
      'Root Port = lowest cost to Root Bridge (one per non-root switch)',
      'Designated Port = forwarding port for each segment',
      'Non-Designated ports are blocked to prevent loops',
      '802.1D has 5 states, 30-50 second convergence (use RSTP for faster)',
    ],
    realWorldExample: 'A campus has three distribution switches in a triangle. SW1 is Root Bridge (priority 4096). SW2 and SW3 have Root Ports toward SW1. The link between SW2 and SW3 has both ports blocked (non-designated). If SW1 fails, SW2 and SW3 elect new root and blocked port becomes forwarding.',
  },

  'root-bridge': {
    title: 'Root Bridge Election',
    intro: 'The Root Bridge is the central point of the spanning tree. All path calculations are based on distance from the Root. Proper Root Bridge placement is critical for optimal traffic flow.',
    sections: [
      {
        heading: 'Bridge ID Deep Dive',
        body: `**Bridge ID (8 bytes)**:
\`\`\`
| Bridge Priority (2 bytes) | MAC Address (6 bytes) |
|    0-65535               |  xx:xx:xx:xx:xx:xx   |
\`\`\`

**Priority Breakdown**:
\`\`\`
| Reserved (4 bits) | Priority (12 bits) |
|     Always 0      |    0-4096-8192...  |
\`\`\`

Valid priorities: 0, 4096, 8192, 12288... 61440 (multiples of 4096)

**Default**: 32768

**Why the MAC?**:
- If all switches have default priority, the one with lowest MAC wins
- This is essentially random — NOT ideal
- Can result in suboptimal Root Bridge placement`,
      },
      {
        heading: 'Controlling Root Bridge Election',
        body: `**Best Practice**: Manually configure Root Bridge, don\'t leave it to chance.

**Option 1: Set Priority Directly**
\`\`\`
! Primary Root Bridge
spanning-tree vlan 1 priority 4096

! Secondary Root Bridge
spanning-tree vlan 1 priority 8192
\`\`\`

**Option 2: Use Macro Commands**
\`\`\`
! Primary (sets priority to 24576 or lower than current root)
spanning-tree vlan 1 root primary

! Secondary (sets priority to 28672 or 4096 higher than primary)
spanning-tree vlan 1 root secondary
\`\`\`

**Note**: Macro commands adjust priority dynamically based on current root.`,
      },
      {
        heading: 'Traffic Flow Impact',
        body: `**Traffic always flows toward/through Root Bridge**:
- All inter-VLAN traffic passes through Root Bridge
- Root Bridge should be in the NETWORK CENTER (core/distribution)

**Example - Poor Root Placement**:
\`\`\`
[Root=Access Switch]--- [Core] --- [Access 2]
                           |
                        [Access 3]
\`\`\`
Traffic from Access 2 to Access 3 must go through Access Switch!

**Example - Optimal Root Placement**:
\`\`\`
[Access 1]--- [Root=Core] --- [Access 2]
                 |
             [Access 3]
\`\`\`
Traffic between access switches goes through Core (optimal).

**Design Principle**: Put Root Bridge on your most powerful switch at the network center.`,
      },
      {
        heading: 'Per-VLAN Root Bridge',
        body: `**PVST+ / Rapid-PVST+ allows different Root Bridge per VLAN**:

\`\`\`
! VLAN 10: Core1 is root
spanning-tree vlan 10 priority 4096

! VLAN 20: Core2 is root (load sharing)
spanning-tree vlan 20 priority 4096
\`\`\`

**Benefits**:
- Traffic load balancing across root bridges
- Different switches responsible for different VLANs
- Better utilization of redundant links`,
      },
    ],
    cliExamples: [
      {
        title: 'Configure Primary and Secondary Root Bridges',
        commands: [
          '!--- CORE SWITCH 1 (Primary) ---',
          'spanning-tree mode rapid-pvst',
          'spanning-tree vlan 1,10,20 priority 4096',
          '',
          '!--- CORE SWITCH 2 (Secondary) ---',
          'spanning-tree mode rapid-pvst',
          'spanning-tree vlan 1,10,20 priority 8192',
          '',
          '! Verify root bridge status',
          'show spanning-tree vlan 10',
          '',
          '! Look for: "This bridge is the root"',
        ],
      },
    ],
    keyPoints: [
      'Lowest Bridge ID = Priority + MAC address determines Root Bridge',
      'Always manually configure Root Bridge; don\'t rely on election randomness',
      'Place Root Bridge at network center (core/distribution layer)',
      'Configure a secondary root for redundancy',
      'PVST+ allows per-VLAN root bridge for load balancing',
    ],
    realWorldExample: 'A hospital has the access switch in the ER as Root Bridge (random election). All traffic between floors must traverse the ER switch, creating a bottleneck. The admin reconfigures the core switch as Root (priority 4096), optimizing traffic flow.',
  },

  'port-roles': {
    title: 'STP Port Roles',
    intro: 'Understanding STP port roles is essential for predicting traffic flow and troubleshooting. Each switch port in a spanning tree has a specific role that determines its behavior.',
    sections: [
      {
        heading: 'Port Role Definitions',
        body: `**Root Port (RP)**:
- ONE per non-Root switch
- Port with lowest **Root Path Cost** to Root Bridge
- If equal cost, tie-breakers: lowest neighbor Bridge ID, then lowest neighbor Port ID, then lowest local Port ID
- Always in **Forwarding** state

**Designated Port (DP)**:
- ONE per network segment (collision domain)
- Switch with lowest cost to Root becomes Designated for that segment
- All ports on Root Bridge are Designated Ports
- Always in **Forwarding** state

**Alternate Port (AP)** -- RSTP terminology:
- Provides backup path to Root Bridge
- Blocked but can take over if Root Port fails
- In 802.1D, this would be Non-Designated in Blocking state

**Backup Port (BP)** -- RSTP terminology:
- Backup for Designated Port on same segment
- Rarely used in modern networks
- Provides redundancy when multiple ports connect to same segment`,
      },
      {
        heading: 'Tie-Breaking Rules',
        body: `**Root Port Selection** (in order):
1. **Lowest Root Path Cost** (primary factor)
2. **Lowest Sender Bridge ID** (if cost tie)
3. **Lowest Sender Port ID** (if Bridge ID tie)
4. **Lowest Receiver Port ID** (final tiebreaker)

**Example**:
\`\`\`
[Root]---SW1---[SW2]---[SW3]
     \\--------[SW3]------/
\`\`\`
SW3 has two paths to Root:
- Path 1: Via SW2 (cost 19 + 19 = 38)
- Path 2: Direct (cost 19)
Root Port = Path 2 (lowest cost)

If costs were equal, compare sender Bridge ID.`,
      },
      {
        heading: 'Determining Port State',
        body: `**Step-by-Step Analysis**:

1. **Identify Root Bridge** (lowest Bridge ID)
2. **Find Root Port on each switch** (lowest cost to Root)
3. **Find Designated Port on each segment** (lowest cost to Root on that segment)
4. **All other ports are Alternate/Non-Designated** (blocked)

**Example**:
\`\`\`
        [SW1 = Root]
         /         \\
   (cost 4)       (cost 4)
      /             \\
  [SW2]---cost 19---[SW3]
\`\`\`

| Switch | Root Port | Designated Ports | Blocked |
|--------|-----------|------------------|---------|
| SW1 | N/A (Root) | Gi0/1, Gi0/2 | None |
| SW2 | Gi0/1 (cost 4) | Gi0/2 (to SW3) | None |
| SW3 | Gi0/1 (cost 4) | None | Gi0/2 (cost 23 via SW2 > 4 direct) |`,
      },
    ],
    cliExamples: [
      {
        title: 'Identify Port Roles',
        commands: [
          'show spanning-tree',
          '',
          '! Output sample:',
          'VLAN0001',
          '  Spanning tree enabled protocol ieee',
          '  Root ID    Priority    32769',
          '             Address     0011.2222.3333',
          '             This bridge is the root',
          '',
          '  Bridge ID  Priority    32769',
          '             Address     0011.2222.3333',
          '',
          'Interface        Role Sts Cost      Prio.Nbr Type',
          '---------------- ---- --- --------- -------- ----',
          'Gi0/1            Desg FWD 4         128.1    P2p',
          'Gi0/2            Desg FWD 4         128.2    P2p',
          '',
          '! Role: Desg = Designated, Root = Root Port, Altn = Alternate (blocked)',
        ],
      },
    ],
    keyPoints: [
      'Root Port: One per non-root switch, closest to Root, Forwarding',
      'Designated Port: One per segment, Forwarding',
      'Alternate/Non-Designated: Blocked, backup path',
      'Tie-breakers: Cost → Sender Bridge ID → Sender Port ID → Local Port ID',
      'All ports on Root Bridge are Designated (Forwarding)',
    ],
    realWorldExample: 'A network engineer traces why traffic between two hosts takes a suboptimal path. By analyzing port roles with show spanning-tree, they discover the Root Bridge is at the edge. After reconfiguring the core as Root, port roles recalculate and traffic takes the optimal path.',
  },

  'port-states': {
    title: 'STP Port States & Timers',
    intro: 'STP port states determine whether a port forwards traffic. The transition between states is controlled by timers, affecting convergence time. Optimizing timers impacts network stability.',
    sections: [
      {
        heading: 'Five Port States (802.1D)',
        body: `| State | Forwards Frames? | Learns MAC? | BPDU? | Purpose |
|-------|-----------------|-------------|-------|---------|
| **Disabled** | No | No | No | Administratively down or link down |
| **Blocking** | No | No | Receives only | Prevents loops, listens for topology change |
| **Listening** | No | No | Sends/receives | Participating in spanning tree election |
| **Learning** | No | Yes | Sends/receives | Preparing to forward, learning MACs |
| **Forwarding** | Yes | Yes | Sends/receives | Normal operation |

**State Machine**:
\`\`\`
Disabled → Blocking → Listening → Learning → Forwarding
             ↑                       |
             |_______(on failure)____|
\`\`\`

**Port Starting from Blocking**:
- If selected as Root or Designated → Listening (15s) → Learning (15s) → Forwarding
- Total time to Forwarding: 30 seconds (without Fast Link features)

**Port receiving superior BPDU**:
- Immediately transition to Blocking`,
      },
      {
        heading: 'STP Timers',
        body: `**Three Timers**:

| Timer | Default | Purpose |
|-------|---------|---------|
| Hello Time | 2 sec | Interval between BPDUs from Root |
| Max Age | 20 sec | Time to wait before discarding BPDU |
| Forward Delay | 15 sec | Time in Listening and Learning each |

**Timer Calculation**:
- Max Age should be 2x Hello Time + some buffer
- Forward Delay depends on network diameter (7 hops max)

**Convergence Math**:
- Direct failure detection: 0 sec (immediate)
- Indirect failure (wait for BPDU timeout): Max Age = 20 sec
- Transition: Listening (15s) + Learning (15s) = 30 sec
- **Total**: 20 + 30 = 50 seconds in worst case

**Manual Timer Adjust**:
\`\`\`
spanning-tree vlan 1 hello-time 1
spanning-tree vlan 1 max-age 10
spanning-tree vlan 1 forward-time 10
\`\`\`

**Warning**: Be careful modifying timers; can cause instability.`,
      },
      {
        heading: 'Fast Transition Features',
        body: `**PortFast** (Edge Ports):
- Skip Listening and Learning on access ports
- Port goes to Forwarding immediately
- Only use on ports connected to end devices
- **Command**: \`spanning-tree portfast\`

**UplinkFast**:
- Rapid failover of blocked uplink port
- Used on access switches
- Blocked port becomes Forwarding in ~3 seconds
- **Command**: \`spanning-tree uplinkfast\`

**BackboneFast**:
- Faster detection of indirect failures
- Reduces Max Age wait time
- **Command**: \`spanning-tree backbonefast\`

**Note**: These Cisco features are mostly superseded by RSTP (802.1w) which has built-in fast convergence.`,
      },
    ],
    cliExamples: [
      {
        title: 'Configure STP Timers and PortFast',
        commands: [
          '! Adjust STP timers (be conservative)',
          'spanning-tree vlan 1 hello-time 2',
          'spanning-tree vlan 1 max-age 20',
          'spanning-tree vlan 1 forward-time 15',
          '',
          '! Enable PortFast on access port',
          'interface GigabitEthernet0/1',
          ' spanning-tree portfast',
          ' spanning-tree bpduguard enable',
          '',
          '! Enable globally (all access ports)',
          'spanning-tree portfast default',
          '',
          '! Verify',
          'show spanning-tree vlan 1 detail',
        ],
      },
    ],
    keyPoints: [
      '802.1D has 5 states: Disabled, Blocking, Listening, Learning, Forwarding',
      'Only Forwarding state passes user traffic',
      'Default convergence: 30-50 seconds (slow)',
      'PortFast skips Listening/Learning for edge ports (end devices)',
      'RSTP (802.1w) replaces 802.1D with faster convergence',
    ],
    realWorldExample: 'Users complain that after a switch reboots, it takes 50 seconds before the network works. The admin enables PortFast on access ports, reducing the wait to nearly zero for end devices reconnecting after the switch is back up.',
  },

  'rstp': {
    title: 'RSTP (802.1w) - Rapid Spanning Tree',
    intro: 'RSTP (Rapid Spanning Tree Protocol, IEEE 802.1w) improves on classic STP with sub-second convergence. RSTP is backward-compatible with STP and is the recommended spanning tree mode for modern networks.',
    sections: [
      {
        heading: 'RSTP vs STP Comparison',
        body: `**Key Improvements**:

| Feature | STP (802.1D) | RSTP (802.1w) |
|---------|-------------|---------------|
| Convergence | 30-50 seconds | Sub-second |
| Port States | 5 (Blocking, Listening, Learning, Forwarding, Disabled) | 3 (Discarding, Learning, Forwarding) |
| Port Roles | 3 (Root, Designated, Non-Designated) | 5 (Root, Designated, Alternate, Backup, Edge) |
| BPDU Handling | Root sends, others relay | All switches generate BPDUs |
| Topology Change | TCN BPDU process | Immediate flooding |
| Edge Ports | PortFast feature | Built-in Edge port type |

**RSTP States**:
\`\`\`
Blocking + Listening = DISCARDING (in RSTP)
Learning = LEARNING
Forwarding = FORWARDING
\`\`\``,
      },
      {
        heading: 'RSTP Port Roles',
        body: `**Root Port**: Same as STP — lowest cost to Root Bridge

**Designated Port**: Same as STP — forwarding on segment

**Alternate Port**:
- Backup for Root Port
- Discarding state
- Takes over if Root Port fails
- **Fast Convergence**: No waiting, immediate transition

**Backup Port**:
- Backup for Designated Port on shared segment
- Rarely used in modern switched networks

**Edge Port**:
- Connected to end device (no switches downstream)
- Skip synchronization, go straight to Forwarding
- Same concept as PortFast in STP`,
      },
      {
        heading: 'Rapid Convergence Mechanism',
        body: `**1. Proposal/Agreement Process**:
- Switch sends proposal on designated port
- Downstream switch agrees if conditions met
- Rapid transition to Forwarding

**2. Synchronization**:
- Switch receives proposal on Root Port
- Syncs all non-edge Designated ports to Discarding
- Sends agreement back
- Both ports immediately go to Forwarding

**3. No Timer Dependence**:
- Classic STP waits for Forward Delay timer
- RSTP negotiates state transitions actively
- Convergence limited only by propagation delay

**Requirements for RSTP**:
- Point-to-point links (full-duplex)
- Both ends must run RSTP
- Edge ports on end devices

**Configuration**:
\`\`\`
spanning-tree mode rapid-pvst
\`\`\``,
      },
      {
        heading: 'RSTP Edge Ports',
        body: `**Edge Port Configuration**:
\`\`\`
! Enable Rapid-PVST+
spanning-tree mode rapid-pvst

! Configure edge port
interface GigabitEthernet0/1
 spanning-tree portfast
! OR
 spanning-tree link-type point-to-point
\`\`\`

**Edge Port Behavior**:
- Immediately transitions to Forwarding
- Does not send BPDUs
- Does not cause topology change on link up/down
- If BPDU received, converts to non-edge (protection)

**BPDU Guard** (recommended with Edge ports):
\`\`\`
interface GigabitEthernet0/1
 spanning-tree portfast
 spanning-tree bpduguard enable
\`\`\`

If BPDU received (switch connected), port shuts down.`,
      },
    ],
    cliExamples: [
      {
        title: 'Configure Rapid-PVST+',
        commands: [
          '! Enable RSTP',
          'spanning-tree mode rapid-pvst',
          '',
          '! Configure root bridge',
          'spanning-tree vlan 1-4094 priority 4096',
          '',
          '! Edge ports (access)',
          'interface range GigabitEthernet0/1-24',
          ' spanning-tree portfast',
          ' spanning-tree bpduguard enable',
          '',
          '! Trunk (point-to-point)',
          'interface GigabitEthernet0/25',
          ' spanning-tree link-type point-to-point',
          '',
          '! Verify RSTP',
          'show spanning-tree vlan 1',
          '! Look for: "Protocol rstp"',
        ],
      },
    ],
    keyPoints: [
      'RSTP converges in sub-seconds vs 30-50s for STP',
      '3 states: Discarding (blocking/listening), Learning, Forwarding',
      'Alternate/Backup ports enable rapid failover without timer waits',
      'Edge ports = PortFast, immediately Forwarding',
      'Use Rapid-PVST+ for Cisco networks (per-VLAN RSTP)',
    ],
    realWorldExample: 'A VoIP network requires failover within 3 seconds for call preservation. Classic STP\'s 50-second convergence is unacceptable. The admin enables Rapid-PVST+. Now when a link fails, the Alternate port takes over in under 1 second, calls stay up.',
  },

  'pvst': {
    title: 'PVST+ and Rapid-PVST+',
    intro: 'PVST+ (Per-VLAN Spanning Tree Plus) is Cisco\'s implementation of spanning tree that runs a separate instance for each VLAN. Rapid-PVST+ combines PVST+ with RSTP\'s fast convergence.',
    sections: [
      {
        heading: 'PVST+ Overview',
        body: `**Standard STP Problem**:
- IEEE 802.1D has ONE spanning tree for ALL VLANs
- All VLANs share same Root Bridge
- All VLANs have same blocked ports
- No load balancing across redundant links

**PVST+ Solution**:
- Separate spanning tree instance per VLAN
- Each VLAN can have different Root Bridge
- Each VLAN can block different links
- Enables load sharing across redundant paths

**Naming**:
- **PVST+**: Cisco STP per VLAN (802.1D)
- **Rapid-PVST+**: Cisco RSTP per VLAN (802.1w)
- **MST**: Multiple Spanning Tree (IEEE 802.1s)`,
      },
      {
        heading: 'Per-VLAN Load Balancing',
        body: `**Topology**:
\`\`\`
    [Core-1]======= [Core-2]
       ||               ||
    [Access-1]      [Access-2]
\`\`\`

**Without PVST+**: One link between Core-1 and Core-2 is blocked for all VLANs.

**With PVST+ Configuration**:
\`\`\`
! Core-1
spanning-tree vlan 10,20 priority 4096   ! Root for VLAN 10,20
spanning-tree vlan 30,40 priority 8192   ! Secondary for 30,40

! Core-2
spanning-tree vlan 30,40 priority 4096   ! Root for VLAN 30,40
spanning-tree vlan 10,20 priority 8192   ! Secondary for 10,20
\`\`\`

**Result**:
- VLAN 10,20 traffic uses Core-1 as root (primary path through Core-1)
- VLAN 30,40 traffic uses Core-2 as root (primary path through Core-2)
- Both redundant links are active for different VLANs
- 50% bandwidth utilization per link, 100% total utilization`,
      },
      {
        heading: 'Rapid-PVST+ Configuration',
        body: `**Enable Rapid-PVST+**:
\`\`\`
spanning-tree mode rapid-pvst
\`\`\`

**Per-VLAN Root Configuration**:
\`\`\`
! Primary for VLANs 10,20
spanning-tree vlan 10,20 root primary

! Secondary for VLANs 30,40
spanning-tree vlan 30,40 root secondary
\`\`\`

**Per-VLAN Cost** (manual load balancing):
\`\`\`
interface GigabitEthernet0/1
 spanning-tree vlan 10,20 cost 4
 spanning-tree vlan 30,40 cost 100
\`\`\`

**Verification**:
\`\`\`
show spanning-tree vlan 10
show spanning-tree vlan 30
\`\`\``,
      },
    ],
    cliExamples: [
      {
        title: 'Configure Rapid-PVST+ with Load Balancing',
        commands: [
          '!--- SWITCH 1 ---',
          'spanning-tree mode rapid-pvst',
          'spanning-tree vlan 10,20 priority 4096',
          'spanning-tree vlan 30,40 priority 8192',
          '',
          '!--- SWITCH 2 ---',
          'spanning-tree mode rapid-pvst',
          'spanning-tree vlan 10,20 priority 8192',
          'spanning-tree vlan 30,40 priority 4096',
          '',
          '! Verify per-VLAN spanning tree',
          'show spanning-tree vlan 10 root',
          'show spanning-tree vlan 30 root',
        ],
      },
    ],
    keyPoints: [
      'PVST+ runs separate STP instance per VLAN',
      'Each VLAN can have different Root Bridge for load balancing',
      'Rapid-PVST+ combines PVST+ with RSTP fast convergence',
      'spanning-tree mode rapid-pvst is recommended for Cisco networks',
      'Use per-VLAN priority or cost to control traffic paths',
    ],
    realWorldExample: 'An enterprise has two distribution switches with dual links. With Rapid-PVST+, even-numbered VLANs use Switch A as root, odd VLANs use Switch B. Both uplinks carry traffic, doubling effective bandwidth while maintaining redundancy.',
  },

  'mst': {
    title: 'MST - Multiple Spanning Tree',
    intro: 'MST (Multiple Spanning Tree, IEEE 802.1s) maps multiple VLANs to a single spanning tree instance, reducing CPU overhead compared to PVST+ while still enabling load balancing.',
    sections: [
      {
        heading: 'Why MST?',
        body: `**PVST+ Problem**:
- Every VLAN runs its own STP instance
- 1000 VLANs = 1000 STP instances
- High CPU utilization on switches
- Unnecessary for networks where VLANs share same topology

**MST Solution**:
- Group VLANs into **instances**
- Each instance runs ONE spanning tree
- VLANs in same instance share same topology
- Reduces STP instances from 1000 to maybe 2-3

**Example**:
\`\`\`
VLANs 1-100  → Instance 1 (Root: Core-1)
VLANs 101-200 → Instance 2 (Root: Core-2)
VLANs 201-300 → Instance 3 (Root: Core-1)
\`\`\`
3 STP instances instead of 300`,
      },
      {
        heading: 'MST Configuration',
        body: `**MST Region**:
- Switches with identical MST configuration form a region
- Region name, revision number, and VLAN-to-instance mapping must match

**Configuration**:
\`\`\`
! Enter MST configuration mode
spanning-tree mode mst

spanning-tree mst configuration
 name REGION1            ! Region name
 revision 1              ! Revision number (must match across region)

 ! Map VLANs to instances
 instance 1 vlan 1-100
 instance 2 vlan 101-200
 instance 3 vlan 201-300

 ! Verify
 show spanning-tree mst configuration
\`\`\`

**Configure Instance Roots**:
\`\`\`
spanning-tree mst 1 priority 4096
spanning-tree mst 2 priority 8192
spanning-tree mst 3 priority 4096
\`\`\``,
      },
      {
        heading: 'MST vs PVST+',
        body: `| Feature | PVST+ | MST |
|---------|-------|-----|
| STP Instances | One per VLAN | Configurable groups |
| CPU Usage | High (many instances) | Low (few instances) |
| Load Balancing | Per-VLAN | Per-instance |
| Complexity | Simple config | More complex mapping |
| Interoperability | Cisco only | IEEE standard |
| Typical Use | Small/medium networks | Large networks, service providers |

**When to Use MST**:
- Hundreds or thousands of VLANs
- Service provider networks
- Need STP but want to reduce CPU load
- Multi-vendor environments

**When to Use Rapid-PVST+**:
- Fewer VLANs (< 100)
- Cisco-only environment
- Simpler configuration preferred`,
      },
    ],
    keyPoints: [
      'MST maps multiple VLANs to single STP instance, reducing CPU overhead',
      'MST region requires matching: name, revision, VLAN mapping',
      'CIST (Common Internal Spanning Tree) is instance 0 (default)',
      'Use MST for large networks with many VLANs; Rapid-PVST+ for simpler needs',
      'MST is IEEE standard (802.1s); works with non-Cisco switches',
    ],
    realWorldExample: 'A service provider runs 4000 VLANs across its MPLS network. Running 4000 PVST+ instances would overwhelm CPUs. Using MST with 4 instances, each covering 1000 VLANs, they reduce STP overhead by 99.9% while maintaining load balancing.',
  },

  'stp-security': {
    title: 'STP Security: BPDU Guard, Root Guard, Loop Guard',
    intro: 'STP security features protect against malicious or accidental network disruption. BPDU Guard, Root Guard, and Loop Guard defend against rogue switches and misconfigurations.',
    sections: [
      {
        heading: 'BPDU Guard',
        body: `**Purpose**: Prevent rogue switches on PortFast-enabled ports.

**Attack Scenario**:
- Attacker connects switch to wall port
- Sends superior BPDUs, becomes Root Bridge
- All traffic now flows through attacker\'s switch
- STP topology hijacked (Man-in-the-Middle)

**BPDU Guard Behavior**:
- Enabled on PortFast (edge) ports
- If BPDU received → port goes err-disabled
- Prevents any switch from being connected

**Configuration**:
\`\`\`
! Per-interface
interface GigabitEthernet0/1
 spanning-tree portfast
 spanning-tree bpduguard enable

! Globally (all PortFast ports)
spanning-tree portfast bpduguard default
\`\`\`

**Recovery**:
\`\`\`
! Manual recovery
shutdown
no shutdown

! Auto-recovery with errdisable timeout
errdisable recovery cause bpduguard
errdisable recovery interval 300   ! 5 minutes
\`\`\``,
      },
      {
        heading: 'Root Guard',
        body: `**Purpose**: Prevent a downstream switch from becoming Root Bridge.

**Attack Scenario**:
- Compromised or misconfigured switch sends superior BPDUs
- Becomes Root Bridge unexpectedly
- Traffic rerouted through attacker

**Root Guard Behavior**:
- Enabled on trunk ports leading to less-trusted switches
- If superior BPDU received → port goes root-inconsistent (blocked)
- Port recovers automatically when superior BPDUs stop

**Configuration**:
\`\`\`
interface GigabitEthernet0/24
 spanning-tree guard root
\`\`\`

**Verification**:
\`\`\`
show spanning-tree inconsistentports
\`\`\`

**Placement**: On ports where you don\'t want the connected switch to become root (typically access-to-distribution links, not core backbone links).`,
      },
      {
        heading: 'Loop Guard',
        body: `**Purpose**: Prevent loops caused by unidirectional links.

**Problem Scenario**:
- Fiber optic link fails in ONE direction (TX broken, RX works)
- Switch stops receiving BPDUs silently
- Port transitions from blocking to forwarding (unidirectional link)
- Loop created, broadcast storm

**Loop Guard Behavior**:
- Monitors for BPDUs on non-designated ports
- If BPDU not received for Max Age (20s) → port goes loop-inconsistent
- Prevents port from going to forwarding

**Configuration**:
\`\`\`
! Per-interface
interface GigabitEthernet0/24
 spanning-tree guard loop

! Globally (all ports)
spanning-tree loopguard default
\`\`\`

**Conflict**: Cannot have both Root Guard and Loop Guard on same port.

**Best Practice**: Enable Loop Guard on all ports in networks running STP.`,
      },
      {
        heading: 'BPDU Filter',
        body: `**Purpose**: Suppress BPDU transmission/reception on edge ports.

**Warning**: Can cause loops if misused!

**BPDU Filter Behavior**:
- On PortFast ports with BPDU Filter:
  - Sends 10 BPDUs at startup, then stops
  - Ignores received BPDUs
- If BPDU received before PortFast established → port becomes normal STP port

**Configuration**:
\`\`\`
! Per-interface
interface GigabitEthernet0/1
 spanning-tree bpdufilter enable

! Globally (only on PortFast ports)
spanning-tree portfast bpdufilter default
\`\`\`

**Caution**: Can create loops if a switch connects to BPDU-filtered port. Use with extreme caution.`,
      },
    ],
    cliExamples: [
      {
        title: 'Complete STP Security Configuration',
        commands: [
          '! BPDU Guard on access ports',
          'interface range GigabitEthernet0/1-24',
          ' spanning-tree portfast',
          ' spanning-tree bpduguard enable',
          '',
          '! Root Guard on access switch uplinks',
          'interface GigabitEthernet0/25',
          ' spanning-tree guard root',
          '',
          '! Loop Guard globally',
          'spanning-tree loopguard default',
          '',
          '! Errdisable recovery',
          'errdisable recovery cause bpduguard',
          'errdisable recovery interval 300',
          '',
          '! Verify',
          'show spanning-tree inconsistentports',
          'show errdisable recovery',
        ],
      },
    ],
    keyPoints: [
      'BPDU Guard: Shutdown ports that receive BPDUs (protects against rogue switches)',
      'Root Guard: Block ports receiving superior BPDUs (prevents unwanted root)',
      'Loop Guard: Prevent unidirectional link loops',
      'Enable BPDU Guard on all PortFast ports',
      'Use Root Guard on trunk ports to less-trusted switches',
    ],
    realWorldExample: 'A contractor connects their own switch to a wall jack for convenience. BPDU Guard detects the BPDU from this switch, err-disables the port, and alerts the NOC. The rogue switch is prevented from becoming root and disrupting the network.',
  },

  // ==================== MODULE 07: EtherChannel ====================
  'etherchannel-basics': {
    title: 'EtherChannel Fundamentals',
    intro: 'EtherChannel (Link Aggregation) combines multiple physical links into one logical link, increasing bandwidth and providing redundancy. It eliminates STP blocked ports and improves link utilization.',
    sections: [
      {
        heading: 'Why EtherChannel?',
        body: `**Problem: STP Blocking**:
\`\`\`
[Switch A] ==== Link 1 ==== [Switch B]
         ==== Link 2 ====
\`\`\`
STP blocks one link → Only using 50% of available bandwidth.

**EtherChannel Solution**:
- Combine links into ONE logical bundle
- STP sees single link, no blocking
- All links active and forwarding
- Load balancing across links
- Automatic failover if one link fails

**Benefits**:
- Increased bandwidth (aggregated)
- Redundancy (one link fails, others carry on)
- STP friendly (single logical link)
- No IP address waste (single IP for multiple links)
- Load distribution across physical links`,
      },
      {
        heading: 'EtherChannel Requirements',
        body: `**All physical links in the bundle MUST match**:

| Parameter | Must Match |
|-----------|------------|
| Speed | All same speed (all 1Gbps or all 10Gbps) |
| Duplex | All same duplex (all full-duplex) |
| VLAN | Same Native VLAN, same allowed VLANs |
| Trunk mode | All access or all trunk |
| STP settings | Same cost, priority |
| Flow control | Same settings |

**Number of Links**:
- Minimum: 2 links
- Maximum: 8 active links per channel
- Some platforms: 16 links (8 active + 8 standby in MLAG)

**Port-Channel Interface**:
- Logical interface representing the bundle
- Configured once, applies to all member links
- Numbered: Port-channel1, Port-channel2, etc.`,
      },
      {
        heading: 'EtherChannel Protocols',
        body: `**Three Methods**:

| Protocol | Type | Description |
|----------|------|-------------|
| **LACP** | IEEE 802.3ad | Open standard, preferred |
| **PAgP** | Cisco proprietary | Legacy, being phased out |
| **Static** | No protocol | Manual configuration |

**LACP (Link Aggregation Control Protocol)**:
- Industry standard
- Dynamically negotiates bundle formation
- Active/Passive modes
- Most widely supported

**PAgP (Port Aggregation Protocol)**:
- Cisco proprietary
- Desirable/Auto modes
- Only works between Cisco devices

**Static (On mode)**:
- No negotiation protocol
- Both ends must be configured "on"
- Use when connecting to non-LACP/PAgP devices`,
      },
    ],
    keyPoints: [
      'EtherChannel bundles 2-8 physical links into one logical link',
      'Eliminates STP blocking, increases bandwidth, provides redundancy',
      'All links in bundle must match: speed, duplex, VLAN, trunking',
      'LACP is IEEE standard (preferred), PAgP is Cisco proprietary',
      'Configure on Port-channel interface, not individual physical ports',
    ],
    realWorldExample: 'A server farm has 4 Gigabit links to the distribution switch. Without EtherChannel, STP blocks 3 links, leaving only 1Gbps usable. With LACP EtherChannel, all 4 links are active, providing 4Gbps bandwidth and instant failover if any link fails.',
  },

  'lacp': {
    title: 'LACP Configuration (802.3ad)',
    intro: 'LACP (Link Aggregation Control Protocol) is the IEEE standard for dynamic EtherChannel negotiation. It automatically detects and configures link bundles between LACP-capable devices.',
    sections: [
      {
        heading: 'LACP Modes',
        body: `| Mode | Behavior | Sends LACP? |
|------|----------|-------------|
| **Active** | Actively tries to form bundle | Yes |
| **Passive** | Responds to LACP, doesn\'t initiate | Only if received |

**Valid Combinations**:
- Active + Active = Bundle forms
- Active + Passive = Bundle forms
- Passive + Passive = NO bundle (neither initiates)`,
      },
      {
        heading: 'LACP Configuration',
        body: `**Step-by-Step**:

**1. Configure Port-Channel interface**:
\`\`\`
interface Port-channel1
 description *** LACP Bundle to Switch-B ***
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30
\`\`\`

**2. Assign physical interfaces to group**:
\`\`\`
interface range GigabitEthernet0/1-2
 channel-group 1 mode active
\`\`\`

**Full Configuration**:
\`\`\`
! Port-channel logical interface
interface Port-channel1
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30

! Member ports
interface range GigabitEthernet0/1-2
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30
 channel-group 1 mode active   ! LACP active

! Verify
show etherchannel summary
show lacp neighbor
\`\`\``,
      },
      {
        heading: 'LACP Load Balancing',
        body: `**Hash Algorithm**: Determines which link in the bundle carries each flow.

**Configurable Methods**:
\`\`\`
src-mac        : Source MAC address
dst-mac        : Destination MAC address
src-dst-mac    : Source and destination MAC (default for L2)
src-ip         : Source IP address
dst-ip         : Destination IP address
src-dst-ip     : Source and destination IP (default for L3)
src-port       : Source TCP/UDP port
dst-port       : Destination TCP/UDP port
src-dst-port   : Source and destination port
\`\`\`

**Configuration**:
\`\`\`
port-channel load-balance src-dst-ip
\`\`\`

**Example Flow Distribution**:
- Flow: 192.168.1.10 → 10.0.0.5 → Hash → Link 2
- Flow: 192.168.1.20 → 10.0.0.5 → Different hash → Link 3
- Each flow stays on same link (no packet reordering)
- Multiple flows distributed across bundle`,
      },
    ],
    cliExamples: [
      {
        title: 'Complete LACP EtherChannel',
        commands: [
          '! Create port-channel interface first',
          'interface Port-channel1',
          ' description *** LACP to Core ***',
          ' switchport mode trunk',
          ' switchport trunk allowed vlan 10,20,30',
          '',
          '! Assign member ports',
          'interface range GigabitEthernet0/1-4',
          ' description *** Member of Po1 ***',
          ' switchport mode trunk',
          ' switchport trunk allowed vlan 10,20,30',
          ' channel-group 1 mode active',
          '',
          '! Configure load balancing',
          'port-channel load-balance src-dst-ip',
          '',
          '! Verify',
          'show etherchannel summary',
          'show lacp neighbor',
          'show etherchannel load-balance',
        ],
      },
    ],
    keyPoints: [
      'LACP Active mode initiates negotiation; Passive responds',
      'Configure settings on Port-channel interface, not member ports',
      'Member ports must match VLAN, trunk, speed before joining',
      'Load balancing uses hash of addresses/ports to distribute flows',
      'Use src-dst-ip for Layer 3 switches, src-dst-mac for Layer 2',
    ],
    realWorldExample: 'Two data center switches connect via 4 x 10G links. LACP Active on both sides creates a 40G logical link. One fiber is cut by construction; traffic continues on 3 remaining links automatically with no service interruption.',
  },

  'pagp': {
    title: 'PAgP Configuration (Cisco Proprietary)',
    intro: 'PAgP (Port Aggregation Protocol) is Cisco\'s legacy proprietary protocol for EtherChannel. While still supported, LACP is preferred for new deployments.',
    sections: [
      {
        heading: 'PAgP Modes',
        body: `| Mode | Behavior | Sends PAgP? |
|------|----------|-------------|
| **Desirable** | Actively tries to form bundle | Yes |
| **Auto** | Responds to PAgP, doesn\'t initiate | Only if received |

**Valid Combinations**:
- Desirable + Desirable = Bundle forms
- Desirable + Auto = Bundle forms
- Auto + Auto = NO bundle (neither initiates)`,
      },
      {
        heading: 'PAgP Configuration',
        body: `**Configuration**:
\`\`\`
! Port-channel
interface Port-channel1
 switchport mode trunk
 switchport trunk allowed vlan 10,20

! Member ports
interface range GigabitEthernet0/1-2
 switchport mode trunk
 switchport trunk allowed vlan 10,20
 channel-group 1 mode desirable

! Verify
show pagp neighbor
show etherchannel summary
\`\`\`

**Note**: PAgP is being deprecated. Use LACP for new deployments.

**PAgP vs LACP**:

| Feature | PAgP | LACP |
|---------|------|------|
| Standard | Cisco proprietary | IEEE 802.3ad |
| Interoperability | Cisco only | Multi-vendor |
| Modes | Desirable/Auto | Active/Passive |
| Status | Legacy | Recommended |`,
      },
    ],
    keyPoints: [
      'PAgP is Cisco proprietary; LACP is standard (use LACP for new)',
      'Desirable mode initiates; Auto responds',
      'Auto + Auto = no bundle',
      'Configuration same structure as LACP, different mode keywords',
    ],
    realWorldExample: 'A legacy network has older Cisco switches that only support PAgP. Newer switches use LACP. The network team creates static EtherChannel for interoperability until switches can be upgraded.',
  },

  'static-ec': {
    title: 'Static EtherChannel Configuration',
    intro: 'Static EtherChannel (also called "on" mode) manually configures the bundle without any negotiation protocol. Use when connecting to devices that don\'t support LACP or PAgP.',
    sections: [
      {
        heading: 'When to Use Static',
        body: `**Use Cases**:
- Non-Cisco switches without LACP support
- Servers with NIC teaming (no LACP)
- Older equipment
- Packet sniffers/monitoring devices

**Risks**:
- No negotiation: if one end misconfigured, loop may occur
- Both ends MUST be configured identically
- No detection of mismatch
- If bundle fails, STP may not converge correctly

**Modes**:
- \`channel-group 1 mode on\`
- No protocol negotiation`,
      },
      {
        heading: 'Configuration',
        body: `**Both ends must use "on" mode**:
\`\`\`
! Side A
interface Port-channel1
 switchport mode trunk

interface range GigabitEthernet0/1-2
 switchport mode trunk
 channel-group 1 mode on     ! No protocol

! Side B (must match)
interface Port-channel1
 switchport mode trunk

interface range GigabitEthernet0/1-2
 switchport mode trunk
 channel-group 1 mode on
\`\`\`

**Verification**:
\`\`\`
show etherchannel summary
! Look for "Po1" with "(Su)" = in use
\`\`\``,
      },
    ],
    keyPoints: [
      'Static mode = "on" = no negotiation protocol',
      'Use when LACP/PAgP not supported on remote device',
      'Higher risk: mismatched configuration may cause loops',
      'Both ends MUST use mode on',
    ],
    realWorldExample: 'A load balancer doesn\'t support LACP but has multiple NICs bonded. The admin configures static EtherChannel on both the load balancer and Cisco switch. Link aggregation works but requires careful mismatch prevention.',
  },

  'ec-loadbalancing': {
    title: 'EtherChannel Load Balancing',
    intro: 'EtherChannel load balancing determines how traffic is distributed across physical links in the bundle. Proper configuration ensures optimal bandwidth utilization.',
    sections: [
      {
        heading: 'How Load Balancing Works',
        body: `**Hash-Based Distribution**:
- Each frame/packet contains addresses/ports
- Switch calculates hash from selected fields
- Hash determines which link carries the frame
- Same flow always uses same link (prevents reordering)

**Example with src-dst-ip**:
\`\`\`
Frame: 192.168.1.10 → 10.0.0.100
Hash = f(192.168.1.10, 10.0.0.100) = Link 2

Frame: 192.168.1.20 → 10.0.0.100
Hash = f(192.168.1.20, 10.0.0.100) = Link 3
\`\`\``,
      },
      {
        heading: 'Load Balancing Methods',
        body: `**Layer 2 Methods** (Switching):
\`\`\`
src-mac       : Source MAC
dst-mac       : Destination MAC
src-dst-mac   : Both (default for Layer 2 switches)
\`\`\`

**Layer 3 Methods** (Routing):
\`\`\`
src-ip        : Source IP
dst-ip        : Destination IP
src-dst-ip    : Both (default for Layer 3 switches)
\`\`\`

**Layer 4 Methods** (Applications):
\`\`\`
src-port      : Source TCP/UDP port
dst-port      : Destination TCP/UDP port
src-dst-port  : Both
\`\`\`

**Combined Methods**:
\`\`\`
src-dst-mac-ip : Combination
\`\`\``,
      },
      {
        heading: 'Choosing the Right Method',
        body: `**Scenario: Traffic through Router (MACs change)**:
- src-dst-mac: BAD (MAC changes at router, all traffic may use one link)
- src-dst-ip: GOOD (IPs don\'t change, distribution remains)

**Scenario: Many Hosts, Few Destinations**:
- src-ip: GOOD (distributes by source)
- dst-ip: BAD (all traffic to one destination = one link)

**Scenario: Web Server Farm**:
- src-dst-ip-src-port: GOOD (differentiates by TCP port, better distribution)

**Best Practice**:
- Layer 3 environment: src-dst-ip
- Layer 2 access switch: src-dst-mac
- Web/Database: src-dst-ip-port

**Configuration**:
\`\`\`
port-channel load-balance src-dst-ip
show etherchannel load-balance
\`\`\``,
      },
    ],
    keyPoints: [
      'Hash-based: same flow always same link (no reordering)',
      'src-dst-ip best for Layer 3, src-dst-mac for Layer 2',
      'Choose method that maximizes entropy (variation) in traffic',
      'Global setting on switch (not per port-channel)',
    ],
    realWorldExample: 'A storage array has many IP addresses but one MAC. Using src-dst-mac, all traffic to array goes to one link. Switching to src-dst-ip distributes traffic based on array\'s different IPs, utilizing all links.',
  },

  // ==================== MODULE 08: Routing Fundamentals ====================
  'routing-table': {
    title: 'Routing Table Structure',
    intro: 'The routing table is the router\'s map of the network. Understanding its structure and how routes are selected is essential for network troubleshooting and design.',
    sections: [
      {
        heading: 'Routing Table Components',
        body: `**Each routing table entry contains**:

| Field | Meaning |
|-------|---------|
| Network | Destination network address |
| Mask | Subnet mask (CIDR prefix) |
| Next-Hop | IP address to forward to |
| Interface | Outgoing interface |
| AD | Administrative Distance (trustworthiness) |
| Metric | Protocol-specific cost |

**Show Routing Table**:
\`\`\`
show ip route

Codes: C - connected, S - static, R - RIP, O - OSPF
       D - EIGRP, B - BGP

     10.0.0.0/8 is variably subnetted, 3 subnets
C       10.0.1.0/24 is directly connected, GigabitEthernet0/0
S       10.0.2.0/24 [1/0] via 192.168.1.1
O       10.0.3.0/24 [110/20] via 192.168.1.2, 00:05:23, Gi0/1
\`\`\``,
      },
      {
        heading: 'Route Selection Process',
        body: `**Longest Prefix Match**:
- Router may have multiple routes to same destination
- Router picks the route with the LONGEST prefix (most specific)

**Example**:
\`\`\`
10.0.0.0/8 via 192.168.1.1
10.0.1.0/24 via 192.168.1.2  ← Selected (longer match)
\`\`\`

**Tie-Breaking (when same prefix length)**:
1. Lowest Administrative Distance (AD)
2. Lowest Metric (within same protocol)

**Administrative Distance**:
\`\`\`
Connected    : 0
Static       : 1
EBGP         : 20
EIGRP        : 90
OSPF         : 110
RIP          : 120
IBGP         : 200
\`\`\`

Lower AD = More trusted source`,
      },
      {
        heading: 'Route Sources',
        body: `**Connected Routes**:
- Created when interface is configured with IP
- AD = 0 (most trusted)

**Static Routes**:
- Manually configured
- AD = 1 (or user-specified)
- No metric (just next-hop)

**Dynamic Protocols**:
- Learned from other routers
- AD and metric depend on protocol
- Examples: OSPF (AD 110), EIGRP (AD 90)

**Default Route**:
- 0.0.0.0/0 matches everything
- Used only when no more specific route exists
\`\`\`
ip route 0.0.0.0 0.0.0.0 10.0.0.1
\`\`\``,
      },
    ],
    keyPoints: [
      'Routing table: Network + Mask + Next-Hop + Interface + AD + Metric',
      'Longest prefix match wins (most specific route)',
      'Tie-break: AD first, then metric',
      'Connected routes (AD=0) override all others',
      'Default route (0.0.0.0/0) is last resort',
    ],
    realWorldExample: 'A router has routes to 10.0.0.0/8 via OSPF and 10.0.1.0/24 via static. Traffic to 10.0.1.5 uses the static route (/24 is more specific than /8). Traffic to 10.0.5.5 uses OSPF route.',
  },

  'connected-routes': {
    title: 'Connected Routes',
    intro: 'Connected routes are automatically added to the routing table when an interface is configured with an IP address. They are the most trusted routes (AD=0) and require no configuration beyond interface setup.',
    sections: [
      {
        heading: 'How Connected Routes Work',
        body: `**Automatic Creation**:
\`\`\`
interface GigabitEthernet0/0
 ip address 192.168.1.1 255.255.255.0
 no shutdown
\`\`\`

**Result in routing table**:
\`\`\`
C    192.168.1.0/24 is directly connected, GigabitEthernet0/0
\`\`\`

**What the router knows**:
- The network 192.168.1.0/24 is reachable
- Via interface GigabitEthernet0/0
- No next-hop needed (it\'s local)
- AD = 0 (most trusted)`,
      },
      {
        heading: 'Connected Route Properties',
        body: `**Characteristics**:

| Property | Value |
|----------|-------|
| Administrative Distance | 0 (lowest, most trusted) |
| Metric | None (not applicable) |
| Next-Hop | N/A (directly connected) |
| Interface | The configured interface |

**Cannot Be Modified**:
- You cannot change AD or metric
- You cannot override with same prefix from another source
- Only way to remove: shutdown interface or remove IP

**Show Connected Routes**:
\`\`\`
show ip route connected
show ip route | include C
\`\`\``,
      },
      {
        heading: 'Local Routes',
        body: `**Local Routes** (AD=0, marked as L):
- Represents the IP address of the interface itself
- /32 prefix (host route)

**Example**:
\`\`\`
C    192.168.1.0/24 is directly connected, GigabitEthernet0/0
L    192.168.1.1/32 is directly connected, GigabitEthernet0/0
\`\`\`

**Purpose**:
- Router knows its own IP is local
- Used for ping to local interface
- Helps with routing decisions

**Local routes are always /32, even if interface has non-/32 mask**`,
      },
    ],
    keyPoints: [
      'Connected routes auto-generated when interface has IP and is up',
      'AD = 0: most trusted, cannot be overridden',
      'Local routes (L) are /32 routes for interface IP itself',
      'Only way to remove: shutdown interface or remove IP',
    ],
    realWorldExample: 'A router has Gi0/0 with 192.168.1.1/24. OSPF advertises 192.168.1.0/24 with AD 110. The connected route (AD 0) is always preferred for local forwarding.',
  },

  'static-routes': {
    title: 'Static Routes Configuration',
    intro: 'Static routes are manually configured paths to networks. They are simple, predictable, and use no CPU for route updates, but don\'t adapt to topology changes.',
    sections: [
      {
        heading: 'Static Route Syntax',
        body: `**Syntax**:
\`\`\`
ip route [network] [mask] [next-hop | interface] [AD]
\`\`\`

**Parameters**:
- \`network\`: Destination network address
- \`mask\`: Subnet mask
- \`next-hop\`: IP address of next router
- \`interface\`: Outgoing interface (for point-to-point)
- \`AD\`: Administrative Distance (optional, default 1)

**Examples**:
\`\`\`
! Via next-hop IP
ip route 192.168.2.0 255.255.255.0 10.0.0.2

! Via interface (point-to-point link)
ip route 192.168.3.0 255.255.255.0 Serial0/0

! With custom AD (floating static route)
ip route 192.168.4.0 255.255.255.0 10.0.0.3 250
\`\`\``,
      },
      {
        heading: 'Next-Hop vs Interface',
        body: `**Next-Hop IP (Recommended)**:
\`\`\`
ip route 192.168.2.0 255.255.255.0 10.0.0.2
\`\`\`
- More flexible: works on multi-access networks
- Router must ARP for next-hop
- Works even if interface changes

**Exit Interface**:
\`\`\`
ip route 192.168.2.0 255.255.255.0 GigabitEthernet0/0
\`\`\`
- Only for point-to-point links (serial, tunnels)
- On Ethernet: router assumes destination is directly connected
- May cause issues (proxy ARP dependency)

**Best Practice**: Use next-hop IP on multi-access (Ethernet). Use interface on point-to-point links.

**Combined**:
\`\`\`
ip route 192.168.2.0 255.255.255.0 GigabitEthernet0/0 10.0.0.2
\`\`\``,
      },
      {
        heading: 'Floating Static Routes',
        body: `**Floating Static Route**: Backup route with higher AD.

**Primary**: OSPF (AD 110)
**Backup**: Static with AD 250

\`\`\`
! Primary via OSPF (AD 110)
! No configuration needed - OSPF provides route

! Backup static (only used if OSPF fails)
ip route 192.168.2.0 255.255.255.0 10.0.0.100 250
\`\`\`

**How it works**:
- OSPF route (AD 110) is installed in routing table
- Static route (AD 250) is in config but NOT in routing table
- If OSPF route withdrawn, static becomes active
- Automatic failover!`,
      },
    ],
    cliExamples: [
      {
        title: 'Complete Static Route Configuration',
        commands: [
          '! Basic static routes',
          'ip route 10.1.0.0 255.255.0.0 192.168.1.2',
          'ip route 172.16.0.0 255.255.0.0 192.168.1.3',
          '',
          '! Default route',
          'ip route 0.0.0.0 0.0.0.0 192.168.1.1',
          '',
          '! Floating static (backup)',
          'ip route 10.2.0.0 255.255.0.0 192.168.2.1 250',
          '',
          '! Verify',
          'show ip route static',
          'show ip route 10.1.0.0',
        ],
      },
    ],
    keyPoints: [
      'ip route [network] [mask] [next-hop|interface] [AD]',
      'Use next-hop IP on multi-access (Ethernet) networks',
      'Default AD for static = 1',
      'Floating static: higher AD creates backup route',
      'No auto-failover if next-hop becomes unreachable (use IP SLA)',
    ],
    realWorldExample: 'A branch office has primary WAN link via ISP with static route to HQ. A backup LTE router sits idle. Floating static route with AD 250 via LTE only activates if primary link OSPF routes disappear.',
  },

  'default-routes': {
    title: 'Default Routes Configuration',
    intro: 'A default route (gateway of last resort) matches all destinations and is used when no specific route exists. It is essential for connecting to the Internet.',
    sections: [
      {
        heading: 'Default Route Syntax',
        body: `**Syntax**:
\`\`\`
ip route 0.0.0.0 0.0.0.0 [next-hop | interface]
\`\`\`

**What it means**:
- 0.0.0.0 0.0.0.0 matches ANY destination
- Acts as "catch-all" when no specific route matches
- Also called "Quad Zero route"

**Common Configurations**:
\`\`\`
! Default via ISP gateway
ip route 0.0.0.0 0.0.0.0 203.0.113.1

! Default via interface (PPPoE, serial)
ip route 0.0.0.0 0.0.0.0 Dialer0

! Default with name (documented)
ip route 0.0.0.0 0.0.0.0 203.0.113.1 name ISP_GATEWAY
\`\`\``,
      },
      {
        heading: 'Gateway of Last Resort',
        body: `**Show Default Route**:
\`\`\`
show ip route

Gateway of last resort is 203.0.113.1 to network 0.0.0.0

S*   0.0.0.0/0 [1/0] via 203.0.113.1
\`\`\`

**S*** indicates:
- S = Static route
- * = Default route / Candidate default
- Gateway of last resort is set

**Multiple Default Routes**:
\`\`\`
ip route 0.0.0.0 0.0.0.0 10.0.0.1 10
ip route 0.0.0.0 0.0.0.0 10.0.1.1 20
\`\`\`
Router will use the one with lower AD (10 vs 20).`,
      },
      {
        heading: 'Default Route from DHCP',
        body: `**DHCP-assigned default route**:
\`\`\`
interface GigabitEthernet0/0
 ip address dhcp
\`\`\`

**Result**:
- Router DHCP client gets IP, mask, gateway
- Default route automatically installed
- Marked as DHCP-learned

**Show DHCP route**:
\`\`\`
show ip route dhcp

S*   0.0.0.0/0 [254/0] via 192.168.1.1
\`\`\`

AD 254 indicates DHCP-learned default route.`,
      },
    ],
    cliExamples: [
      {
        title: 'Configure Default Routes',
        commands: [
          '! Primary default via ISP1',
          'ip route 0.0.0.0 0.0.0.0 203.0.113.1 name ISP1',
          '',
          '! Backup default via ISP2 (floating)',
          'ip route 0.0.0.0 0.0.0.0 198.51.100.1 50 name ISP2_BACKUP',
          '',
          '! Verify gateway of last resort',
          'show ip route',
          '',
          '! Verify default route specifics',
          'show ip route 0.0.0.0',
        ],
      },
    ],
    keyPoints: [
      '0.0.0.0 0.0.0.0 matches all destinations',
      'Used when no specific route exists (last resort)',
      'Marked as S* in routing table',
      'Can have multiple defaults with different AD for redundancy',
      'DHCP-assigned default has AD 254',
    ],
    realWorldExample: 'A home router has one default route to ISP. A corporate router has two: primary via ISP1 (AD 1) and backup via ISP2 (AD 10). If ISP1 fails, traffic automatically routes via ISP2.',
  },

  'admin-distance': {
    title: 'Administrative Distance',
    intro: 'Administrative Distance (AD) is a measure of trustworthiness of a route source. Lower AD is more trusted. AD resolves conflicts when multiple protocols provide routes to the same destination.',
    sections: [
      {
        heading: 'AD Values Table',
        body: `| Route Source | Default AD |
|---------------|------------|
| Directly Connected | 0 |
| Static | 1 |
| EIGRP Summary | 5 |
| eBGP | 20 |
| EIGRP (internal) | 90 |
| IGRP | 100 |
| OSPF | 110 |
| IS-IS | 115 |
| RIP | 120 |
| EIGRP (external) | 170 |
| iBGP | 200 |
| Unknown | 255 (never used) |

**Interpretation**:
- AD 0-1: Extremely trusted (connected, static)
- AD 20-90: High trust (BGP, EIGRP)
- AD 110-120: Medium trust (OSPF, RIP)
- AD 170-200: Lower trust (external routes, iBGP)
- AD 255: Never used`,
      },
      {
        heading: 'AD in Route Selection',
        body: `**Scenario**: OSPF and RIP both advertise 10.0.0.0/24

**OSPF route**: AD 110
**RIP route**: AD 120

**Winner**: OSPF (lower AD)

**Routing Table Entry**:
\`\`\`
O    10.0.0.0/24 [110/20] via 192.168.1.2
\`\`\`

**Format**: [AD/Metric] via next-hop

**RIP route is in database but not in routing table**:
\`\`\`
show ip rip database   ! Will show the RIP route exists
\`\`\``,
      },
      {
        heading: 'Modifying AD',
        body: `**Per-Protocol AD Modification**:

**OSPF**:
\`\`\`
router ospf 1
 distance ospf intra-area 100 inter-area 100 external 150
\`\`\`

**EIGRP**:
\`\`\`
router eigrp 100
 distance eigrp 90 170     ! Internal 90, external 170
\`\`\`

**RIP**:
\`\`\`
router rip
 distance 130              ! Change all RIP AD to 130
\`\`\`

**Per-Route Static AD**:
\`\`\`
ip route 10.0.0.0 255.255.255.0 192.168.1.1 50   ! AD = 50
\`\`\``,
      },
    ],
    keyPoints: [
      'AD determines trustworthiness: 0 = most trusted, 255 = never used',
      'Connected = 0, Static = 1, EIGRP = 90, OSPF = 110, RIP = 120',
      'Lower AD wins when multiple sources advertise same network',
      'Can modify AD per-protocol or per-route',
      'Floating static routes use high AD as backup',
    ],
    realWorldExample: 'A network runs both OSPF and EIGRP. OSPF advertises 10.0.0.0/24 with AD 110, EIGRP advertises same with AD 90. EIGRP route is preferred. Changing OSPF AD to 80 would flip the preference.',
  },

  'prefix-match': {
    title: 'Longest Prefix Match',
    intro: 'The longest prefix match algorithm determines which route is used when multiple routes match a destination. The most specific route (longest prefix) always wins.',
    sections: [
      {
        heading: 'How It Works',
        body: `**Principle**: Most specific matching route wins.

**Example Routing Table**:
\`\`\`
O    10.0.0.0/8 [110/20] via 192.168.1.1
O    10.0.1.0/24 [110/30] via 192.168.1.2
S    10.0.1.5/32 [1/0] via 192.168.1.3
\`\`\`

**Destination 10.0.1.5**:
- Matches 10.0.0.0/8: Yes (10 is within 10.x.x.x)
- Matches 10.0.1.0/24: Yes (10.0.1.5 is within 10.0.1.x)
- Matches 10.0.1.5/32: Yes (exact host match)
- **Winner**: 10.0.1.5/32 (longest prefix: /32)

**Destination 10.0.1.10**:
- Matches 10.0.0.0/8: Yes
- Matches 10.0.1.0/24: Yes
- Does NOT match 10.0.1.5/32
- **Winner**: 10.0.1.0/24 (longest match: /24)

**Destination 10.5.5.5**:
- Matches 10.0.0.0/8: Yes
- Does NOT match other routes
- **Winner**: 10.0.0.0/8 (only match)`,
      },
      {
        heading: 'Practical Example',
        body: `**Routing Table**:
\`\`\`
S    0.0.0.0/0 [1/0] via 10.0.0.1          ! Default
O    192.168.0.0/16 [110/20] via 10.0.0.2  ! Large network
O    192.168.1.0/24 [110/30] via 10.0.0.3  ! Specific subnet
C    192.168.1.0/24 is directly connected, Gi0/0
\`\`\`

**Packet to 192.168.1.50**:
- Matches /0: Yes (default always matches)
- Matches /16: Yes (192.168.x.x)
- Matches /24 via OSPF: Yes (192.168.1.x)
- Matches /24 connected: Yes (same network)
- **Winner**: Connected route (AD 0 beats AD 110, same /24)

**Packet to 8.8.8.8**:
- Matches only /0 (default)
- **Winner**: Default route`,
      },
      {
        heading: 'Route Summarization Impact',
        body: `**Summarization** creates shorter prefixes, affecting routing:

**Before summarization**:
\`\`\`
O    10.0.1.0/24 via 192.168.1.1
O    10.0.2.0/24 via 192.168.1.2
\`\`\`
Traffic split between two paths.

**After summarization (at ABR)**:
\`\`\`
O    10.0.0.0/22 via 192.168.1.1
\`\`\`
All traffic goes to 192.168.1.1.

**Trade-off**: Simpler routing table vs. suboptimal paths`,
      },
    ],
    keyPoints: [
      'Longest prefix = most specific = always wins',
      'Happens BEFORE AD comparison',
      '/32 host route beats any subnet',
      '/0 default route is least specific',
      'Route summarization creates shorter prefixes, changes routing',
    ],
    realWorldExample: 'A content delivery network has /24 routes for popular destinations and a default route for everything else. YouTube\'s IP matches a specific /24, routing through a high-bandwidth path. Obscure sites use the default path.',
  },

  'recursive-lookup': {
    title: 'Recursive Route Lookup',
    intro: 'A recursive route uses an intermediate next-hop that is not directly connected, requiring multiple lookups to resolve the actual outgoing interface.',
    sections: [
      {
        heading: 'What is Recursive Lookup?',
        body: `**Non-Recursive Route** (typical):
\`\`\`
ip route 192.168.2.0 255.255.255.0 10.0.0.2
\`\`\`
- 10.0.0.2 is directly connected (in 10.0.0.0/24 on Gi0/0)
- One lookup: Check connected route for 10.0.0.2

**Recursive Route**:
\`\`\`
ip route 192.168.2.0 255.255.255.0 172.16.0.1
\`\`\`
- 172.16.0.1 is NOT directly connected
- Router must find route TO 172.16.0.1
- This involves recursive lookup

**Lookup Process**:
1. Look up route to 192.168.2.0 → Next-hop 172.16.0.1
2. Look up route to 172.16.0.1 → Next-hop 10.0.0.2 (or directly connected)
3. Look up route to 10.0.0.2 → Interface Gi0/0
4. Forward packet out Gi0/0`,
      },
      {
        heading: 'Use Cases',
        body: `**1. BGP Next-Hop Self**:
\`\`\`
! IBGP route with next-hop 10.10.10.1
! But 10.10.10.1 not in routing table
! Have static: ip route 10.10.10.1 255.255.255.255 192.168.1.1
\`\`\`

**2. Multi-Homed ISP**:
\`\`\`
! Route via ISP backbone IP, not local interface
ip route 0.0.0.0 0.0.0.0 203.0.113.100
! 203.0.113.100 reachable via connected interface 203.0.113.0/30
\`\`\`

**3. Tunnel Endpoints**:
\`\`\`
! Route traffic through tunnel
ip route 10.0.0.0 255.0.0.0 Tunnel0
! Tunnel0 destination resolved recursively
interface Tunnel0
 tunnel destination 198.51.100.5
\`\`\``,
      },
      {
        heading: 'Recursive Lookup Failure',
        body: `**If recursion cannot resolve**:
- Route is NOT installed in routing table
- No path to next-hop = route unusable

**Example**:
\`\`\`
ip route 192.168.2.0 255.255.255.0 172.16.0.1
! But NO route to 172.16.0.1 → Route not installed
\`\`\`

**Verification**:
\`\`\`
show ip route 192.168.2.0
! If not shown, route not installed (recursive resolution failed)

show ip route 172.16.0.1
! Check if next-hop itself is reachable
\`\`\``,
      },
    ],
    keyPoints: [
      'Recursive route: next-hop is not directly connected',
      'Router does multiple lookups to resolve actual interface',
      'Maximum recursion depth varies by platform',
      'If recursion cannot resolve, route not installed',
      'Common with BGP, tunnels, and MPLS',
    ],
    realWorldExample: 'BGP advertises a route with next-hop 10.10.10.10. A static route points to 10.10.10.10 via 192.168.1.1, which is directly connected. The router recursively resolves BGP route → static → connected to find the interface.',
  },

  // ==================== MODULE 09: OSPF - Additional Topics ====================
  'ospf-areas': {
    title: 'OSPF Areas & Hierarchical Design',
    intro: 'OSPF uses a two-level hierarchy to scale in large networks. Areas contain the link-state database, with Area 0 as the backbone that all other areas must connect to.',
    sections: [
      {
        heading: 'Area Types',
        body: `**Backbone Area (Area 0)**:
- Required in every OSPF network
- All non-backbone areas MUST connect to Area 0
- Inter-area traffic passes through Area 0
- Should be contiguous (no split backbone)

**Standard (Non-Backbone) Areas**:
- Area 1, 2, 3, etc.
- Contains full topology for that area
- Summarized routes from other areas (Type 3 LSAs)

**Stub Area**:
- No external routes (Type 5 LSAs blocked)
- Default route injected by ABR
- Smaller routing tables
- Cannot be transit for external traffic

**Totally Stubby Area**:
- No inter-area OR external routes
- Only default route from ABR
- Smallest routing tables
- Cisco proprietary extension

**Not-So-Stubby Area (NSSA)**:
- Can import external routes (Type 7 LSAs)
- Converts Type 7 to Type 5 at NSSA ABR
- Useful when area needs external connectivity`,
      },
      {
        heading: 'Router Roles',
        body: `**Internal Router**:
- All interfaces in single area
- Maintains single LSDB for that area
- Most common role in OSPF

**Area Border Router (ABR)**:
- Interfaces in multiple areas
- At least one interface in Area 0
- Maintains separate LSDB per connected area
- Generates Type 3 LSAs (summary routes)
- Summarizes routes between areas

**Autonomous System Boundary Router (ASBR)**:
- Redistributes routes from other protocols
- Injects external routes (Type 5 LSAs)
- Can be in any area

**Backbone Router**:
- At least one interface in Area 0
- May also be ABR or internal router`,
      },
      {
        heading: 'LSA Types per Area',
        body: `| LSA Type | Name | Flooded Within |
|----------|------|----------------|
| Type 1 | Router LSA | Single area |
| Type 2 | Network LSA | Single area |
| Type 3 | Summary LSA | Entire OSPF domain |
| Type 4 | ASBR Summary | Entire OSPF domain |
| Type 5 | External LSA | Entire OSPF domain |
| Type 7 | NSSA External | NSSA only (converted to 5) |

**Area Database Contents**:
- Standard Area: Type 1, 2, 3, 4, 5
- Stub Area: Type 1, 2, 3 (with default)
- Totally Stubby: Type 1, 2 (with default)
- NSSA: Type 1, 2, 3, 7`,
      },
    ],
    keyPoints: [
      'OSPF uses two-level hierarchy: Area 0 backbone + non-backbone areas',
      'All traffic between areas must pass through Area 0',
      'ABRs connect areas; ASBRs inject external routes',
      'Stub areas reduce LSA flooding and routing table size',
      'Area 0 must be contiguous for proper operation',
    ],
    realWorldExample: 'A multinational company uses Area 0 at headquarters, Area 1 for Americas, Area 2 for EMEA, Area 3 for APAC. Each region maintains its own topology, with summary routes exchanged at ABRs. Failure in one region doesn\'t trigger SPF recalculation in others.',
  },

  'ospf-neighbors': {
    title: 'OSPF Neighbor Formation',
    intro: 'OSPF routers form neighbor adjacencies to exchange routing information. The Hello protocol discovers and maintains neighbors, with strict matching requirements for adjacency formation.',
    sections: [
      {
        heading: 'Hello Protocol',
        body: `**Hello Packets**:
- Sent to multicast 224.0.0.5 (All OSPF Routers)
- Interval: 10 seconds (broadcast/point-to-point), 30 seconds (NBMA)
- Contains router information for neighbor verification

**Hello Packet Fields**:
\`\`\`
- Router ID: Unique identifier
- Area ID: Must match
- Hello Interval: Must match
- Router Dead Interval: Must match
- Neighbors: List of known neighbors
- DR/BDR IP addresses
- Authentication: Must match
\`\`\``,
      },
      {
        heading: 'Adjacency Requirements',
        body: `**Must Match for Adjacency**:
1. **Area ID**: Same area number
2. **Hello Timer**: Hello interval
3. **Dead Timer**: Dead interval (usually 4x Hello)
4. **Authentication**: Type and password/key
5. **Subnet**: Same IP subnet and mask
6. **MTU**: Interface MTU (some implementations)
7. **Network Type**: Broadcast vs Point-to-Point

**Will NOT Form Adjacency**:
- Different Area IDs
- Mismatched Hello/Dead timers
- Different authentication
- Different subnet masks

**Verify**:
\`\`\`
show ip ospf neighbor
show ip ospf interface
debug ip ospf adj
\`\`\``,
      },
      {
        heading: 'Neighbor States',
        body: `**Adjacency States**:

| State | Description |
|-------|-------------|
| Down | No Hello received |
| Attempt | NBMA: sending Hellos, waiting |
| Init | Received Hello, but neighbor didn\'t list us |
| 2-Way | Bidirectional (both sides listed) |
| ExStart | Master/slave negotiation |
| Exchange | DBD packets swapped |
| Loading | LSR/LSU exchange |
| Full | Complete adjacency, databases synchronized |

**2-Way vs Full**:
- DROther routers stay in 2-Way with each other
- Full adjacency only with DR and BDR
- Reduces adjacency count on multi-access networks`,
      },
    ],
    cliExamples: [
      {
        title: 'Verify OSPF Neighbors',
        commands: [
          'show ip ospf neighbor',
          '',
          '! Sample output:',
          'Neighbor ID     Pri   State           Dead Time   Interface',
          '2.2.2.2         1     FULL/DR         00:00:38    Gi0/0',
          '3.3.3.3         1     FULL/BDR        00:00:35    Gi0/0',
          '4.4.4.4         1     2-WAY/DROther   00:00:32    Gi0/0',
          '',
          '! Detailed neighbor info',
          'show ip ospf neighbor detail',
        ],
      },
    ],
    keyPoints: [
      'Hello packets discover and maintain neighbors (multicast 224.0.0.5)',
      'Area ID, timers, authentication, subnet MUST match for adjacency',
      '8 neighbor states: Down → Init → 2-Way → ExStart → Exchange → Loading → Full',
      'DROther routers stay in 2-Way with each other',
      'Full adjacency only with DR/BDR on multi-access networks',
    ],
    realWorldExample: 'OSPF routers refuse to form adjacency. The admin checks with show ip ospf interface and finds one router has Hello interval 10, another has 30. After correcting to match, adjacency forms immediately.',
  },

  'neighbor-states': {
    title: 'OSPF Neighbor States (Down to Full)',
    intro: 'Understanding the OSPF neighbor state machine is crucial for troubleshooting. The progression from Down to Full represents database synchronization.',
    sections: [
      {
        heading: 'State Transitions',
        body: `**1. Down State**:
- Initial state
- No Hello received from neighbor
- Send Hello packets

**2. Init State**:
- Hello received from neighbor
- But my Router ID NOT in neighbor\'s Hello
- One-way communication

**3. 2-Way State**:
- Received Hello WITH my Router ID listed
- Bidirectional communication confirmed
- DR/BDR election occurs here
- DROther stops here with other DROthers

**4. ExStart State**:
- Master/slave relationship negotiated
- Higher Router ID = Master
- Exchange sequence numbers for DBD

**5. Exchange State**:
- Database Description (DBD) packets exchanged
- Each router describes its LSDB contents
- LSA headers sent (not full LSAs)

**6. Loading State**:
- Missing/outdated LSAs identified
- Link State Request (LSR) sent
- Link State Update (LSU) received
- LSAs loaded into database

**7. Full State**:
- Databases synchronized
- Normal routing information exchange
- Ready to route traffic`,
      },
      {
        heading: 'State Troubleshooting',
        body: `**Stuck in Init**:
- Neighbor not receiving our Hellos
- Check: ACLs, VLAN mismatches, unidirectional link

**Stuck in 2-Way**:
- Normal for DROther to DROther
- Problem if should form Full (with DR/BDR)
- Check: DR election status

**Stuck in ExStart/Exchange**:
- MTU mismatch
- Authentication issues
- Check: show ip ospf interface, debug ip ospf adj

**Stuck in Loading**:
- Corrupted LSA
- Memory issues
- Check: show ip ospf database

**Never reaching Full**:
- Most common: MTU mismatch
- Also: authentication, subnet mask, network type`,
      },
      {
        heading: 'Debug Commands',
        body: `**Troubleshooting Commands**:
\`\`\`
! View adjacency events
debug ip ospf adj

! View Hello packets
debug ip ospf hello

! View packet details
debug ip ospf packet

! View LSAs
debug ip ospf lsa

! Check adjacency state
show ip ospf neighbor
show ip ospf neighbor detail

! Check interface parameters
show ip ospf interface brief
\`\`\``,
      },
    ],
    keyPoints: [
      'Down → Init → 2-Way → ExStart → Exchange → Loading → Full',
      '2-Way confirms bidirectional Hello exchange',
      'ExStart/Exchange = database description phase',
      'Loading = actually loading missing LSAs',
      'Full = fully synchronized, ready to route',
    ],
    realWorldExample: 'A network engineer sees OSPF stuck in Exchange state. Debug reveals "Nbr 2.2.2.2 has larger interface MTU." One side has jumbo frames (9000 MTU), other has 1500. Matching MTU resolves the issue.',
  },

  'dr-bdr': {
    title: 'DR and BDR Election',
    intro: 'On multi-access networks, OSPF elects a Designated Router (DR) and Backup DR (BDR) to reduce the number of adjacencies and LSA flooding overhead.',
    sections: [
      {
        heading: 'Why DR/BDR?',
        body: `**Problem Without DR/BDR**:
- N routers on same segment
- Each router forms adjacency with every other
- Adjacencies = N(N-1)/2
- 10 routers = 45 adjacencies!
- Massive LSA flooding overhead

**Solution With DR/BDR**:
- All routers form Full adjacency ONLY with DR and BDR
- DROther routers stay in 2-Way with each other
- DR handles all LSA flooding
- BDR takes over if DR fails

**Adjacencies with DR/BDR**:
- 10 routers = 9 adjacencies (all to DR/BDR)
- Much more efficient`,
      },
      {
        heading: 'Election Process',
        body: `**Election Rules**:
1. Router with highest **Priority** becomes DR (default = 1)
2. If priority tie, highest **Router ID** wins
3. Router with second-highest priority/Router ID becomes BDR
4. Priority 0 = never become DR/BDR

**Election Order**:
1. BDR elected first (highest priority/Router ID)
2. DR elected from BDR or existing BDR

**Non-Preemptive**:
- Once elected, DR/BDR don\'t change when new router joins
- Must reload process or change priority to force re-election

**Configure Priority**:
\`\`\`
interface GigabitEthernet0/0
 ip ospf priority 255    ! Always become DR
\`\`\`

**Never become DR**:
\`\`\`
interface GigabitEthernet0/0
 ip ospf priority 0
\`\`\``,
      },
      {
        heading: 'DR/BDR Multicast Addresses',
        body: `| Address | Usage |
|---------|-------|
| 224.0.0.5 | All OSPF routers |
| 224.0.0.6 | DR and BDR only |

**Traffic Flow**:
- DROther sends LSAs to DR via 224.0.0.6
- DR floods LSAs to all via 224.0.0.5
- Efficient LSA distribution

**Promiscuous Mode**:
- BDR listens to 224.0.0.6
- Ready to take over if DR fails
- Doesn\'t flood, just listens`,
      },
    ],
    cliExamples: [
      {
        title: 'Configure and Verify DR/BDR',
        commands: [
          '! Set DR priority',
          'interface GigabitEthernet0/0',
          ' ip ospf priority 100',
          '',
          '! Verify DR/BDR status',
          'show ip ospf interface gigabitethernet 0/0',
          '',
          '! Check neighbor DR status',
          'show ip ospf neighbor',
          '',
          '! Force re-election',
          'clear ip ospf process',
        ],
      },
    ],
    keyPoints: [
      'DR reduces adjacencies: all routers connect to DR, not each other',
      'Highest Priority wins (default 1), then Router ID',
      'Priority 0 = never become DR/BDR',
      'Non-preemptive: election sticky until process restarted',
      'DROther sends to 224.0.0.6 (DR); DR floods to 224.0.0.5 (all)',
    ],
    realWorldExample: 'A campus network has 20 switches in a VLAN. Without DR optimization, OSPF would create 190 adjacencies. With DR election, each switch forms only 2 adjacencies (to DR and BDR), reducing overhead by 99%.',
  },

  'lsa-types': {
    title: 'LSA Types (1-7)',
    intro: 'Link State Advertisements (LSAs) are the building blocks of OSPF\'s link-state database. Different LSA types carry different types of routing information.',
    sections: [
      {
        heading: 'LSA Type Overview',
        body: `| Type | Name | Generated By | Scope |
|------|------|--------------|-------|
| **1** | Router LSA | Each router | Single area |
| **2** | Network LSA | DR | Single area |
| **3** | Summary LSA | ABR | Entire domain |
| **4** | ASBR Summary | ABR | Entire domain |
| **5** | External LSA | ASBR | Entire domain |
| **7** | NSSA External | NSSA ASBR | NSSA area |

**Key Concept**: LSAs define the topology. Each router builds complete network map from LSAs.`,
      },
      {
        heading: 'Type 1 - Router LSA',
        body: `**Router LSA (Type 1)**:
- Generated by every OSPF router
- Flooded within area only
- Lists the router\'s links (interfaces) in the area
- Includes: Link ID, Link Data, Link Type, Metric

**Contents**:
\`\`\`
- Router ID
- Links connected to this router
  - Stub networks (loopback, passive)
  - Transit networks (connected to DR)
  - Point-to-point links
- Flags: V (Virtual Link), E (ASBR), B (ABR)
\`\`\`

**Command**:
\`\`\`
show ip ospf database router
\`\`\``,
      },
      {
        heading: 'Type 2 - Network LSA',
        body: `**Network LSA (Type 2)**:
- Generated by DR only
- Flooded within area only
- Lists all routers on multi-access network
- Represents the "pseudonode"

**Contents**:
\`\`\`
- DR\'s IP address (Link State ID)
- Mask of the network
- List of attached routers (Router IDs)
\`\`\`

**Note**: No Type 2 LSA on point-to-point links (no DR needed).`,
      },
      {
        heading: 'Type 3 - Summary LSA',
        body: `**Summary LSA (Type 3)**:
- Generated by ABR
- Flooded throughout AS
- Advertises networks from one area to another

**Contents**:
\`\`\`
- Network address (Link State ID)
- Mask
- Metric (cost from ABR)
\`\`\`

**Purpose**:
- Allows inter-area routing
- Summarizes area topology (just network/mask/cost)
- No detailed topology info leaked across areas`,
      },
      {
        heading: 'Type 5 - External LSA',
        body: `**External LSA (Type 5)**:
- Generated by ASBR
- Flooded throughout AS (except stub areas)
- Carries routes from OSPF to external networks
- Two types: E1 (costs add), E2 (cost is fixed)

**E1 vs E2**:
- E1: Cost = external cost + path to ASBR (preferred)
- E2: Cost = external cost only (default)

**Command**:
\`\`\`
show ip ospf database external
\`\`\``,
      },
    ],
    keyPoints: [
      'Type 1: Router\'s own links (intra-area)',
      'Type 2: DR advertises multi-access network (intra-area)',
      'Type 3: ABR advertises inter-area routes',
      'Type 5: ASBR advertises external routes (redistributed)',
      'Type 7: NSSA external routes (converted to Type 5 at ABR)',
    ],
    realWorldExample: 'An ABR connects Area 0 and Area 1. It generates Type 1 LSAs in both areas, Type 3 LSAs to advertise Area 1 routes into Area 0, and more Type 3 LSAs to advertise Area 0 routes into Area 1. This allows inter-area routing.',
  },

  'ospf-cost': {
    title: 'OSPF Cost Calculation',
    intro: 'OSPF uses cost as its metric, calculated from interface bandwidth. Understanding cost calculation is essential for controlling path selection.',
    sections: [
      {
        heading: 'Cost Formula',
        body: `**Formula**:
\`\`\`
Cost = Reference Bandwidth / Interface Bandwidth
\`\`\`

**Default Reference BW**: 100 Mbps (10^8 bps)

**Default Costs**:
\`\`\`
| Interface Speed | BW | Cost |
|-----------------|-----|------|
| 10 Mbps Ethernet | 10 Mbps | 100 |
| 100 Mbps FastEthernet | 100 Mbps | 1 |
| 1 Gbps GigabitEthernet | 1000 Mbps | 1 |
| 10 Gbps | 10000 Mbps | 1 |
\`\`\`

**Problem**: FastEthernet, Gigabit, and 10Gig all have cost 1!
Cannot differentiate between them.

**Solution**: Change reference bandwidth.
\`\`\`
router ospf 1
 auto-cost reference-bandwidth 10000
\`\`\`
Now: 10G = 1, 1G = 10, 100M = 100`,
      },
      {
        heading: 'Manual Cost Configuration',
        body: `**Override Interface Cost**:
\`\`\`
interface GigabitEthernet0/0
 ip ospf cost 50
\`\`\`

**When to Use**:
- Influence path selection
- Non-standard link speeds
- Equal-cost load balancing manipulation

**Path Cost Example**:
\`\`\`
Router A ---cost 10--- Router B ---cost 10--- Router C
         \\                             /
          -----cost 100----- Router D -
\`\`\`
Path A→B→C: Cost = 10 + 10 = 20
Path A→D→C: Cost = 100 + 100 = 200
Winner: A→B→C (lower cost)`,
      },
      {
        heading: 'Bandwidth Command Effect',
        body: `**Changing Interface Bandwidth** affects OSPF cost:
\`\`\`
interface Serial0/0
 bandwidth 256  ! Tell OSPF it\'s 256kbps
\`\`\`

**Calculate manually**: 100,000,000 / 256,000 = 390.6 → Cost 391

**Note**: \`bandwidth\` command doesn\'t change actual speed, just OSPF calculation.`,
      },
    ],
    keyPoints: [
      'Cost = Reference BW / Interface BW (default ref = 100 Mbps)',
      'Increase reference BW to differentiate high-speed links',
      'Lower cost = preferred path',
      'Manual ip ospf cost overrides calculated cost',
      'bandwidth command affects OSPF cost calculation',
    ],
    realWorldExample: 'A WAN link is labeled "1Gbps" but actually runs at 100Mbps due to provider policing. OSPF assigns cost 1, sending too much traffic. Changing bandwidth to 100000 sets correct cost 1000, matching actual throughput.',
  },

  'ospf-single': {
    title: 'Single-Area OSPF Configuration',
    intro: 'Single-area OSPF (all routers in Area 0) is the simplest deployment. Ideal for small networks or learning OSPF fundamentals.',
    sections: [
      {
        heading: 'Basic Configuration',
        body: `**Three Steps**:

**1. Enable OSPF Process**:
\`\`\`
router ospf 1
\`\`\`
The number is process ID (local significance only).

**2. Configure Router ID**:
\`\`\`
router ospf 1
 router-id 1.1.1.1
\`\`\`
If not configured, highest loopback IP or highest interface IP used.

**3. Advertise Networks**:
\`\`\`
router ospf 1
 network 192.168.1.0 0.0.0.255 area 0
\`\`\`
Wildcard mask specifies which interfaces participate (0 = match, 1 = ignore).`,
      },
      {
        heading: 'Wildcard Masks',
        body: `**OSPF uses wildcard masks** (inverse of subnet mask):

| Subnet | Wildcard |
|--------|----------|
| /24 (255.255.255.0) | 0.0.0.255 |
| /25 (255.255.255.128) | 0.0.0.127 |
| /16 (255.255.0.0) | 0.0.255.255 |

**Examples**:
\`\`\`
! Match exact interface
network 10.0.0.1 0.0.0.0 area 0

! Match /24 network
network 192.168.1.0 0.0.0.255 area 0

! Match all interfaces in 10.x.x.x
network 10.0.0.0 0.255.255.255 area 0
\`\`\`

**Tip**: Be specific. network 0.0.0.0 255.255.255.255 area 0 enables OSPF on ALL interfaces.`,
      },
      {
        heading: 'Passive Interface',
        body: `**Passive Interface**:
- Stops sending/receiving Hellos on interface
- Still advertises the network
- Use on interfaces facing hosts, not other routers

\`\`\`
router ospf 1
 passive-interface GigabitEthernet0/1
 passive-interface default    ! Make all passive
 no passive-interface Gi0/0   ! Except this one
\`\`\`

**Benefits**:
- Security (no OSPF on user networks)
- Reduced unnecessary Hello traffic`,
      },
    ],
    cliExamples: [
      {
        title: 'Complete Single-Area OSPF',
        commands: [
          '! Configure OSPF',
          'router ospf 1',
          ' router-id 1.1.1.1',
          ' network 192.168.1.0 0.0.0.255 area 0',
          ' network 10.0.0.0 0.0.0.3 area 0',
          ' passive-interface default',
          ' no passive-interface GigabitEthernet0/0',
          '',
          '! Configure interface cost',
          'interface GigabitEthernet0/0',
          ' ip ospf cost 10',
          '',
          '! Verify',
          'show ip ospf neighbor',
          'show ip ospf database',
          'show ip route ospf',
        ],
      },
    ],
    keyPoints: [
      'Enable OSPF: router ospf [process-id]',
      'Set Router ID: router-id x.x.x.x (best practice)',
      'Advertise: network [network] [wildcard] area 0',
      'Passive interface: stops Hellos, still advertises network',
      'Process ID is local; Router ID must be unique',
    ],
    realWorldExample: 'A small office with 3 routers uses single-area OSPF. Router 1 has networks 192.168.1.0/24 and 10.0.0.0/30. Simple configuration with network statements in Area 0 provides full connectivity.',
  },

  'ospf-multi': {
    title: 'Multi-Area OSPF Configuration',
    intro: 'Multi-area OSPF scales to large networks by dividing the topology into areas. ABRs connect areas and perform route summarization.',
    sections: [
      {
        heading: 'ABR Configuration',
        body: `**ABR has interfaces in multiple areas**:
\`\`\`
router ospf 1
 router-id 2.2.2.2
 network 10.0.0.0 0.0.0.3 area 0   ! Backbone interfaces
 network 10.0.1.0 0.0.0.3 area 1   ! Area 1 interfaces
 network 192.168.1.0 0.0.0.255 area 1
\`\`\`

**ABR Responsibilities**:
- Generate Type 3 LSAs (summary routes)
- Forward Type 3 LSAs between areas
- Summarize routes at area boundary`,
      },
      {
        heading: 'Area Types Configuration',
        body: `**Stub Area**:
\`\`\`
router ospf 1
 area 1 stub
\`\`\`
- No Type 5 LSAs
- ABR injects default route

**Totally Stubby**:
\`\`\`
router ospf 1
 area 1 stub no-summary
\`\`\`
- No Type 3 or Type 5 LSAs
- Only default route from ABR

**NSSA**:
\`\`\`
router ospf 1
 area 1 nssa
\`\`\`
- No Type 5, but allows Type 7 (external routes in NSSA)

**Totally NSSA**:
\`\`\`
router ospf 1
 area 1 nssa no-summary
\`\`\``,
      },
      {
        heading: 'Route Summarization',
        body: `**Summarize at ABR**:
\`\`\`
router ospf 1
 area 1 range 10.0.0.0 255.255.0.0
\`\`\`
Advertise one /16 instead of multiple /24s.

**Summarize External Routes at ASBR**:
\`\`\`
router ospf 1
 summary-address 172.16.0.0 255.255.0.0
\`\`\`

**Benefits**:
- Smaller routing tables
- Fewer Type 3 LSAs
- Reduced SPF calculations`,
      },
    ],
    cliExamples: [
      {
        title: 'Multi-Area OSPF with Summarization',
        commands: [
          '!--- ABR CONFIGURATION ---',
          'router ospf 1',
          ' router-id 2.2.2.2',
          '',
          ' ! Area 0 interfaces',
          ' network 10.0.0.0 0.0.0.3 area 0',
          '',
          ' ! Area 1 interfaces',
          ' network 10.1.0.0 0.0.255.255 area 1',
          '',
          ' ! Summarize Area 1 routes',
          ' area 1 range 10.1.0.0 255.255.0.0',
          '',
          ' ! Area 1 is stub',
          ' area 1 stub no-summary',
          '',
          '! Verify',
          'show ip ospf border-routers',
          'show ip ospf database summary',
        ],
      },
    ],
    keyPoints: [
      'ABR connects Area 0 to non-backbone areas',
      'Configure area type (stub, NSSA) on all routers in that area',
      'Summarize with area X range at ABR',
      'All routers in stub area must agree on stub config',
      'Traffic between areas transits Area 0',
    ],
    realWorldExample: 'Enterprise has HQ (Area 0) and 50 remote sites (Area 1-50). Each area summarizes its /16. HQ routing table has 50 summary routes instead of thousands of specifics. SPF computation isolated per area.',
  },

  'ospf-troubleshoot': {
    title: 'OSPF Troubleshooting',
    intro: 'OSPF issues typically manifest as adjacency problems or missing routes. Systematic troubleshooting follows the hierarchy: interfaces → neighbors → LSDB → routes.',
    sections: [
      {
        heading: 'Common Issues',
        body: `**Adjacency Not Forming**:
1. Interface down or IP misconfigured
2. OSPF not enabled on interface (network statement)
3. Hello/Dead timer mismatch
4. Area ID mismatch
5. Authentication mismatch
6. Subnet/mask mismatch
7. Passive interface configured
8. ACL blocking OSPF (multicast 224.0.0.5)

**Neighbors in Wrong State**:
- Stuck in Init: Check for Hello reception
- Stuck in 2-Way: Normal for DROther pairs
- Stuck in ExStart: MTU mismatch, authentication

**Routes Missing**:
1. No path in LSDB (adjacency issue)
2. ABR not summarizing correctly
3. Area type mismatch (stub vs standard)
4. Cost too high (route not installed)
5. Filter/acl blocking LSA`,
      },
      {
        heading: 'Troubleshooting Commands',
        body: `**Interface Verification**:
\`\`\`
show ip ospf interface brief
show ip ospf interface GigabitEthernet0/0
\`\`\`
Check: OSPF enabled, Area, Network Type, Cost, DR/BDR

**Neighbor Verification**:
\`\`\`
show ip ospf neighbor
show ip ospf neighbor detail
\`\`\`
Check: State, Dead timer, DR/BDR status

**Database Verification**:
\`\`\`
show ip ospf database
show ip ospf database router
show ip ospf database summary
show ip ospf database external
\`\`\`

**Routing Table**:
\`\`\`
show ip route ospf
show ip ospf rib
\`\`\``,
      },
      {
        heading: 'Debug Output',
        body: `**Debug Adjacency**:
\`\`\`
debug ip ospf adj
\`\`\`
Shows state transitions, MTU negotiation, authentication

**Debug Packets**:
\`\`\`
debug ip ospf packet
\`\`\`
Shows Hello, DBD, LSR, LSU packets

**Debug Events**:
\`\`\`
debug ip ospf events
\`\`\`
Shows SPF calculations, LSA flooding

**Warning**: Debug can be CPU-intensive. Disable after use:
\`\`\`
undebug all
\`\`\``,
      },
    ],
    cliExamples: [
      {
        title: 'OSPF Troubleshooting Workflow',
        commands: [
          '! 1. Check interface OSPF status',
          'show ip ospf interface brief',
          '',
          '! 2. Check neighbor state',
          'show ip ospf neighbor',
          '',
          '! 3. If stuck, check MTU and timers',
          'show ip ospf interface Gi0/0 | include MTU|Hello|Dead',
          '',
          '! 4. Check area config matches',
          'show ip ospf | include Area',
          '',
          '! 5. Check LSDB',
          'show ip ospf database',
          '',
          '! 6. Check routes',
          'show ip route ospf',
          '',
          '! 7. Enable debug if needed',
          'debug ip ospf adj',
        ],
      },
    ],
    keyPoints: [
      'Start with interfaces: OSPF enabled? Correct area? Match timers?',
      'Neighbor stuck: MTU mismatch is most common cause',
      'Database empty: No adjacencies formed',
      'Routes missing: Check ABR, area types, summarization',
      'Debug provides visibility but use carefully',
    ],
    realWorldExample: 'OSPF between two routers won\'t form. show ip ospf interface shows one has Hello 10, Dead 40; other has Hello 30, Dead 120. Correcting timers on both to default 10/40 resolves immediately.',
  },

  // ==================== MODULE 10: IP Services ====================
  'dhcp-relay': {
    title: 'DHCP Relay Agent',
    intro: 'DHCP Relay Agent forwards DHCP requests between subnets, allowing a central DHCP server to serve multiple broadcast domains.',
    sections: [
      {
        heading: 'Why DHCP Relay?',
        body: `**Problem**:
- DHCP DISCOVER is broadcast (255.255.255.255)
- Routers don\'t forward broadcasts
- Each subnet needs its own DHCP server (expensive!)

**Solution**:
- DHCP Relay converts broadcast to unicast
- Forwards to configured DHCP server
- Server responds via relay back to client

**ip helper-address**:
\`\`\`
interface GigabitEthernet0/0
 ip helper-address 10.1.1.100
\`\`\``,
      },
      {
        heading: 'Relay Agent Operation',
        body: `**DHCP Relay Process**:
1. Client broadcasts DISCOVER (src: 0.0.0.0, dst: 255.255.255.255)
2. Relay agent receives on Gi0/0, adds relay info
3. Relay unicasts to DHCP server 10.1.1.100
4. Server sees relay address, selects IP from correct scope
5. Server unicasts OFFER to relay agent
6. Relay broadcasts OFFER back to client
7. Process repeats for REQUEST/ACK

**Relay Agent Information**:
- giaddr (Gateway IP Address): IP of relay interface
- Used by server to pick correct DHCP scope`,
      },
      {
        heading: 'ip helper-address Details',
        body: `**Default Forwarded Ports**:
- UDP 67 (DHCP Server)
- UDP 68 (DHCP Client)
- UDP 69 (TFTP)
- UDP 53 (DNS)
- UDP 37 (Time)
- UDP 42 (Nameserver)
- UDP 137-138 (NetBIOS)

**Add/Remove Ports**:
\`\`\`
ip helper-address 10.1.1.100
no ip forward-protocol udp 137  ! Remove NetBIOS
ip forward-protocol udp 514     ! Add Syslog
\`\`\`

**Multiple Servers**:
\`\`\`
interface GigabitEthernet0/0
 ip helper-address 10.1.1.100
 ip helper-address 10.1.1.101
\`\`\``,
      },
    ],
    keyPoints: [
      'DHCP Relay forwards broadcast DHCP to unicast server',
      'ip helper-address configures relay on client-facing interface',
      'giaddr field tells server which scope to use',
      'Forward-ports control which UDP services are relayed',
      'Multiple helpers for redundant DHCP servers',
    ],
    realWorldExample: 'A campus has 50 VLANs. Instead of 50 DHCP servers, one central server handles all. Each router interface has ip helper-address pointing to the server, which dishes IPs from the correct scope based on giaddr.',
  },

  'dns': {
    title: 'DNS Fundamentals',
    intro: 'DNS (Domain Name System) translates human-readable domain names to IP addresses. It is a critical service for the Internet and enterprise networks.',
    sections: [
      {
        heading: 'DNS Hierarchy',
        body: `**DNS Tree Structure**:
\`\`\`
                    . (Root)
                    |
        -------------------------
        |         |             |
       com       org           net
        |         |             |
     google    example        cisco
        |         |
    www.gmail  www.example
\`\`\`

**Fully Qualified Domain Name (FQDN)**:
- www.example.com.
- Trailing dot indicates root

**DNS Components**:
- **Root Servers**: 13 worldwide, delegate to TLDs
- **TLD Servers**: Top-Level Domain (.com, .org, .net)
- **Authoritative Servers**: Definitive answers for domain
- **Recursive Resolvers**: Do the lookup work for clients`,
      },
      {
        heading: 'DNS Record Types',
        body: `| Type | Purpose | Example |
|------|---------|---------|
| **A** | IPv4 address | www.example.com → 93.184.216.34 |
| **AAAA** | IPv6 address | www.example.com → 2606:2800:220:1:248:1893:25c8:1946 |
| **CNAME** | Alias | blog.example.com → www.example.com |
| **MX** | Mail server | example.com → mail.example.com (priority 10) |
| **NS** | Name server | example.com → ns1.example.com |
| **PTR** | Reverse lookup | 34.216.184.93.in-addr.arpa → www.example.com |
| **SRV** | Service location | _ldap._tcp.example.com → ldap.example.com:389 |
| **TXT** | Text data | SPF records, DKIM keys |`,
      },
      {
        heading: 'DNS Resolution Process',
        body: `**Client asks for www.example.com**:

1. Check local cache (browser, OS)
2. Ask configured DNS resolver (e.g., 8.8.8.8)
3. Resolver checks its cache
4. If not cached, resolver:
   a. Ask root server → TLD server for .com
   b. Ask .com TLD → ns1.example.com
   c. Ask ns1.example.com → 93.184.216.34
5. Return IP to client
6. Cache at resolver and client

**DNS Commands**:
\`\`\`
nslookup www.google.com
dig www.google.com
host www.google.com
\`\`\``,
      },
    ],
    keyPoints: [
      'DNS translates FQDNs to IP addresses',
      'Hierarchical: Root → TLD → Authoritative',
      'A = IPv4, AAAA = IPv6, MX = mail, CNAME = alias',
      'Recursive resolvers do the lookup work',
      'Caching reduces load on authoritative servers',
    ],
    realWorldExample: 'User types www.google.com in browser. DNS resolver queries root, .com TLD, Google\'s authoritative server, and returns 142.250.190.46. Browser connects to that IP within milliseconds.',
  },

  'static-nat': {
    title: 'Static NAT Configuration',
    intro: 'Static NAT creates a permanent one-to-one mapping between an inside local address and an inside global address, used for servers that need to be accessible from outside.',
    sections: [
      {
        heading: 'Static NAT Concept',
        body: `**Inside Local**: Private IP of the host (e.g., 192.168.1.10)
**Inside Global**: Public IP for translation (e.g., 203.0.113.10)

**Mapping**: 192.168.1.10 ↔ 203.0.113.10 (permanent, bidirectional)

**Use Cases**:
- Web servers needing external access
- Mail servers
- VPN concentrators
- Any server requiring consistent public IP

**NAT Order**:
- Inside to Outside: Translate source IP (local → global)
- Outside to Inside: Translate destination IP (global → local)`,
      },
      {
        heading: 'Configuration',
        body: `**Define Static NAT**:
\`\`\`
ip nat inside source static 192.168.1.10 203.0.113.10
\`\`\`

**Mark Interfaces**:
\`\`\`
interface GigabitEthernet0/0
 ip nat outside    ! Facing Internet (public)

interface GigabitEthernet0/1
 ip nat inside     ! Facing LAN (private)
\`\`\`

**Static NAT with Port**:
\`\`\`
! Map specific port only
ip nat inside source static tcp 192.168.1.10 80 203.0.113.10 80
\`\`\``,
      },
      {
        heading: 'Verification',
        body: `**Show NAT Translations**:
\`\`\`
show ip nat translations

Pro Inside global      Inside local       Outside local
--- 203.0.113.10        192.168.1.10       ---
\`\`\`

**Show NAT Statistics**:
\`\`\`
show ip nat statistics
\`\`\`

**Clear NAT**:
\`\`\`
clear ip nat translation *
\`\`\``,
      },
    ],
    cliExamples: [
      {
        title: 'Complete Static NAT Configuration',
        commands: [
          '! Define static mapping',
          'ip nat inside source static 192.168.1.10 203.0.113.10',
          '',
          '! Or port-specific (web server)',
          'ip nat inside source static tcp 192.168.1.10 80 203.0.113.10 80',
          '',
          '! Mark interfaces',
          'interface GigabitEthernet0/0',
          ' ip address 203.0.113.1 255.255.255.0',
          ' ip nat outside',
          '',
          'interface GigabitEthernet0/1',
          ' ip address 192.168.1.1 255.255.255.0',
          ' ip nat inside',
          '',
          '! Verify',
          'show ip nat translations',
        ],
      },
    ],
    keyPoints: [
      'Static NAT = one-to-one permanent mapping',
      'Inside local (private) ↔ Inside global (public)',
      'Mark interfaces: inside (LAN) and outside (WAN)',
      'Used for servers needing external access',
      'ip nat inside source static [local] [global]',
    ],
    realWorldExample: 'A company web server at 192.168.1.50 needs to be accessible from Internet. Static NAT maps it to public IP 203.0.113.50. Users worldwide access the website via the public IP.',
  },

  'dynamic-nat': {
    title: 'Dynamic NAT Configuration',
    intro: 'Dynamic NAT maps inside local addresses to inside global addresses from a pool. The mapping is temporary and assigned on-demand.',
    sections: [
      {
        heading: 'Dynamic NAT Pool',
        body: `**How It Works**:
1. Define a pool of public IP addresses
2. Configure ACL to identify which private IPs can be translated
3. When inside host initiates connection, assign a public IP from pool
4. When connection ends, IP returns to pool

**Difference from Static**:
- Static: Permanent, fixed mapping
- Dynamic: Temporary, assigned as needed

**Requirement**:
- Need as many public IPs as simultaneous internal hosts wanting Internet access`,
      },
      {
        heading: 'Configuration',
        body: `**1. Define Pool**:
\`\`\`
ip nat pool PUBLIC_POOL 203.0.113.10 203.0.113.20 netmask 255.255.255.0
\`\`\`

**2. Define ACL**:
\`\`\`
access-list 1 permit 192.168.1.0 0.0.0.255
\`\`\`

**3. Configure NAT**:
\`\`\`
ip nat inside source list 1 pool PUBLIC_POOL
\`\`\`

**4. Mark Interfaces**:
\`\`\`
interface GigabitEthernet0/0
 ip nat outside
interface GigabitEthernet0/1
 ip nat inside
\`\`\``,
      },
    ],
    cliExamples: [
      {
        title: 'Dynamic NAT Configuration',
        commands: [
          '! Create NAT pool',
          'ip nat pool PUBLIC_POOL 203.0.113.10 203.0.113.20 prefix-length 24',
          '',
          '! Define traffic to translate',
          'access-list 1 permit 192.168.1.0 0.0.0.255',
          '',
          '! Apply NAT',
          'ip nat inside source list 1 pool PUBLIC_POOL',
          '',
          '! Mark interfaces',
          'interface GigabitEthernet0/0',
          ' ip nat outside',
          '',
          'interface GigabitEthernet0/1',
          ' ip nat inside',
          '',
          '! Verify',
          'show ip nat translations',
          'show ip nat statistics',
        ],
      },
    ],
    keyPoints: [
      'Dynamic NAT uses pool of public IPs, assigned on-demand',
      'NAT Pool + ACL + ip nat inside source list',
      'Need enough public IPs for concurrent connections',
      'Mapping temporary - released when connection ends',
      'Less common than PAT in modern networks',
    ],
    realWorldExample: 'A small office has 10 employees but 5 public IPs. Dynamic NAT allows up to 5 simultaneous Internet users. The 6th user must wait until someone disconnects.',
  },

  'pat': {
    title: 'PAT (NAT Overload)',
    intro: 'PAT (Port Address Translation) maps multiple private IPs to a single public IP using unique port numbers. This is the most common NAT type for Internet access.',
    sections: [
      {
        heading: 'How PAT Works',
        body: `**PAT (NAT Overload)**:
- Multiple private IPs → ONE public IP
- Distinguished by TCP/UDP port numbers
- Source port rewritten for each connection

**Example**:
\`\`\`
Private Host 192.168.1.10:50000 → Public: 203.0.113.1:20001
Private Host 192.168.1.20:50001 → Public: 203.0.113.1:20002
\`\`\`
Both use same public IP, different ports!

**Port Range**: 1024-65535 (ephemeral ports)
**Connections per IP**: ~65,000 theoretical, ~4,000 practical`,
      },
      {
        heading: 'PAT Configuration',
        body: `**Option 1: Use Interface IP**:
\`\`\`
access-list 1 permit 192.168.1.0 0.0.0.255
ip nat inside source list 1 interface GigabitEthernet0/0 overload
\`\`\`

**Option 2: Use Pool IP**:
\`\`\`
ip nat pool PUBLIC 203.0.113.1 203.0.113.1 netmask 255.255.255.0
access-list 1 permit 192.168.1.0 0.0.0.255
ip nat inside source list 1 pool PUBLIC overload
\`\`\`

**"overload" keyword enables PAT**:
- Without overload = Dynamic NAT
- With overload = PAT`,
      },
      {
        heading: 'NAT Table',
        body: `**show ip nat translations**:
\`\`\`
Pro Inside global         Inside local        Outside local      Outside global
tcp 203.0.113.1:20001     192.168.1.10:50000  8.8.8.8:443        8.8.8.8:443
tcp 203.0.113.1:20002     192.168.1.20:50001  8.8.8.8:443        8.8.8.8:443
udp 203.0.113.1:20003     192.168.1.10:50002  8.8.4.4:53         8.8.4.4:53
\`\`\`

**NAT Entry Tracks**:
- Protocol (TCP/UDP)
- Inside global (public IP + port)
- Inside local (private IP + port)
- Outside addresses`,
      },
    ],
    cliExamples: [
      {
        title: 'Complete PAT Configuration',
        commands: [
          '! Define permitted networks',
          'access-list 1 permit 192.168.0.0 0.0.255.255',
          '',
          '! Configure PAT using interface IP',
          'ip nat inside source list 1 interface GigabitEthernet0/0 overload',
          '',
          '! Mark interfaces',
          'interface GigabitEthernet0/0',
          ' ip nat outside',
          '',
          'interface GigabitEthernet0/1',
          ' ip nat inside',
          '',
          '! Verify',
          'show ip nat translations',
          'show ip nat statistics',
          '',
          '! Clear translations',
          'clear ip nat translation *',
        ],
      },
    ],
    keyPoints: [
      'PAT = multiple private IPs → one public IP using ports',
      '"overload" keyword enables PAT',
      'Can use interface IP or pool IP',
      'Default ephemeral port range: 1024-65535',
      'Most common NAT for Internet access',
    ],
    realWorldExample: 'A home router has one public IP from ISP. PAT allows all family devices (phones, laptops, TV) to share that IP. Each device uses different source port; router tracks connections.',
  },

  'ntp': {
    title: 'NTP Configuration',
    intro: 'NTP (Network Time Protocol) synchronizes clocks across network devices. Accurate time is critical for log correlation, authentication, and scheduled tasks.',
    sections: [
      {
        heading: 'Why Accurate Time?',
        body: `**Importance of Time Synchronization**:
- **Log Correlation**: Match logs across devices for troubleshooting
- **Security**: Kerberos, certificates require time sync (within 5 minutes)
- **Scheduled Operations**: ACLs, downtime windows
- **Legal/Compliance**: Auditing and forensics require accurate logs

**NTP Stratum Levels**:
\`\`\`
Stratum 0: Atomic clock, GPS (reference clock)
Stratum 1: Primary time server (directly connected to stratum 0)
Stratum 2: Secondary time server (synced to stratum 1)
Stratum 3: Client of stratum 2
...
Stratum 15: Maximum (unusable)
\`\`\`

**Lower stratum = more accurate**`,
      },
      {
        heading: 'NTP Configuration',
        body: `**Configure NTP Server**:
\`\`\`
ntp server 10.1.1.1 prefer
ntp server 10.1.1.2
\`\`\`

**Configure NTP Authentication**:
\`\`\`
ntp authentication-key 1 md5 SECRETKEY
ntp trusted-key 1
ntp authenticate
ntp server 10.1.1.1 key 1
\`\`\`

**Configure as NTP Master**:
\`\`\`
ntp master 2
\`\`\`
Router acts as stratum 2 time source.`,
      },
      {
        heading: 'NTP Verification',
        body: `**Check NTP Status**:
\`\`\`
show ntp associations

  address         ref clock     st  when  poll  reach  delay  offset    disp
*~10.1.1.1        .GPS.           1   12    64   377    1.2    0.001      2.3
 +10.1.1.2        .GPS.           1   15    64   377    1.5    0.002      2.5
\`\`\`

* = selected, + = candidate

**Check NTP Status**:
\`\`\`
show ntp status
Clock is synchronized, stratum 2
\`\`\`

**Show Clock**:
\`\`\`
show clock detail
! Look for "Time source is NTP"
\`\`\``,
      },
    ],
    keyPoints: [
      'NTP synchronizes device clocks to accurate time sources',
      'Stratum indicates distance from reference clock (lower = better)',
      'Use "prefer" keyword for primary server',
      'Enable authentication for security',
      'Critical for log correlation and security protocols',
    ],
    realWorldExample: 'A security incident investigation requires correlating firewall and server logs. NTP ensures all clocks are within milliseconds, allowing accurate timeline reconstruction of the attack.',
  },

  'syslog': {
    title: 'Syslog Configuration',
    intro: 'Syslog is the standard for logging system messages from network devices to a central server. Centralized logging enables monitoring, troubleshooting, and compliance.',
    sections: [
      {
        heading: 'Syslog Overview',
        body: `**Syslog Components**:
- **Syslog Server**: Receives and stores logs (e.g., Splunk, Graylog, Kiwi)
- **Syslog Client**: Devices sending logs (routers, switches, firewalls)

**Syslog Transport**:
- UDP 514 (default, no acknowledgment)
- TCP 514 (reliable, some implementations)
- TLS 6514 (encrypted, secure)

**Syslog Message Format**:
\`\`\`
<Priority>Timestamp Device: Message
\`\`\`
Priority = Facility × 8 + Severity`,
      },
      {
        heading: 'Syslog Severity Levels',
        body: `| Level | Severity | Description |
|-------|----------|-------------|
| 0 | Emergency | System unusable |
| 1 | Alert | Immediate action required |
| 2 | Critical | Critical conditions |
| 3 | Error | Error conditions |
| 4 | Warning | Warning conditions |
| 5 | Notice | Normal but significant |
| 6 | Informational | Informational messages |
| 7 | Debug | Debug-level messages |

**Lower number = more severe**`,
      },
      {
        heading: 'Configuration',
        body: `**Send to Syslog Server**:
\`\`\`
logging host 10.1.1.100
\`\`\`

**Set Severity Level**:
\`\`\`
logging trap informational   ! Send level 0-6 to server
\`\`\`

**Local Logging**:
\`\`\`
logging buffered 10000       ! Log to RAM, 10000 entries
logging console warnings     ! Log to console up to level 4
\`\`\`

**Source Interface**:
\`\`\`
logging source-interface Loopback0
\`\`\`

**Verify**:
\`\`\`
show logging
\`\`\``,
      },
    ],
    keyPoints: [
      'Syslog centralizes logs from all devices',
      'UDP 514 is default transport',
      'Severity 0-7: Emergency to Debug',
      'logging host [IP] configures server',
      'logging trap sets minimum severity to forward',
    ],
    realWorldExample: 'A NOC monitors 1000 devices. Syslog from all devices feeds into Splunk. Alerts trigger when "LINK-3-UPDOWN" or "BGP-3-NOTIFICATION" messages appear, enabling rapid incident response.',
  },

  'snmp': {
    title: 'SNMP v2c and v3',
    intro: 'SNMP (Simple Network Management Protocol) monitors and manages network devices. SNMP v2c uses community strings; v3 adds authentication and encryption.',
    sections: [
      {
        heading: 'SNMP Architecture',
        body: `**SNMP Components**:
- **NMS**: Network Management System (manager, e.g., SolarWinds, PRTG)
- **Agent**: SNMP software on devices being monitored
- **MIB**: Management Information Base (database of managed objects)
- **OID**: Object Identifier (unique ID for each managed object)

**SNMP Operations**:
- **GET**: NMS requests data from agent
- **GET-NEXT**: Walk through MIB tree
- **SET**: NMS changes value on agent
- **TRAP**: Agent sends unsolicited notification to NMS
- **INFORM**: Acknowledged TRAP

**SNMP Ports**:
- UDP 161: Agent listens for GET/SET
- UDP 162: NMS listens for TRAPs`,
      },
      {
        heading: 'SNMPv2c Configuration',
        body: `**Community Strings** (like passwords):
\`\`\`
! Read-only community
snmp-server community RO_STRING ro

! Read-write community
snmp-server community RW_STRING rw

! ACL for security
snmp-server community RO_STRING ro SNMP_ACL
access-list 10 permit 10.1.1.100
\`\`\`

**Send Traps**:
\`\`\`
snmp-server enable traps
snmp-server host 10.1.1.100 version 2c RO_STRING
\`\`\`

**Security Concerns**: Community strings sent in cleartext!`,
      },
      {
        heading: 'SNMPv3 Configuration',
        body: `**SNMPv3 Security Models**:
- **noAuthNoPriv**: Username only (weak)
- **authNoPriv**: Username + authentication (MD5/SHA)
- **authPriv**: Username + auth + encryption (DES/AES)

**Configuration**:
\`\`\`
! Define group
snmp-server group ADMIN_GROUP v3 priv

! Define user with auth and encryption
snmp-server user admin ADMIN_GROUP v3 auth sha AUTH_PASSWORD priv aes 128 PRIV_PASSWORD

! Enable traps for v3
snmp-server host 10.1.1.100 version 3 priv admin
snmp-server enable traps
\`\`\``,
      },
    ],
    keyPoints: [
      'SNMP monitors devices: Get/GetNext for data, Set for config, Traps for alerts',
      'SNMPv2c uses community strings (sent in cleartext - insecure)',
      'SNMPv3 adds authentication and encryption',
      'Use SNMPv3 for security-sensitive environments',
      'MIB/OIDs define the data structure',
    ],
    realWorldExample: 'A monitoring system polls all switches every 5 minutes via SNMP GET. If interface utilization exceeds 80%, an alert triggers. SNMPv3 ensures credentials are encrypted in transit.',
  },

  // ==================== MODULE 11: Security ====================
  'aaa': {
    title: 'AAA: Authentication, Authorization, Accounting',
    intro: 'AAA is a security framework controlling access to network devices. Centralized AAA servers manage who can access, what they can do, and log all actions.',
    sections: [
      {
        heading: 'AAA Components',
        body: `**Authentication**: "Who are you?"
- Verify identity with username/password
- Methods: Local database, RADIUS, TACACS+
- First step in AAA process

**Authorization**: "What can you do?"
- Determine user privileges after authentication
- Assign privilege levels, command restrictions
- Role-based access control (RBAC)

**Accounting**: "What did you do?"
- Log all user actions
- Track login/logout, commands executed
- Essential for auditing and compliance`,
      },
      {
        heading: 'RADIUS vs TACACS+',
        body: `| Feature | RADIUS | TACACS+ |
|---------|--------|---------|
| Port | UDP 1812/1813 | TCP 49 |
| Encryption | Password only | Full packet |
| Authentication | Combined with authorization | Separate services |
| Vendor | Industry standard | Cisco proprietary |
| Best for | User access | Device admin |

**When to use RADIUS**:
- User authentication (802.1X, VPN)
- Multi-vendor environments
- When you need UDP speed

**When to use TACACS+**:
- Device administration
- Need command-level authorization
- Cisco-centric environment`,
      },
      {
        heading: 'AAA Configuration',
        body: `**Enable AAA**:
\`\`\`
aaa new-model
\`\`\`

**Configure TACACS+ Server**:
\`\`\`
tacacs server TACACS_SRV
 address ipv4 10.1.1.100
 key TACACS_KEY
\`\`\`

**Configure Authentication**:
\`\`\`
aaa authentication login default group tacacs+ local
\`\`\`

**Configure Authorization**:
\`\`\`
aaa authorization exec default group tacacs+ local
aaa authorization commands 15 default group tacacs+ local
\`\`\`

**Configure Accounting**:
\`\`\`
aaa accounting exec default start-stop group tacacs+
aaa accounting commands 15 default start-stop group tacacs+
\`\`\``,
      },
    ],
    keyPoints: [
      'AAA = Authentication (who) + Authorization (what) + Accounting (log)',
      'RADIUS: UDP, industry standard, combined auth/authz',
      'TACACS+: TCP, Cisco, separate services, encrypts entire packet',
      'Local fallback when AAA server unreachable',
      'aaa new-model enables AAA framework',
    ],
    realWorldExample: 'A network team of 10 admins connects to 500 devices. AAA server manages all accounts centrally. When an admin leaves, one change on AAA server revokes access to all devices. Every command is logged for compliance.',
  },

  'port-security': {
    title: 'Port Security Configuration',
    intro: 'Port security limits the number of MAC addresses allowed on a switch port and defines actions for violations, preventing unauthorized devices from connecting.',
    sections: [
      {
        heading: 'Port Security Concepts',
        body: `**Key Parameters**:
- **Maximum**: Max number of MAC addresses allowed
- **Sticky MAC**: Dynamically learned MAC addresses are saved
- **Violation Action**: What happens when limit exceeded

**MAC Address Learning**:
- **Static**: Manually configured MAC
- **Dynamic**: Learned from traffic (lost on reload)
- **Sticky**: Learned from traffic, saved to config

**Violation Actions**:
\`\`\`
protect    : Drop violating traffic, no alert
restrict   : Drop and send SNMP trap
shutdown   : Disable port (err-disabled)
\`\`\``,
      },
      {
        heading: 'Configuration',
        body: `**Enable Port Security**:
\`\`\`
interface GigabitEthernet0/1
 switchport mode access
 switchport port-security
\`\`\`

**Set Maximum MACs**:
\`\`\`
switchport port-security maximum 2
\`\`\`

**Configure Sticky Learning**:
\`\`\`
switchport port-security mac-address sticky
\`\`\`

**Set Violation Action**:
\`\`\`
switchport port-security violation restrict
\`\`\`

**Static MAC**:
\`\`\`
switchport port-security mac-address 0011.2233.4455
\`\`\``,
      },
      {
        heading: 'Verification & Recovery',
        body: `**Show Port Security**:
\`\`\`
show port-security interface GigabitEthernet0/1

Port Security              : Enabled
Violation Mode            : Restrict
Maximum MAC Addresses     : 2
Total MAC Addresses       : 1
Security Violation Count  : 0
\`\`\`

**Show MAC Addresses**:
\`\`\`
show port-security address
\`\`\`

**Recovery from Shutdown**:
\`\`\`
! Manual
shutdown
no shutdown

! Auto-recovery
errdisable recovery cause psecure-violation
errdisable recovery interval 300
\`\`\``,
      },
    ],
    cliExamples: [
      {
        title: 'Complete Port Security Configuration',
        commands: [
          'interface GigabitEthernet0/1',
          ' description *** User Port ***',
          ' switchport mode access',
          ' switchport access vlan 10',
          ' switchport port-security',
          ' switchport port-security maximum 2',
          ' switchport port-security mac-address sticky',
          ' switchport port-security violation restrict',
          '',
          '! Verify',
          'show port-security interface Gi0/1',
          'show port-security address',
        ],
      },
    ],
    keyPoints: [
      'Port security limits MAC addresses per port',
      'Sticky learning: auto-learned MACs saved to config',
      'Violation actions: protect (drop), restrict (drop+alert), shutdown (disable)',
      'Enable on access ports facing users, not trunks',
      'Use errdisable recovery for auto-recovery',
    ],
    realWorldExample: 'A user connects a hub to their office port, connecting 5 devices. Port security with max 2 MACs causes violation. Port goes err-disabled, preventing the hub from working. Security team alerted.',
  },

  'dhcp-snooping': {
    title: 'DHCP Snooping',
    intro: 'DHCP Snooping prevents rogue DHCP servers from operating on the network by filtering DHCP messages and building a binding table of legitimate assignments.',
    sections: [
      {
        heading: 'DHCP Spoofing Attack',
        body: `**Attack Scenario**:
1. Attacker runs rogue DHCP server on user VLAN
2. Attacker responds to DHCP Discover faster than real server
3. Victim gets IP from attacker, uses attacker as gateway
4. All victim traffic passes through attacker (Man-in-the-Middle)

**DHCP Starvation Attack**:
- Attacker requests all available IPs
- Legitimate users cannot get IP addresses
- Denial of Service

**DHCP Snooping Prevents**:
- Blocks rogue DHCP OFFER/ACK from untrusted ports
- Builds binding table of legitimate DHCP leases
- Rate-limits DHCP requests`,
      },
      {
        heading: 'Trusted vs Untrusted Ports',
        body: `**Trusted Ports**:
- Connected to legitimate DHCP server
- Or uplink to DHCP server
- Allow all DHCP messages

**Untrusted Ports**:
- Connected to end users
- Block OFFER and ACK from client
- Allow DISCOVER and REQUEST to server
- Rate-limited to prevent DoS

**Configuration**:
\`\`\`
! Enable DHCP snooping globally
ip dhcp snooping
ip dhcp snooping vlan 10,20,30

! Trust server-facing port
interface GigabitEthernet0/24
 ip dhcp snooping trust

! User ports (untrusted by default)
interface GigabitEthernet0/1
 ip dhcp snooping limit rate 10  ! Packets per second
\`\`\``,
      },
      {
        heading: 'DHCP Binding Table',
        body: `**DHCP Snooping Binding Table**:
\`\`\`
show ip dhcp snooping binding

MacAddress     IpAddress       Lease    Type  VLAN  Interface
00:11:22:33:44:55  192.168.10.50  86400    dhcp-snooping  10  Gi0/1
\`\`\`

**Used by**:
- Dynamic ARP Inspection (DAI)
- IP Source Guard
- Security features that verify traffic

**Option 82 (DHCP Relay Agent Information)**:
- Switch inserts port and VLAN info in DHCP request
- Server knows exactly where client is
- More granular policy control

\`\`\`
ip dhcp snooping information option
\`\`\``,
      },
    ],
    keyPoints: [
      'DHCP Snooping blocks rogue DHCP servers',
      'Trusted ports: connected to legitimate DHCP servers',
      'Untrusted ports: user ports, block DHCP OFFER/ACK',
      'Binding table tracks all legitimate DHCP leases',
      'Required for Dynamic ARP Inspection to work',
    ],
    realWorldExample: 'A hacker brings a laptop with DHCP server software, attempts to hand out IPs with gateway pointing to their laptop. DHCP snooping blocks OFFER messages from this port, preventing the attack.',
  },

  'dai': {
    title: 'Dynamic ARP Inspection (DAI)',
    intro: 'Dynamic ARP Inspection prevents ARP spoofing/poisoning attacks by validating ARP packets against the DHCP snooping binding table.',
    sections: [
      {
        heading: 'ARP Spoofing Attack',
        body: `**Attack Scenario**:
1. Attacker sends gratuitous ARP: "I am 192.168.1.1, my MAC is aa:bb:cc:dd:ee:ff"
2. Victims update ARP tables with wrong MAC
3. Traffic for gateway goes through attacker
4. Man-in-the-Middle attack achieved

**Impact**:
- Credential theft
- Session hijacking
- Data interception

**DAI Prevention**:
- Validates ARP packets against DHCP binding table
- IP-to-MAC mapping must match valid DHCP lease
- Drops invalid ARP packets`,
      },
      {
        heading: 'DAI Configuration',
        body: `**Requirements**:
- DHCP Snooping must be enabled first
- Binding table provides validation data

**Configuration**:
\`\`\`
! Enable DHCP Snooping (prerequisite)
ip dhcp snooping
ip dhcp snooping vlan 10,20

! Enable DAI
ip arp inspection vlan 10,20

! Trust DHCP server port
interface GigabitEthernet0/24
 ip arp inspection trust
\`\`\`

**Trusted Ports**:
- Connected to DHCP server
- Static IP devices (configure ARP ACL for these)
- Routers/static IP hosts`,
      },
      {
        heading: 'Static ARP Entries',
        body: `**For Static IP Devices** (servers, printers):

**Create ARP ACL**:
\`\`\`
arp access-list STATIC_ARP
 permit ip host 192.168.10.100 mac host 0011.2233.4455
\`\`\`

**Apply to VLAN**:
\`\`\`
ip arp inspection filter STATIC_ARP vlan 10
\`\`\`

**Validation Checks**:
1. Source MAC in Ethernet header matches sender MAC in ARP payload
2. IP matches binding table (DHCP lease) or ARP ACL
3. Destination MAC is valid

**Verification**:
\`\`\`
show ip arp inspection vlan 10
show ip arp inspection statistics
\`\`\``,
      },
    ],
    keyPoints: [
      'DAI prevents ARP spoofing by validating packets against DHCP binding table',
      'DHCP Snooping is prerequisite (provides binding data)',
      'Trusted ports: DHCP server, static IP devices',
      'Configure ARP ACL for static IP devices',
      'Blocks Man-in-the-Middle via ARP poisoning',
    ],
    realWorldExample: 'A fraudster runs Cain & Abel tool to poison ARP cache, intercepting online banking traffic. DAI validates all ARP packets against the DHCP binding table and drops the spoofed ARPs, preventing the attack.',
  },

  'bpdu-guard': {
    title: 'BPDU Guard & Root Guard',
    intro: 'BPDU Guard and Root Guard protect the spanning tree topology from malicious or accidental disruption. Both features protect against different attack vectors.',
    sections: [
      {
        heading: 'BPDU Guard Review',
        body: `**Purpose**: Prevent any device from sending BPDUs on PortFast ports.

**When Enabled**: Access ports with PortFast (edge ports)

**Behavior**:
- Port receives BPDU → err-disabled
- Stops rogue switches from joining network

**Configuration**:
\`\`\`
interface GigabitEthernet0/1
 spanning-tree portfast
 spanning-tree bpduguard enable
\`\`\`

**Global Default**:
\`\`\`
spanning-tree portfast bpduguard default
\`\`\``,
      },
      {
        heading: 'Root Guard',
        body: `**Purpose**: Prevent a downstream switch from becoming Root Bridge.

**Deployed**: On trunk ports facing less-trusted switches

**Behavior**:
- If superior BPDU received → port goes root-inconsistent
- Port blocked, not err-disabled
- Recovers automatically when superior BPDUs stop

**Configuration**:
\`\`\`
interface GigabitEthernet0/24
 spanning-tree guard root
\`\`\`

**Placement**:
- Distribution to access layer links
- Network edge where switches connect
- NOT on backbone/core links`,
      },
      {
        heading: 'Loop Guard',
        body: `**Purpose**: Prevent loops from unidirectional links.

**Scenario**:
- Fiber link fails in one direction only
- Switch stops receiving BPDUs on blocked port
- Port assumes link is healthy, transitions to forwarding
- Loop created!

**Loop Guard Behavior**:
- Detects missing BPDUs on non-designated ports
- Blocks port (loop-inconsistent) instead of forwarding
- Prevents accidental loop formation

**Configuration**:
\`\`\`
interface GigabitEthernet0/24
 spanning-tree guard loop
\`\`\`

**Global Default**:
\`\`\`
spanning-tree loopguard default
\`\`\``,
      },
    ],
    cliExamples: [
      {
        title: 'STP Security Configuration',
        commands: [
          '! BPDU Guard on access ports',
          'interface range GigabitEthernet0/1-24',
          ' spanning-tree portfast',
          ' spanning-tree bpduguard enable',
          '',
          '! Root Guard on access switch uplink',
          'interface GigabitEthernet0/25',
          ' spanning-tree guard root',
          '',
          '! Loop Guard globally',
          'spanning-tree loopguard default',
          '',
          '! Verify',
          'show spanning-tree inconsistentports',
        ],
      },
    ],
    keyPoints: [
      'BPDU Guard: Shutdown ports receiving BPDUs on edge ports',
      'Root Guard: Block ports receiving superior BPDUs (prevent unwanted root)',
      'Loop Guard: Prevent loops from unidirectional links',
      'BPDU Guard uses errdisable; Root/Loop Guard auto-recover',
      'Different features for different attack vectors',
    ],
    realWorldExample: 'Contractor connects SOHO switch to wall port to extend network. BPDU Guard shuts down the port. Network admin called, identifies issue, explains that switches cannot be connected to user ports.',
  },

  'extended-acl': {
    title: 'Extended Access Control Lists',
    intro: 'Extended ACLs provide granular traffic filtering based on source/destination IP, protocol, and port numbers. They are placed close to the source to drop unwanted traffic early.',
    sections: [
      {
        heading: 'Extended ACL Syntax',
        body: `**Syntax**:
\`\`\`
access-list [100-199] [permit|deny] [protocol] [source] [destination] [operator] [port]
\`\`\`

**Parameters**:
- Protocol: IP, TCP, UDP, ICMP, etc.
- Source: IP + wildcard mask (or "any", "host")
- Destination: IP + wildcard mask
- Operator: eq, gt, lt, neq, range
- Port: Number or name (80, www, smtp)

**Example Rules**:
\`\`\`
! Deny host 10.1.1.10 from accessing web server 192.168.1.100
access-list 100 deny tcp host 10.1.1.10 host 192.168.1.100 eq 80
access-list 100 permit ip any any
\`\`\``,
      },
      {
        heading: 'Common Extended ACL Applications',
        body: `**Allow Specific Traffic**:
\`\`\`
! Permit web traffic to server
access-list 100 permit tcp any host 192.168.1.100 eq 80
access-list 100 permit tcp any host 192.168.1.100 eq 443

! Permit DNS
access-list 100 permit udp any host 8.8.8.8 eq 53

! Permit SMTP to mail server
access-list 100 permit tcp any host 192.168.1.200 eq 25

! Permit established connections
access-list 100 permit tcp any any established
\`\`\`

**Deny Specific Traffic**:
\`\`\`
! Block Telnet
access-list 100 deny tcp any any eq 23

! Block traffic from specific network
access-list 100 deny ip 10.0.0.0 0.255.255.255 any
\`\`\``,
      },
      {
        heading: 'ICMP Filtering',
        body: `**ICMP Types**:
\`\`\`
! Permit echo (ping)
access-list 100 permit icmp any any echo
access-list 100 permit icmp any any echo-reply

! Permit destination unreachable (for MTU discovery)
access-list 100 permit icmp any any administratively-prohibited
access-list 100 permit icmp any any ttl-exceeded
\`\`\`

**Caution**: Blocking all ICMP breaks Path MTU Discovery. Always allow:\`fragmentation-needed\` and \`time-exceeded\`.`,
      },
    ],
    cliExamples: [
      {
        title: 'Extended ACL Examples',
        commands: [
          '! Numbered extended ACL',
          'access-list 100 permit tcp any host 192.168.1.100 eq 80',
          'access-list 100 permit tcp any host 192.168.1.100 eq 443',
          'access-list 100 permit udp any host 8.8.8.8 eq 53',
          'access-list 100 permit icmp any any echo',
          'access-list 100 deny ip any any log',
          '',
          '! Apply to inbound interface',
          'interface GigabitEthernet0/0',
          ' ip access-group 100 in',
          '',
          '! Verify',
          'show access-lists 100',
          'show ip access-lists',
        ],
      },
    ],
    keyPoints: [
      'Extended ACL: protocol + source + destination + port',
      'ACL numbers 100-199 or 2000-2699',
      'Place NEAR SOURCE (unlike standard ACL)',
      'Implicit deny at end - always permit needed traffic',
      'eq = equal, range = port range, established = ACK set',
    ],
    realWorldExample: 'ACL filters Internet traffic at DMZ router. Extended ACL permits only HTTP/HTTPS to web servers (80, 443), blocks all other inbound traffic. Placed inbound on outside interface, drops unwanted traffic before consuming bandwidth.',
  },

  'named-acl': {
    title: 'Named Access Control Lists',
    intro: 'Named ACLs provide descriptive names instead of numbers, easier management, and can be edited without renumbering. Available for both standard and extended ACLs.',
    sections: [
      {
        heading: 'Named ACL Advantages',
        body: `**Benefits over Numbered ACLs**:
- Descriptive names (e.g., "BLOCK_INTERNET", "ALLOW_WEB")
- Can add/remove individual lines
- No renumbering required
- Sequence numbers for line management
- More readable configuration

**Types**:
- Standard Named ACL
- Extended Named ACL`,
      },
      {
        heading: 'Named ACL Configuration',
        body: `**Standard Named ACL**:
\`\`\`
ip access-list standard PERMIT_MANAGEMENT
 permit 10.99.99.0 0.0.0.255
 permit host 192.168.1.100
 deny any
\`\`\`

**Extended Named ACL**:
\`\`\`
ip access-list extended WEB_SERVER_RULES
 permit tcp any host 192.168.1.100 eq 80
 permit tcp any host 192.168.1.100 eq 443
 deny ip any host 192.168.1.100
 permit ip any any
\`\`\`

**Apply ACL**:
\`\`\`
interface GigabitEthernet0/0
 ip access-group WEB_SERVER_RULES in
\`\`\``,
      },
      {
        heading: 'Editing Named ACLs',
        body: `**Show ACL with Line Numbers**:
\`\`\`
show access-lists WEB_SERVER_RULES

Extended IP access list WEB_SERVER_RULES
   10 permit tcp any host 192.168.1.100 eq 80
   20 permit tcp any host 192.168.1.100 eq 443
   30 deny ip any host 192.168.1.100
   40 permit ip any any
\`\`\`

**Add Line**:
\`\`\`
ip access-list extended WEB_SERVER_RULES
 25 permit tcp any host 192.168.1.100 eq 22  ! Between 10 and 20
\`\`\`

**Remove Line**:
\`\`\`
ip access-list extended WEB_SERVER_RULES
 no 30
\`\`\`

**Insert at Specific Position**:
\`\`\`
ip access-list extended WEB_SERVER_RULES
 5 deny ip host 10.1.1.10 any  ! First line now
\`\`\``,
      },
    ],
    keyPoints: [
      'Named ACL: descriptive name instead of number',
      'Can edit individual lines without removing entire ACL',
      'Sequence numbers control order (10, 20, 30...)',
      'ip access-list [standard|extended] [NAME]',
      'Always more readable and maintainable',
    ],
    realWorldExample: 'ACL "ALLOW_WEB_TRAFFIC" is self-documenting. Adding a new permit line for SSH is straightforward. Deleting the incorrect line keeps the rest intact. Named ACLs simplify large ACL management.',
  },

  'ipv6-acl': {
    title: 'IPv6 Access Control Lists',
    intro: 'IPv6 ACLs filter traffic based on IPv6 addresses and headers. They follow similar principles to IPv4 ACLs but use IPv6-specific syntax.',
    sections: [
      {
        heading: 'IPv6 ACL Differences',
        body: `**Key Differences from IPv4 ACLs**:
- Only named ACLs (no numbered ACLs in IPv6)
- Implicit permit for Neighbor Discovery (ND)
- No wildcard masks (uses prefix notation)

**Implicit Rules**:
\`\`\`
! At the end of every IPv6 ACL:
permit icmp any any nd-na   ! Neighbor Advertisement
permit icmp any any nd-ns   ! Neighbor Solicitation
deny ipv6 any any           ! Implicit deny
\`\`\`

**Why ICMP ND is permitted**: IPv6 relies on Neighbor Discovery Protocol (NDP). Blocking it would break basic connectivity.`,
      },
      {
        heading: 'IPv6 ACL Configuration',
        body: `**Create IPv6 ACL**:
\`\`\`
ipv6 access-list ALLOW_WEB
 permit tcp any host 2001:db8::100 eq 80
 permit tcp any host 2001:db8::100 eq 443
 permit udp any host 2001:db8::1 eq 53
 deny ipv6 any host 2001:db8::100
 permit ipv6 any any
\`\`\`

**Apply to Interface**:
\`\`\`
interface GigabitEthernet0/0
 ipv6 traffic-filter ALLOW_WEB in
\`\`\`

**Note**: Different command than IPv4 (traffic-filter vs access-group).`,
      },
      {
        heading: 'IPv6 ACL Examples',
        body: `**Block Specific Traffic**:
\`\`\`
ipv6 access-list BLOCK_TELNET
 deny tcp any any eq 23
 permit ipv6 any any
\`\`\`

**ICMPv6 Filtering** (be careful!):
\`\`\`
ipv6 access-list ALLOW_ICMP
 permit icmp any any echo-request
 permit icmp any any echo-reply
 permit icmp any any nd-na    ! Required
 permit icmp any any nd-ns    ! Required
 deny icmp any any
 permit ipv6 any any
\`\`\``,
      },
    ],
    keyPoints: [
      'IPv6 ACLs only use named (not numbered)',
      'No wildcard masks - use prefix notation (2001:db8::/64)',
      'Implicit permit for Neighbor Discovery (ND-NA, ND-NS)',
      'Use ipv6 traffic-filter (not ip access-group)',
      'Be careful filtering ICMPv6 - can break connectivity',
    ],
    realWorldExample: 'A dual-stack network filters IPv6 traffic. ACL permits HTTP/HTTPS to web servers, DNS to DNS servers. Implicit ND permits ensure Neighbor Discovery works. IPv6 ACL mirrors IPv4 security policy.',
  },

  'vpn-basics': {
    title: 'VPN Fundamentals',
    intro: 'VPNs (Virtual Private Networks) create secure tunnels over untrusted networks like the Internet, providing confidentiality, integrity, and authentication.',
    sections: [
      {
        heading: 'VPN Concepts',
        body: `**Purpose**:
- Connect sites securely over Internet
- Remote access for teleworkers
- Encryption prevents eavesdropping

**VPN Types**:

**1. Site-to-Site VPN**:
- Connects entire networks
- Gateway-to-gateway
- Transparent to end hosts

**2. Remote Access VPN**:
- Individual user connects to corporate network
- Client software (AnyConnect, OpenVPN)
- User authentication required

**3. SSL VPN**:
- Uses web browser
- No client installation
- Limited access
- Portal-based

**4. IPsec VPN**:
- Network layer encryption
- Most common for site-to-site
- IKE (Internet Key Exchange) for key management`,
      },
      {
        heading: 'IPsec Protocol Suite',
        body: `**IPsec Components**:

**IKE (Internet Key Exchange)**:
- ISAKMP: Framework for key exchange (UDP 500)
- Phase 1: Authenticate peers, set up secure channel
- Phase 2: Negotiate IPsec SAs for data

**IPsec Protocols**:
- **ESP (Encapsulating Security Payload)**: Encrypts data (Protocol 50)
- **AH (Authentication Header)**: Authenticates only (Protocol 51)

**Modes**:
- **Tunnel Mode**: Entire packet encrypted (gateway-to-gateway)
- **Transport Mode**: Only payload encrypted (host-to-host)

**Encryption Algorithms**:
- AES (128/256-bit) - recommended
- 3DES - legacy, avoid
- NULL - no encryption (testing only)

**Integrity/Authentication**:
- HMAC-SHA (256, 384, 512-bit)
- HMAC-MD5 - legacy`,
      },
      {
        heading: 'VPN Tunnel Process',
        body: `**Data Flow through VPN**:

1. Host sends packet to remote network
2. Router matches crypto ACL, encrypts packet
3. Original packet encapsulated in ESP header
4. Encrypted packet routed over Internet
5. Remote router receives, decrypts
6. Original packet forwarded to destination

**Security Associations (SA)**:
- One SA per direction (inbound/outbound)
- SPI (Security Parameter Index) identifies SA
- Contains: encryption key, algorithm, lifetime`,
      },
    ],
    keyPoints: [
      'VPN creates secure tunnel over untrusted network',
      'Site-to-Site: network-to-network; Remote Access: user-to-network',
      'IPsec = IKE (key exchange) + ESP (encryption)',
      'ESP provides confidentiality (encryption) + integrity (HMAC)',
      'Tunnel mode encrypts entire packet, transport only payload',
    ],
    realWorldExample: 'A company with HQ in New York and branch in London connects via site-to-site VPN over Internet. IPsec encrypts all inter-office traffic. No dedicated circuit needed, saving thousands monthly.',
  },

  'site-vpn': {
    title: 'Site-to-Site VPN Configuration',
    intro: 'Site-to-Site VPN configuration establishes a permanent tunnel between two sites, encrypting all inter-site traffic automatically.',
    sections: [
      {
        heading: 'Configuration Overview',
        body: `**Five Steps**:

1. **ISAKMP Policy** (Phase 1): Authentication and key exchange
2. **IPsec Transform Set**: Encryption and integrity algorithms
3. **Crypto ACL**: Define traffic to encrypt (interesting traffic)
4. **Crypto Map**: Tie everything together
5. **Apply to Interface**: Activate VPN

**Topology**:
\`\`\`
Site A                     Site B
10.1.0.0/24               10.2.0.0/24
    |                         |
[Router A] ========== [Router B]
  1.1.1.1                  2.2.2.2
\`\`\``,
      },
      {
        heading: 'Phase 1: ISAKMP Policy',
        body: `**Configure ISAKMP**:
\`\`\`
crypto isakmp policy 10
 encryption aes
 hash sha256
 authentication pre-share
 group 14          ! Diffie-Hellman Group
 lifetime 86400    ! seconds (24 hours)

! Pre-shared key
crypto isakmp key VPN_KEY address 2.2.2.2
\`\`\`

**Parameters**:
- Encryption: aes, aes 256
- Hash: sha256, sha384, sha512
- Authentication: pre-share, rsa-sig
- Group: 14 (2048-bit), 19, 20, 24`,
      },
      {
        heading: 'Phase 2: IPsec Configuration',
        body: `**Transform Set** (encryption + integrity):
\`\`\`
crypto ipsec transform-set ESP-AES-SHA esp-aes esp-sha256-hmac
 mode tunnel
\`\`\`

**Crypto ACL** (interesting traffic):
\`\`\`
access-list 100 permit ip 10.1.0.0 0.0.0.255 10.2.0.0 0.0.0.255
\`\`\`

**Crypto Map**:
\`\`\`
crypto map VPN_MAP 10 ipsec-isakmp
 set peer 2.2.2.2
 set transform-set ESP-AES-SHA
 match address 100
\`\`\`

**Apply to Interface**:
\`\`\`
interface GigabitEthernet0/0
 crypto map VPN_MAP
\`\`\``,
      },
    ],
    cliExamples: [
      {
        title: 'Complete Site-to-Site VPN Configuration',
        commands: [
          '!--- PHASE 1: ISAKMP ---',
          'crypto isakmp policy 10',
          ' encryption aes 256',
          ' hash sha256',
          ' authentication pre-share',
          ' group 14',
          '',
          'crypto isakmp key SECRET_KEY address 2.2.2.2',
          '',
          '!--- PHASE 2: IPsec ---',
          'crypto ipsec transform-set VPN-TS esp-aes 256 esp-sha256-hmac',
          ' mode tunnel',
          '',
          '!--- Crypto ACL ---',
          'access-list 100 permit ip 10.1.0.0 0.0.0.255 10.2.0.0 0.0.0.255',
          '',
          '!--- Crypto Map ---',
          'crypto map VPN-CMAP 10 ipsec-isakmp',
          ' set peer 2.2.2.2',
          ' set transform-set VPN-TS',
          ' match address 100',
          '',
          '!--- Apply ---',
          'interface GigabitEthernet0/0',
          ' crypto map VPN-CMAP',
          '',
          '! Verify',
          'show crypto isakmp sa',
          'show crypto ipsec sa',
        ],
      },
    ],
    keyPoints: [
      'Phase 1 (ISAKMP): Authenticate peers, establish secure channel',
      'Phase 2 (IPsec): Define encryption for user data',
      'Crypto ACL defines interesting traffic (what to encrypt)',
      'Crypto map ties: peer + transform-set + ACL',
      'Apply crypto map to outside interface',
    ],
    realWorldExample: 'HQ router connects to Branch router via IPsec. When user at HQ accesses server at Branch, packet matches crypto ACL. Router encrypts it with AES-256, sends through tunnel. Branch decrypts, delivers. User sees normal connectivity.',
  },

  'remote-vpn': {
    title: 'Remote Access VPN',
    intro: 'Remote Access VPN allows individual users to connect securely to the corporate network from anywhere, authenticating and encrypting their traffic.',
    sections: [
      {
        heading: 'Remote Access Architecture',
        body: `**Components**:
- **VPN Client**: Software on user device (Cisco AnyConnect, OpenVPN)
- **VPN Concentrator/Gateway**: Headend device (Cisco ASA, Firepower)
- **Authentication**: Local database, RADIUS, LDAP, certificates

**Connection Steps**:
1. User connects to Internet
2. VPN client establishes tunnel to gateway
3. User authenticates (username + password, certificate, MFA)
4. IP address assigned from VPN pool
5. Traffic routed through encrypted tunnel

**Client Modes**:
- **Tunnel Mode**: All traffic through VPN
- **Split Tunnel**: Only corporate traffic through VPN; Internet direct`,
      },
      {
        heading: 'SSL VPN (WebVPN)',
        body: `**SSL VPN Features**:
- No client installation (browser-based)
- Uses HTTPS (TCP 443)
- Portal with bookmarks to internal resources
- Limited access: web apps, file shares

**Clientless SSL VPN**:
- Access web applications via proxy
- CIFS file share access
- Email via OWA

**AnyConnect SSL VPN**:
- Downloads client automatically
- Full network access
- More secure than clientless

**Benefits**:
- Works through firewalls (only 443 needed)
- No admin rights required for clientless`,
      },
      {
        heading: 'Authentication Methods',
        body: `**Authentication Options**:

**Local Database**:
\`\`\`
username vpnuser password SECRET
\`\`\`

**RADIUS/AAA**:
\`\`\`
aaa-server VPN_AUTH protocol radius
aaa-server VPN_AUTH host 10.1.1.100
 key RADIUS_KEY
\`\`\`

**Two-Factor (MFA)**:
- Something you know: password
- Something you have: token, phone (SMS, app)
- Something you are: biometric

**Certificate-Based**:
- Client certificate installed on device
- Server validates certificate
- No password needed (certificate = identity)`,
      },
    ],
    keyPoints: [
      'Remote Access: individual users to corporate network',
      'SSL VPN uses HTTPS (TCP 443), works through firewalls',
      'Clientless mode: browser-based, limited access',
      'Split tunneling: corporate via VPN, Internet direct',
      'MFA strongly recommended for security',
    ],
    realWorldExample: 'Sales rep at hotel connects laptop to Wi-Fi. Opens AnyConnect, enters credentials, receives MFA push to phone. After approval, VPN tunnel established. Corporate resources accessible securely over hotel Wi-Fi.',
  },

  // ==================== MODULE 12: Wireless ====================
  'wireless-arch': {
    title: 'Wireless Architecture Overview',
    intro: 'Enterprise wireless networks use a controller-based architecture with lightweight access points managed centrally, providing scalability, roaming, and simplified management.',
    sections: [
      {
        heading: 'Wireless Topologies',
        body: `**Ad-Hoc (IBSS)**:
- Device-to-device (no AP)
- Peer-to-peer architecture
- Rarely used in enterprise

**Infrastructure Mode**:
- Clients connect to Access Points (APs)
- AP bridges wireless to wired network

**Autonomous AP**:
- Self-contained, independent
- Configure each AP individually
- Legacy/small deployments
- Management overhead

**Lightweight AP (Controller-Based)**:
- APs depend on WLC (Wireless LAN Controller)
- Centralized management
- Scalable
- Current enterprise standard`,
      },
      {
        heading: 'Controller-Based Architecture',
        body: `**Components**:

**WLC (Wireless LAN Controller)**:
- Central management platform
- Configures SSIDs, security, RF settings
- Handles roaming, load balancing
- Manages all APs

**Lightweight AP (LAP)**:
- No local configuration
- Downloads config from WLC
- CAPWAP tunnel to WLC
- Data traffic paths configurable

**CAPWAP (Control and Provisioning of Wireless Access Points)**:
- UDP 5246 (control)
- UDP 5247 (data)
- Encrypts control traffic
- Tunnels client traffic

**Traffic Flow**:
\`\`\`
[Client] --wireless-- [AP] --CAPWAP-- [WLC] --wired-- [Network]
\`\`\``,
      },
      {
        heading: 'AP Modes',
        body: `| Mode | Purpose |
|------|---------|
| **Local** | Normal operation, serves clients |
| **Monitor** | RF monitoring, intrusion detection |
| **Sniffer** | Capture packets for analysis |
| **Rogue Detector** | Detect rogue APs |
| **Bridge** | Point-to-point wireless bridge |
| **FlexConnect** | Branch office, local switching |
| **SE-Connect** | Spectrum analysis |`,
      },
    ],
    keyPoints: [
      'Controller-based (lightweight AP + WLC) is enterprise standard',
      'CAPWAP tunnels traffic between AP and WLC',
      'WLC centralizes config, security, RF management',
      'FlexConnect enables local switching at branches',
      'Autonomous APs for small/home networks only',
    ],
    realWorldExample: 'A campus has 200 access points. With WLC, all APs get same SSID and security config from central location. New SSID deployed in minutes across all APs. Without controller, 200 individual AP configs required.',
  },

  'ssid': {
    title: 'SSID, BSSID, ESSID',
    intro: 'Understanding SSID terminology is fundamental to wireless networking. These terms define how wireless networks are identified and accessed.',
    sections: [
      {
        heading: 'Definitions',
        body: `**SSID (Service Set Identifier)**:
- The network name users see
- Case-sensitive, up to 32 characters
- Example: "Company-Guest", "Company-Staff"

**BSSID (Basic Service Set Identifier)**:
- The MAC address of the AP radio
- Each AP radio has unique BSSID
- Format: xx:xx:xx:xx:xx:xx
- One SSID can have multiple BSSIDs (multiple APs)

**ESSID (Extended Service Set Identifier)**:
- SSID spanning multiple APs
- All APs in ESS share same SSID
- Enables seamless roaming
- What users actually connect to

**Relationship**:
\`\`\`
SSID = "Company-WiFi" (network name)
      |
    ESSID (same SSID across all APs)
    /   |   \\
[BSSID-1] [BSSID-2] [BSSID-3]  (Individual AP MACs)
[ AP1  ]  [ AP2  ]  [ AP3  ]
\`\`\``,
      },
      {
        heading: 'Multiple SSIDs',
        body: `**Single AP with Multiple SSIDs**:
- Enterprise APs can broadcast multiple SSIDs
- Each SSID mapped to different VLAN
- Different security per SSID

**Example**:
\`\`\`
SSID: Corporate-Staff  → VLAN 10, WPA2-Enterprise
SSID: Corporate-Voice  → VLAN 20, WPA2-Enterprise
SSID: Guest-WiFi   → VLAN 99, Open or WPA2-PSK
SSID: IoT-Devices  → VLAN 50, WPA2-PSK
\`\`\`

**Virtual APs**:
- Each SSID appears as separate AP
- Multiple BSSIDs per physical radio
- Clients see multiple networks`,
      },
      {
        heading: 'SSID Configuration',
        body: `**WLC Configuration**:
\`\`\`
! Create WLAN (SSID)
config wlan create 1 Staff-WiFi
config wlan interface 1 management
config wlan security wpa2 1 enable
config wlan ssid 1 Staff-WiFi
\`\`\`

**CLI on Autonomous AP**:
\`\`\`
dot11 ssid Staff-WiFi
 vlan 10
 authentication open
 authentication key-management wpa
 wpa-psk ascii PASSWORD
!
interface Dot11Radio0
 ssid Staff-WiFi
\`\`\``,
      },
    ],
    keyPoints: [
      'SSID: Network name users see (max 32 chars)',
      'BSSID: AP radio MAC address (unique per AP)',
      'ESSID: SSID spanning multiple APs for roaming',
      'One AP can broadcast multiple SSIDs (VLANs, security)',
      'Hidden SSID = security through obscurity (not recommended)',
    ],
    realWorldExample: 'A WLC creates "Guest" SSID mapped to VLAN 99 and "Staff" SSID mapped to VLAN 10. Same AP hardware broadcasts both. Guest users isolated from staff. VLANs enforced on WLC.',
  },

  'wlc': {
    title: 'Wireless LAN Controller (WLC)',
    intro: 'The WLC is the brain of the enterprise wireless network. It manages APs, handles roaming, enforces security, and optimizes RF performance.',
    sections: [
      {
        heading: 'WLC Functions',
        body: `**Core Functions**:

**AP Management**:
- AP discovery and join
- Configuration download
- Software updates
- AP monitoring

**RF Management**:
- Channel assignment
- Power levels (RRM - Radio Resource Management)
- Interference detection
- Load balancing

**Client Services**:
- Authentication handling
- Roaming coordination
- Session management
- QoS enforcement

**Network Integration**:
- VLAN assignment per SSID
- Interface groups for redundancy
- ACL enforcement
- AAA integration`,
      },
      {
        heading: 'WLC Interfaces',
        body: `**Physical Interfaces**:
- Management: SSH, HTTPS to WLC, CAPWAP control
- Data: Client traffic (or use management interface)
- Service-port: Out-of-band management

**Logical Interfaces** (mapped to VLANs):
\`\`\`
interface management    → VLAN 99
interface guest         → VLAN 100
interface corporate      → VLAN 10
interface voice         → VLAN 20
\`\`\`

**Interface Groups**:
- Multiple interfaces per SSID
- Load balancing across VLANs
- Redundancy`,
      },
      {
        heading: 'WLC GUI Management',
        body: `**Key Configuration Areas**:

**WLANs**: SSID configuration
- Security (WPA2, 802.1X)
- QoS policies
- VLAN mapping
- ACLs

**Controllers**: WLC settings
- Interfaces
- Management
- AAA servers

**Wireless**: AP management
- AP configuration
- RF profiles
- AP groups

**Monitor**: Dashboard
- Client dashboard
- AP status
- Rogue detection
- Interference`,
      },
    ],
    keyPoints: [
      'WLC centralizes management of all APs',
      'RRM (Radio Resource Management) optimizes channels/power',
      'Interfaces map SSIDs to VLANs',
      'APs download config from WLC via CAPWAP',
      'GUI and CLI management options',
    ],
    realWorldExample: 'WLC detects interference from microwave oven on channel 6. RRM automatically moves nearby APs to channel 1 or 11. Users experience uninterrupted WiFi without manual intervention.',
  },

  'capwap': {
    title: 'CAPWAP Protocol',
    intro: 'CAPWAP (Control And Provisioning of Wireless Access Points) is the IETF standard protocol for communication between lightweight APs and WLCs.',
    sections: [
      {
        heading: 'CAPWAP Overview',
        body: `**Purpose**:
- Standardized protocol for AP-WLC communication
- Replaces Cisco LWAPP (Lightweight AP Protocol)

**CAPWAP Components**:

**Control Channel** (UDP 5246):
- Encrypted with DTLS
- Config, status, events
- AP discovery, join process

**Data Channel** (UDP 5247):
- Carries client traffic
- Optional encryption
- Tunnel between AP and WLC

**Benefits**:
- Vendor interoperability (IETF standard)
- NAT traversal
- Secure control channel
- Efficient tunneling`,
      },
      {
        heading: 'AP Discovery & Join',
        body: `**Discovery Process**:

1. **Layer 2 Discovery**: AP broadcasts on local subnet
2. **Layer 3 Discovery**:
   - Broadcast to 255.255.255.255
   - Option 43 (Vendor Specific Info from DHCP)
   - DNS: CISCO-CAPWAP-CONTROLLER.localdomain
   - Static WLC IP on AP

2. AP receives WLC responses
3. AP selects WLC (by response, config)
4. AP sends Join Request
5. WLC validates, sends Join Response
6. AP downloads config, image if needed
7. AP becomes operational`,
      },
      {
        heading: 'Traffic Flow',
        body: `**Split-MAC Architecture**:

**Real-Time Functions** (at AP):
- Beaconing
- Probe response
- Power management
- Frame encryption/decryption

**Non-Real-Time Functions** (at WLC):
- Authentication
- Association
- Mobility (roaming)
- Frame translation

**Data Path Options**:

**Central Switching**:
- All traffic through WLC
- Simpler, more control
- WLC may be bottleneck

**Local Switching** (FlexConnect):
- Data traffic exits locally at AP
- Control through WLC
- Reduced latency, branch office mode`,
      },
    ],
    keyPoints: [
      'CAPWAP is IETF standard for AP-WLC communication',
      'Control (UDP 5246) encrypted with DTLS',
      'Data (UDP 5247) optional encryption',
      'Discovery: L2 broadcast, DHCP Option 43, DNS, static',
      'Split-MAC: AP handles real-time, WLC handles management',
    ],
    realWorldExample: 'A branch office AP boots, discovers WLC at HQ via DHCP Option 43. CAPWAP tunnel established. Clients connect locally, data exits at branch (FlexConnect), or optionally at HQ.',
  },

  'wpa-security': {
    title: 'WPA2 and WPA3',
    intro: 'WPA2 and WPA3 provide wireless security through encryption and authentication. WPA3 addresses vulnerabilities in WPA2 and offers stronger protection.',
    sections: [
      {
        heading: 'WPA Versions',
        body: `**WPA (Original)**:
- TKIP encryption (临时密钥完整性协议)
- RC4 cipher (weak)
- Legacy, do not use

**WPA2 (802.11i)**:
- AES-CCMP encryption
- PSK or 802.1X authentication
- Current standard
- Vulnerable to KRACK attack

**WPA3**:
- AES-GCMP encryption
- SAE or 802.1X authentication
- Forward secrecy
- Fixes WPA2 vulnerabilities

| Feature | WPA | WPA2 | WPA3 |
|---------|-----|------|------|
| Cipher | RC4/TKIP | AES-CCMP | AES-GCMP |
| Auth | PSK | PSK/802.1X | SAE/802.1X |
| Key Size | 128-bit | 128-bit | 128/192-bit |
| Status | Deprecated | Current | Latest |`,
      },
      {
        heading: 'WPA2-PSK',
        body: `**WPA2-Personal (PSK - Pre-Shared Key)**:
- Single password for all users
- Simple setup
- Home/SMB use

**How it Works**:
1. PSK + SSID → PMK (Pairwise Master Key)
2. PMK used for 4-way handshake
3. Session keys derived
4. Traffic encrypted with AES-CCMP

**Vulnerabilities**:
- Offline dictionary attack (capture handshake, crack)
- KRACK (Key Reinstallation Attack)
- Shared password = all users have same access

**Configuration**:
\`\`\`
! WLC
config wlan security wpa2 psk set-key ascii PASSWORD 1

! Autonomous AP
dot11 ssid SECURE-NET
  wpa-psk ascii PASSWORD
\`\`\``,
      },
      {
        heading: 'WPA3 Improvements',
        body: `**SAE (Simultaneous Authentication of Equals)**:
- Replaces PSK 4-way handshake
- Dragonfly key exchange (PAKE)
- Immune to offline dictionary attacks
- No password exposed in handshake

**WPA3-Personal**:
- SAE authentication
- Forward secrecy (compromise can\'t decrypt past sessions)
- Minimum 8-character passwords

**WPA3-Enterprise**:
- 192-bit security suite
- CNSA suite for government
- Certificates required

**OWE (Opportunistic Wireless Encryption)**:
- WPA3-Open = encrypted open networks
- No password, but encrypted
- Prevents eavesdropping on open WiFi`,
      },
    ],
    keyPoints: [
      'WPA2 uses AES-CCMP, WPA3 uses AES-GCMP',
      'WPA3 SAE replaces PSK, immune to offline dictionary attacks',
      'Forward secrecy: compromise doesn\'t decrypt past sessions',
      'OWE encrypts open networks (no password needed)',
      'WPA3 mandatory for new deployments',
    ],
    realWorldExample: 'Coffee shop upgrades from open WiFi to WPA3-OWE. Users don\'t need password, but traffic is encrypted. Previously, anyone with Wireshark could sniff login credentials. Now encrypted.',
  },

  'dot1x': {
    title: '802.1X Authentication',
    intro: '802.1X provides port-based network access control, authenticating devices before granting network access. It is the foundation of enterprise wireless security.',
    sections: [
      {
        heading: '802.1X Components',
        body: `**The Three Actors**:

**Supplicant**:
- Client device with 802.1X software
- Requests network access
- Sends credentials

**Authenticator**:
- Network device (switch, WLC)
- Controls port access
- Relays auth messages

**Authentication Server**:
- RADIUS server (ISE, NPS, FreeRADIUS)
- Validates credentials
- Sends authorization to authenticator

**Flow**:
\`\`\`
[Supplicant] ↔ [Authenticator] ↔ [RADIUS Server]
   (Client)      (Switch/WLC)          (ISE)
\`\`\``,
      },
      {
        heading: 'EAP Methods',
        body: `**EAP (Extensible Authentication Protocol)**:

**EAP-TLS**:
- Certificate-based (client + server)
- Most secure
- Requires PKI

**PEAP (Protected EAP)**:
- Server certificate + client username/password
- Tunnel: protects credentials
- Widely deployed

**EAP-TTLS**:
- Similar to PEAP
- Server cert, any inner auth

**EAP-FAST**:
- Cisco proprietary
- PAC-based (no PKI needed)

| Method | Client Cert | Server Cert | Security |
|--------|-------------|-------------|----------|
| EAP-TLS | Yes | Yes | Highest |
| PEAP | No | Yes | High |
| EAP-TTLS | No | Yes | High |`,
      },
      {
        heading: 'WLC 802.1X Configuration',
        body: `**RADIUS Server on WLC**:
\`\`\`
config radius-server add 10.1.1.100 auth-port 1812 ASCII_KEY
config radius-server add 10.1.1.100 acct-port 1813 ASCII_KEY
\`\`\`

**WLAN 802.1X Config**:
\`\`\`
config wlan security wpa2 802.1x enable 1
config wlan radius-server auth 1 add 10.1.1.100
config wlan radius-server acct 1 add 10.1.1.100
\`\`\`

**AAA Override**:
- RADIUS returns VLAN, ACL, QoS
- Per-user policies from RADIUS`,
      },
    ],
    keyPoints: [
      '802.1X: Supplicant + Authenticator + RADIUS Server',
      'EAP carries authentication; many EAP methods',
      'EAP-TLS: certificates (best security); PEAP: username/password',
      'WPA2-Enterprise = WPA2 + 802.1X',
      'RADIUS can return VLANs/ACLs (AAA override)',
    ],
    realWorldExample: 'Employee connects to "Corporate" SSID with WPA2-Enterprise. Credentials sent via PEAP to ISE. ISE returns VLAN 10 for staff. Guest user authenticates, ISE returns VLAN 99 with restricted access.',
  },

  'roaming': {
    title: 'Wireless Roaming',
    intro: 'Roaming allows clients to move between APs without disconnecting. Seamless roaming is critical for VoIP, mobile applications, and user experience.',
    sections: [
      {
        heading: 'Roaming Types',
        body: `**Layer 2 Roaming**:
- Client moves between APs on same subnet
- Same IP address retained
- Only AP association changes

**Layer 3 Roaming**:
- Client moves between APs on different subnets
- IP address changes (or anchors to original WLC)
- Requires mobility tunnel between WLCs

**Roaming Process**:
1. Client detects weak signal
2. Scans for better AP
3. Disassociates from old AP
4. Associates with new AP
5. Authenticates (may use PMK caching)
6. Traffic continues`,
      },
      {
        heading: 'Roaming Standards',
        body: `**OKC (Opportunistic Key Caching)**:
- PSK cached across APs connected to same WIC
- No re-authentication needed when roaming

**PMK Caching (PMKID)**:
- Stores PMK from previous association
- Faster reconnection
- WPA2-Enterprise

**802.11r (Fast BSS Transition)**:
- Pre-authentication before roaming
- FT handshake reduces delay
- Essential for VoIP (<50ms handoff)

**802.11k (RRM)**:
- Neighbor reports
- Client knows nearby APs
- Reduces scan time

**802.11v (BSS Transition)**:
- WLC can steer client to better AP
- Load balancing`,
      },
      {
        heading: 'Mobility Groups',
        body: `**WLC Mobility**:
- Multiple WLCs act as single system
- Clients roam across WLCs
- Anchor/foreign WLC concept

**Mobility Types**:

**Local mode**:
- Client traffic exits local WLC

**Anchoring**:
- Client traffic always exits via anchor WLC
- Mobility tunnel from foreign to anchor
- Guest anchor: guest traffic to isolated network

**Mobility Configuration**:
\`\`\`
! Add peer WLC
config mobility group member add 2.2.2.2 WLC2
\`\`\``,
      },
    ],
    keyPoints: [
      'Roaming: client switches AP without losing network',
      'Layer 2: same subnet; Layer 3: different subnet',
      '802.11r: fast roaming for VoIP (<50ms)',
      '802.11k: neighbor reports reduce scan time',
      'Mobility groups enable cross-WLC roaming',
    ],
    realWorldExample: 'A nurse uses VoIP handset while walking between patient rooms. Without 802.11r, roaming causes 100ms+ delay, dropping calls. With 802.11r, handoff is <50ms, call stays connected.',
  },

  'wireless-design': {
    title: 'Wireless Design & Coverage',
    intro: 'Wireless network design involves careful planning of AP placement, channel allocation, power levels, and capacity to provide reliable coverage.',
    sections: [
      {
        heading: 'RF Planning',
        body: `**Coverage Design**:
- **Signal Strength**: -67 dBm for VoIP, -72 dBm for data
- **SNR**: Signal-to-Noise Ratio > 25 dB
- **Overlap**: 15-20% between APs for roaming
- **Density**: Users per AP (max ~25-50 users per AP for data)

**Channel Planning**:
- Non-overlapping channels: 1, 6, 11 (2.4 GHz)
- Use UNII bands (5 GHz): more channels, less interference
- Adjacent APs on different channels

**Power Levels**:
- Match AP power to cell size
- Lower power = smaller cells, more capacity
- Balance coverage vs. roaming

**Site Survey Tools**:
- Ekahau, AirMagnet, Fluke
- Floor plan import
- Heat maps`,
      },
      {
        heading: 'Interference Sources',
        body: `**Wi-Fi Interference**:
- Co-channel interference (same channel APs)
- Adjacent channel interference (overlapping channels)
- Hidden node problem

**Non-Wi-Fi Interference**:
- Microwave ovens (2.4 GHz)
- Bluetooth devices
- Cordless phones (older)
- Wireless cameras
- Radar (weather, aviation)

**Mitigation**:
- 5 GHz deployment (less interference)
- Channel width (20 MHz vs 40 MHz)
- Power adjustment
- Directional antennas`,
      },
      {
        heading: 'Capacity Planning',
        body: `**Factors Affecting Capacity**:

**Bandwidth per User**:
- Light browsing: 1-5 Mbps
- Video streaming: 5-25 Mbps
- HD video: 10-25 Mbps
- 4K video: 25+ Mbps

**AP Capacity**:
- Max theoretical: 100+ users
- Recommended max: 25-50 users (data)
- Recommended max: 15-20 users (VoIP)

**High-Density Design**:
- Stadiums, auditoriums, conference rooms
- Smaller cells (lower power)
- More APs with directional antennas
- Band steering (push 5 GHz)
- Load balancing`,
      },
    ],
    keyPoints: [
      'Target -67 dBm for VoIP, -72 dBm for data',
      '15-20% overlap between APs for roaming',
      'Channels 1, 6, 11 for 2.4 GHz (non-overlapping)',
      '5 GHz preferred: more channels, less interference',
      'High density: small cells, multiple APs, load balancing',
    ],
    realWorldExample: 'A lecture hall seats 200 students. Design uses 6 APs mounted on ceiling with directional antennas, each covering 33 students. Band steering pushes capable devices to 5 GHz, leaving 2.4 GHz for older devices.',
  },

  // ==================== MODULE 13: Automation ====================
  'rest-api': {
    title: 'REST API Fundamentals',
    intro: 'REST APIs allow programmatic interaction with network devices. RESTful services use HTTP methods to perform CRUD operations on network resources.',
    sections: [
      {
        heading: 'REST Principles',
        body: `**RESTful Architecture**:
- Resources identified by URIs (Uniform Resource Identifiers)
- Stateless: each request contains all needed information
- Standard HTTP methods
- JSON or XML data format (JSON preferred)

**URI Structure**:
\`\`\`
https://[device-ip]/api/[resource]/[id]

Examples:
https://10.1.1.1/api/interfaces
https://10.1.1.1/api/interfaces/GigabitEthernet0/1
https://10.1.1.1/api/vlans/10
\`\`\``,
      },
      {
        heading: 'HTTP Methods (CRUD)',
        body: `| HTTP Method | CRUD | Purpose |
|-------------|------|---------|
| GET | Read | Retrieve resource |
| POST | Create | Create new resource |
| PUT | Update/Replace | Replace entire resource |
| PATCH | Update/Modify | Modify part of resource |
| DELETE | Delete | Remove resource |

**Status Codes**:
\`\`\`
200 OK        : Successful GET
201 Created   : Successful POST
204 No Content: Successful DELETE
400 Bad Request: Invalid input
401 Unauthorized: Auth required
403 Forbidden: No permission
404 Not Found: Resource doesn't exist
500 Server Error: Device-side error
\`\`\``,
      },
      {
        heading: 'REST API Example',
        body: `**Python Example - Get Interface Info**:
\`import requests
import json

url = "https://10.1.1.1/restconf/data/ietf-interfaces:interfaces"
headers = {
    "Accept": "application/yang-data+json",
    "Content-Type": "application/yang-data+json"
}
auth = ("admin", "SECRET")

response = requests.get(url, headers=headers, auth=auth, verify=False)
interfaces = response.json()

for intf in interfaces["ietf-interfaces:interface"]["interface"]:
    print(f\"{intf['name']}: {intf['type']}\")\`

**RESTCONF** (Cisco):
- Port 443 (HTTPS)
- /restconf/data/ path
- YANG model for structure`,
      },
    ],
    keyPoints: [
      'REST uses HTTP methods: GET, POST, PUT, PATCH, DELETE',
      'Resources accessed via URIs: /api/[resource]/[id]',
      'JSON is the preferred data format',
      'Common status codes: 200 OK, 201 Created, 404 Not Found',
      'RESTCONF = Cisco\'s RESTful API using YANG models',
    ],
    realWorldExample: 'An automation script retrieves all interface descriptions via REST API. It detects misconfigured descriptions and corrects them via PUT request. 500 switches updated in minutes vs. weeks of manual work.',
  },

  'json': {
    title: 'JSON for Network Engineers',
    intro: 'JSON (JavaScript Object Notation) is the standard data format for APIs. Network engineers must read, write, and parse JSON for automation tasks.',
    sections: [
      {
        heading: 'JSON Structure',
        body: `**Data Types**:

**Object** (key-value pairs):
\`\`\`json
{
  "hostname": "Router1",
  "management_ip": "10.1.1.1",
  "enabled": true,
  "interfaces": ["Gi0/0", "Gi0/1"]
}
\`\`\`

**Array** (ordered list):
\`\`\`json
["eth0", "eth1", "eth2"]
\`\`\`

**Values**:
- String: \`"text"\`
- Number: \`42\` or \`3.14\`
- Boolean: \`true\` or \`false\`
- Null: \`null\`
- Object: \`{...}\`
- Array: \`[...]\``,
      },
      {
        heading: 'JSON for Network Config',
        body: `**Interface Configuration Example**:
\`\`\`json
{
  "interface": {
    "name": "GigabitEthernet0/0",
    "description": "Uplink to Core",
    "enabled": true,
    "ipv4": {
      "address": "192.168.1.1",
      "netmask": "255.255.255.0"
    },
    "ipv6": {
      "address": "2001:db8::1",
      "prefix": 64
    }
  }
}
\`\`\`

**VLAN Configuration**:
\`\`\`json
{
  "vlans": [
    {"id": 10, "name": "Sales"},
    {"id": 20, "name": "Engineering"},
    {"id": 30, "name": "Finance"}
  ]
}
\`\`\``,
      },
      {
        heading: 'Parsing JSON',
        body: `**Python - Read JSON**:
\`import json

# From string
data = json.loads('{"hostname": "R1"}')
print(data["hostname"])  # R1

# From file
with open("config.json") as f:
    config = json.load(f)

# Access nested values
print(config["interface"]["ipv4"]["address"])\`

**Python - Write JSON**:
\`import json

config = {
    "hostname": "Router1",
    "interfaces": ["Gi0/0", "Gi0/1"]
}

# To string
json_string = json.dumps(config, indent=2)

# To file
with open("config.json", "w") as f:
    json.dump(config, f, indent=2)\``,
      },
    ],
    keyPoints: [
      'JSON: key-value pairs (objects) and lists (arrays)',
      'Keys are strings, values can be any type',
      'Use JSON for API request/response and config files',
      'Python: json.loads() parse string, json.load() parse file',
      'Indent option for human-readable output',
    ],
    realWorldExample: 'REST API returns interface statistics as JSON. Python script parses JSON, calculates utilization, and generates alerts. Output format matches automation pipeline.',
  },

  'yaml': {
    title: 'YAML Basics',
    intro: 'YAML (YAML Ain\'t Markup Language) is a human-readable data format ideal for configuration files and Ansible playbooks. It is cleaner than JSON for humans.',
    sections: [
      {
        heading: 'YAML Syntax',
        body: `**Key Features**:
- Indentation-based (spaces, not tabs)
- Key-value pairs
- Supports comments (#)
- Human-readable

**Basic Structure**:
\`\`\`yaml
hostname: Router1
management_ip: 10.1.1.1
enabled: true

interfaces:
  - name: GigabitEthernet0/0
    description: Uplink
    enabled: true
  - name: GigabitEthernet0/1
    description: Downlink
    enabled: true
\`\`\``,
      },
      {
        heading: 'YAML vs JSON',
        body: `**Equivalent Data**:

**YAML**:
\`\`\`yaml
vlans:
  - id: 10
    name: Sales
  - id: 20
    name: Engineering
\`\`\`

**JSON**:
\`\`\`json
{
  "vlans": [
    {"id": 10, "name": "Sales"},
    {"id": 20, "name": "Engineering"}
  ]
}
\`\`\`

**When to Use**:
- YAML: Config files, Ansible, human editing
- JSON: APIs, program exchange, machine parsing`,
      },
      {
        heading: 'YAML for Network Config',
        body: `**Ansible Inventory Example**:
\`\`\`yaml
all:
  children:
    routers:
      hosts:
        router1:
          ansible_host: 10.1.1.1
        router2:
          ansible_host: 10.1.1.2
      vars:
        ansible_user: admin
        ansible_network_os: ios
\`\`\`

**Playbook Example**:
\`\`\`yaml
- name: Configure VLANs
  hosts: switches
  tasks:
    - name: Create VLAN 10
      ios_config:
        lines:
          - vlan 10
          - name Sales
\`\`\``,
      },
    ],
    keyPoints: [
      'YAML uses indentation (spaces), no braces',
      'Comments with #',
      'Lists with dash (-), dictionaries with key: value',
      'Preferred for config files, Ansible playbooks',
      'Python: PyYAML library to parse',
    ],
    realWorldExample: 'An Ansible playbook configures VLANs across 100 switches. YAML inventory defines all devices. One playbook run applies consistent VLAN config everywhere in minutes.',
  },

  'python-net': {
    title: 'Python for Networking',
    intro: 'Python is the dominant language for network automation. Libraries like Netmiko, NAPALM, and Nornir simplify device interaction at scale.',
    sections: [
      {
        heading: 'Key Libraries',
        body: `**Netmiko**: SSH/CLI automation
\`\`\`python
from netmiko import ConnectHandler

device = {
    "device_type": "cisco_ios",
    "host": "10.1.1.1",
    "username": "admin",
    "password": "SECRET"
}

conn = ConnectHandler(**device)
output = conn.send_command("show ip interface brief")
print(output)
\`\`\`

**NAPALM**: Multi-vendor abstraction
\`\`\`python
from napalm import get_network_driver

driver = get_network_driver("ios")
device = driver("10.1.1.1", "admin", "SECRET")
device.open()

config = device.get_config()
device.load_merge_candidate(config="new_config.txt")
device.commit_config()
\`\`\``,
      },
      {
        heading: 'Common Tasks',
        body: `**Backup Configs**:
\`\`\`python
def backup_config(device):
    conn = ConnectHandler(**device)
    config = conn.send_command("show running-config")
    with open(f"{device['host']}.cfg", "w") as f:
        f.write(config)
    conn.disconnect()
\`\`\`

**Push Config**:
\`\`\`python
def apply_config(device, commands):
    conn = ConnectHandler(**device)
    output = conn.send_config_set(commands)
    conn.save_config()  # write memory
    return output
\`\`\`

**Parse Output**:
\`\`\`python
import re

def parse_interfaces(output):
    interfaces = []
    for line in output.splitlines():
        match = re.search(r"^(\\S+)\\s+[\\d.]+\\s+(\\S+)", line)
        if match:
            interfaces.append({
                "name": match.group(1),
                "status": match.group(2)
            })
    return interfaces
\`\`\``,
      },
      {
        heading: 'REST API with Python',
        body: `**Using requests library**:
\`\`\`python
from netmiko import ConnectHandler
import requests
from requests.auth import HTTPBasicAuth
import json

url = "https://10.1.1.1/restconf/data/ietf-interfaces:interfaces"
auth = HTTPBasicAuth("admin", "SECRET")
headers = {"Accept": "application/yang-data+json"}

response = requests.get(url, auth=auth, headers=headers, verify=False)
interfaces = response.json()

for intf in interfaces.get("ietf-interfaces:interface", []):
    print(f"{intf['name']}: {intf.get('description', 'No description')}")
\`\`\``,
      },
    ],
    keyPoints: [
      'Netmiko: SSH/CLI automation, simplest approach',
      'NAPALM: Abstraction layer, multi-vendor',
      'requests: REST API interaction',
      'Regex: Parse CLI output',
      'Python skills essential for modern network engineering',
    ],
    realWorldExample: 'A network engineer writes 20-line Python script to backup configurations of all 500 switches nightly. Email sent with status. Previously, this took hours manually; now automated in seconds.',
  },

  'ansible': {
    title: 'Ansible for Network Automation',
    intro: 'Ansible is a powerful automation platform for network configuration. It uses YAML playbooks and requires no agent on devices.',
    sections: [
      {
        heading: 'Ansible Concepts',
        body: `**Agentless**:
- No software installed on network devices
- Connects via SSH or API

**Idempotent**:
- Running same playbook multiple times = same result
- Only makes changes if needed

**Key Components**:

**Inventory**: List of devices
\`\`\`yaml
[routers]
router1 ansible_host=10.1.1.1
router2 ansible_host=10.1.1.2

[routers:vars]
ansible_user=admin
ansible_network_os=cisco.ios.ios
\`\`\`

**Playbook**: Automation tasks in YAML
\`\`\`yaml
- name: Configure Interfaces
  hosts: routers
  tasks:
    - name: Set interface description
      ios_config:
        lines:
          - description UPLINK
        parents: interface GigabitEthernet0/0
\`\`\``,
      },
      {
        heading: 'Network Modules',
        body: `**Cisco IOS Modules**:

**ios_config**: Generic configuration
\`\`\`yaml
- name: Configure VLANs
  ios_config:
    lines:
      - vlan 10
      - name Sales
    - vlan 20
      - name IT
\`\`\`

**ios_interface**: Interface management
\`\`\`yaml
- name: Enable interface
  ios_interface:
    name: GigabitEthernet0/1
    enabled: true
    description: "User Port"
\`\`\`

**ios_facts**: Gather information
\`\`\`yaml
- name: Get facts
  ios_facts:
    gather_subset: all
\`\`\`

**ios_vlan: VLAN management
\`\`\`yaml
- name: Create VLAN
  ios_vlan:
    vlan_id: 10
    name: Sales
    state: present
\`\`\``,
      },
      {
        heading: 'Example Playbook',
        body: `**Complete VLAN Deployment**:
\`\`\`yaml
---
- name: Deploy VLANs across switches
  hosts: switches
  gather_facts: false
  connection: network_cli

  tasks:
    - name: Create VLANs
      ios_vlan:
        vlan_id: "{{ item.id }}"
        name: "{{ item.name }}"
        state: present
      loop:
        - { id: 10, name: Sales }
        - { id: 20, name: Engineering }
        - { id: 30, name: Finance }

    - name: Configure access ports
      ios_config:
        lines:
          - switchport mode access
          - switchport access vlan 10
        parents: "interface {{ item }}"
      loop:
        - GigabitEthernet0/1
        - GigabitEthernet0/2
        - GigabitEthernet0/3

    - name: Save config
      ios_config:
        save: yes
\`\`\``,
      },
    ],
    keyPoints: [
      'Ansible: agentless automation using YAML playbooks',
      'Inventory: devices and groups',
      'ios_config: general configuration module',
      'Idempotent: same result on repeated runs',
      'Loop: iterate over lists in tasks',
    ],
    realWorldExample: 'A new office deployment requires identical VLAN config on 20 switches. Ansible playbook runs once, configures all switches identically. Consistency guaranteed, hours saved.',
  },

  'dna-center': {
    title: 'Cisco DNA Center',
    intro: 'Cisco DNA Center is Cisco\'s SDN controller for enterprise networks, providing intent-based networking, automation, analytics, and assurance.',
    sections: [
      {
        heading: 'DNA Center Capabilities',
        body: `**Intent-Based Networking**:
- Define intent ("deploy guest WiFi in building 5")
- DNA Center translates to network config
- Pushes to all relevant devices

**Key Features**:

**Automation**:
- Zero-touch provisioning (PnP)
- Template-based configs
- Software image management
- Workflow automation

**Assurance**:
- Network health dashboard
- Path trace (visual traceroute)
- Client 360 view
- Proactive issue detection

**Analytics**:
- Encrypted Traffic Analysis (ETA)
- Application recognition
- AI-driven insights`,
      },
      {
        heading: 'Controller and Agent Model',
        body: `**Controller (DNA Center)**:
- Central management
- Web GUI, REST API
- Policy engine
- Analytics platform

**Agents (Network Devices)**:
- Switches, routers, WLCs
- PnP agent for zero-touch
- Telemetry streaming
- NETCONF/YANG support

**Communication**:
- REST API (northbound for apps)
- NETCONF/YANG (southbound to devices)
- gRPC for streaming telemetry
- HTTPS for GUI`,
      },
      {
        heading: 'DNA Center Workflows',
        body: `**Design**:
- Define network hierarchy: buildings, floors
- Assign devices to sites
- Global settings

**Policy**:
- Scalable Group Tags (SGT)
- Application policies
- QoS definitions
- Security policies

**Provision**:
- Fabric configuration (SD-Access)
- Template deployment
- Device onboarding

**Assurance**:
- Monitoring dashboards
- Path visualization
- Issue identification
- Guided remediation (AI)`,
      },
    ],
    keyPoints: [
      'DNA Center: intent-based networking controller',
      'Automation: PnP, templates, software management',
      'Assurance: health monitoring, path trace, analytics',
      'Policy: Scalable Group Tags, application policies',
      'SD-Access: overlay network with DNA Center',
    ],
    realWorldExample: 'A branch switch is plugged in. PnP agent connects to DNA Center. DNA Center assigns template based on site, configures switch automatically. Zero-touch deployment. No manual config needed.',
  },

  'ai-networking': {
    title: 'AI and ML in Networking',
    intro: 'Artificial Intelligence and Machine Learning are transforming network operations through predictive analytics, anomaly detection, and automated remediation.',
    sections: [
      {
        heading: 'AI/ML Applications',
        body: `**Network Operations**:

**Anomaly Detection**:
- Baselining normal traffic patterns
- Detecting deviations indicating issues
- Early warning before user impact

**Predictive Analytics**:
- Predict capacity needs
- Forecast link saturation
- Seasonal pattern recognition

**Root Cause Analysis**:
- Correlate events across devices
- Automated RCA suggestions
- Reduce MTTR (Mean Time to Repair)

**Security**:
- Behavioral analytics
- DDoS detection
- Insider threat identification`,
      },
      {
        heading: 'Cisco AI Features',
        body: `**DNA Center AI**:

**Encrypted Traffic Analytics (ETA)**:
- Analyze TLS traffic patterns
- Detect malware C2 in encrypted traffic
- No decryption needed

**AI Endpoint Analytics**:
- Automatic device profiling
- Group policy assignment
- Context-based access

**Machine Reasoning Engine**:
- Guided remediation
- Step-by-step troubleshooting
- Learns from resolved issues

**Network Data Platform**:
- Collects streaming telemetry
- ML on network data
- Insights and recommendations`,
      },
      {
        heading: 'Future of Network Automation',
        body: `**Trends**:

**Self-Driving Networks**:
- Closed-loop automation
- Detect → Diagnose → Remediate
- Human approval optional

**Natural Language Interfaces**:
- "Show me all devices with high CPU"
- AI translates to API calls
- Conversational network mgmt

**Generative AI**:
- Generate configurations
- Explain errors
- Documentation creation

**Challenges**:
- Trust in AI decisions
- Explainability required
- Integration complexity
- Training data quality`,
      },
    ],
    keyPoints: [
      'AI/ML: anomaly detection, predictive analytics, RCA',
      'Encrypted Traffic Analytics (ETA): detect malware without decryption',
      'Machine reasoning: guided troubleshooting suggestions',
      'Self-driving networks: closed-loop automation',
      'Natural language interfaces emerging',
    ],
    realWorldExample: 'DNA Center AI detects increasing latency on critical path. Proactive alert sent before users call. Machine reasoning suggests root cause and remediation steps. Network engineers fix issue during planned maintenance window.',
  },

};
