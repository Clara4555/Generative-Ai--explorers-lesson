import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { LESSONS } from '../lib/lesson-data';

type LessonContextType = {
  currentLesson: number;
  setCurrentLesson: (id: number) => void;
  completedLessons: number[];
  markLessonComplete: (id: number) => void;
  isLessonCompleted: (id: number) => boolean;
  getLesson: (id: number) => typeof LESSONS[0] | undefined;
};

const LessonContext = createContext<LessonContextType | undefined>(undefined);

export function LessonProvider({ children }: { children: ReactNode }) {
  const [currentLesson, setCurrentLesson] = useState(1);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);

  // Load completed lessons from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('completed-lessons');
    if (saved) {
      try {
        setCompletedLessons(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load completed lessons', e);
      }
    }
  }, []);

  // Save completed lessons to localStorage
  useEffect(() => {
    localStorage.setItem('completed-lessons', JSON.stringify(completedLessons));
  }, [completedLessons]);

  const markLessonComplete = (id: number) => {
    if (!completedLessons.includes(id)) {
      setCompletedLessons(prev => [...prev, id]);
    }
  };

  const isLessonCompleted = (id: number) => {
    return completedLessons.includes(id);
  };

  const getLesson = (id: number) => {
    return LESSONS.find(l => l.id === id);
  };

  return (
    <LessonContext.Provider value={{
      currentLesson,
      setCurrentLesson,
      completedLessons,
      markLessonComplete,
      isLessonCompleted,
      getLesson,
    }}>
      {children}
    </LessonContext.Provider>
  );
}

export function useLesson() {
  const context = useContext(LessonContext);
  if (!context) {
    throw new Error('useLesson must be used within a LessonProvider');
  }
  return context;
}