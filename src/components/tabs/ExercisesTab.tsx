'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { getTranslation } from '@/lib/translations';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dumbbell, Play, CheckCircle2, Repeat } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface Exercise {
  id: string;
  name: string;
  category: 'arms' | 'abs' | 'fullBody';
  reps: number;
  sets: number;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

const exercises: Exercise[] = [
  // Arms
  {
    id: '1',
    name: 'Flexões',
    category: 'arms',
    reps: 15,
    sets: 3,
    description: 'Flexões tradicionais para peito e tríceps',
    difficulty: 'medium',
  },
  {
    id: '2',
    name: 'Flexões Diamante',
    category: 'arms',
    reps: 10,
    sets: 3,
    description: 'Flexões com mãos juntas para tríceps',
    difficulty: 'hard',
  },
  {
    id: '3',
    name: 'Mergulho em Cadeira',
    category: 'arms',
    reps: 12,
    sets: 3,
    description: 'Exercício para tríceps usando cadeira',
    difficulty: 'easy',
  },
  // Abs
  {
    id: '4',
    name: 'Abdominais Tradicionais',
    category: 'abs',
    reps: 20,
    sets: 3,
    description: 'Abdominais clássicos',
    difficulty: 'easy',
  },
  {
    id: '5',
    name: 'Prancha',
    category: 'abs',
    reps: 60,
    sets: 3,
    description: 'Prancha isométrica (segundos)',
    difficulty: 'medium',
  },
  {
    id: '6',
    name: 'Bicicleta',
    category: 'abs',
    reps: 30,
    sets: 3,
    description: 'Movimento de bicicleta para oblíquos',
    difficulty: 'medium',
  },
  // Full Body
  {
    id: '7',
    name: 'Agachamentos',
    category: 'fullBody',
    reps: 20,
    sets: 3,
    description: 'Agachamento livre',
    difficulty: 'easy',
  },
  {
    id: '8',
    name: 'Burpees',
    category: 'fullBody',
    reps: 10,
    sets: 3,
    description: 'Exercício completo de corpo inteiro',
    difficulty: 'hard',
  },
  {
    id: '9',
    name: 'Mountain Climbers',
    category: 'fullBody',
    reps: 30,
    sets: 3,
    description: 'Escalador para cardio e core',
    difficulty: 'medium',
  },
  {
    id: '10',
    name: 'Jumping Jacks',
    category: 'fullBody',
    reps: 30,
    sets: 3,
    description: 'Polichinelos para aquecimento',
    difficulty: 'easy',
  },
];

export default function ExercisesTab() {
  const { language, addPoints } = useAppStore();
  const t = (key: string) => getTranslation(language, key as any);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeWorkout, setActiveWorkout] = useState<string | null>(null);
  const [currentSet, setCurrentSet] = useState(1);
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);

  const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'arms', label: t('arms') },
    { id: 'abs', label: t('abs') },
    { id: 'fullBody', label: t('fullBody') },
  ];

  const filteredExercises = selectedCategory === 'all'
    ? exercises
    : exercises.filter(ex => ex.category === selectedCategory);

  const handleStartWorkout = (exerciseId: string) => {
    setActiveWorkout(exerciseId);
    setCurrentSet(1);
  };

  const handleCompleteSet = (exercise: Exercise) => {
    if (currentSet < exercise.sets) {
      setCurrentSet(currentSet + 1);
    } else {
      setCompletedExercises([...completedExercises, exercise.id]);
      setActiveWorkout(null);
      setCurrentSet(1);
      addPoints(30);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400';
      case 'hard':
        return 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'Fácil';
      case 'medium':
        return 'Médio';
      case 'hard':
        return 'Difícil';
      default:
        return difficulty;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
          {t('exercises')}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Exercícios simples para fazer em casa
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? 'default' : 'outline'}
            onClick={() => setSelectedCategory(category.id)}
            className={`rounded-xl ${
              selectedCategory === category.id
                ? 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700'
                : ''
            }`}
          >
            {category.label}
          </Button>
        ))}
      </div>

      {/* Active Workout */}
      {activeWorkout && (
        <Card className="bg-gradient-to-br from-orange-500 to-red-600 text-white border-0 shadow-2xl">
          <CardContent className="p-6">
            {(() => {
              const exercise = exercises.find(ex => ex.id === activeWorkout);
              if (!exercise) return null;
              const progress = (currentSet / exercise.sets) * 100;
              return (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold">{exercise.name}</h3>
                      <p className="text-sm opacity-90">{exercise.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm opacity-90">Série</p>
                      <p className="text-3xl font-bold">
                        {currentSet}/{exercise.sets}
                      </p>
                    </div>
                  </div>
                  <Progress value={progress} className="h-3 bg-white/20 mb-4" />
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Repeat className="w-5 h-5" />
                      <span className="text-2xl font-bold">{exercise.reps}</span>
                      <span className="text-sm opacity-90">{t('reps')}</span>
                    </div>
                  </div>
                  <Button
                    variant="secondary"
                    onClick={() => handleCompleteSet(exercise)}
                    className="w-full rounded-xl text-lg py-6"
                  >
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    Completar Série {currentSet}
                  </Button>
                </>
              );
            })()}
          </CardContent>
        </Card>
      )}

      {/* Exercises Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredExercises.map((exercise) => {
          const isCompleted = completedExercises.includes(exercise.id);
          return (
            <Card
              key={exercise.id}
              className={`hover:shadow-xl transition-all duration-300 hover:scale-105 ${
                isCompleted ? 'ring-2 ring-green-500 dark:ring-green-400' : ''
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white">
                    <Dumbbell className="w-6 h-6" />
                  </div>
                  <Badge className={getDifficultyColor(exercise.difficulty)}>
                    {getDifficultyLabel(exercise.difficulty)}
                  </Badge>
                </div>
                <h3 className="font-semibold text-lg mb-2">{exercise.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {exercise.description}
                </p>
                <div className="flex items-center gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Repeat className="w-4 h-4 text-gray-500" />
                    <span className="font-semibold">{exercise.reps}</span>
                    <span className="text-gray-500">{t('reps')}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-semibold">{exercise.sets}</span>
                    <span className="text-gray-500">{t('sets')}</span>
                  </div>
                </div>
                <Button
                  onClick={() => handleStartWorkout(exercise.id)}
                  disabled={activeWorkout !== null && activeWorkout !== exercise.id}
                  className="w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Completado
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      {t('startWorkout')}
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
