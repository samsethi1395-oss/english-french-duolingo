'use client';

import { useState } from 'react';
import { Exercise } from '@/types';
import Flashcard from './Flashcard';
import MultipleChoice from './MultipleChoice';
import FillInBlank from './FillInBlank';
import ExerciseResult from './ExerciseResult';
import { useLessonProgress } from '@/hooks/useLessonProgress';

interface Props {
  exercises: Exercise[];
  topicId: string;
  levelId: string;
  onRetry: () => void;
}

export default function ExerciseRouter({ exercises, topicId, levelId, onRetry }: Props) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const { complete } = useLessonProgress(topicId);

  const current = exercises[index];

  const advance = (correct?: boolean) => {
    const newScore = score + (correct ? 1 : 0);
    if (index + 1 >= exercises.length) {
      const xp = Math.round((newScore / exercises.length) * 50);
      complete(xp);
      setScore(newScore);
      setDone(true);
    } else {
      if (correct) setScore(newScore);
      setIndex((i) => i + 1);
    }
  };

  if (done) {
    const xp = Math.round((score / exercises.length) * 50);
    return (
      <ExerciseResult
        correct={score}
        total={exercises.length}
        xpEarned={xp}
        levelId={levelId}
        onRetry={onRetry}
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Progress bar */}
      <div className="flex items-center gap-3">
        <div className="flex-1 bg-gray-100 rounded-full h-2.5">
          <div
            className="bg-green-400 h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${(index / exercises.length) * 100}%` }}
          />
        </div>
        <span className="text-sm font-medium text-gray-500 tabular-nums">
          {index + 1} / {exercises.length}
        </span>
      </div>

      {/* Exercise type badge */}
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
        {current.type === 'flashcard' ? '🃏 Flashcard' : current.type === 'multiple-choice' ? '✏️ Multiple Choice' : '📝 Fill in the Blank'}
      </p>

      {current.type === 'flashcard' && (
        <Flashcard exercise={current} onComplete={(c) => advance(c)} />
      )}
      {current.type === 'multiple-choice' && (
        <MultipleChoice exercise={current} onComplete={(c) => advance(c)} />
      )}
      {current.type === 'fill-in-blank' && (
        <FillInBlank exercise={current} onComplete={(c) => advance(c)} />
      )}
    </div>
  );
}
