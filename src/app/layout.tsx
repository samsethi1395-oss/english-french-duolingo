import type { Metadata } from 'next';
import './globals.css';
import { UserProgressProvider } from '@/context/UserProgressContext';
import Navbar from '@/components/layout/Navbar';

export const metadata: Metadata = {
  title: 'FrenchAI — Learn French with AI',
  description: 'A Duolingo-style English to French learning app powered by Claude AI. Translate text, practice with speech, and work through A1–C2 lessons.',
  keywords: ['French', 'language learning', 'AI', 'translation'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <UserProgressProvider>
          <Navbar />
          <main className="max-w-5xl mx-auto px-4 py-8">
            {children}
          </main>
        </UserProgressProvider>
      </body>
    </html>
  );
}
