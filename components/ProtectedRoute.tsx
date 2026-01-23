'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'student' | 'teacher';
}

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const router = useRouter();
  const { isAuthenticated, currentUser } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }

    if (requiredRole && currentUser?.role !== requiredRole) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, currentUser, requiredRole, router]);

  if (!isAuthenticated) {
    return null;
  }

  if (requiredRole && currentUser?.role !== requiredRole) {
    return null;
  }

  return <>{children}</>;
}
