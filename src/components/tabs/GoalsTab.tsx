'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { getTranslation } from '@/lib/translations';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Plus, Target, Calendar, CheckCircle2, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

export default function GoalsTab() {
  const { language, goals, addGoal, updateGoal, deleteGoal, addPoints } = useAppStore();
  const t = (key: string) => getTranslation(language, key as any);
  const [isOpen, setIsOpen] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    type: 'daily' as 'daily' | 'weekly' | 'monthly',
    target: 1,
    progress: 0,
    completed: false,
  });

  const handleAddGoal = () => {
    if (newGoal.title.trim()) {
      addGoal(newGoal);
      setNewGoal({
        title: '',
        description: '',
        type: 'daily',
        target: 1,
        progress: 0,
        completed: false,
      });
      setIsOpen(false);
    }
  };

  const handleCompleteGoal = (goalId: string) => {
    const goal = goals.find(g => g.id === goalId);
    if (goal && !goal.completed) {
      updateGoal(goalId, { completed: true, completedAt: new Date(), progress: goal.target });
      addPoints(50);
    }
  };

  const handleUpdateProgress = (goalId: string, newProgress: number) => {
    const goal = goals.find(g => g.id === goalId);
    if (goal) {
      const completed = newProgress >= goal.target;
      updateGoal(goalId, { progress: newProgress, completed });
      if (completed && !goal.completed) {
        addPoints(50);
      }
    }
  };

  const dailyGoals = goals.filter(g => g.type === 'daily');
  const weeklyGoals = goals.filter(g => g.type === 'weekly');
  const monthlyGoals = goals.filter(g => g.type === 'monthly');

  const GoalCard = ({ goal }: { goal: any }) => {
    const progressPercentage = (goal.progress / goal.target) * 100;

    return (
      <Card className="hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-900">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-1">{goal.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{goal.description}</p>
            </div>
            <div className="flex gap-2">
              {goal.completed ? (
                <Badge className="bg-green-500 hover:bg-green-600">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  {t('completed')}
                </Badge>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleCompleteGoal(goal.id)}
                  className="rounded-xl"
                >
                  <CheckCircle2 className="w-4 h-4" />
                </Button>
              )}
              <Button
                size="sm"
                variant="outline"
                onClick={() => deleteGoal(goal.id)}
                className="rounded-xl text-red-500 hover:text-red-600"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Progresso</span>
              <span className="font-semibold">
                {goal.progress}/{goal.target}
              </span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
            {!goal.completed && (
              <div className="flex gap-2 mt-3">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleUpdateProgress(goal.id, Math.max(0, goal.progress - 1))}
                  className="rounded-xl flex-1"
                >
                  -
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleUpdateProgress(goal.id, Math.min(goal.target, goal.progress + 1))}
                  className="rounded-xl flex-1"
                >
                  +
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            {t('goals')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Defina e acompanhe suas metas
          </p>
        </div>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-xl bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 shadow-lg">
              <Plus className="w-4 h-4 mr-2" />
              {t('addGoal')}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{t('addGoal')}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título</Label>
                <Input
                  id="title"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                  placeholder="Ex: Ler 30 minutos"
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  value={newGoal.description}
                  onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                  placeholder="Descreva sua meta..."
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Tipo</Label>
                <Select
                  value={newGoal.type}
                  onValueChange={(value: any) => setNewGoal({ ...newGoal, type: value })}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">{t('daily')}</SelectItem>
                    <SelectItem value="weekly">{t('weekly')}</SelectItem>
                    <SelectItem value="monthly">{t('monthly')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="target">Meta (quantidade)</Label>
                <Input
                  id="target"
                  type="number"
                  min="1"
                  value={newGoal.target}
                  onChange={(e) => setNewGoal({ ...newGoal, target: parseInt(e.target.value) || 1 })}
                  className="rounded-xl"
                />
              </div>
              <Button
                onClick={handleAddGoal}
                className="w-full rounded-xl bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700"
              >
                {t('addGoal')}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Daily Goals */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-purple-500" />
          <h3 className="text-xl font-semibold">{t('daily')}</h3>
          <Badge variant="secondary">{dailyGoals.length}</Badge>
        </div>
        {dailyGoals.length === 0 ? (
          <Card className="bg-white dark:bg-gray-900">
            <CardContent className="p-8 text-center">
              <Target className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p className="text-gray-600 dark:text-gray-400">
                Nenhuma meta diária ainda. Adicione uma!
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dailyGoals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))}
          </div>
        )}
      </div>

      {/* Weekly Goals */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-blue-500" />
          <h3 className="text-xl font-semibold">{t('weekly')}</h3>
          <Badge variant="secondary">{weeklyGoals.length}</Badge>
        </div>
        {weeklyGoals.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {weeklyGoals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))}
          </div>
        )}
      </div>

      {/* Monthly Goals */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-green-500" />
          <h3 className="text-xl font-semibold">{t('monthly')}</h3>
          <Badge variant="secondary">{monthlyGoals.length}</Badge>
        </div>
        {monthlyGoals.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {monthlyGoals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
