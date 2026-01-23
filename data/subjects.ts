import type { GedLevel } from '@/types/ged';

// 검정고시별 과목 정의
export const SUBJECTS_BY_LEVEL: Record<GedLevel, string[]> = {
  elementary: ['국어', '수학', '사회', '과학', '영어', '도덕'],
  middle: ['국어', '수학', '사회', '과학', '영어', '도덕'],
  high: ['국어', '수학', '사회', '과학', '영어', '도덕', '한국사'],
};

export const ALL_SUBJECTS = [
  '국어',
  '수학',
  '사회',
  '과학',
  '영어',
  '도덕',
  '한국사',
] as const;

export type Subject = typeof ALL_SUBJECTS[number];

export function getSubjectsByLevel(level: GedLevel): string[] {
  return SUBJECTS_BY_LEVEL[level];
}

export function isValidSubjectForLevel(level: GedLevel, subject: string): boolean {
  return SUBJECTS_BY_LEVEL[level].includes(subject);
}
