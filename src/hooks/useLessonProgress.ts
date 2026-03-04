'use client';

import { useUserProgress } from '@/context/UserProgressContext';

export function useLessonProgress(topicId: string) {
  const { isTopicComplete, markTopicComplete, addXP } = useUserProgress();

  const complete = (xpAmount = 50) => {
    if (!isTopicComplete(topicId)) {
      addXP(xpAmount);
      markTopicComplete(topicId);
    }
  };

  return {
    isComplete: isTopicComplete(topicId),
    complete,
  };
}
