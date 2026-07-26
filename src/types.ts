export interface MCQItem {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface QuizResponse {
  quiz: MCQItem[];
  topic: string;
  difficulty: string;
  count: number;
}

export interface UniversityPreset {
  id: string;
  university: string;
  badge: string;
  subject: string;
  difficulty: "Easy" | "Medium" | "Hard";
}
