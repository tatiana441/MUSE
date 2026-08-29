export type NicheType = 
  | 'Belleza' 
  | 'Moda' 
  | 'Fitness' 
  | 'Lifestyle' 
  | 'Nutrición' 
  | 'Emprendimiento' 
  | 'Tecnología' 
  | 'Otro';

export type ScriptStatus = 'aprobado' | 'revision' | 'borrador';

export interface ScriptStep {
  step: number;
  title: string;
  content: string;
}

export interface ScriptItem {
  id: string;
  title: string;
  summary: string;
  niche: string;
  status: ScriptStatus;
  updatedAt: string;
  createdAt?: string;
  coverImage?: string;
  videoThumb?: string;
  durationEst?: string;
  hook: {
    text: string;
    tags: string[];
    timeRange?: string;
    alternatives?: string[];
  };
  body: {
    text: string;
    steps?: ScriptStep[];
    timeRange?: string;
  };
  cta: {
    text: string;
    tags?: string[];
    timeRange?: string;
    alternatives?: string[];
  };
  hashtags?: string[];
  feedbackHistory?: {
    rating: number;
    improvements: string[];
    comments: string;
    date: string;
  }[];
}

export interface InspirationCard {
  id: string;
  creatorName: string;
  creatorHandle: string;
  creatorAvatar: string;
  videoThumb: string;
  title: string;
  hookQuote: string;
  tags: string[];
  niche: NicheType | string;
  views: string;
  likes: string;
  comments: string;
  shares: string;
  duration: string;
  scriptIdea: {
    title: string;
    hook: string;
    body: string;
    cta: string;
  };
}

export interface CreatorProfile {
  name: string;
  handle: string;
  niche: NicheType | string;
  audience: string;
  preferredPlatform: 'TikTok' | 'Instagram Reels' | 'YouTube Shorts' | 'Todas';
  goal: string;
  tone: string;
  experienceLevel: string;
  onboardingCompleted: boolean;
}

export interface FeedbackSubmission {
  scriptId: string;
  rating: number;
  improvements: string[];
  comments: string;
}

export type ActiveScreen = 
  | 'swipe' 
  | 'scripts' 
  | 'script-detail' 
  | 'onboarding' 
  | 'feedback' 
  | 'generator';
