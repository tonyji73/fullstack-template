import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const geist = Geist({ subsets: ['latin'] });

// 커스터마이즈: 메타데이터
export const metadata: Metadata = {
  title: '{{APP_NAME}}',
  description: '{{APP_DESCRIPTION}}',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${geist.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="max-w-5xl mx-auto px-4 py-8 w-full">{children}</main>
      </body>
    </html>
  );
}
