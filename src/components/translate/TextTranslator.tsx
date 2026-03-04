'use client';

import { useState } from 'react';
import { TranslationResult as TResult } from '@/types';
import TranslationResult from './TranslationResult';

export default function TextTranslator() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<TResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const translate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) throw new Error('Translation failed');
      const data = await res.json();
      setResult(data);
    } catch {
      setError('Translation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      translate();
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4">
        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
          English
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type something in English..."
          rows={4}
          className="w-full resize-none text-gray-800 placeholder-gray-300 text-lg focus:outline-none"
        />
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-gray-300">{text.length} chars · ⌘+Enter to translate</span>
          <button
            onClick={translate}
            disabled={loading || !text.trim()}
            className="px-5 py-2 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? 'Translating...' : 'Translate →'}
          </button>
        </div>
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

      {result && !loading && <TranslationResult result={result} />}
    </div>
  );
}
