import TextTranslator from '@/components/translate/TextTranslator';

export default function TranslatePage() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Text Translation</h1>
        <p className="text-gray-500">Type any English text and get an instant French translation with pronunciation guide.</p>
      </div>
      <TextTranslator />
    </div>
  );
}
