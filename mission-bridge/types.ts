export interface Mission {
  id: string;
  title: string;
  description: string;
  reward: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  completed: boolean;
  date: string; // ISO date string YYYY-MM-DD
}

export interface Theme {
  id: string;
  name: string;
  description: string;
  cost: number;
  colorClass: string; // CSS class for background/text theme mapping
  bgClass: string;
  buttonClass: string;
  icon: string;
}

export interface UserState {
  credits: number;
  completedCount: number;
  streak: number;
  lastLogin: string;
  unlockedThemes: string[];
  currentThemeId: string;
  missions: Mission[];
}

export interface FeedItem {
  id: string;
  userAlias: string;
  missionTitle: string;
  timestamp: number;
  cheers: number;
}