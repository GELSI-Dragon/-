'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useProgressStore } from '@/store/progress-store';
import { sampleQuestions } from '@/data/sample-questions';
import type { GedQuestion } from '@/types/ged';
import Link from 'next/link';

export default function LearnPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const { updateProgress } = useProgressStore();

  const questions = sampleQuestions;
  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (answer: string | number) => {
    setSelectedAnswer(answer);
  };

  const handleCheck = () => {
    if (selectedAnswer === null) return;

    const correct = selectedAnswer === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);

    // 진행 상황 업데이트
    updateProgress(
      currentQuestion.id,
      correct,
      currentQuestion.level,
      currentQuestion.subject
    );
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setIsCorrect(false);
    }
  };

  const handleReset = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setIsCorrect(false);
  };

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
          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                문제 {currentQuestionIndex + 1} / {questions.length}
              </span>
              <Badge variant="info">
                {Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}% 진행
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
                  <div className="space-y-3 mb-6">
                    {currentQuestion.options.map((option, index) => {
                      const isSelected = selectedAnswer === option;
                      const isCorrectOption = option === currentQuestion.correctAnswer;
                      let borderColor = 'border-gray-200 dark:border-gray-700';

                      if (showResult) {
                        if (isCorrectOption) {
                          borderColor = 'border-green-500 bg-green-50 dark:bg-green-900/20';
                        } else if (isSelected && !isCorrect) {
                          borderColor = 'border-red-500 bg-red-50 dark:bg-red-900/20';
                        }
                      } else if (isSelected) {
                        borderColor = 'border-blue-600 bg-blue-50 dark:bg-blue-900/20';
                      }

                      return (
                        <motion.button
                          key={index}
                          onClick={() => !showResult && handleAnswerSelect(option)}
                          disabled={showResult}
                          className={`w-full p-4 text-left rounded-lg border-2 transition-all ${borderColor} ${
                            showResult ? '' : 'hover:border-gray-300 dark:hover:border-gray-600'
                          }`}
                          whileHover={showResult ? {} : { scale: 1.02 }}
                          whileTap={showResult ? {} : { scale: 0.98 }}
                        >
                          <div className="flex items-center">
                            <div
                              className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
                                isSelected
                                  ? showResult && isCorrectOption
                                    ? 'border-green-500 bg-green-500'
                                    : showResult && !isCorrect
                                    ? 'border-red-500 bg-red-500'
                                    : 'border-blue-600 bg-blue-600'
                                  : 'border-gray-300 dark:border-gray-600'
                              }`}
                            >
                              {isSelected && (
                                <div className="w-3 h-3 rounded-full bg-white" />
                              )}
                            </div>
                            <span className="text-lg">{option}</span>
                            {showResult && isCorrectOption && (
                              <CheckCircle2 className="w-5 h-5 text-green-600 ml-auto" />
                            )}
                            {showResult && isSelected && !isCorrect && (
                              <XCircle className="w-5 h-5 text-red-600 ml-auto" />
                            )}
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mb-6">
                    <p className="text-gray-600 dark:text-gray-400">
                      주관식 문제입니다. 답안을 입력해주세요.
                    </p>
                  </div>
                )}

                {showResult && currentQuestion.explanation && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg mb-6"
                  >
                    <div className="flex items-start">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 flex-shrink-0 ${
                          isCorrect
                            ? 'bg-green-500'
                            : 'bg-red-500'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-white" />
                        ) : (
                          <XCircle className="w-5 h-5 text-white" />
                        )}
                      </div>
                      <div>
                        <div
                          className={`font-semibold mb-2 ${
                            isCorrect ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'
                          }`}
                        >
                          {isCorrect ? '정답입니다!' : '오답입니다.'}
                        </div>
                        <div className="text-gray-700 dark:text-gray-300">
                          <strong>해설:</strong> {currentQuestion.explanation}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                <div className="flex gap-4 justify-end">
                  {!showResult ? (
                    <Button
                      variant="primary"
                      onClick={handleCheck}
                      disabled={selectedAnswer === null}
                      size="lg"
                    >
                      정답 확인
                    </Button>
                  ) : (
                    <>
                      {currentQuestionIndex < questions.length - 1 ? (
                        <Button variant="primary" onClick={handleNext} size="lg">
                          다음 문제
                        </Button>
                      ) : (
                        <Button variant="primary" onClick={handleReset} size="lg">
                          <RotateCcw className="w-4 h-4 mr-2" />
                          처음부터
                        </Button>
                      )}
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
