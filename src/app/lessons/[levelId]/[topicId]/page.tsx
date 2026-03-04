'use client';

import { useEffect, useState, use, useCallback } from 'react';
import Link from 'next/link';
import { Exercise, ExerciseType } from '@/types';
import { getLevelById, getTopicById } from '@/data/curriculum';
import ExerciseRouter from '@/components/exercises/ExerciseRouter';
import { notFound } from 'next/navigation';
import { useUserProgress } from '@/context/UserProgressContext';

interface Props {
  params: Promise<{ levelId: string; topicId: string }>;
}

export default function TopicPage({ params }: Props) {
  const { levelId, topicId } = use(params);

  const level = getLevelById(levelId);
  const topic = getTopicById(levelId, topicId);

  if (!level || !topic) notFound();

  const { isTopicComplete } = useUserProgress();
  const [exercises, setExercises] = useState<Exercise[] | null>(null);
  const [exerciseType, setExerciseType] = useState<ExerciseType>(topic.exerciseTypes[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [routerKey, setRouterKey] = useState(0);

  const cacheKey = `lesson-${topicId}-${exerciseType}`;

  const loadExercises = useCallback(async (type: ExerciseType, bust = false) => {
    if (!bust) {
      try {
        const cached = sessionStorage.getItem(`lesson-${topicId}-${type}`);
        if (cached) {
          setExercises(JSON.parse(cached));
          setRouterKey((k) => k + 1);
          return;
        }
      } catch { /* ignore */ }
    } else {
      try { sessionStorage.removeItem(`lesson-${topicId}-${type}`); } catch { /* ignore */ }
    }

    setLoading(true);
    setError('');
    setExercises(null);

    try {
      const res = await fetch('/api/generate-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ levelId, topicId, exerciseType: type }),
      });
      if (!res.ok) throw new Error('Generation failed');
      const data = await res.json();
      sessionStorage.setItem(`lesson-${topicId}-${type}`, JSON.stringify(data.exercises));
      setExercises(data.exercises);
      setRouterKey((k) => k + 1);
    } catch {
      setError('Failed to load exercises. Check your API key and try again.');
    } finally {
      setLoading(false);
    }
  }, [levelId, topicId]);

  useEffect(() => {
    loadExercises(exerciseType);
  }, [exerciseType, loadExercises]);

  const handleRetry = () => {
    loadExercises(exerciseType, true);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400">
        <Link href="/lessons" className="hover:text-blue-600">Lessons</Link>
        <span>›</span>
        <Link href={`/lessons/${levelId}`} className={`hover:text-blue-600 ${level.color}`}>{levelId}</Link>
        <span>›</span>
        <span className="text-gray-700 font-medium">{topic.title}</span>
        {isTopicComplete(topicId) && <span className="text-green-500 text-base ml-1">✅</span>}
      </div>

      {/* Topic header */}
      <div className={`rounded-2xl border-2 p-5 ${level.bgColor}`}>
        <div className="flex items-start gap-3">
          <span className="text-3xl">{level.emoji}</span>
          <div>
            <h1 className={`text-xl font-bold ${level.color}`}>{topic.title}</h1>
            <p className="text-gray-600 text-sm mt-1">{topic.description}</p>
          </div>
        </div>
      </div>

      {/* Exercise type selector */}
      {topic.exerciseTypes.length > 1 && (
        <div className="flex gap-2 flex-wrap">
          {topic.exerciseTypes.map((type) => (
            <button
              key={type}
              onClick={() => setExerciseType(type)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                exerciseType === type
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300'
              }`}
            >
              {type === 'flashcard' ? '🃏 Flashcards' : type === 'multiple-choice' ? '✏️ Multiple Choice' : '📝 Fill in Blank'}
            </button>
          ))}
        </div>
      )}

      {/* Loading skeleton */}
      {loading && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 space-y-4 animate-pulse">
          <div className="h-2.5 bg-gray-100 rounded-full w-full mb-6" />
          <div className="h-36 bg-gray-100 rounded-xl" />
          <div className="space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-12 bg-gray-100 rounded-xl" />
            ))}
          </div>
          <p className="text-center text-sm text-gray-400 pt-2">Generating exercises with AI...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="text-red-700 text-sm mb-3">{error}</p>
          <button
            onClick={() => loadExercises(exerciseType, true)}
            className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-bold hover:bg-red-700 transition-colors"
          >
            Try again
          </button>
        </div>
      )}

      {/* Exercises */}
      {exercises && !loading && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <ExerciseRouter
            key={routerKey}
            exercises={exercises}
            topicId={topicId}
            levelId={levelId}
            onRetry={handleRetry}
          />
        </div>
      )}
    </div>
  );
}
