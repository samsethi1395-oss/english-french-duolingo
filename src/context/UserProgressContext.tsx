'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { UserProgress } from '@/types';

interface UserProgressContextValue {
  progress: UserProgress;
  markTopicComplete: (topicId: string) => void;
  addXP: (amount: number) => void;
  isTopicComplete: (topicId: string) => boolean;
  resetProgress: () => void;
}

const defaultProgress: UserProgress = {
  completedTopics: [],
  xp: 0,
  streak: 0,
  lastActiveDate: '',
};

const UserProgressContext = createContext<UserProgressContextValue>({
  progress: defaultProgress,
  markTopicComplete: () => {},
  addXP: () => {},
  isTopicComplete: () => false,
  resetProgress: () => {},
});

export function UserProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('frenchai-progress');
      if (stored) {
        const parsed: UserProgress = JSON.parse(stored);
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        if (parsed.lastActiveDate === today) {
          setProgress(parsed);
        } else if (parsed.lastActiveDate === yesterday) {
          setProgress({ ...parsed, streak: parsed.streak + 1, lastActiveDate: today });
        } else {
          setProgress({ ...parsed, streak: 1, lastActiveDate: today });
        }
      } else {
        const initial = { ...defaultProgress, lastActiveDate: new Date().toDateString(), streak: 1 };
        setProgress(initial);
      }
    } catch {
      setProgress(defaultProgress);
    }
  }, []);

  const save = (updated: UserProgress) => {
    setProgress(updated);
    localStorage.setItem('frenchai-progress', JSON.stringify(updated));
  };

  const markTopicComplete = (topicId: string) => {
    if (progress.completedTopics.includes(topicId)) return;
    save({
      ...progress,
      completedTopics: [...progress.completedTopics, topicId],
      lastActiveDate: new Date().toDateString(),
    });
  };

  const addXP = (amount: number) => {
    if (amount <= 0) return;
    save({
      ...progress,
      xp: progress.xp + amount,
      lastActiveDate: new Date().toDateString(),
    });
  };

  const isTopicComplete = (topicId: string) => progress.completedTopics.includes(topicId);

  const resetProgress = () => {
    const fresh: UserProgress = {
      ...defaultProgress,
      lastActiveDate: new Date().toDateString(),
      streak: 1,
    };
    save(fresh);
    // Clear all cached exercises from sessionStorage
    try {
      const keys = Object.keys(sessionStorage).filter((k) => k.startsWith('lesson-'));
      keys.forEach((k) => sessionStorage.removeItem(k));
    } catch { /* ignore */ }
  };

  return (
    <UserProgressContext.Provider value={{ progress, markTopicComplete, addXP, isTopicComplete, resetProgress }}>
      {children}
    </UserProgressContext.Provider>
  );
}

export const useUserProgress = () => useContext(UserProgressContext);
