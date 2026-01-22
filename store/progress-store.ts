import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { LearningProgress, GedLevel } from '@/types/ged';

interface ProgressStore {
  progress: Record<string, LearningProgress>;
  updateProgress: (questionId: string, isCorrect: boolean, level: GedLevel, subject: string) => void;
  getProgressByLevel: (level: GedLevel) => LearningProgress[];
  getProgressBySubject: (subject: string) => LearningProgress[];
  getMasteryCount: (masteryLevel: number) => number;
  resetProgress: () => void;
}

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      progress: {},

      updateProgress: (questionId, isCorrect, level, subject) =>
        set((state) => {
          const existing = state.progress[questionId];
          const now = new Date();

          const newProgress: LearningProgress = existing
            ? {
                ...existing,
                reviewCount: existing.reviewCount + 1,
                correctCount: isCorrect ? existing.correctCount + 1 : existing.correctCount,
                wrongCount: !isCorrect ? existing.wrongCount + 1 : existing.wrongCount,
                lastReviewed: now,
                lastCorrect: isCorrect ? now : existing.lastCorrect,
                streak: isCorrect ? existing.streak + 1 : 0,
                masteryLevel: calculateMasteryLevel(
                  existing.reviewCount + 1,
                  isCorrect ? existing.correctCount + 1 : existing.correctCount,
                  isCorrect ? existing.streak + 1 : 0
                ),
              }
            : {
                questionId,
                level,
                subject,
                masteryLevel: isCorrect ? 1 : 0,
                reviewCount: 1,
                correctCount: isCorrect ? 1 : 0,
                wrongCount: isCorrect ? 0 : 1,
                lastReviewed: now,
                lastCorrect: isCorrect ? now : null,
                streak: isCorrect ? 1 : 0,
              };

          return {
            progress: {
              ...state.progress,
              [questionId]: newProgress,
            },
          };
        }),

      getProgressByLevel: (level) =>
        Object.values(get().progress).filter((p) => p.level === level),

      getProgressBySubject: (subject) =>
        Object.values(get().progress).filter((p) => p.subject === subject),

      getMasteryCount: (masteryLevel) =>
        Object.values(get().progress).filter((p) => p.masteryLevel === masteryLevel).length,

      resetProgress: () =>
        set({
          progress: {},
        }),
    }),
    {
      name: 'ged-progress-storage',
    }
  )
);

// 숙달도 계산 함수 (0-5 단계)
function calculateMasteryLevel(
  reviewCount: number,
  correctCount: number,
  streak: number
): number {
  const accuracy = reviewCount > 0 ? correctCount / reviewCount : 0;

  // 연속 정답이 많으면 빠르게 상승
  if (streak >= 10) return 5;
  if (streak >= 7) return 4;
  if (streak >= 5) return 3;

  // 정확도 기반 계산
  if (reviewCount >= 10) {
    if (accuracy >= 0.9) return 5;
    if (accuracy >= 0.8) return 4;
    if (accuracy >= 0.7) return 3;
    if (accuracy >= 0.6) return 2;
    return 1;
  }

  if (reviewCount >= 5) {
    if (accuracy >= 0.8) return 3;
    if (accuracy >= 0.6) return 2;
    return 1;
  }

  return accuracy >= 0.5 ? 1 : 0;
}
