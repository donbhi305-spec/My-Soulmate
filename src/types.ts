export interface CompanionStats {
  affection: number;
  trust: number;
  happiness: number;
  interest: number;
  anger: number;
  sadness: number;
  fear: number;
  embarrassment: number;
  energy: number;
  
  // Health
  heartRate: number;
  hunger: number;
  hydration: number;
  sleep: number;
  health: number;
  bloodPressure: string;
  sugarLevel: number;
  stomach: string;
  moodStability: number;
  
  // XP & Level
  level: number;
  xp: number;
  maxXp: number;
}

export type MessageSender = 'user' | 'mariya';

export interface ChatMessage {
  id: string;
  sender: MessageSender;
  text: string;
  timestamp: string;
  emotion?: string; // Happy, Angry, Sad, Embarrassed, interest, normal
}

export interface AppSettings {
  notifications: boolean;
  voiceLevel: number; // 0 to 100
  voicePitch: number; // 0.5 to 2.0
  isVoiceEnabled: boolean;
  speechRate: number; // 0.5 to 2
}

export interface AiCredentials {
  persona: string;
  apiKey: string;
  aiModel: string;
  voiceName: string; // 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr'
}

export interface LocalBackupFile {
  name: string;
  path: string;
  size: string;
  timestamp: string;
  chatCount: number;
}

export interface UserProfile {
  name: string;
  email: string;
  profilePic: string;
  daysTogether: number;
  totalChats: number;
  giftsGiven: number;
  memoriesCount: number;
}

export interface ImportantMemory {
  id: string;
  title: string;
  description: string;
  dayText: string;
}
