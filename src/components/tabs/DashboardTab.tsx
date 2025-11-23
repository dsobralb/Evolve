'use client';

import { useAppStore } from '@/lib/store';
import { getTranslation } from '@/lib/translations';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Trophy, Target, Flame, Award, TrendingUp, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function DashboardTab() {
  const { language, userStats, goals, habits, badHabits, achievements } = useAppStore();
  const t = (key: string) => getTranslation(language, key as any);

  const completedGoals = goals.filter(g => g.completed).length;
  const totalStreak = habits.reduce((sum, h) => sum + h.streak, 0);
  const totalDaysClean = badHabits.reduce((sum, h) => sum + h.daysClean, 0);
  const unlockedAchievements = achievements.filter(a => a.unlocked).length;

  const levelProgress = ((userStats.totalPoints % 1000) / 1000) * 100;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* User Stats Card */}
      <Card className="bg-gradient-to-br from-purple-500 to-blue-600 text-white border-0 shadow-2xl">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Trophy className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm opacity-90">{t('level')}</p>
                <p className="text-4xl font-bold">{userStats.level}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-90">{t('totalPoints')}</p>
              <p className="text-2xl font-bold">{userStats.totalPoints}</p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>{t('nextLevel')}</span>
              <span>{userStats.pointsToNextLevel} pts</span>
            </div>
            <Progress value={levelProgress} className="h-3 bg-white/20" />
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white dark:bg-gray-900 border-purple-200 dark:border-purple-900">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Target className="w-4 h-4 text-purple-500" />
              {t('goals')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
              {completedGoals}/{goals.length}
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{t('completed')}</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white dark:bg-gray-900 border-orange-200 dark:border-orange-900">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Flame className="w-4 h-4 text-orange-500" />
              {t('streak')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">
              {totalStreak}
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{t('days')}</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white dark:bg-gray-900 border-green-200 dark:border-green-900">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              {t('daysClean')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600 dark:text-green-400">
              {totalDaysClean}
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{t('days')}</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white dark:bg-gray-900 border-yellow-200 dark:border-yellow-900">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Award className="w-4 h-4 text-yellow-500" />
              {t('achievements')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
              {unlockedAchievements}/{achievements.length}
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{t('badges')}</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Achievements */}
      <Card className="bg-white dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            {t('achievements')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all duration-300 ${
                  achievement.unlocked
                    ? 'bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950 dark:to-orange-950 border-yellow-400 dark:border-yellow-600 shadow-lg'
                    : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 opacity-50'
                }`}
              >
                <div className="text-4xl">{achievement.icon}</div>
                <p className="text-xs font-semibold text-center">{achievement.title}</p>
                {achievement.unlocked && (
                  <Badge variant="secondary" className="text-xs">
                    {t('completed')}
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="bg-white dark:bg-gray-900">
        <CardHeader>
          <CardTitle>Ações Rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-950 dark:to-blue-950 hover:shadow-xl transition-all duration-300 cursor-pointer">
              <Target className="w-8 h-8 text-purple-600 dark:text-purple-400 mb-3" />
              <h3 className="font-semibold mb-1">Adicionar Meta</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Defina uma nova meta para hoje
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-950 dark:to-red-950 hover:shadow-xl transition-all duration-300 cursor-pointer">
              <Flame className="w-8 h-8 text-orange-600 dark:text-orange-400 mb-3" />
              <h3 className="font-semibold mb-1">Completar Hábito</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Mantenha sua sequência ativa
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-green-100 to-teal-100 dark:from-green-950 dark:to-teal-950 hover:shadow-xl transition-all duration-300 cursor-pointer">
              <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400 mb-3" />
              <h3 className="font-semibold mb-1">Ver Progresso</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Acompanhe sua evolução
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
