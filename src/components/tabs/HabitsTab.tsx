'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { getTranslation } from '@/lib/translations';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Flame, CheckCircle2, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

export default function HabitsTab() {
  const { language, habits, addHabit, completeHabit, deleteHabit } = useAppStore();
  const t = (key: string) => getTranslation(language, key as any);
  const [isOpen, setIsOpen] = useState(false);
  const [newHabit, setNewHabit] = useState({
    title: '',
    description: '',
  });

  const handleAddHabit = () => {
    if (newHabit.title.trim()) {
      addHabit(newHabit);
      setNewHabit({ title: '', description: '' });
      setIsOpen(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            {t('habits')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Construa hábitos positivos diariamente
          </p>
        </div>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-xl bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 shadow-lg">
              <Plus className="w-4 h-4 mr-2" />
              {t('addHabit')}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{t('addHabit')}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título</Label>
                <Input
                  id="title"
                  value={newHabit.title}
                  onChange={(e) => setNewHabit({ ...newHabit, title: e.target.value })}
                  placeholder="Ex: Beber 2L de água"
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  value={newHabit.description}
                  onChange={(e) => setNewHabit({ ...newHabit, description: e.target.value })}
                  placeholder="Descreva seu hábito..."
                  className="rounded-xl"
                />
              </div>
              <Button
                onClick={handleAddHabit}
                className="w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
              >
                {t('addHabit')}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {habits.length === 0 ? (
        <Card className="bg-white dark:bg-gray-900">
          <CardContent className="p-12 text-center">
            <Flame className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Nenhum hábito ainda. Comece agora!
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {habits.map((habit) => (
            <Card
              key={habit.id}
              className="hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-900 hover:scale-105"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{habit.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {habit.description}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => deleteHabit(habit.id)}
                    className="rounded-xl text-red-500 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-orange-100 to-red-100 dark:from-orange-950 dark:to-red-950">
                    <Flame className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                    <span className="font-bold text-orange-600 dark:text-orange-400">
                      {habit.streak}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {t('days')}
                    </span>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {habit.points} pts
                  </Badge>
                </div>

                <Button
                  onClick={() => completeHabit(habit.id)}
                  className="w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  {t('complete')}
                </Button>

                {habit.lastCompleted && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
                    Último: {new Date(habit.lastCompleted).toLocaleDateString()}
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
