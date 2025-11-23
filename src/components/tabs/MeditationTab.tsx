'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { getTranslation } from '@/lib/translations';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, Brain, Moon, BookOpen, Focus } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';

interface MeditationTrack {
  id: string;
  title: string;
  category: 'relaxation' | 'sleep' | 'reading' | 'focus';
  duration: number;
  description: string;
  audioUrl?: string;
}

const meditationTracks: MeditationTrack[] = [
  {
    id: '1',
    title: 'Respiração Profunda',
    category: 'relaxation',
    duration: 600,
    description: 'Sons suaves para relaxamento profundo',
  },
  {
    id: '2',
    title: 'Ondas do Oceano',
    category: 'sleep',
    duration: 1800,
    description: 'Sons naturais para um sono tranquilo',
  },
  {
    id: '3',
    title: 'Chuva Suave',
    category: 'reading',
    duration: 1200,
    description: 'Ambiente perfeito para leitura',
  },
  {
    id: '4',
    title: 'Concentração Total',
    category: 'focus',
    duration: 1500,
    description: 'Frequências binaurais para foco máximo',
  },
  {
    id: '5',
    title: 'Floresta Tranquila',
    category: 'relaxation',
    duration: 900,
    description: 'Sons da natureza para relaxar',
  },
  {
    id: '6',
    title: 'Noite Estrelada',
    category: 'sleep',
    duration: 2400,
    description: 'Melodias suaves para dormir profundamente',
  },
  {
    id: '7',
    title: 'Biblioteca Silenciosa',
    category: 'reading',
    duration: 1800,
    description: 'Ambiente calmo para estudos',
  },
  {
    id: '8',
    title: 'Produtividade Máxima',
    category: 'focus',
    duration: 1200,
    description: 'Música ambiente para trabalho focado',
  },
];

export default function MeditationTab() {
  const { language } = useAppStore();
  const t = (key: string) => getTranslation(language, key as any);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [playingTrack, setPlayingTrack] = useState<string | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<number>(0);
  const [timerActive, setTimerActive] = useState(false);

  const categories = [
    { id: 'all', label: 'Todos', icon: Brain },
    { id: 'relaxation', label: t('relaxation'), icon: Brain },
    { id: 'sleep', label: t('sleep'), icon: Moon },
    { id: 'reading', label: t('reading'), icon: BookOpen },
    { id: 'focus', label: t('focus'), icon: Focus },
  ];

  const filteredTracks = selectedCategory === 'all'
    ? meditationTracks
    : meditationTracks.filter(track => track.category === selectedCategory);

  const handlePlayPause = (trackId: string, duration: number) => {
    if (playingTrack === trackId) {
      setPlayingTrack(null);
      setTimerActive(false);
    } else {
      setPlayingTrack(trackId);
      setTimeRemaining(duration);
      setTimerActive(true);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'relaxation':
        return <Brain className="w-5 h-5" />;
      case 'sleep':
        return <Moon className="w-5 h-5" />;
      case 'reading':
        return <BookOpen className="w-5 h-5" />;
      case 'focus':
        return <Focus className="w-5 h-5" />;
      default:
        return <Brain className="w-5 h-5" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'relaxation':
        return 'from-purple-500 to-blue-600';
      case 'sleep':
        return 'from-indigo-500 to-purple-600';
      case 'reading':
        return 'from-green-500 to-teal-600';
      case 'focus':
        return 'from-orange-500 to-red-600';
      default:
        return 'from-purple-500 to-blue-600';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          {t('meditation')}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Sons e músicas para relaxamento e foco
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-xl ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700'
                  : ''
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              {category.label}
            </Button>
          );
        })}
      </div>

      {/* Active Player */}
      {playingTrack && (
        <Card className="bg-gradient-to-br from-purple-500 to-blue-600 text-white border-0 shadow-2xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold">
                  {meditationTracks.find(t => t.id === playingTrack)?.title}
                </h3>
                <p className="text-sm opacity-90">
                  {meditationTracks.find(t => t.id === playingTrack)?.description}
                </p>
              </div>
              <div className="text-2xl font-bold">
                {formatTime(timeRemaining)}
              </div>
            </div>
            <Slider
              value={[timeRemaining]}
              max={meditationTracks.find(t => t.id === playingTrack)?.duration || 0}
              className="mb-4"
            />
            <div className="flex gap-2">
              <Button
                variant="secondary"
                onClick={() => setTimerActive(!timerActive)}
                className="flex-1 rounded-xl"
              >
                {timerActive ? (
                  <>
                    <Pause className="w-4 h-4 mr-2" />
                    {t('pause')}
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    {t('play')}
                  </>
                )}
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setPlayingTrack(null);
                  setTimerActive(false);
                }}
                className="rounded-xl"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tracks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredTracks.map((track) => (
          <Card
            key={track.id}
            className={`hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer ${
              playingTrack === track.id
                ? 'ring-2 ring-purple-500 dark:ring-purple-400'
                : ''
            }`}
            onClick={() => handlePlayPause(track.id, track.duration)}
          >
            <CardContent className="p-6">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${getCategoryColor(track.category)} flex items-center justify-center mb-4 text-white`}>
                {getCategoryIcon(track.category)}
              </div>
              <h3 className="font-semibold text-lg mb-2">{track.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                {track.description}
              </p>
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className="text-xs">
                  {Math.floor(track.duration / 60)} min
                </Badge>
                <Button
                  size="sm"
                  variant="ghost"
                  className="rounded-xl"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlayPause(track.id, track.duration);
                  }}
                >
                  {playingTrack === track.id ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
