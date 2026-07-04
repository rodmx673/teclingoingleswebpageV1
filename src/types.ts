export interface Achievement {
  id: string;
  title: string;
  description: string;
  score: number;
  unlockedAt?: string;
  category: 'pronunciation' | 'vocabulary' | 'fluency' | 'streak';
  iconName: 'Sparkles' | 'Volume2' | 'Brain' | 'Flame' | 'Target';
}

export interface UserStats {
  accuracy: number;
  completedSessions: number;
  currentStreak: number;
  totalWordsPracticed: number;
  xpPoints: number;
}

export interface PhrasePractice {
  phrase: string;
  translation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: 'tech' | 'common' | 'interview' | 'school';
}

export interface StudentAuditData {
  id: string;
  studentId: string;
  name: string;
  initials: string;
  progress: string;
  status: string;
  classworkScore: number;
  homeworkScore: number;
  hash: string;
  feedback: string;
  
  // Classwork answers
  cwErrorCheck: string;
  cwContactForm: string;
  cwAudioMatch: number;
  cwAudioPhrase: string;
  cwGreetings: string;
  cwDialogue: string;
  cwWriting: string;

  // Homework answers
  hwPortfolioText: string;
}
