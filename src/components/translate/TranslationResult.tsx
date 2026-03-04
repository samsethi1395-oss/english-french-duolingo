'use client';

import { TranslationResult as TResult } from '@/types';
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis';

interface Props {
  result: TResult;
}

export default function TranslationResult({ result }: Props) {
  const { speak, speaking } = useSpeechSynthesis();

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-2xl font-bold text-blue-700">{result.french}</p>
          <p className="text-gray-500 mt-1">{result.pronunciation}</p>
          <p className="text-gray-400 text-sm font-mono mt-0.5">{result.ipa}</p>
        </div>
        <button
          onClick={() => speak(result.french)}
          disabled={speaking}
          className="flex-shrink-0 w-10 h-10 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-full flex items-center justify-center transition-colors disabled:opacity-50"
          title="Play pronunciation"
        >
          {speaking ? '⏸' : '🔊'}
        </button>
      </div>

      {result.notes.length > 0 && (
        <div className="border-t border-gray-100 pt-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Notes</p>
          <ul className="space-y-1">
            {result.notes.map((note, i) => (
              <li key={i} className="text-sm text-gray-600 flex gap-2">
                <span className="text-blue-400 mt-0.5">•</span>
                {note}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
