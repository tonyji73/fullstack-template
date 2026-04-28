'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import { clearToken, isLoggedIn } from '@/lib/auth';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => { setLoggedIn(isLoggedIn()); }, []);

  function logout() {
    clearToken();
    setLoggedIn(false);
    router.push('/');
  }

  return (
    <nav className="border-b bg-white sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* 커스터마이즈: 앱 이름 */}
        <Link href="/" className="font-bold text-lg tracking-tight">
          {{APP_NAME}}
        </Link>
        <div className="flex items-center gap-3">
          {loggedIn ? (
            <>
              {/* 커스터마이즈: 새 항목 등록 링크 */}
              <Link href="/items/new" className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}>
                등록
              </Link>
              <Button variant="outline" size="sm" onClick={logout}>로그아웃</Button>
            </>
          ) : (
            <>
              <Link href="/login" className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}>로그인</Link>
              <Link href="/register" className={cn(buttonVariants({ size: 'sm' }))}>회원가입</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
