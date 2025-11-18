import { NextRequest, NextResponse } from 'next/server';
import { SessionManager } from '@/lib/session';

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    // Simulate authentication delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Simple authentication logic (in production, use proper database and hashing)
    if (username === 'admin' && password === 'password') {
      const sessionData = {
        user: {
          id: 1,
          username: 'admin',
          name: 'Administrator',
          role: 'admin'
        },
        token: 'mock-jwt-token-' + Date.now(),
        isAuthenticated: true
      };

      // Create session dengan cookies
      await SessionManager.createSession(sessionData);

      return NextResponse.json({
        success: true,
        message: 'Login successful!',
        user: sessionData.user,
        token: sessionData.token
      });
    } else {
      return NextResponse.json({
        success: false,
        message: 'Username atau password salah!'
      }, { status: 401 });
    }
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({
      success: false,
      message: 'Terjadi kesalahan server. Silakan coba lagi.'
    }, { status: 500 });
  }
}