'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useUserProgress } from '@/context/UserProgressContext';
import { curriculum } from '@/data/curriculum';

export default function ProgressPage() {
  const { progress, resetProgress, isTopicComplete } = useUserProgress();
  const [showConfirm, setShowConfirm] = useState(false);

  const totalTopics = curriculum.reduce((sum, l) => sum + l.topics.length, 0);
  const completedTopics = progress.completedTopics.length;
  const overallPct = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  const handleReset = () => {
    resetProgress();
    setShowConfirm(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Progress</h1>
        <p className="text-gray-500">Track your French learning journey from A1 to C2.</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 text-center">
          <p className="text-3xl font-bold text-blue-600">{progress.xp}</p>
          <p className="text-sm text-gray-500 mt-1">Total XP</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 text-center">
          <p className="text-3xl font-bold text-orange-500">{progress.streak}</p>
          <p className="text-sm text-gray-500 mt-1">Day Streak 🔥</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 text-center">
          <p className="text-3xl font-bold text-green-600">{completedTopics}</p>
          <p className="text-sm text-gray-500 mt-1">Topics Done</p>
        </div>
      </div>

      {/* Overall progress bar */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
        <div className="flex justify-between items-center mb-3">
          <p className="font-semibold text-gray-800">Overall Completion</p>
          <p className="font-bold text-gray-600">{overallPct}%</p>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-green-400 h-4 rounded-full transition-all duration-700"
            style={{ width: `${overallPct}%` }}
          />
        </div>
        <p className="text-sm text-gray-400 mt-2">{completedTopics} of {totalTopics} topics completed</p>
      </div>

      {/* Per-level breakdown */}
      <div className="space-y-3">
        <h2 className="font-bold text-gray-800 text-lg">By Level</h2>
        {curriculum.map((level) => {
          const done = level.topics.filter((t) => isTopicComplete(t.id)).length;
          const total = level.topics.length;
          const pct = Math.round((done / total) * 100);

          return (
            <Link
              key={level.id}
              href={`/lessons/${level.id}`}
              className={`flex items-center gap-4 rounded-xl border-2 p-4 transition-all hover:shadow-sm ${level.bgColor}`}
            >
              <span className="text-2xl">{level.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1.5">
                  <p className={`font-bold text-sm ${level.color}`}>{level.id} — {level.label}</p>
                  <p className="text-sm font-semibold text-gray-600 ml-2 flex-shrink-0">{done}/{total}</p>
                </div>
                <div className="w-full bg-white/60 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
              <div className="flex-shrink-0">
                {done === total ? (
                  <span className="text-green-500 text-xl">✅</span>
                ) : (
                  <span className="text-gray-300">›</span>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Topic checklist */}
      <div className="space-y-3">
        <h2 className="font-bold text-gray-800 text-lg">All Topics</h2>
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm divide-y divide-gray-100">
          {curriculum.flatMap((level) =>
            level.topics.map((topic) => {
              const done = isTopicComplete(topic.id);
              return (
                <Link
                  key={topic.id}
                  href={`/lessons/${level.id}/${topic.id}`}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                >
                  <span className="text-base">{done ? '✅' : '⭕'}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${done ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
                      {topic.title}
                    </p>
                    <p className="text-xs text-gray-400">{level.id} · {level.label}</p>
                  </div>
                  <span className="text-gray-300 text-sm">›</span>
                </Link>
              );
            })
          )}
        </div>
      </div>

      {/* Reset section */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
        <h2 className="font-bold text-red-800 mb-1">Reset Progress</h2>
        <p className="text-sm text-red-600 mb-4">
          This will clear all your XP, completed topics, and streak. This cannot be undone.
        </p>

        {!showConfirm ? (
          <button
            onClick={() => setShowConfirm(true)}
            className="px-5 py-2 bg-white border border-red-300 text-red-600 rounded-xl font-semibold hover:bg-red-100 transition-colors text-sm"
          >
            Reset all progress
          </button>
        ) : (
          <div className="space-y-3">
            <p className="text-sm font-bold text-red-700">Are you sure? All progress will be lost.</p>
            <div className="flex gap-3">
              <button
                onClick={handleReset}
                className="px-5 py-2 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-colors text-sm"
              >
                Yes, reset everything
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="px-5 py-2 bg-white border border-gray-300 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors text-sm"
              >
                Cancel
          </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
