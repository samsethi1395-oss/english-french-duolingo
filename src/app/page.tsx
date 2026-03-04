import Link from 'next/link';
import { curriculum } from '@/data/curriculum';

export default function Home() {
  const features = [
    {
      href: '/translate',
      icon: '💬',
      title: 'Text Translation',
      description: 'Translate any English text to French with pronunciation, IPA, and cultural notes.',
      color: 'bg-blue-50 border-blue-200 hover:border-blue-400',
      buttonColor: 'bg-blue-600 hover:bg-blue-700',
    },
    {
      href: '/speech',
      icon: '🎤',
      title: 'Speech Translation',
      description: 'Speak English aloud and hear the French translation spoken back to you.',
      color: 'bg-purple-50 border-purple-200 hover:border-purple-400',
      buttonColor: 'bg-purple-600 hover:bg-purple-700',
    },
    {
      href: '/lessons',
      icon: '📚',
      title: 'Structured Lessons',
      description: 'Work through 30 AI-powered lessons from A1 Complete Beginner to C2 Mastery.',
      color: 'bg-green-50 border-green-200 hover:border-green-400',
      buttonColor: 'bg-green-600 hover:bg-green-700',
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero */}
      <div className="text-center py-8">
        <div className="text-6xl mb-4">🇫🇷</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Learn French with AI</h1>
        <p className="text-xl text-gray-500 max-w-xl mx-auto">
          A Duolingo-style app powered by Claude AI. Translate, speak, and learn through interactive exercises.
        </p>
        <Link
          href="/lessons"
          className="inline-block mt-6 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold rounded-2xl transition-colors shadow-lg shadow-blue-200"
        >
          Start Learning →
        </Link>
      </div>

      {/* Feature cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {features.map((f) => (
          <Link
            key={f.href}
            href={f.href}
            className={`rounded-2xl border-2 p-6 transition-all hover:shadow-md hover:-translate-y-0.5 ${f.color}`}
          >
            <div className="text-4xl mb-3">{f.icon}</div>
            <h2 className="text-lg font-bold text-gray-800 mb-2">{f.title}</h2>
            <p className="text-gray-500 text-sm">{f.description}</p>
          </Link>
        ))}
      </div>

      {/* Curriculum preview */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Curriculum Overview</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {curriculum.map((level) => (
            <Link
              key={level.id}
              href={`/lessons/${level.id}`}
              className={`rounded-xl border-2 p-4 transition-all hover:shadow-sm hover:-translate-y-0.5 ${level.bgColor}`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">{level.emoji}</span>
                <span className={`font-bold ${level.color}`}>{level.id}</span>
              </div>
              <p className="text-sm text-gray-600 font-medium">{level.label}</p>
              <p className="text-xs text-gray-400 mt-1">{level.topics.length} topics</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer note */}
      <div className="text-center text-sm text-gray-400 border-t border-gray-200 pt-6">
        Powered by Claude AI (claude-sonnet-4-6) · Speech features require Chrome or Edge
      </div>
    </div>
  );
}
