'use client';

import { useState } from 'react';
import { FlashcardExercise } from '@/types';
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis';

interface Props {
  exercise: FlashcardExercise;
  onComplete: (correct: boolean) => void;
}

export default function Flashcard({ exercise, onComplete }: Props) {
  const [flipped, setFlipped] = useState(false);
  const { speak, speaking } = useSpeechSynthesis();

  const handleFlip = () => {
    if (!flipped) {
      setFlipped(true);
      setTimeout(() => speak(exercise.back), 300);
    }
  };

  return (
    <div className="space-y-4">
      <div
        className="perspective-1000 w-full h-56 cursor-pointer select-none"
        onClick={handleFlip}
      >
        <div
          className={`transform-style-3d relative w-full h-full transition-transform duration-500 ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front */}
          <div className="backface-hidden absolute inset-0 bg-white rounded-2xl border-2 border-blue-200 shadow-lg flex flex-col items-center justify-center p-6 text-center">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">English</p>
            <p className="text-2xl font-bold text-gray-800">{exercise.front}</p>
            <p className="text-gray-400 text-sm mt-4">Click to reveal French →</p>
          </div>

          {/* Back */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 bg-blue-600 rounded-2xl shadow-lg flex flex-col items-center justify-center p-6 text-center">
            <p className="text-xs font-semibold text-blue-200 uppercase tracking-wide mb-4">French</p>
            <p className="text-2xl font-bold text-white">{exercise.back}</p>
            {exercise.pronunciation && (
              <p className="text-blue-200 text-sm mt-2">{exercise.pronunciation}</p>
            )}
            {exercise.example && (
              <p className="text-blue-100 text-xs mt-3 italic">&ldquo;{exercise.example}&rdquo;</p>
            )}
          </div>
        </div>
      </div>

      {!flipped ? (
        <p className="text-center text-sm text-gray-400">Click the card to reveal the answer</p>
      ) : (
        <div className="space-y-2">
          <p className="text-center text-sm font-medium text-gray-500 mb-3">Did you know this?</p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => speak(exercise.back)}
              disabled={speaking}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-sm font-medium transition-colors disabled:opacity-50"
            >
              🔊 Hear it
            </button>
            <button
              onClick={() => onComplete(false)}
              className="px-5 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-xl text-sm font-bold transition-colors border border-red-200"
            >
              ✗ Not yet
            </button>
            <button
              onClick={() => onComplete(true)}
              className="px-5 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl text-sm font-bold transition-colors"
            >
              ✓ Got it!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
