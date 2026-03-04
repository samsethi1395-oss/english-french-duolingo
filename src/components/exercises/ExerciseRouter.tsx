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
}

export default function ExerciseRouter({ exercises, topicId, levelId }: Props) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const { complete } = useLessonProgress(topicId);

  const current = exercises[index];

  const advance = (correct?: boolean) => {
    if (correct) setScore((s) => s + 1);
    if (index + 1 >= exercises.length) {
      const finalScore = score + (correct ? 1 : 0);
      const xp = Math.round((finalScore / exercises.length) * 50);
      complete(xp);
      setDone(true);
    } else {
      setIndex((i) => i + 1);
    }
  };

  if (done) {
    const finalScore = score;
    const xp = Math.round((finalScore / exercises.length) * 50);
    return (
      <ExerciseResult
        correct={finalScore}
        total={exercises.length}
        xpEarned={xp}
        levelId={levelId}
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Progress bar */}
      <div className="flex items-center gap-3">
        <div className="flex-1 bg-gray-100 rounded-full h-2">
          <div
            className="bg-green-400 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((index) / exercises.length) * 100}%` }}
          />
        </div>
        <span className="text-sm font-medium text-gray-500">{index + 1}/{exercises.length}</span>
      </div>

      {current.type === 'flashcard' && (
        <Flashcard exercise={current} onComplete={() => advance(true)} />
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
