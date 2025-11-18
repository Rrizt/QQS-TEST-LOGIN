import { NextRequest, NextResponse } from 'next/server';
import { SessionManager } from '@/lib/session';

export async function POST(request: NextRequest) {
  try {
    // Clear session cookies
    await SessionManager.clearSession();

    return NextResponse.json({
      success: true,
      message: 'Logout successful!'
    });
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json({
      success: false,
      message: 'Terjadi kesalahan saat logout.'
    }, { status: 500 });
  }
}