
export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  sources?: { title: string; uri: string }[];
  feedback?: 'positive' | 'negative';
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
}

export interface MemoryEntry {
  id: string;
  category: 'preference' | 'fact' | 'project' | 'interest';
  content: string;
  relevanceScore: number;
  lastUpdated: number;
}

export interface UserProfile {
  name: string;
  tonePreference: 'casual' | 'formal' | 'friendly' | 'academic';
  expertiseLevel: 'beginner' | 'intermediate' | 'advanced';
}

export interface AppState {
  sessions: ChatSession[];
  activeSessionId: string | null;
  memories: MemoryEntry[];
  profile: UserProfile;
  isDarkMode: boolean;
}
