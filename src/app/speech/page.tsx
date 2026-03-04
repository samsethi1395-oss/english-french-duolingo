'use client';

import { useState, useEffect } from 'react';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis';
import MicButton from '@/components/speech/MicButton';
import { SpeechTranslationResult } from '@/types';

export default function SpeechPage() {
  const { transcript, listening, supported, startListening, stopListening, resetTranscript } =
    useSpeechRecognition();
  const { speak, speaking } = useSpeechSynthesis();
  const [result, setResult] = useState<SpeechTranslationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!transcript) return;
    const run = async () => {
      setLoading(true);
      setError('');
      setResult(null);
      try {
        const res = await fetch('/api/speech-translate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ transcript }),
        });
        if (!res.ok) throw new Error('Failed');
        const data: SpeechTranslationResult = await res.json();
        setResult(data);
        // Auto-play the French translation
        setTimeout(() => speak(data.naturalFrench || data.french), 300);
      } catch {
        setError('Translation failed. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [transcript]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleReset = () => {
    resetTranscript();
    setResult(null);
    setError('');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Speech Translation</h1>
        <p className="text-gray-500">Speak English and hear it translated to French instantly.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 flex flex-col items-center gap-6">
        <MicButton
          listening={listening}
          supported={supported}
          onStart={startListening}
          onStop={stopListening}
        />

        {transcript && (
          <div className="w-full bg-gray-50 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">You said</p>
            <p className="text-gray-800 text-lg">{transcript}</p>
          </div>
        )}

        {(result || transcript) && (
          <button onClick={handleReset} className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
            Clear & try again
          </button>
        )}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-700 text-sm">{error}</div>
      )}

      {loading && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 animate-pulse">
          <div className="h-7 bg-gray-100 rounded w-2/3 mb-3" />
          <div className="h-4 bg-gray-100 rounded w-1/2 mb-2" />
          <div className="h-3 bg-gray-100 rounded w-1/3" />
        </div>
      )}

      {result && !loading && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Natural French</p>
              <p className="text-2xl font-bold text-blue-700">{result.naturalFrench || result.french}</p>
              <p className="text-gray-500 mt-1">{result.pronunciation}</p>
              <p className="text-gray-400 text-sm font-mono">{result.ipa}</p>
            </div>
            <button
              onClick={() => speak(result.naturalFrench || result.french)}
              disabled={speaking}
              className="flex-shrink-0 w-10 h-10 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-full flex items-center justify-center transition-colors disabled:opacity-50"
            >
              {speaking ? '⏸' : '🔊'}
            </button>
          </div>

          {result.french !== result.naturalFrench && (
            <div className="border-t border-gray-100 pt-3">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Literal translation</p>
              <p className="text-gray-600">{result.french}</p>
            </div>
          )}

          {result.notes?.length > 0 && (
            <div className="border-t border-gray-100 pt-3">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Notes</p>
              <ul className="space-y-1">
                {result.notes.map((note, i) => (
                  <li key={i} className="text-sm text-gray-600 flex gap-2">
                    <span className="text-blue-400">•</span> {note}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="text-center text-xs text-gray-400">
        Speech features work best in Chrome or Edge. French audio uses your browser&apos;s built-in voice synthesis.
      </div>
    </div>
  );
}
