'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useExamStore } from '@/store/exam-store';
import { useProgressStore } from '@/store/progress-store';
import { useAuthStore } from '@/store/auth-store';
import { sampleQuestions } from '@/data/sample-questions';
import type { GedQuestion, UserAnswer, ExamResult, GedLevel } from '@/types/ged';
import Link from 'next/link';

export default function ExamPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | number | null>(null);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [startTime] = useState(Date.now());

  const { addExamResult } = useExamStore();
  const { updateProgress } = useProgressStore();

  // URL 파라미터에서 level 가져오기 (실제로는 useSearchParams 사용)
  const [level] = useState<GedLevel>('elementary');
  const questions = sampleQuestions.filter((q) => q.level === level);
  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (answer: string | number) => {
    setSelectedAnswer(answer);
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    const answer: UserAnswer = {
      questionId: currentQuestion.id,
      userAnswer: selectedAnswer,
      isCorrect,
      timestamp: new Date(),
    };

    const newAnswers = [...userAnswers, answer];
    setUserAnswers(newAnswers);

    // 진행 상황 업데이트
    updateProgress(currentQuestion.id, isCorrect, currentQuestion.level, currentQuestion.subject);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
    } else {
      // 시험 완료
      const endTime = Date.now();
      const timeSpent = Math.floor((endTime - startTime) / 1000);
      const correctAnswers = newAnswers.filter((a) => a.isCorrect).length;
      const accuracy = (correctAnswers / questions.length) * 100;

      const currentUser = useAuthStore.getState().currentUser;
      const result: ExamResult = {
        id: `exam-${Date.now()}`,
        examId: `exam-${level}-${Date.now()}`,
        userId: currentUser?.id || 'anonymous',
        level,
        subject: currentQuestion.subject,
        totalQuestions: questions.length,
        correctAnswers,
        wrongAnswers: questions.length - correctAnswers,
        accuracy,
        timeSpent,
        answers: newAnswers,
        createdAt: new Date(),
        completedAt: new Date(),
      };

      addExamResult(result);
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const correctCount = userAnswers.filter((a) => a.isCorrect).length;
    const accuracy = (correctCount / questions.length) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto"
          >
            <Card variant="elevated">
              <CardHeader className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <CheckCircle2 className="w-12 h-12 text-white" />
                </motion.div>
                <CardTitle className="text-3xl">시험 완료!</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-8">
                  <div className="text-6xl font-bold text-blue-600 mb-2">{accuracy.toFixed(1)}%</div>
                  <div className="text-gray-600 dark:text-gray-400">
                    {correctCount} / {questions.length} 정답
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
                    <div className="text-2xl font-bold text-green-600">{correctCount}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">정답</div>
                  </div>
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg text-center">
                    <div className="text-2xl font-bold text-red-600">
                      {questions.length - correctCount}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">오답</div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Link href="/dashboard" className="flex-1">
                    <Button variant="primary" className="w-full">
                      대시보드 보기
                    </Button>
                  </Link>
                  <Link href="/exam" className="flex-1">
                    <Button variant="outline" className="w-full">
                      다시 시험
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              돌아가기
            </Button>
          </Link>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                문제 {currentQuestionIndex + 1} / {questions.length}
              </span>
              <Badge variant="info">
                {Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}% 완료
              </Badge>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{
                  width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
                }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Question Card */}
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <Card variant="elevated" className="mb-6">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="default">
                    {currentQuestion.subject} - {currentQuestion.category || '일반'}
                  </Badge>
                  <Badge
                    variant={
                      currentQuestion.difficulty === 'easy'
                        ? 'success'
                        : currentQuestion.difficulty === 'medium'
                        ? 'warning'
                        : 'danger'
                    }
                  >
                    {currentQuestion.difficulty === 'easy'
                      ? '쉬움'
                      : currentQuestion.difficulty === 'medium'
                      ? '보통'
                      : '어려움'}
                  </Badge>
                </div>
                <CardTitle className="text-2xl">{currentQuestion.question}</CardTitle>
              </CardHeader>
              <CardContent>
                {currentQuestion.options ? (
                  <div className="space-y-3">
                    {currentQuestion.options.map((option, index) => (
                      <motion.button
                        key={index}
                        onClick={() => handleAnswerSelect(option)}
                        className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                          selectedAnswer === option
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-center">
                          <div
                            className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
                              selectedAnswer === option
                                ? 'border-blue-600 bg-blue-600'
                                : 'border-gray-300 dark:border-gray-600'
                            }`}
                          >
                            {selectedAnswer === option && (
                              <div className="w-3 h-3 rounded-full bg-white" />
                            )}
                          </div>
                          <span className="text-lg">{option}</span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-600 dark:text-gray-400">
                      주관식 문제입니다. 답안을 입력해주세요.
                    </p>
                  </div>
                )}

                <div className="mt-6 flex justify-end">
                  <Button
                    variant="primary"
                    onClick={handleNext}
                    disabled={selectedAnswer === null}
                    size="lg"
                  >
                    {currentQuestionIndex < questions.length - 1 ? '다음 문제' : '시험 완료'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
