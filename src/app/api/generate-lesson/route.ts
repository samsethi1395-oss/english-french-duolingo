import { NextRequest, NextResponse } from 'next/server';
import { anthropic } from '@/lib/anthropic';
import { generateLessonPrompt } from '@/lib/prompts';
import { getTopicById } from '@/data/curriculum';

export async function POST(req: NextRequest) {
  try {
    const { levelId, topicId, exerciseType } = await req.json();

    if (!levelId || !topicId || !exerciseType) {
      return NextResponse.json({ error: 'levelId, topicId, and exerciseType are required' }, { status: 400 });
    }

    const topic = getTopicById(levelId, topicId);
    if (!topic) {
      return NextResponse.json({ error: 'Topic not found' }, { status: 404 });
    }

    const prompt = generateLessonPrompt(levelId, topicId, topic.title, topic.description, exerciseType);

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2048,
      messages: [{ role: 'user', content: prompt }],
    });

    const raw = message.content[0].type === 'text' ? message.content[0].text : '[]';
    const cleaned = raw.replace(/^```(?:json)?\n?/m, '').replace(/\n?```$/m, '').trim();
    const exercises = JSON.parse(cleaned);

    return NextResponse.json({ exercises });
  } catch (err) {
    console.error('Generate lesson error:', err);
    return NextResponse.json({ error: 'Lesson generation failed' }, { status: 500 });
  }
}
