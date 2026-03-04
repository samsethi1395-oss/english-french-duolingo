'use client';

import Link from 'next/link';
import { Level } from '@/types';
import { useUserProgress } from '@/context/UserProgressContext';

interface Props {
  level: Level;
}

export default function LevelCard({ level }: Props) {
  const { isTopicComplete } = useUserProgress();
  const completed = level.topics.filter((t) => isTopicComplete(t.id)).length;
  const total = level.topics.length;
  const pct = Math.round((completed / total) * 100);

  return (
    <div className={`rounded-2xl border-2 p-5 ${level.bgColor} transition-transform hover:scale-[1.02]`}>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-3xl">{level.emoji}</span>
        <div>
          <h2 className={`text-lg font-bold ${level.color}`}>{level.id}</h2>
          <p className="text-sm text-gray-600">{level.label}</p>
        </div>
        <div className="ml-auto text-right">
          <p className="text-sm font-bold text-gray-700">{completed}/{total}</p>
          <p className="text-xs text-gray-400">topics</p>
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-4">{level.description}</p>

      {/* Progress bar */}
      <div className="w-full bg-white/60 rounded-full h-2 mb-4">
        <div
          className="bg-blue-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="space-y-2">
        {level.topics.map((topic) => {
          const done = isTopicComplete(topic.id);
          return (
            <Link
              key={topic.id}
              href={`/lessons/${level.id}/${topic.id}`}
              className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                done
                  ? 'bg-green-50 border border-green-200 hover:bg-green-100'
                  : 'bg-white/80 border border-white hover:bg-white'
              }`}
            >
              <span className="text-lg">{done ? '✅' : '📖'}</span>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800 text-sm truncate">{topic.title}</p>
                <p className="text-xs text-gray-400 truncate">{topic.description}</p>
              </div>
              <span className="text-gray-300 text-sm">›</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
