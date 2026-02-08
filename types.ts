
export interface QuestionOption {
  text: string;
  points: number;
}

export interface Question {
  id: number;
  question: string;
  options: QuestionOption[];
}

export interface ResultProfile {
  id: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  range: [number, number];
  ctaText: string;
  ctaLink: string;
}

export interface LeadData {
  email: string;
  whatsapp: string;
  fullName: string;
  score: number;
  profileId: string;
  answers: Record<number, string>;
  timestamp: string;
}
