'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

interface Props {
  correct: number;
  total: number;
  xpEarned: number;
  levelId: string;
}

export default function ExerciseResult({ correct, total, xpEarned, levelId }: Props) {
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simple confetti: create colored divs
    const container = canvasRef.current;
    if (!container) return;
    const colors = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6'];
    for (let i = 0; i < 40; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.cssText = `
        position: fixed;
        top: 0;
        left: ${Math.random() * 100}vw;
        width: ${6 + Math.random() * 8}px;
        height: ${6 + Math.random() * 8}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        pointer-events: none;
        z-index: 9999;
        animation-delay: ${Math.random() * 1}s;
      `;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3500);
    }
  }, []);

  const pct = Math.round((correct / total) * 100);
  const passed = pct >= 60;

  return (
    <div ref={canvasRef} className="text-center py-8 space-y-6">
      <div className={`text-6xl ${passed ? 'animate-bounce' : ''}`}>
        {passed ? (pct === 100 ? '🏆' : '🎉') : '📚'}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-1">
          {passed ? 'Lesson Complete!' : 'Keep Practicing!'}
        </h2>
        <p className="text-gray-500">
          {correct} of {total} correct — {pct}%
        </p>
      </div>

      {passed && (
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-6 py-3">
          <span className="text-yellow-500 text-xl">⭐</span>
          <span className="font-bold text-blue-700">+{xpEarned} XP earned!</span>
        </div>
      )}

      <div className="flex gap-3 justify-center">
        <Link
          href={`/lessons/${levelId}`}
          className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold transition-colors"
        >
          Back to Level
        </Link>
        <Link
          href="/lessons"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors"
        >
          All Lessons
        </Link>
      </div>
    </div>
  );
}
