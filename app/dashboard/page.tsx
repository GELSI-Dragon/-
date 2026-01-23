'use client';

import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Award, Target, CheckCircle2, Clock, BookOpen } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useExamStore } from '@/store/exam-store';
import { useProgressStore } from '@/store/progress-store';
import { useAuthStore } from '@/store/auth-store';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();
  const { examResults, getAverageAccuracy } = useExamStore();
  const { progress, getMasteryCount } = useProgressStore();
  const { currentUser, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const totalQuestions = Object.keys(progress).length;
  const masteredCount = getMasteryCount(5);
  const learningCount = Object.values(progress).filter(
    (p) => p.masteryLevel > 0 && p.masteryLevel < 5
  ).length;

  const totalReviews = Object.values(progress).reduce((sum, p) => sum + p.reviewCount, 0);
  const totalCorrect = Object.values(progress).reduce((sum, p) => sum + p.correctCount, 0);
  const accuracy = totalReviews > 0 ? (totalCorrect / totalReviews) * 100 : 0;

  const completionPercentage = totalQuestions > 0 ? (masteredCount / totalQuestions) * 100 : 0;

  const examTotal = examResults.reduce((sum, r) => sum + r.totalQuestions, 0);
  const examCorrect = examResults.reduce((sum, r) => sum + r.correctAnswers, 0);
  const examAccuracy = examTotal > 0 ? (examCorrect / examTotal) * 100 : 0;

  const stats = [
    {
      label: '완전 숙달',
      value: masteredCount,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      icon: Award,
    },
    {
      label: '학습 중',
      value: learningCount,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
      icon: BookOpen,
    },
    {
      label: '총 복습 횟수',
      value: totalReviews,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      icon: TrendingUp,
    },
    {
      label: '평균 정답률',
      value: `${accuracy.toFixed(1)}%`,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      icon: BarChart3,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold mb-2 gradient-text">학습 대시보드</h1>
                <p className="text-gray-600 dark:text-gray-400">
                  {currentUser?.username}님, 학습 진행 상황과 통계를 한눈에 확인하세요
                </p>
              </div>
              <div className="flex gap-2">
                {currentUser?.role === 'teacher' && (
                  <Link href="/teacher/dashboard">
                    <Button variant="secondary">교사 대시보드</Button>
                  </Link>
                )}
                <Link href="/ranking">
                  <Button variant="outline">랭킹</Button>
                </Link>
                <Link href="/">
                  <Button variant="outline">홈으로</Button>
                </Link>
                <Button variant="ghost" onClick={handleLogout}>
                  로그아웃
                </Button>
              </div>
            </div>
        </motion.div>

        {/* Progress Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Target className="w-8 h-8 text-blue-600" />
                <CardTitle>전체 진행 상황</CardTitle>
              </div>
              <CardDescription>학습 완료율과 숙달도 현황</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-medium">완료율</span>
                  <span className="text-3xl font-bold text-blue-600">
                    {completionPercentage.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                  <motion.div
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 h-4 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${completionPercentage}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-4xl font-bold text-green-600 mb-2">{masteredCount}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">완전 숙달</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-4xl font-bold text-yellow-600 mb-2">{learningCount}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">학습 중</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="text-4xl font-bold text-gray-600 dark:text-gray-400 mb-2">
                    {totalQuestions}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">총 문제</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <Card hover>
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center mb-4`}>
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <div className={`text-3xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Exam Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-8 h-8 text-indigo-600" />
                  <CardTitle>시험 통계</CardTitle>
                </div>
                <Link href="/exam">
                  <Button variant="primary">시험 보러가기</Button>
                </Link>
              </div>
              <CardDescription>최근 시험 결과 및 통계</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">총 문항</div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {examTotal}개
                  </div>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">총 정답</div>
                  <div className="text-2xl font-bold text-green-600">{examCorrect}개</div>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">평균 정답률</div>
                  <div className="text-2xl font-bold text-indigo-600">
                    {examAccuracy.toFixed(1)}%
                  </div>
                </div>
              </div>

              {examResults.length === 0 ? (
                <div className="p-8 text-center bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">
                    아직 시험 기록이 없습니다. 시험을 시작해보세요!
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {examResults.slice(0, 5).map((result, index) => (
                    <motion.div
                      key={result.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                    >
                      <div>
                        <div className="font-medium text-gray-900 dark:text-gray-100">
                          {result.subject} - {result.level === 'elementary' ? '초졸' : result.level === 'middle' ? '중졸' : '고졸'}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {new Date(result.createdAt).toLocaleDateString('ko-KR')}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-indigo-600">
                          {result.accuracy.toFixed(1)}%
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {result.correctAnswers} / {result.totalQuestions}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>빠른 액션</CardTitle>
              <CardDescription>자주 사용하는 기능으로 빠르게 이동</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Link href="/exam">
                  <Button variant="primary" className="w-full">
                    <Target className="w-5 h-5 mr-2" />
                    시험 시작
                  </Button>
                </Link>
                <Link href="/learn">
                  <Button variant="secondary" className="w-full">
                    <BookOpen className="w-5 h-5 mr-2" />
                    학습하기
                  </Button>
                </Link>
                <Link href="/ranking">
                  <Button variant="outline" className="w-full">
                    <Award className="w-5 h-5 mr-2" />
                    랭킹
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
