import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, LoginCredentials, RegisterData, PasswordResetData, FindUsernameData } from '@/types/user';
import { hashPassword, verifyPassword, hashSecurityAnswer, verifySecurityAnswer } from '@/lib/auth';

interface AuthStore {
  users: User[];
  currentUser: User | null;
  isAuthenticated: boolean;

  // 인증 관련
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; error?: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  findUsername: (data: FindUsernameData) => Promise<{ success: boolean; username?: string; error?: string }>;
  resetPassword: (data: PasswordResetData) => Promise<{ success: boolean; error?: string }>;

  // 사용자 관리
  getUserById: (id: string) => User | undefined;
  getUsersByRole: (role: 'student' | 'teacher') => User[];
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      users: [],
      currentUser: null,
      isAuthenticated: false,

      login: async (credentials) => {
        const { username, password } = credentials;
        const users = get().users;

        const user = users.find(
          (u) => u.username === username || u.email === username
        );

        if (!user) {
          return { success: false, error: '사용자를 찾을 수 없습니다.' };
        }

        if (!verifyPassword(password, user.passwordHash)) {
          return { success: false, error: '비밀번호가 일치하지 않습니다.' };
        }

        set({
          currentUser: user,
          isAuthenticated: true,
          users: users.map((u) =>
            u.id === user.id ? { ...u, lastLoginAt: new Date() } : u
          ),
        });

        return { success: true };
      },

      register: async (data) => {
        const users = get().users;

        // 중복 체크
        if (users.some((u) => u.username === data.username)) {
          return { success: false, error: '이미 사용 중인 아이디입니다.' };
        }

        if (users.some((u) => u.email === data.email)) {
          return { success: false, error: '이미 사용 중인 이메일입니다.' };
        }

        const newUser: User = {
          id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          username: data.username,
          passwordHash: hashPassword(data.password),
          role: data.role,
          email: data.email,
          securityQuestion: data.securityQuestion,
          securityAnswer: hashSecurityAnswer(data.securityAnswer),
          createdAt: new Date(),
        };

        set({
          users: [...users, newUser],
          currentUser: newUser,
          isAuthenticated: true,
        });

        return { success: true };
      },

      logout: () => {
        set({
          currentUser: null,
          isAuthenticated: false,
        });
      },

      findUsername: async (data) => {
        const users = get().users;
        const user = users.find((u) => u.email === data.email);

        if (!user) {
          return { success: false, error: '해당 이메일로 등록된 사용자를 찾을 수 없습니다.' };
        }

        return { success: true, username: user.username };
      },

      resetPassword: async (data) => {
        const users = get().users;
        const user = users.find(
          (u) => (u.username === data.username || u.email === data.username) && u.email === data.email
        );

        if (!user) {
          return { success: false, error: '사용자를 찾을 수 없습니다.' };
        }

        if (!verifySecurityAnswer(data.securityAnswer, user.securityAnswer)) {
          return { success: false, error: '보안 질문 답변이 일치하지 않습니다.' };
        }

        const updatedUsers = users.map((u) =>
          u.id === user.id
            ? { ...u, passwordHash: hashPassword(data.newPassword) }
            : u
        );

        set({ users: updatedUsers });

        return { success: true };
      },

      getUserById: (id) => {
        return get().users.find((u) => u.id === id);
      },

      getUsersByRole: (role) => {
        return get().users.filter((u) => u.role === role);
      },
    }),
    {
      name: 'ged-auth-storage',
    }
  )
);
