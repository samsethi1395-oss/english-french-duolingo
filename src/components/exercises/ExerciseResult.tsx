'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

interface Props {
  correct: number;
  total: number;
  xpEarned: number;
  levelId: string;
  onRetry: () => void;
}

export default function ExerciseResult({ correct, total, xpEarned, levelId, onRetry }: Props) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const pct = Math.round((correct / total) * 100);
  const passed = pct >= 60;

  useEffect(() => {
    if (!passed) return;
    const colors = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6'];
    for (let i = 0; i < 50; i++) {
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
        animation-delay: ${Math.random() * 0.8}s;
      `;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3500);
    }
  }, [passed]);

  // Score bar segments
  const segments = Array.from({ length: total }, (_, i) => i < correct);

  return (
    <div ref={canvasRef} className="text-center py-6 space-y-6">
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

      {/* Answer breakdown bar */}
      <div className="flex gap-1.5 justify-center">
        {segments.map((ok, i) => (
          <div
            key={i}
            className={`h-3 flex-1 max-w-[32px] rounded-full ${ok ? 'bg-green-400' : 'bg-red-300'}`}
          />
        ))}
      </div>

      {passed && xpEarned > 0 && (
        <div className="inline-flex items-center gap-2 bg-yellow-50 border border-yellow-200 rounded-full px-6 py-3">
          <span className="text-yellow-500 text-xl">⭐</span>
          <span className="font-bold text-yellow-700">+{xpEarned} XP earned!</span>
        </div>
      )}

      {!passed && (
        <p className="text-sm text-gray-400">Score 60% or higher to earn XP. Give it another go!</p>
      )}

      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={onRetry}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors"
        >
          🔄 Try Again
        </button>
        <Link
          href={`/lessons/${levelId}`}
          className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold transition-colors"
        >
          Back to Level
        </Link>
        <Link
          href="/lessons"
          className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold transition-colors"
        >
          All Lessons
        </Link>
      </div>
    </div>
  );
}
