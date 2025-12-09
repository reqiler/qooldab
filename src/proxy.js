// proxy.js
import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

const NEXTAUTH_SECRET = process.env.NEXTAUTH_SECRET;

export async function proxy(req) {
  const { pathname } = req.nextUrl;

  const isAdminPage = pathname.startsWith('/admin');

  if (isAdminPage || pathname.startsWith('/api/admin')) {

    const token = await getToken({ req, secret: NEXTAUTH_SECRET });

    if (!token) {
      const url = req.nextUrl.clone();
      url.pathname = '/404';
      return NextResponse.rewrite(url);
    }

    if (String(token.role || '').toLowerCase() !== 'admin') {
      const url = req.nextUrl.clone();
      url.pathname = '/404';
      return NextResponse.rewrite(url);
    }

  }

  return NextResponse.next();
}

export const config = {
  // ปรับ matcher ตามที่คุณต้องการ
  matcher: ['/admin/:path*', '/api/:path*'],
};
