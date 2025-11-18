'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SessionManager, SessionData } from '@/lib/session';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ProtectedRouteProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export default function ProtectedRoute({ children, fallback }: ProtectedRouteProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [session, setSession] = useState<SessionData | null>(null);
  const router = useRouter();

  useEffect(() => {
    const checkSession = () => {
      const currentSession = SessionManager.getClientSession();
      setSession(currentSession);
      setIsLoading(false);

      if (!currentSession || !currentSession.isAuthenticated) {
        // Redirect to login dengan parameter
        const currentPath = window.location.pathname;
        router.push(`/?redirect=${encodeURIComponent(currentPath)}`);
      }
    };

    checkSession();
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-cyan-300">Memverifikasi autentikasi...</p>
        </div>
      </div>
    );
  }

  if (!session || !session.isAuthenticated) {
    return fallback || (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <Card className="bg-slate-800/90 border-cyan-500/30 max-w-md mx-4">
          <CardHeader className="text-center">
            <CardTitle className="text-cyan-400">Akses Ditolak</CardTitle>
            <CardDescription className="text-gray-400">
              Anda harus login terlebih dahulu untuk mengakses halaman ini.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button
              onClick={() => router.push('/')}
              className="bg-cyan-600 hover:bg-cyan-700 text-white"
            >
              Login Sekarang
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}

// Hook untuk mengakses session data
export function useSession() {
  const [session, setSession] = useState<SessionData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkSession = () => {
      const currentSession = SessionManager.getClientSession();
      setSession(currentSession);
      setIsLoading(false);
    };

    checkSession();

    // Listen for storage changes (untuk sync antar tabs)
    const handleStorageChange = () => {
      checkSession();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('focus', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('focus', handleStorageChange);
    };
  }, []);

  const logout = () => {
    SessionManager.clearClientSession();
    setSession(null);
    window.location.href = '/';
  };

  return {
    session,
    isLoading,
    isAuthenticated: !!session?.isAuthenticated,
    user: session?.user || null,
    logout,
  };
}