import CurriculumMap from '@/components/lessons/CurriculumMap';

export default function LessonsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Lesson Curriculum</h1>
        <p className="text-gray-500">Work your way from A1 (Complete Beginner) to C2 (Mastery) with AI-powered lessons.</p>
      </div>
      <CurriculumMap />
    </div>
  );
}
