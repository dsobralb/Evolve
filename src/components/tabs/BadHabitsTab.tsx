'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { getTranslation } from '@/lib/translations';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Ban, CheckCircle2, Trash2, TrendingUp } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

export default function BadHabitsTab() {
  const { language, badHabits, addBadHabit, avoidBadHabit, deleteBadHabit } = useAppStore();
  const t = (key: string) => getTranslation(language, key as any);
  const [isOpen, setIsOpen] = useState(false);
  const [newBadHabit, setNewBadHabit] = useState({
    title: '',
    description: '',
    strategy: '',
  });

  const handleAddBadHabit = () => {
    if (newBadHabit.title.trim()) {
      addBadHabit(newBadHabit);
      setNewBadHabit({ title: '', description: '', strategy: '' });
      setIsOpen(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
            {t('badHabits')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Elimine hábitos negativos e ganhe pontos
          </p>
        </div>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-xl bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 shadow-lg">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Hábito Ruim
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Adicionar Hábito Ruim</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Hábito a Eliminar</Label>
                <Input
                  id="title"
                  value={newBadHabit.title}
                  onChange={(e) => setNewBadHabit({ ...newBadHabit, title: e.target.value })}
                  placeholder="Ex: Fumar, Procrastinar..."
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Por que eliminar?</Label>
                <Textarea
                  id="description"
                  value={newBadHabit.description}
                  onChange={(e) => setNewBadHabit({ ...newBadHabit, description: e.target.value })}
                  placeholder="Motivos para eliminar este hábito..."
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="strategy">{t('strategy')}</Label>
                <Textarea
                  id="strategy"
                  value={newBadHabit.strategy}
                  onChange={(e) => setNewBadHabit({ ...newBadHabit, strategy: e.target.value })}
                  placeholder="Como você vai substituir este hábito?"
                  className="rounded-xl"
                />
              </div>
              <Button
                onClick={handleAddBadHabit}
                className="w-full rounded-xl bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700"
              >
                Adicionar
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {badHabits.length === 0 ? (
        <Card className="bg-white dark:bg-gray-900">
          <CardContent className="p-12 text-center">
            <Ban className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Nenhum hábito ruim registrado. Ótimo!
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {badHabits.map((habit) => (
            <Card
              key={habit.id}
              className="hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-900 hover:scale-105"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{habit.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {habit.description}
                    </p>
                    {habit.strategy && (
                      <div className="mt-3 p-3 rounded-xl bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-900">
                        <p className="text-xs font-semibold text-green-700 dark:text-green-400 mb-1">
                          {t('strategy')}:
                        </p>
                        <p className="text-xs text-green-600 dark:text-green-500">
                          {habit.strategy}
                        </p>
                      </div>
                    )}
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => deleteBadHabit(habit.id)}
                    className="rounded-xl text-red-500 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-green-100 to-teal-100 dark:from-green-950 dark:to-teal-950">
                    <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                    <span className="font-bold text-green-600 dark:text-green-400">
                      {habit.daysClean}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {t('daysClean')}
                    </span>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {habit.points} pts
                  </Badge>
                </div>

                <Button
                  onClick={() => avoidBadHabit(habit.id)}
                  className="w-full rounded-xl bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  {t('avoidedToday')}
                </Button>

                {habit.lastAvoided && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
                    Último: {new Date(habit.lastAvoided).toLocaleDateString()}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
