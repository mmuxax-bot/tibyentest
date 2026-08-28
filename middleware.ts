import {NextResponse} from 'next/server';
import type {NextRequest} from 'next/server';
export function middleware(req:NextRequest){
 const h=new Headers(req.headers); h.set('x-content-type-options','nosniff'); h.set('x-frame-options','DENY'); h.set('referrer-policy','strict-origin-when-cross-origin'); h.set('permissions-policy','camera=(), microphone=(), geolocation=()');
 const res=NextResponse.next({request:{headers:h}}); res.headers.set('X-Content-Type-Options','nosniff'); res.headers.set('X-Frame-Options','DENY'); res.headers.set('Referrer-Policy','strict-origin-when-cross-origin'); return res;
}
export const config={matcher:['/((?!_next/static|_next/image|favicon.ico).*)']};
