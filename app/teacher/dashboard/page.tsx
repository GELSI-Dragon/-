'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, TrendingUp, Award, BarChart3, BookOpen, Target } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/auth-store';
import { useExamStore } from '@/store/exam-store';
import { useProgressStore } from '@/store/progress-store';
import { getSubjectsByLevel } from '@/data/subjects';
import type { GedLevel } from '@/types/ged';
import Link from 'next/link';

export default function TeacherDashboardPage() {
  const currentUser = useAuthStore((state) => state.currentUser);
  const getUsersByRole = useAuthStore((state) => state.getUsersByRole);
  const { examResults } = useExamStore();
  const { progress } = useProgressStore();

  const [selectedLevel, setSelectedLevel] = useState<GedLevel>('elementary');
  const [selectedSubject, setSelectedSubject] = useState<string>('');

  const students = getUsersByRole('student');
  const subjects = getSubjectsByLevel(selectedLevel);

  // 학생별 통계 계산
  const studentStats = students.map((student) => {
    const studentExams = examResults.filter((r) => r.userId === student.id);
    const studentProgress = Object.values(progress).filter(
      (p) => p.subject === selectedSubject || !selectedSubject
    );

    const totalExams = studentExams.length;
    const totalQuestions = studentExams.reduce((sum, r) => sum + r.totalQuestions, 0);
    const correctAnswers = studentExams.reduce((sum, r) => sum + r.correctAnswers, 0);
    const averageAccuracy =
      totalExams > 0
        ? studentExams.reduce((sum, r) => sum + r.accuracy, 0) / totalExams
        : 0;

    const masteredCount = studentProgress.filter((p) => p.masteryLevel === 5).length;
    const learningCount = studentProgress.filter(
      (p) => p.masteryLevel > 0 && p.masteryLevel < 5
    ).length;

    // 과목별 평균
    const subjectAverages = subjects.map((subject) => {
      const subjectExams = studentExams.filter((r) => r.subject === subject);
      const subjectAvg =
        subjectExams.length > 0
          ? subjectExams.reduce((sum, r) => sum + r.accuracy, 0) / subjectExams.length
          : 0;
      return { subject, average: subjectAvg };
    });

    return {
      student,
      totalExams,
      totalQuestions,
      correctAnswers,
      averageAccuracy,
      masteredCount,
      learningCount,
      subjectAverages,
      lastExamDate:
        studentExams.length > 0
          ? studentExams[0].createdAt
          : undefined,
    };
  });

  // 과목별 전체 평균
  const overallSubjectAverages = subjects.map((subject) => {
    const allSubjectExams = examResults.filter(
      (r) => r.subject === subject && r.level === selectedLevel
    );
    const avg =
      allSubjectExams.length > 0
        ? allSubjectExams.reduce((sum, r) => sum + r.accuracy, 0) / allSubjectExams.length
        : 0;
    return { subject, average: avg };
  });

  if (currentUser?.role !== 'teacher') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
              교사 권한이 필요합니다.
            </p>
            <Link href="/dashboard">
              <Button variant="primary">학생 대시보드로 이동</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              홈으로
            </Button>
          </Link>
          <h1 className="text-4xl font-bold mb-2 gradient-text">교사 대시보드</h1>
          <p className="text-gray-600 dark:text-gray-400">
            학생들의 학습 진행 상황을 확인하고 관리하세요
          </p>
        </div>

        {/* 필터 */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-wrap gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">검정고시 유형</label>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value as GedLevel)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800"
                >
                  <option value="elementary">초졸</option>
                  <option value="middle">중졸</option>
                  <option value="high">고졸</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">과목</label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800"
                >
                  <option value="">전체</option>
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 전체 통계 */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-8 h-8 text-blue-600" />
                <div>
                  <div className="text-3xl font-bold">{students.length}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">전체 학생</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <BarChart3 className="w-8 h-8 text-green-600" />
                <div>
                  <div className="text-3xl font-bold">
                    {overallSubjectAverages.length > 0
                      ? (
                          overallSubjectAverages.reduce((sum, s) => sum + s.average, 0) /
                          overallSubjectAverages.length
                        ).toFixed(1)
                      : '0.0'}
                    %
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">전체 평균 정답률</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <BookOpen className="w-8 h-8 text-purple-600" />
                <div>
                  <div className="text-3xl font-bold">
                    {examResults.filter((r) => r.level === selectedLevel).length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">총 시험 횟수</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Award className="w-8 h-8 text-yellow-600" />
                <div>
                  <div className="text-3xl font-bold">
                    {studentStats.filter((s) => s.averageAccuracy >= 80).length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">우수 학생 (80% 이상)</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 과목별 전체 평균 */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>과목별 전체 평균 정답률</CardTitle>
            <CardDescription>
              {selectedLevel === 'elementary'
                ? '초졸'
                : selectedLevel === 'middle'
                ? '중졸'
                : '고졸'}{' '}
              검정고시 과목별 평균
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
              {overallSubjectAverages.map((item) => (
                <div
                  key={item.subject}
                  className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg text-center"
                >
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    {item.subject}
                  </div>
                  <div className="text-2xl font-bold text-blue-600">
                    {item.average.toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 학생별 상세 정보 */}
        <Card>
          <CardHeader>
            <CardTitle>학생별 학습 현황</CardTitle>
            <CardDescription>각 학생의 진행 상황, 숙련도, 채점 상태를 확인하세요</CardDescription>
          </CardHeader>
          <CardContent>
            {studentStats.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                등록된 학생이 없습니다.
              </div>
            ) : (
              <div className="space-y-4">
                {studentStats.map((stat, index) => (
                  <motion.div
                    key={stat.student.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card variant="outlined">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="text-xl font-bold mb-1">{stat.student.username}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {stat.totalExams}회 시험 · 평균 {stat.averageAccuracy.toFixed(1)}%
                            </div>
                          </div>
                          <Badge
                            variant={
                              stat.averageAccuracy >= 80
                                ? 'success'
                                : stat.averageAccuracy >= 60
                                ? 'warning'
                                : 'danger'
                            }
                          >
                            {stat.averageAccuracy >= 80
                              ? '우수'
                              : stat.averageAccuracy >= 60
                              ? '양호'
                              : '보통'}
                          </Badge>
                        </div>

                        <div className="grid md:grid-cols-4 gap-4 mb-4">
                          <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                              완전 숙달
                            </div>
                            <div className="text-2xl font-bold text-blue-600">
                              {stat.masteredCount}개
                            </div>
                          </div>
                          <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                              학습 중
                            </div>
                            <div className="text-2xl font-bold text-yellow-600">
                              {stat.learningCount}개
                            </div>
                          </div>
                          <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                              총 정답
                            </div>
                            <div className="text-2xl font-bold text-green-600">
                              {stat.correctAnswers}개
                            </div>
                          </div>
                          <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                              총 문제
                            </div>
                            <div className="text-2xl font-bold text-purple-600">
                              {stat.totalQuestions}개
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="text-sm font-medium mb-2">과목별 평균</div>
                          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2">
                            {stat.subjectAverages.map((item) => (
                              <div
                                key={item.subject}
                                className="p-2 bg-gray-50 dark:bg-gray-800 rounded text-center"
                              >
                                <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                                  {item.subject}
                                </div>
                                <div className="text-sm font-bold text-blue-600">
                                  {item.average.toFixed(0)}%
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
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
