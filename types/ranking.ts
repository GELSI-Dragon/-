// 랭킹 관련 타입 정의

import type { GedLevel } from './ged';

export interface RankingEntry {
  userId: string;
  username: string;
  level: GedLevel;
  totalScore: number; // 총 점수
  averageAccuracy: number; // 평균 정답률
  totalExams: number; // 총 시험 횟수
  totalQuestions: number; // 총 문제 수
  correctAnswers: number; // 총 정답 수
  rank: number; // 순위
  lastExamDate?: Date; // 마지막 시험 날짜
}

export interface RankingFilter {
  level?: GedLevel;
  subject?: string;
  period?: 'daily' | 'weekly' | 'monthly' | 'all'; // 기간 필터
}
