'use client';

import { curriculum } from '@/data/curriculum';
import LevelCard from './LevelCard';
import { useUserProgress } from '@/context/UserProgressContext';

export default function CurriculumMap() {
  const { progress } = useUserProgress();
  const totalTopics = curriculum.reduce((sum, l) => sum + l.topics.length, 0);
  const completedTopics = progress.completedTopics.length;

  return (
    <div className="space-y-6">
      {/* Overall progress */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-gray-800">Overall Progress</h2>
          <span className="text-sm font-medium text-gray-500">{completedTopics}/{totalTopics} topics</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-700"
            style={{ width: `${(completedTopics / totalTopics) * 100}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-gray-400">
          <span>A1 Beginner</span>
          <span>C2 Mastery</span>
        </div>
      </div>

      {/* Level cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {curriculum.map((level) => (
          <LevelCard key={level.id} level={level} />
        ))}
      </div>
    </div>
  );
}
