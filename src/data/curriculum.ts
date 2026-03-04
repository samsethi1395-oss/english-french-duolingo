import { Level } from '@/types';

export const curriculum: Level[] = [
  {
    id: 'A1',
    emoji: '🌱',
    label: 'Complete Beginner',
    description: 'Start your French journey with the most essential building blocks.',
    color: 'text-green-700',
    bgColor: 'bg-green-50 border-green-200',
    topics: [
      {
        id: 'A1-greetings',
        title: 'Greetings & Introductions',
        description: 'Learn bonjour, au revoir, and how to introduce yourself.',
        exerciseTypes: ['flashcard', 'multiple-choice'],
      },
      {
        id: 'A1-numbers',
        title: 'Numbers 1–100',
        description: 'Count and use numbers in everyday French.',
        exerciseTypes: ['flashcard', 'fill-in-blank'],
      },
      {
        id: 'A1-colors',
        title: 'Colors & Descriptions',
        description: 'Describe the world around you with French colors.',
        exerciseTypes: ['flashcard', 'multiple-choice'],
      },
      {
        id: 'A1-family',
        title: 'Family & People',
        description: 'Talk about your family using French vocabulary.',
        exerciseTypes: ['flashcard', 'fill-in-blank'],
      },
      {
        id: 'A1-days',
        title: 'Days, Months & Time',
        description: 'Navigate dates, days of the week, and telling the time.',
        exerciseTypes: ['flashcard', 'multiple-choice', 'fill-in-blank'],
      },
    ],
  },
  {
    id: 'A2',
    emoji: '🌿',
    label: 'Elementary',
    description: 'Build confidence with present tense and everyday topics.',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50 border-emerald-200',
    topics: [
      {
        id: 'A2-present-tense',
        title: 'Present Tense Verbs',
        description: 'Conjugate regular and common irregular verbs.',
        exerciseTypes: ['multiple-choice', 'fill-in-blank'],
      },
      {
        id: 'A2-food',
        title: 'Food & Dining',
        description: 'Order at a restaurant and talk about food.',
        exerciseTypes: ['flashcard', 'multiple-choice'],
      },
      {
        id: 'A2-shopping',
        title: 'Shopping & Prices',
        description: 'Navigate shops and discuss prices in French.',
        exerciseTypes: ['flashcard', 'fill-in-blank'],
      },
      {
        id: 'A2-directions',
        title: 'Directions & Places',
        description: 'Ask for and give directions in a French city.',
        exerciseTypes: ['multiple-choice', 'fill-in-blank'],
      },
      {
        id: 'A2-weather',
        title: 'Weather & Seasons',
        description: 'Describe weather conditions and seasons.',
        exerciseTypes: ['flashcard', 'multiple-choice'],
      },
    ],
  },
  {
    id: 'B1',
    emoji: '🌊',
    label: 'Intermediate',
    description: 'Expand to past tense, future, and real-world conversations.',
    color: 'text-blue-700',
    bgColor: 'bg-blue-50 border-blue-200',
    topics: [
      {
        id: 'B1-passe-compose',
        title: 'Passé Composé',
        description: 'Talk about past events using avoir and être.',
        exerciseTypes: ['multiple-choice', 'fill-in-blank'],
      },
      {
        id: 'B1-future',
        title: 'Future Tense',
        description: 'Express plans and predictions in French.',
        exerciseTypes: ['fill-in-blank', 'multiple-choice'],
      },
      {
        id: 'B1-travel',
        title: 'Travel & Transport',
        description: 'Navigate airports, trains, and hotels in French.',
        exerciseTypes: ['flashcard', 'multiple-choice'],
      },
      {
        id: 'B1-health',
        title: 'Health & Body',
        description: 'Describe symptoms and talk to a French doctor.',
        exerciseTypes: ['flashcard', 'fill-in-blank'],
      },
      {
        id: 'B1-opinions',
        title: 'Opinions & Preferences',
        description: 'Express what you think and feel in French.',
        exerciseTypes: ['multiple-choice', 'fill-in-blank'],
      },
    ],
  },
  {
    id: 'B2',
    emoji: '🏔️',
    label: 'Upper Intermediate',
    description: 'Master complex grammar and sophisticated topics.',
    color: 'text-purple-700',
    bgColor: 'bg-purple-50 border-purple-200',
    topics: [
      {
        id: 'B2-subjunctive',
        title: 'Subjunctive Mood',
        description: 'Express doubt, emotion, and necessity with the subjunctive.',
        exerciseTypes: ['multiple-choice', 'fill-in-blank'],
      },
      {
        id: 'B2-conditional',
        title: 'Conditional Tense',
        description: 'Talk about hypothetical situations and polite requests.',
        exerciseTypes: ['fill-in-blank', 'multiple-choice'],
      },
      {
        id: 'B2-work',
        title: 'Work & Career',
        description: 'Discuss professional topics and job interviews in French.',
        exerciseTypes: ['flashcard', 'multiple-choice'],
      },
      {
        id: 'B2-media',
        title: 'Media & Technology',
        description: 'Talk about news, social media, and technology.',
        exerciseTypes: ['flashcard', 'fill-in-blank'],
      },
      {
        id: 'B2-environment',
        title: 'Environment & Society',
        description: 'Discuss environmental issues and social topics.',
        exerciseTypes: ['multiple-choice', 'fill-in-blank'],
      },
    ],
  },
  {
    id: 'C1',
    emoji: '⚡',
    label: 'Advanced',
    description: 'Achieve near-native fluency with nuanced expression.',
    color: 'text-orange-700',
    bgColor: 'bg-orange-50 border-orange-200',
    topics: [
      {
        id: 'C1-idioms',
        title: 'French Idioms',
        description: 'Master colorful expressions native speakers use daily.',
        exerciseTypes: ['flashcard', 'multiple-choice'],
      },
      {
        id: 'C1-advanced-subj',
        title: 'Advanced Subjunctive',
        description: 'Use the past subjunctive and complex constructions.',
        exerciseTypes: ['fill-in-blank', 'multiple-choice'],
      },
      {
        id: 'C1-literary',
        title: 'Literary French',
        description: 'Read and write in a literary register.',
        exerciseTypes: ['multiple-choice', 'fill-in-blank'],
      },
      {
        id: 'C1-debating',
        title: 'Debate & Argumentation',
        description: 'Construct and counter arguments in French.',
        exerciseTypes: ['flashcard', 'fill-in-blank'],
      },
      {
        id: 'C1-register',
        title: 'Formal vs. Informal Register',
        description: 'Switch seamlessly between formal and casual French.',
        exerciseTypes: ['multiple-choice', 'flashcard'],
      },
    ],
  },
  {
    id: 'C2',
    emoji: '👑',
    label: 'Mastery',
    description: 'Achieve complete mastery of the French language.',
    color: 'text-yellow-700',
    bgColor: 'bg-yellow-50 border-yellow-200',
    topics: [
      {
        id: 'C2-slang',
        title: 'Slang & Verlan',
        description: 'Understand and use contemporary French slang.',
        exerciseTypes: ['flashcard', 'multiple-choice'],
      },
      {
        id: 'C2-dialects',
        title: 'Regional Dialects',
        description: 'Explore French as spoken across France and the Francophone world.',
        exerciseTypes: ['flashcard', 'multiple-choice'],
      },
      {
        id: 'C2-culture',
        title: 'Culture & History',
        description: 'Deepen cultural understanding through language.',
        exerciseTypes: ['multiple-choice', 'fill-in-blank'],
      },
      {
        id: 'C2-philosophy',
        title: 'Philosophy & Abstract Thought',
        description: 'Engage with complex philosophical ideas in French.',
        exerciseTypes: ['fill-in-blank', 'multiple-choice'],
      },
      {
        id: 'C2-mastery',
        title: 'Mastery Test',
        description: 'Prove your complete command of the French language.',
        exerciseTypes: ['multiple-choice', 'fill-in-blank', 'flashcard'],
      },
    ],
  },
];

export function getLevelById(levelId: string): Level | undefined {
  return curriculum.find((l) => l.id === levelId);
}

export function getTopicById(levelId: string, topicId: string) {
  const level = getLevelById(levelId);
  return level?.topics.find((t) => t.id === topicId);
}
