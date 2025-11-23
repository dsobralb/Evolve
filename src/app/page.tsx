'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { getTranslation } from '@/lib/translations';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Moon, Sun, Globe, Target, Dumbbell, Brain, TrendingUp, Award, ImageIcon } from 'lucide-react';
import { useTheme } from 'next-themes';
import DashboardTab from '@/components/tabs/DashboardTab';
import GoalsTab from '@/components/tabs/GoalsTab';
import HabitsTab from '@/components/tabs/HabitsTab';
import BadHabitsTab from '@/components/tabs/BadHabitsTab';
import MeditationTab from '@/components/tabs/MeditationTab';
import ExercisesTab from '@/components/tabs/ExercisesTab';
import ProgressTab from '@/components/tabs/ProgressTab';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Home() {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useAppStore();
  const t = (key: string) => getTranslation(language, key as any);
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-950 dark:via-gray-900 dark:to-purple-950">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-b border-purple-200 dark:border-purple-900">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  {t('appName')}
                </h1>
                <p className="text-xs text-gray-600 dark:text-gray-400">{t('tagline')}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Language Selector */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon" className="rounded-xl">
                    <Globe className="w-5 h-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setLanguage('pt')}>
                    🇧🇷 Português
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLanguage('en')}>
                    🇺🇸 English
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLanguage('es')}>
                    🇪🇸 Español
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLanguage('fr')}>
                    🇫🇷 Français
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Theme Toggle */}
              <Button
                variant="outline"
                size="icon"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="rounded-xl"
              >
                <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-7 gap-2 bg-white/50 dark:bg-gray-900/50 p-2 rounded-2xl backdrop-blur-sm mb-8">
            <TabsTrigger value="dashboard" className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white">
              <TrendingUp className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">{t('dashboard')}</span>
            </TabsTrigger>
            <TabsTrigger value="goals" className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white">
              <Target className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">{t('goals')}</span>
            </TabsTrigger>
            <TabsTrigger value="habits" className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white">
              <Award className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">{t('habits')}</span>
            </TabsTrigger>
            <TabsTrigger value="badhabits" className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white">
              <span className="hidden sm:inline">{t('badHabits')}</span>
            </TabsTrigger>
            <TabsTrigger value="meditation" className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white">
              <Brain className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">{t('meditation')}</span>
            </TabsTrigger>
            <TabsTrigger value="exercises" className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white">
              <Dumbbell className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">{t('exercises')}</span>
            </TabsTrigger>
            <TabsTrigger value="progress" className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white">
              <ImageIcon className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">{t('progress')}</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="mt-0">
            <DashboardTab />
          </TabsContent>

          <TabsContent value="goals" className="mt-0">
            <GoalsTab />
          </TabsContent>

          <TabsContent value="habits" className="mt-0">
            <HabitsTab />
          </TabsContent>

          <TabsContent value="badhabits" className="mt-0">
            <BadHabitsTab />
          </TabsContent>

          <TabsContent value="meditation" className="mt-0">
            <MeditationTab />
          </TabsContent>

          <TabsContent value="exercises" className="mt-0">
            <ExercisesTab />
          </TabsContent>

          <TabsContent value="progress" className="mt-0">
            <ProgressTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
