import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ExamResult, GedLevel, UserAnswer } from '@/types/ged';

interface ExamStore {
  examResults: ExamResult[];
  currentExam: ExamResult | null;
  addExamResult: (result: ExamResult) => void;
  setCurrentExam: (exam: ExamResult | null) => void;
  resetExamResults: () => void;
  getResultsByLevel: (level: GedLevel) => ExamResult[];
  getResultsBySubject: (subject: string) => ExamResult[];
  getAverageAccuracy: (level?: GedLevel, subject?: string) => number;
}

export const useExamStore = create<ExamStore>()(
  persist(
    (set, get) => ({
      examResults: [],
      currentExam: null,

      addExamResult: (result) => {
        // userId가 없으면 현재 로그인한 사용자 ID 추가
        const currentUser = useAuthStore.getState().currentUser;
        const resultWithUserId = {
          ...result,
          userId: result.userId || currentUser?.id || 'anonymous',
        };
        return set((state) => ({
          examResults: [resultWithUserId, ...state.examResults],
        }));
      },

      setCurrentExam: (exam) =>
        set({
          currentExam: exam,
        }),

      resetExamResults: () =>
        set({
          examResults: [],
          currentExam: null,
        }),

      getResultsByLevel: (level) =>
        get().examResults.filter((result) => result.level === level),

      getResultsBySubject: (subject) =>
        get().examResults.filter((result) => result.subject === subject),

      getAverageAccuracy: (level?, subject?) => {
        const results = get().examResults;
        let filtered = results;

        if (level) {
          filtered = filtered.filter((r) => r.level === level);
        }
        if (subject) {
          filtered = filtered.filter((r) => r.subject === subject);
        }

        if (filtered.length === 0) return 0;

        const total = filtered.reduce((sum, r) => sum + r.accuracy, 0);
        return total / filtered.length;
      },
    }),
    {
      name: 'ged-exam-storage',
    }
  )
);
