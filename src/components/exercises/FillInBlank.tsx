'use client';

import { useState } from 'react';
import { FillInBlankExercise } from '@/types';

interface Props {
  exercise: FillInBlankExercise;
  onComplete: (correct: boolean) => void;
}

// Normalize for comparison: lowercase, trim, remove accents, normalize apostrophes
function normalize(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/['']/g, "'")
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, ''); // strip combining diacritics
}

export default function FillInBlank({ exercise, onComplete }: Props) {
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [retrying, setRetrying] = useState(false);

  const isCorrect = normalize(input) === normalize(exercise.answer);
  const parts = exercise.sentence.split('___');

  const handleSubmit = () => {
    if (!input.trim() || submitted) return;
    setSubmitted(true);
    setRetrying(false);
  };

  const handleRetry = () => {
    setInput('');
    setSubmitted(false);
    setRetrying(true);
  };

  return (
    <div className="space-y-4">
      {exercise.translation && (
        <p className="text-sm text-gray-500 bg-blue-50 rounded-xl p-3 border border-blue-100">
          💡 {exercise.translation}
        </p>
      )}

      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <p className="text-lg text-gray-800 flex flex-wrap items-center gap-1">
          {parts[0]}
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            disabled={submitted}
            placeholder={exercise.hint || '...'}
            autoFocus={retrying}
            className={`inline-block border-b-2 px-2 py-0.5 text-center font-semibold min-w-[100px] focus:outline-none transition-colors ${
              submitted
                ? isCorrect
                  ? 'border-green-400 text-green-700 bg-green-50'
                  : 'border-red-400 text-red-700 bg-red-50'
                : 'border-blue-400 text-blue-700 focus:border-blue-600'
            }`}
          />
          {parts[1]}
        </p>
      </div>

      {exercise.hint && !submitted && (
        <p className="text-xs text-gray-400">Hint: {exercise.hint}</p>
      )}

      {!submitted ? (
        <button
          onClick={handleSubmit}
          disabled={!input.trim()}
          className="px-6 py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-40"
        >
          Check answer
        </button>
      ) : (
        <div className={`rounded-xl p-4 ${isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
          <p className={`font-bold mb-1 ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
            {isCorrect ? '✅ Correct!' : `❌ The answer is: "${exercise.answer}"`}
          </p>
          {!isCorrect && normalize(input) !== '' && (
            <p className="text-sm text-gray-500 mb-2">You wrote: &ldquo;{input}&rdquo;</p>
          )}
          <div className="flex gap-2 mt-3">
            {!isCorrect && (
              <button
                onClick={handleRetry}
                className="px-4 py-2 bg-white border border-red-300 text-red-600 rounded-lg text-sm font-bold hover:bg-red-50 transition-colors"
              >
                Try again
              </button>
            )}
            <button
              onClick={() => onComplete(isCorrect)}
              className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors"
            >
              Continue →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
