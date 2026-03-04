'use client';

import { useState } from 'react';
import { MultipleChoiceExercise } from '@/types';

interface Props {
  exercise: MultipleChoiceExercise;
  onComplete: (correct: boolean) => void;
}

export default function MultipleChoice({ exercise, onComplete }: Props) {
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
  };

  const isCorrect = selected === exercise.correctIndex;

  const optionClass = (idx: number) => {
    const base = 'w-full text-left p-4 rounded-xl border-2 font-medium transition-all duration-200';
    if (selected === null) return `${base} border-gray-200 bg-white hover:border-blue-400 hover:bg-blue-50 cursor-pointer`;
    if (idx === exercise.correctIndex) return `${base} border-green-400 bg-green-50 text-green-800`;
    if (idx === selected) return `${base} border-red-400 bg-red-50 text-red-800`;
    return `${base} border-gray-100 bg-gray-50 text-gray-400`;
  };

  return (
    <div className="space-y-4">
      <p className="text-lg font-semibold text-gray-800 bg-white rounded-xl border border-gray-200 p-4">
        {exercise.question}
      </p>

      <div className="space-y-2">
        {exercise.options.map((opt, idx) => (
          <button key={idx} className={optionClass(idx)} onClick={() => handleSelect(idx)}>
            <span className="text-gray-400 font-normal mr-2">
              {String.fromCharCode(65 + idx)}.
            </span>
            {opt}
          </button>
        ))}
      </div>

      {selected !== null && (
        <div className={`rounded-xl p-4 ${isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
          <p className={`font-bold mb-1 ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
            {isCorrect ? '✅ Correct!' : '❌ Not quite'}
          </p>
          {exercise.explanation && (
            <p className="text-sm text-gray-600">{exercise.explanation}</p>
          )}
          <button
            onClick={() => onComplete(isCorrect)}
            className="mt-3 px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors"
          >
            Continue →
          </button>
        </div>
      )}
    </div>
  );
}
