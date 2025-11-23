'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Language } from './translations';

export interface Goal {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'monthly';
  completed: boolean;
  progress: number;
  target: number;
  createdAt: Date;
  completedAt?: Date;
}

export interface Habit {
  id: string;
  title: string;
  description: string;
  streak: number;
  lastCompleted?: Date;
  points: number;
}

export interface BadHabit {
  id: string;
  title: string;
  description: string;
  strategy: string;
  daysClean: number;
  lastAvoided?: Date;
  points: number;
}

export interface ProgressPhoto {
  id: string;
  url: string;
  date: Date;
  notes?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: Date;
}

export interface UserStats {
  level: number;
  totalPoints: number;
  pointsToNextLevel: number;
}

interface AppState {
  language: Language;
  setLanguage: (lang: Language) => void;
  
  userStats: UserStats;
  addPoints: (points: number) => void;
  
  goals: Goal[];
  addGoal: (goal: Omit<Goal, 'id' | 'createdAt'>) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  
  habits: Habit[];
  addHabit: (habit: Omit<Habit, 'id' | 'streak' | 'points'>) => void;
  completeHabit: (id: string) => void;
  deleteHabit: (id: string) => void;
  
  badHabits: BadHabit[];
  addBadHabit: (habit: Omit<BadHabit, 'id' | 'daysClean' | 'points'>) => void;
  avoidBadHabit: (id: string) => void;
  deleteBadHabit: (id: string) => void;
  
  progressPhotos: ProgressPhoto[];
  addProgressPhoto: (photo: Omit<ProgressPhoto, 'id'>) => void;
  deleteProgressPhoto: (id: string) => void;
  
  achievements: Achievement[];
  unlockAchievement: (id: string) => void;
}

const POINTS_PER_LEVEL = 1000;

const defaultAchievements: Achievement[] = [
  { id: '1', title: 'Primeiro Passo', description: 'Complete sua primeira meta', icon: '🎯', unlocked: false },
  { id: '2', title: 'Consistência', description: 'Mantenha um hábito por 7 dias', icon: '🔥', unlocked: false },
  { id: '3', title: 'Força de Vontade', description: 'Evite um hábito ruim por 30 dias', icon: '💪', unlocked: false },
  { id: '4', title: 'Evoluindo', description: 'Alcance o nível 5', icon: '⭐', unlocked: false },
  { id: '5', title: 'Transformação', description: 'Adicione 5 fotos de progresso', icon: '📸', unlocked: false },
  { id: '6', title: 'Mestre', description: 'Alcance o nível 10', icon: '👑', unlocked: false },
];

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      language: 'pt',
      setLanguage: (lang) => set({ language: lang }),
      
      userStats: {
        level: 1,
        totalPoints: 0,
        pointsToNextLevel: POINTS_PER_LEVEL,
      },
      
      addPoints: (points) => set((state) => {
        const newTotalPoints = state.userStats.totalPoints + points;
        const newLevel = Math.floor(newTotalPoints / POINTS_PER_LEVEL) + 1;
        const pointsToNextLevel = (newLevel * POINTS_PER_LEVEL) - newTotalPoints;
        
        return {
          userStats: {
            level: newLevel,
            totalPoints: newTotalPoints,
            pointsToNextLevel,
          },
        };
      }),
      
      goals: [],
      addGoal: (goal) => set((state) => ({
        goals: [...state.goals, { ...goal, id: Date.now().toString(), createdAt: new Date() }],
      })),
      updateGoal: (id, updates) => set((state) => ({
        goals: state.goals.map((g) => g.id === id ? { ...g, ...updates } : g),
      })),
      deleteGoal: (id) => set((state) => ({
        goals: state.goals.filter((g) => g.id !== id),
      })),
      
      habits: [],
      addHabit: (habit) => set((state) => ({
        habits: [...state.habits, { ...habit, id: Date.now().toString(), streak: 0, points: 0 }],
      })),
      completeHabit: (id) => set((state) => {
        const habits = state.habits.map((h) => {
          if (h.id === id) {
            const newStreak = h.streak + 1;
            const pointsEarned = 10 + (newStreak * 2);
            state.addPoints(pointsEarned);
            return { ...h, streak: newStreak, lastCompleted: new Date(), points: h.points + pointsEarned };
          }
          return h;
        });
        return { habits };
      }),
      deleteHabit: (id) => set((state) => ({
        habits: state.habits.filter((h) => h.id !== id),
      })),
      
      badHabits: [],
      addBadHabit: (habit) => set((state) => ({
        badHabits: [...state.badHabits, { ...habit, id: Date.now().toString(), daysClean: 0, points: 0 }],
      })),
      avoidBadHabit: (id) => set((state) => {
        const badHabits = state.badHabits.map((h) => {
          if (h.id === id) {
            const newDaysClean = h.daysClean + 1;
            const pointsEarned = 15 + (newDaysClean * 3);
            state.addPoints(pointsEarned);
            return { ...h, daysClean: newDaysClean, lastAvoided: new Date(), points: h.points + pointsEarned };
          }
          return h;
        });
        return { badHabits };
      }),
      deleteBadHabit: (id) => set((state) => ({
        badHabits: state.badHabits.filter((h) => h.id !== id),
      })),
      
      progressPhotos: [],
      addProgressPhoto: (photo) => set((state) => ({
        progressPhotos: [...state.progressPhotos, { ...photo, id: Date.now().toString() }],
      })),
      deleteProgressPhoto: (id) => set((state) => ({
        progressPhotos: state.progressPhotos.filter((p) => p.id !== id),
      })),
      
      achievements: defaultAchievements,
      unlockAchievement: (id) => set((state) => ({
        achievements: state.achievements.map((a) => 
          a.id === id ? { ...a, unlocked: true, unlockedAt: new Date() } : a
        ),
      })),
    }),
    {
      name: 'evolve-storage',
    }
  )
);
