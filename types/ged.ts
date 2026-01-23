// 검정고시 관련 타입 정의

export type GedLevel = 'elementary' | 'middle' | 'high';

export interface GedQuestion {
  id: string;
  level: GedLevel;
  subject: string; // 과목명 (국어, 수학, 영어, 사회, 과학 등)
  year: number; // 출제 연도
  month: number; // 출제 월 (1차, 2차 등)
  questionNumber: number;
  question: string;
  options?: string[]; // 객관식 선택지
  correctAnswer: string | number; // 정답
  explanation?: string; // 해설
  category?: string; // 세부 카테고리
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface GedExam {
  id: string;
  level: GedLevel;
  subject: string;
  year: number;
  month: number;
  questions: GedQuestion[];
  totalQuestions: number;
}

export interface UserAnswer {
  questionId: string;
  userAnswer: string | number;
  isCorrect: boolean;
  timeSpent?: number; // 소요 시간 (초)
  timestamp: Date;
}

export interface ExamResult {
  id: string;
  examId: string;
  userId: string; // 사용자 ID
  level: GedLevel;
  subject: string;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  accuracy: number; // 정답률 (0-100)
  timeSpent: number; // 총 소요 시간 (초)
  answers: UserAnswer[];
  createdAt: Date;
  completedAt: Date;
}

export interface LearningProgress {
  questionId: string;
  level: GedLevel;
  subject: string;
  masteryLevel: number; // 0-5 (0: 미학습, 5: 완전 숙달)
  reviewCount: number; // 복습 횟수
  correctCount: number; // 정답 횟수
  wrongCount: number; // 오답 횟수
  lastReviewed: Date | null;
  lastCorrect: Date | null;
  streak: number; // 연속 정답 횟수
}

export interface DiagnosticResult {
  level: GedLevel;
  subject: string;
  weakAreas: string[]; // 취약 영역
  strongAreas: string[]; // 강점 영역
  recommendedFocus: string[]; // 추천 학습 영역
  overallScore: number; // 종합 점수
  estimatedLevel: string; // 예상 수준
}
