// src/proxy.js (या प्रोजेक्ट के root फोल्डर में proxy.js)

import { NextResponse } from 'next/server';

// ⚡ FIX: function का नाम middleware से बदलकर proxy कर दिया गया है
export function proxy(request) {
  const url = request.nextUrl;
  
  const referer = request.headers.get('referer');
  const origin = url.origin;

  const protectedPaths =[
    '/explore', 
    '/Insights',
    // '/contact',
    '/About',
    '/login',
    '/signup',
    '/forgot-password',
    '/post-job',
    '/privacy',
    '/Remote',
    '/Terms',
    '/verify-email'

    // '/dashboard' (भविष्य में जो भी पेज ब्लॉक करने हों, यहाँ कॉमा लगाकर डाल दें)
  ];

  const isProtectedPath = protectedPaths.some((path) => url.pathname.startsWith(path));

  if (isProtectedPath) {
    if (!referer || !referer.startsWith(origin)) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};