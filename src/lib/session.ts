import { cookies } from 'next/headers';

export interface SessionData {
  user: {
    id: number;
    username: string;
    name: string;
    role: string;
  };
  token: string;
  isAuthenticated: boolean;
}

export class SessionManager {
  private static readonly TOKEN_KEY = 'auth-token';
  private static readonly USER_KEY = 'user-data';
  private static readonly SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

  // Server-side session management
  static async createSession(sessionData: SessionData): Promise<void> {
    const cookieStore = await cookies();
    
    // Set token cookie
    cookieStore.set(this.TOKEN_KEY, sessionData.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: this.SESSION_DURATION / 1000,
      path: '/',
    });

    // Set user data cookie
    cookieStore.set(this.USER_KEY, JSON.stringify(sessionData.user), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: this.SESSION_DURATION / 1000,
      path: '/',
    });
  }

  static async getSession(): Promise<SessionData | null> {
    const cookieStore = await cookies();
    const token = cookieStore.get(this.TOKEN_KEY)?.value;
    const userData = cookieStore.get(this.USER_KEY)?.value;

    if (!token || !userData) {
      return null;
    }

    try {
      const user = JSON.parse(userData);
      return {
        user,
        token,
        isAuthenticated: true,
      };
    } catch (error) {
      console.error('Error parsing session data:', error);
      return null;
    }
  }

  static async clearSession(): Promise<void> {
    const cookieStore = await cookies();
    
    cookieStore.delete(this.TOKEN_KEY);
    cookieStore.delete(this.USER_KEY);
  }

  // Client-side session management
  static getClientSession(): SessionData | null {
    if (typeof window === 'undefined') return null;

    const token = document.cookie
      .split('; ')
      .find(row => row.startsWith(`${this.TOKEN_KEY}=`))
      ?.split('=')[1];

    const userData = document.cookie
      .split('; ')
      .find(row => row.startsWith(`${this.USER_KEY}=`))
      ?.split('=')[1];

    if (!token || !userData) {
      return null;
    }

    try {
      const user = JSON.parse(decodeURIComponent(userData));
      return {
        user,
        token,
        isAuthenticated: true,
      };
    } catch (error) {
      console.error('Error parsing client session data:', error);
      return null;
    }
  }

  static setClientSession(sessionData: SessionData): void {
    if (typeof window === 'undefined') return;

    const expires = new Date();
    expires.setTime(expires.getTime() + this.SESSION_DURATION);

    // Set token cookie
    document.cookie = `${this.TOKEN_KEY}=${sessionData.token}; expires=${expires.toUTCString()}; path=/; sameSite=lax${process.env.NODE_ENV === 'production' ? '; secure' : ''}`;

    // Set user data cookie
    document.cookie = `${this.USER_KEY}=${encodeURIComponent(JSON.stringify(sessionData.user))}; expires=${expires.toUTCString()}; path=/; sameSite=lax${process.env.NODE_ENV === 'production' ? '; secure' : ''}`;
  }

  static clearClientSession(): void {
    if (typeof window === 'undefined') return;

    document.cookie = `${this.TOKEN_KEY}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    document.cookie = `${this.USER_KEY}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  }
}