'use client';

import { motion } from 'framer-motion';
import { BookOpen, Brain, TrendingUp, Award, Target, BarChart3, CheckCircle2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useAuthStore } from '@/store/auth-store';
import Link from 'next/link';

export default function Home() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const currentUser = useAuthStore((state) => state.currentUser);
  const features = [
    {
      icon: BookOpen,
      title: '기출문제 학습',
      description: '한국교육과정평가원 기출문제를 체계적으로 학습하고 복습할 수 있습니다.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Brain,
      title: '자동 채점 시스템',
      description: '답안을 입력하면 즉시 자동으로 채점하고 상세한 해설을 제공합니다.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: TrendingUp,
      title: '학습 추적',
      description: '학습 진행 상황을 실시간으로 추적하고 시각화하여 보여줍니다.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Award,
      title: '진단 및 평가',
      description: '취약 영역을 분석하고 개인 맞춤형 학습 계획을 제안합니다.',
      color: 'from-orange-500 to-red-500',
    },
  ];

  const levels = [
    {
      name: '초졸 검정고시',
      code: 'elementary',
      description: '초등학교 졸업 학력 검정고시',
      color: 'bg-blue-500',
    },
    {
      name: '중졸 검정고시',
      code: 'middle',
      description: '중학교 졸업 학력 검정고시',
      color: 'bg-purple-500',
    },
    {
      name: '고졸 검정고시',
      code: 'high',
      description: '고등학교 졸업 학력 검정고시',
      color: 'bg-indigo-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="info" size="lg" className="mb-4">
            검정고시 전문 학습 시스템
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
            검정고시 튜터
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            한국교육과정평가원 기출문제 기반의 지능형 학습 추적 및 평가 시스템으로
            <br />
            체계적이고 효율적인 검정고시 준비를 시작하세요.
          </p>
          <div className="flex gap-4 justify-center">
            {isAuthenticated ? (
              <>
                <Link href="/exam">
                  <Button size="lg" variant="primary">
                    <Target className="w-5 h-5 mr-2" />
                    시험 시작하기
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button size="lg" variant="outline">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    대시보드
                  </Button>
                </Link>
                {currentUser?.role === 'teacher' && (
                  <Link href="/teacher/dashboard">
                    <Button size="lg" variant="secondary">
                      <BarChart3 className="w-5 h-5 mr-2" />
                      교사 대시보드
                    </Button>
                  </Link>
                )}
              </>
            ) : (
              <Link href="/auth/login">
                <Button size="lg" variant="primary">
                  로그인
                </Button>
              </Link>
            )}
          </div>
        </motion.div>

        {/* Level Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-gray-100">
            검정고시 유형 선택
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {levels.map((level, index) => (
              <motion.div
                key={level.code}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              >
                <Card hover className="h-full">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg ${level.color} flex items-center justify-center mb-4`}>
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle>{level.name}</CardTitle>
                    <CardDescription>{level.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {isAuthenticated ? (
                      <Link href={`/exam?level=${level.code}`}>
                        <Button variant="primary" className="w-full">
                          시작하기
                        </Button>
                      </Link>
                    ) : (
                      <Link href="/auth/login">
                        <Button variant="primary" className="w-full">
                          로그인 후 시작
                        </Button>
                      </Link>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-gray-100">
            주요 기능
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                >
                  <Card hover className="h-full">
                    <CardHeader>
                      <div
                        className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                      <CardDescription>{feature.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card variant="elevated">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">3</div>
                  <div className="text-gray-600 dark:text-gray-400">검정고시 유형</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-purple-600 mb-2">100+</div>
                  <div className="text-gray-600 dark:text-gray-400">기출문제</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-green-600 mb-2">자동</div>
                  <div className="text-gray-600 dark:text-gray-400">채점 시스템</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-orange-600 mb-2">실시간</div>
                  <div className="text-gray-600 dark:text-gray-400">학습 추적</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
