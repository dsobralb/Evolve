'use client';

import { useState, useRef } from 'react';
import { useAppStore } from '@/lib/store';
import { getTranslation } from '@/lib/translations';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Upload, ImageIcon, Calendar, Trash2, ArrowLeftRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function ProgressTab() {
  const { language, progressPhotos, addProgressPhoto, deleteProgressPhoto } = useAppStore();
  const t = (key: string) => getTranslation(language, key as any);
  const [isOpen, setIsOpen] = useState(false);
  const [compareMode, setCompareMode] = useState(false);
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>([]);
  const [newPhoto, setNewPhoto] = useState({
    url: '',
    notes: '',
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddPhoto = () => {
    if (newPhoto.url) {
      addProgressPhoto({
        url: newPhoto.url,
        date: new Date(),
        notes: newPhoto.notes,
      });
      setNewPhoto({ url: '', notes: '' });
      setIsOpen(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewPhoto({ ...newPhoto, url: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePhotoSelect = (photoId: string) => {
    if (selectedPhotos.includes(photoId)) {
      setSelectedPhotos(selectedPhotos.filter(id => id !== photoId));
    } else if (selectedPhotos.length < 2) {
      setSelectedPhotos([...selectedPhotos, photoId]);
    }
  };

  const sortedPhotos = [...progressPhotos].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t('progress')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Acompanhe sua evolução visual
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => {
              setCompareMode(!compareMode);
              setSelectedPhotos([]);
            }}
            className="rounded-xl"
          >
            <ArrowLeftRight className="w-4 h-4 mr-2" />
            {compareMode ? 'Cancelar' : t('compare')}
          </Button>

          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg">
                <Upload className="w-4 h-4 mr-2" />
                {t('uploadPhoto')}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>{t('uploadPhoto')}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Foto</Label>
                  <div className="flex gap-2">
                    <Input
                      type="text"
                      value={newPhoto.url}
                      onChange={(e) => setNewPhoto({ ...newPhoto, url: e.target.value })}
                      placeholder="Cole a URL da imagem ou faça upload"
                      className="rounded-xl flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                      className="rounded-xl"
                    >
                      <Upload className="w-4 h-4" />
                    </Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </div>
                  {newPhoto.url && (
                    <div className="mt-2 rounded-xl overflow-hidden border-2 border-gray-200 dark:border-gray-700">
                      <img
                        src={newPhoto.url}
                        alt="Preview"
                        className="w-full h-48 object-cover"
                      />
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Notas (opcional)</Label>
                  <Textarea
                    id="notes"
                    value={newPhoto.notes}
                    onChange={(e) => setNewPhoto({ ...newPhoto, notes: e.target.value })}
                    placeholder="Como você está se sentindo? Qual foi a mudança?"
                    className="rounded-xl"
                  />
                </div>
                <Button
                  onClick={handleAddPhoto}
                  disabled={!newPhoto.url}
                  className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  Adicionar Foto
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Compare Mode */}
      {compareMode && selectedPhotos.length === 2 && (
        <Card className="bg-gradient-to-br from-blue-500 to-purple-600 text-white border-0 shadow-2xl">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <ArrowLeftRight className="w-5 h-5" />
              Comparação
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {selectedPhotos.map((photoId) => {
                const photo = progressPhotos.find(p => p.id === photoId);
                if (!photo) return null;
                return (
                  <div key={photo.id} className="space-y-2">
                    <div className="rounded-xl overflow-hidden border-4 border-white/20">
                      <img
                        src={photo.url}
                        alt="Progress"
                        className="w-full h-64 object-cover"
                      />
                    </div>
                    <p className="text-sm text-center">
                      {new Date(photo.date).toLocaleDateString()}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Timeline */}
      {sortedPhotos.length === 0 ? (
        <Card className="bg-white dark:bg-gray-900">
          <CardContent className="p-12 text-center">
            <ImageIcon className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Nenhuma foto ainda. Comece sua jornada!
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-500" />
            {t('timeline')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {sortedPhotos.map((photo) => (
              <Card
                key={photo.id}
                className={`hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer ${
                  compareMode && selectedPhotos.includes(photo.id)
                    ? 'ring-4 ring-blue-500 dark:ring-blue-400'
                    : ''
                }`}
                onClick={() => compareMode && handlePhotoSelect(photo.id)}
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <img
                      src={photo.url}
                      alt="Progress"
                      className="w-full h-64 object-cover rounded-t-xl"
                    />
                    {!compareMode && (
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteProgressPhoto(photo.id);
                        }}
                        className="absolute top-2 right-2 rounded-xl"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
                      <Calendar className="w-4 h-4" />
                      {new Date(photo.date).toLocaleDateString('pt-BR', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </div>
                    {photo.notes && (
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        {photo.notes}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
