export function translationPrompt(text: string): string {
  return `Translate the following English text to French. Respond with ONLY a JSON object (no markdown fences).

English: "${text}"

Response format:
{
  "french": "the French translation",
  "pronunciation": "phonetic pronunciation guide for English speakers",
  "ipa": "IPA transcription",
  "notes": ["grammar note or cultural tip", "another note if relevant"]
}`;
}

export function speechTranslationPrompt(transcript: string): string {
  return `You received a spoken English phrase. Translate it to natural spoken French. Respond with ONLY a JSON object (no markdown fences).

Spoken English: "${transcript}"

Response format:
{
  "french": "literal French translation",
  "naturalFrench": "how a native French speaker would naturally say this",
  "pronunciation": "phonetic pronunciation guide for English speakers",
  "ipa": "IPA transcription",
  "notes": ["any note about the spoken form", "contractions or liaison tips if relevant"]
}`;
}

export function generateLessonPrompt(
  levelId: string,
  topicId: string,
  topicTitle: string,
  topicDescription: string,
  exerciseType: string
): string {
  const countMap: Record<string, number> = {
    flashcard: 6,
    'multiple-choice': 5,
    'fill-in-blank': 5,
  };
  const count = countMap[exerciseType] ?? 5;

  if (exerciseType === 'flashcard') {
    return `Generate ${count} French vocabulary flashcards for a ${levelId} level lesson on "${topicTitle}".
Topic description: ${topicDescription}

Respond with ONLY a JSON array (no markdown fences):
[
  {
    "type": "flashcard",
    "id": "unique-id-1",
    "front": "English word or phrase",
    "back": "French translation",
    "pronunciation": "phonetic guide",
    "example": "example sentence in French"
  }
]`;
  }

  if (exerciseType === 'multiple-choice') {
    return `Generate ${count} multiple-choice questions for a ${levelId} level French lesson on "${topicTitle}".
Topic description: ${topicDescription}

Respond with ONLY a JSON array (no markdown fences):
[
  {
    "type": "multiple-choice",
    "id": "unique-id-1",
    "question": "question text (mix English and French as appropriate for the level)",
    "options": ["option A", "option B", "option C", "option D"],
    "correctIndex": 0,
    "explanation": "why this answer is correct"
  }
]`;
  }

  if (exerciseType === 'fill-in-blank') {
    return `Generate ${count} fill-in-the-blank exercises for a ${levelId} level French lesson on "${topicTitle}".
Topic description: ${topicDescription}

Respond with ONLY a JSON array (no markdown fences):
[
  {
    "type": "fill-in-blank",
    "id": "unique-id-1",
    "sentence": "French sentence with ___ for the blank",
    "answer": "the correct word",
    "hint": "English meaning or grammar hint",
    "translation": "full English translation of the sentence"
  }
]`;
  }

  return `Generate 5 exercises for a ${levelId} level French lesson on "${topicTitle}". Respond with ONLY a JSON array.`;
}
