export interface PersonalBest {
  event: string;
  time: string;
  date: string;
  meet: string;
  standard: string; // e.g., "AAAA", "Futures", "Juniors"
}

export interface TimelineEvent {
  id: string; // Added for state management
  year: string;
  title: string;
  description: string;
  category: 'swimming' | 'personal' | 'academic';
  image?: string; // Added for photo upload capability
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  url?: string; // Optional link to actual video
}

export interface Coursework {
  subject: string;
  level: string; // AP, Honors, IB
  grade?: string;
}