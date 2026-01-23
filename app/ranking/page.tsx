'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award, TrendingUp, User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useRankingStore } from '@/store/ranking-store';
import { useAuthStore } from '@/store/auth-store';
import { useRouter } from 'next/navigation';
import type { RankingFilter } from '@/types/ranking';
import Link from 'next/link';

export default function RankingPage() {
  const router = useRouter();
  const { rankings, updateRankings, getRankings, getUserRank } = useRankingStore();
  const { currentUser, logout, isAuthenticated } = useAuthStore();
  const [filter, setFilter] = useState<RankingFilter>({
    period: 'all',
  });

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  useEffect(() => {
    updateRankings();
  }, [updateRankings]);

  const filteredRankings = getRankings(filter);
  const userRank = currentUser ? getUserRank(currentUser.id, filter) : 0;
  const userRanking = filteredRankings.find((r) => r.userId === currentUser?.id);

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-6 h-6 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-400" />;
    if (rank === 3) return <Medal className="w-6 h-6 text-amber-600" />;
    return <Award className="w-5 h-5 text-gray-400" />;
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
    if (rank === 2) return 'bg-gradient-to-r from-gray-300 to-gray-500';
    if (rank === 3) return 'bg-gradient-to-r from-amber-500 to-amber-700';
    return 'bg-gray-100 dark:bg-gray-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <Button variant="ghost">홈으로</Button>
            </Link>
            {isAuthenticated && (
              <div className="flex gap-2">
                <Link href="/dashboard">
                  <Button variant="outline">대시보드</Button>
                </Link>
                {currentUser?.role === 'teacher' && (
                  <Link href="/teacher/dashboard">
                    <Button variant="secondary">교사 대시보드</Button>
                  </Link>
                )}
                <Button variant="ghost" onClick={handleLogout}>
                  로그아웃
                </Button>
              </div>
            )}
          </div>
          <h1 className="text-4xl font-bold mb-2 gradient-text">랭킹</h1>
          <p className="text-gray-600 dark:text-gray-400">
            선의의 경쟁을 통해 학습 동기를 높여보세요
          </p>
        </div>

        {/* 필터 */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-wrap gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">기간</label>
                <select
                  value={filter.period || 'all'}
                  onChange={(e) =>
                    setFilter({ ...filter, period: e.target.value as any })
                  }
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800"
                >
                  <option value="all">전체</option>
                  <option value="daily">일간</option>
                  <option value="weekly">주간</option>
                  <option value="monthly">월간</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 내 순위 */}
        {userRanking && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Card variant="elevated" className="border-2 border-blue-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-6 h-6 text-blue-600" />
                  내 순위
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 rounded-full ${getRankColor(userRanking.rank)} flex items-center justify-center text-white text-2xl font-bold`}>
                      {userRanking.rank}
                    </div>
                    <div>
                      <div className="text-xl font-bold">{userRanking.username}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        평균 정답률: {userRanking.averageAccuracy.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">
                      {userRanking.totalScore.toFixed(0)}점
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {userRanking.totalExams}회 시험
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* 랭킹 목록 */}
        <Card>
          <CardHeader>
            <CardTitle>전체 랭킹</CardTitle>
          </CardHeader>
          <CardContent>
            {filteredRankings.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                아직 랭킹 데이터가 없습니다.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredRankings.map((entry, index) => (
                  <motion.div
                    key={entry.userId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div
                      className={`p-4 rounded-lg border-2 transition-all ${
                        entry.userId === currentUser?.id
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center justify-center w-12">
                            {getRankIcon(entry.rank)}
                          </div>
                          <div className={`w-10 h-10 rounded-full ${getRankColor(entry.rank)} flex items-center justify-center text-white font-bold`}>
                            {entry.rank}
                          </div>
                          <div>
                            <div className="font-semibold text-lg">{entry.username}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {entry.level === 'elementary'
                                ? '초졸'
                                : entry.level === 'middle'
                                ? '중졸'
                                : '고졸'}{' '}
                              · 평균 {entry.averageAccuracy.toFixed(1)}%
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-blue-600">
                            {entry.totalScore.toFixed(0)}점
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {entry.correctAnswers} / {entry.totalQuestions} 정답
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
