import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { DiagnosticResult, GedLevel } from '@/types/ged';
import { useExamStore } from './exam-store';
import { useProgressStore } from './progress-store';

interface DiagnosticStore {
  diagnostics: DiagnosticResult[];
  generateDiagnostic: (level: GedLevel, subject: string) => DiagnosticResult;
  getLatestDiagnostic: (level: GedLevel, subject: string) => DiagnosticResult | null;
}

export const useDiagnosticStore = create<DiagnosticStore>()(
  persist(
    (set, get) => ({
      diagnostics: [],

      generateDiagnostic: (level, subject) => {
        const examStore = useExamStore.getState();
        const progressStore = useProgressStore.getState();

        const results = examStore.getResultsByLevel(level).filter(
          (r) => r.subject === subject
        );
        const progress = progressStore.getProgressByLevel(level).filter(
          (p) => p.subject === subject
        );

        // 평균 정답률 계산
        const avgAccuracy =
          results.length > 0
            ? results.reduce((sum, r) => sum + r.accuracy, 0) / results.length
            : 0;

        // 취약 영역 분석 (정답률이 낮은 문제들의 카테고리)
        const weakAreas: string[] = [];
        const strongAreas: string[] = [];

        // 숙달도 기반 분석
        const lowMastery = progress.filter((p) => p.masteryLevel <= 2);
        const highMastery = progress.filter((p) => p.masteryLevel >= 4);

        // 추천 학습 영역
        const recommendedFocus = weakAreas.length > 0 ? weakAreas : ['전체 복습'];

        const diagnostic: DiagnosticResult = {
          level,
          subject,
          weakAreas,
          strongAreas,
          recommendedFocus,
          overallScore: avgAccuracy,
          estimatedLevel: getEstimatedLevel(avgAccuracy),
        };

        set((state) => ({
          diagnostics: [diagnostic, ...state.diagnostics],
        }));

        return diagnostic;
      },

      getLatestDiagnostic: (level, subject) => {
        const diagnostics = get().diagnostics;
        return (
          diagnostics.find((d) => d.level === level && d.subject === subject) ||
          null
        );
      },
    }),
    {
      name: 'ged-diagnostic-storage',
    }
  )
);

function getEstimatedLevel(score: number): string {
  if (score >= 90) return '우수';
  if (score >= 80) return '양호';
  if (score >= 70) return '보통';
  if (score >= 60) return '미흡';
  return '부족';
}
