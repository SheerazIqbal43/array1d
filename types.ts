
export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
}
