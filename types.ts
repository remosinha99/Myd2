export interface DictionaryEntry {
  english: string;
  hindi: string;
  bangla: string;
  bishnupriya: string;
  example?: string;
}

export interface DictionaryData {
  [key: string]: DictionaryEntry;
}

export enum LyricsType {
  TRADITIONAL = 'Traditional/Folk',
  MODERN = 'Modern/Contemporary',
  DEVOTIONAL = 'Devotional/Spiritual',
  LOVE = 'Love/Romance',
  PATRIOTIC = 'Patriotic',
  FESTIVAL = 'Festival/Celebration',
}

export interface LyricsState {
  topic: string;
  type: LyricsType;
  generatedLyrics: string;
  isLoading: boolean;
  error: string | null;
}

export enum PromptTone {
  FORMAL = 'Formal',
  CASUAL = 'Casual',
  TECHNICAL = 'Technical',
  CREATIVE = 'Creative',
}

export enum PromptLength {
  SHORT = 'Short',
  MEDIUM = 'Medium',
  DETAILED = 'Detailed',
}

export interface PromptState {
  category: string;
  types: string[];
  tone: PromptTone;
  length: PromptLength;
  generatedPrompt: string;
  isLoading: boolean;
  error: string | null;
}

export interface UserProfile {
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  userId: string;
  uniqueId: string; // Replaces DP. e.g. #123456
  name?: string; 
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  text: string;
  timestamp: number;
}

export interface Contribution {
  id: string;
  word: string;
  meaning: string;
  example?: string;
  status: 'pending' | 'approved' | 'rejected';
  timestamp: number;
  userId: string;
  contributorName: string;
  contributorId: string; // The unique ID (e.g. #123456)
  likes: string[]; // Array of User UIDs
  comments: Comment[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  text: string;
  timestamp: number;
}

export type TabType = 
  | 'dictionary' 
  | 'saved'
  | 'translator' 
  | 'ai-tutor'
  | 'contribute' 
  | 'about' 
  | 'faq' 
  | 'contact' 
  | 'support' 
  | 'grammar'
  | 'login';