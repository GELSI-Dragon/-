import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { RankingEntry, RankingFilter } from '@/types/ranking';
import type { GedLevel } from '@/types/ged';
import { useExamStore } from './exam-store';
import { useAuthStore } from './auth-store';

interface RankingStore {
  rankings: RankingEntry[];
  updateRankings: () => void;
  getRankings: (filter?: RankingFilter) => RankingEntry[];
  getUserRank: (userId: string, filter?: RankingFilter) => number;
  getTopRankings: (limit: number, filter?: RankingFilter) => RankingEntry[];
}

export const useRankingStore = create<RankingStore>()(
  persist(
    (set, get) => ({
      rankings: [],

      updateRankings: () => {
        const examStore = useExamStore.getState();
        const authStore = useAuthStore.getState();
        const users = authStore.getUsersByRole('student');

        const rankings: RankingEntry[] = users.map((user) => {
          const userExams = examStore.examResults.filter((r) => {
            // 사용자 ID와 매칭 (실제로는 examResult에 userId 필드 필요)
            return true; // 임시로 모든 시험 결과 포함
          });

          const totalQuestions = userExams.reduce((sum, r) => sum + r.totalQuestions, 0);
          const correctAnswers = userExams.reduce((sum, r) => sum + r.correctAnswers, 0);
          const averageAccuracy =
            userExams.length > 0
              ? userExams.reduce((sum, r) => sum + r.accuracy, 0) / userExams.length
              : 0;

          // 점수 계산 (정답률 * 문제 수)
          const totalScore = averageAccuracy * totalQuestions;

          return {
            userId: user.id,
            username: user.username,
            level: 'elementary' as GedLevel, // 실제로는 사용자 설정에서 가져와야 함
            totalScore,
            averageAccuracy,
            totalExams: userExams.length,
            totalQuestions,
            correctAnswers,
            rank: 0, // 나중에 정렬 후 설정
            lastExamDate:
              userExams.length > 0 ? userExams[0].createdAt : undefined,
          };
        });

        // 점수 기준으로 정렬
        rankings.sort((a, b) => {
          if (b.totalScore !== a.totalScore) {
            return b.totalScore - a.totalScore;
          }
          if (b.averageAccuracy !== a.averageAccuracy) {
            return b.averageAccuracy - a.averageAccuracy;
          }
          return b.totalExams - a.totalExams;
        });

        // 순위 설정
        rankings.forEach((entry, index) => {
          entry.rank = index + 1;
        });

        set({ rankings });
      },

      getRankings: (filter) => {
        let rankings = get().rankings;

        if (filter?.level) {
          rankings = rankings.filter((r) => r.level === filter.level);
        }

        if (filter?.subject) {
          // 과목별 필터링은 examStore에서 처리 필요
        }

        if (filter?.period) {
          const now = new Date();
          const cutoffDate = new Date();

          switch (filter.period) {
            case 'daily':
              cutoffDate.setDate(now.getDate() - 1);
              break;
            case 'weekly':
              cutoffDate.setDate(now.getDate() - 7);
              break;
            case 'monthly':
              cutoffDate.setMonth(now.getMonth() - 1);
              break;
            case 'all':
            default:
              // 모든 기간
              break;
          }

          if (filter.period !== 'all') {
            rankings = rankings.filter(
              (r) => r.lastExamDate && r.lastExamDate >= cutoffDate
            );
          }
        }

        return rankings;
      },

      getUserRank: (userId, filter) => {
        const rankings = get().getRankings(filter);
        const userRanking = rankings.find((r) => r.userId === userId);
        return userRanking?.rank || 0;
      },

      getTopRankings: (limit, filter) => {
        return get().getRankings(filter).slice(0, limit);
      },
    }),
    {
      name: 'ged-ranking-storage',
    }
  )
);
