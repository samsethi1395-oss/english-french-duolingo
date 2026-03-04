'use client';

interface Props {
  listening: boolean;
  supported: boolean;
  onStart: () => void;
  onStop: () => void;
}

export default function MicButton({ listening, supported, onStart, onStop }: Props) {
  if (!supported) {
    return (
      <div className="text-center text-gray-500 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
        <p className="font-medium">Speech recognition not supported</p>
        <p className="text-sm mt-1">Please use Chrome or Edge for speech features.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        onClick={listening ? onStop : onStart}
        className={`w-24 h-24 rounded-full flex items-center justify-center text-4xl transition-all duration-200 shadow-lg ${
          listening
            ? 'bg-red-500 hover:bg-red-600 scale-110 shadow-red-200 animate-pulse'
            : 'bg-blue-600 hover:bg-blue-700 hover:scale-105 shadow-blue-200'
        }`}
        title={listening ? 'Stop listening' : 'Start listening'}
      >
        🎤
      </button>
      <p className="text-sm font-medium text-gray-500">
        {listening ? 'Listening... (click to stop)' : 'Click to speak in English'}
      </p>
    </div>
  );
}
