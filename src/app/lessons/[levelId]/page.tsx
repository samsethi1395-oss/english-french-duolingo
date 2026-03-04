import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLevelById } from '@/data/curriculum';

interface Props {
  params: Promise<{ levelId: string }>;
}

export default async function LevelPage({ params }: Props) {
  const { levelId } = await params;
  const level = getLevelById(levelId);
  if (!level) notFound();

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link href="/lessons" className="text-blue-600 hover:underline text-sm">← Back to Curriculum</Link>
      </div>
      <div className={`rounded-2xl border-2 p-6 mb-6 ${level.bgColor}`}>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-4xl">{level.emoji}</span>
          <div>
            <h1 className={`text-2xl font-bold ${level.color}`}>{level.id} — {level.label}</h1>
            <p className="text-gray-600">{level.description}</p>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        {level.topics.map((topic, i) => (
          <Link
            key={topic.id}
            href={`/lessons/${level.id}/${topic.id}`}
            className="flex items-center gap-4 bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-300 hover:shadow-sm transition-all"
          >
            <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm flex-shrink-0">
              {i + 1}
            </span>
            <div className="flex-1">
              <p className="font-semibold text-gray-800">{topic.title}</p>
              <p className="text-sm text-gray-400">{topic.description}</p>
            </div>
            <span className="text-gray-300">›</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
