export interface Module {
  id: string;
  number: number;
  title: string;
  description: string;
  icon: string;
  topics: Topic[];
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  estimatedTime: number;
  xpReward: number;
}

export interface Topic {
  id: string;
  title: string;
  content: string;
  hasSimulation?: boolean;
  hasLab?: boolean;
  hasQuiz?: boolean;
  hasFlashcards?: boolean;
}

export interface Question {
  id: string;
  moduleId: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  topic: string;
}

export interface Flashcard {
  id: string;
  moduleId: string;
  front: string;
  back: string;
  topic: string;
}

export interface Lab {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  objectives: string[];
  steps: LabStep[];
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  estimatedTime: number;
}

export interface LabStep {
  id: string;
  instruction: string;
  command?: string;
  expectedOutput?: string;
  hint?: string;
}

export interface UserProgress {
  userId: string;
  completedModules: string[];
  completedTopics: string[];
  completedLabs: string[];
  quizScores: Record<string, number>;
  flashcardsReviewed: string[];
  xp: number;
  level: number;
  streak: number;
  lastActive: string;
  achievements: string[];
  totalQuizzes: number;
  averageScore: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  condition: string;
}

export interface SimulationState {
  currentLayer: number;
  packetPosition: number;
  isRunning: boolean;
  speed: number;
  showLabels: boolean;
}

export interface NetworkDevice {
  id: string;
  type: 'router' | 'switch' | 'pc' | 'server' | 'firewall' | 'wireless' | 'hub';
  name: string;
  ip?: string;
  mac?: string;
  x: number;
  y: number;
  connections: string[];
}

export interface NetworkTopology {
  id: string;
  name: string;
  devices: NetworkDevice[];
  links: NetworkLink[];
}

export interface NetworkLink {
  id: string;
  source: string;
  target: string;
  bandwidth: string;
  type: 'ethernet' | 'fiber' | 'wireless' | 'serial';
}

export interface CLISession {
  deviceId: string;
  deviceType: 'router' | 'switch';
  hostname: string;
  mode: 'user' | 'privileged' | 'global' | 'interface' | 'router';
  history: string[];
  currentInterface?: string;
}
