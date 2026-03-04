'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUserProgress } from '@/context/UserProgressContext';

export default function Navbar() {
  const pathname = usePathname();
  const { progress } = useUserProgress();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/translate', label: 'Translate' },
    { href: '/speech', label: 'Speech' },
    { href: '/lessons', label: 'Lessons' },
    { href: '/progress', label: 'Progress' },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl text-blue-600 hover:text-blue-700 transition-colors">
          🇫🇷 FrenchAI
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                pathname === href
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3 text-sm font-medium">
          <span className="text-orange-500">🔥 {progress.streak}</span>
          <span className="text-blue-600">⭐ {progress.xp} XP</span>
        </div>
      </div>
    </nav>
  );
}
