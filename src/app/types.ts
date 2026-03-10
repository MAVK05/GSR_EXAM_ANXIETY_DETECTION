export interface Question {
  id: number;
  status: 'attempted' | 'unanswered' | 'next' | null;
  timeSpent: number; // in seconds
  stressLevel: number; // 0-100
  startTime?: number;
}

export interface StressDataPoint {
  time: string;
  value: number;
  questionNumber?: number;
}
