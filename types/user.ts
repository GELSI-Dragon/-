// 사용자 관련 타입 정의

export type UserRole = 'student' | 'teacher';

export interface User {
  id: string;
  username: string; // 이메일 주소 또는 사용자명
  passwordHash: string; // 해시된 비밀번호
  role: UserRole;
  email: string; // 아이디 찾기용 이메일
  securityQuestion: string; // 보안 질문
  securityAnswer: string; // 보안 질문 답변 (해시)
  createdAt: Date;
  lastLoginAt?: Date;
}

export interface Student extends User {
  role: 'student';
  level?: 'elementary' | 'middle' | 'high'; // 검정고시 유형
  teacherId?: string; // 담당 교사 ID
}

export interface Teacher extends User {
  role: 'teacher';
  students: string[]; // 학생 ID 목록
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  password: string;
  email: string;
  securityQuestion: string;
  securityAnswer: string;
  role: UserRole;
}

export interface PasswordResetData {
  username: string;
  email: string;
  securityAnswer: string;
  newPassword: string;
}

export interface FindUsernameData {
  email: string;
}
