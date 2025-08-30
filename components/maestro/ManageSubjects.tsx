'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useSubjects } from '@/hooks/useSubjects';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Palette, Plus, BookOpen } from 'lucide-react';
import { DEFAULT_SUBJECTS } from '@/types/subjects';
import { SubjectBadge } from '@/components/subjects/SubjectBadge';
import * as Icons from 'lucide-react';

const AVAILABLE_COLORS = [
  { name: 'Azul', value: 'bg-blue-500' },
  { name: 'Verde', value: 'bg-green-500' },
  { name: 'Púrpura', value: 'bg-purple-500' },
  { name: 'Naranja', value: 'bg-orange-500' },
  { name: 'Rojo', value: 'bg-red-500' },
  { name: 'Rosa', value: 'bg-pink-500' },
  { name: 'Índigo', value: 'bg-indigo-500' },
  { name: 'Amarillo', value: 'bg-yellow-500' },
  { name: 'Teal', value: 'bg-teal-500' },
  { name: 'Cyan', value: 'bg-cyan-500' },
];

const AVAILABLE_ICONS = [
  'Calculator', 'BookOpen', 'Microscope', 'Globe', 'Zap', 'Palette', 
  'Languages', 'Music', 'Camera', 'Gamepad2', 'Heart', 'Star'
];

export function ManageSubjects() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('');
  const [icon, setIcon] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { subjects, loading: loadingSubjects, refresh } = useSubjects();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !color || !icon) {
      toast({
        title: "Error",
        description: "Por favor, completa todos los campos obligatorios.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    try {
      await addDoc(collection(db, 'subjects'), {
        name: name.trim(),
        description: description.trim() || undefined,
        color,
        icon,
        createdAt: Timestamp.now(),
      });

      toast({
        title: "¡Éxito!",
        description: "La asignatura ha sido creada correctamente.",
      });

      // Reset form
      setName('');
      setDescription('');
      setColor('');
      setIcon('');
      
      // Refresh subjects list
      refresh();
    } catch (error) {
      console.error('Error creating subject:', error);
      toast({
        title: "Error",
        description: "No se pudo crear la asignatura. Inténtalo de nuevo.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const createDefaultSubjects = async () => {
    setLoading(true);
    try {
      const promises = DEFAULT_SUBJECTS.map(subject => 
        addDoc(collection(db, 'subjects'), {
          ...subject,
          createdAt: Timestamp.now(),
        })
      );
      
      await Promise.all(promises);
      
      toast({
        title: "¡Éxito!",
        description: "Se han creado las asignaturas por defecto.",
      });
      
      refresh();
    } catch (error) {
      console.error('Error creating default subjects:', error);
      toast({
        title: "Error",
        description: "No se pudieron crear las asignaturas por defecto.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const IconComponent = icon ? Icons[icon as keyof typeof Icons] as React.ComponentType<{ className?: string }> : null;

  return (
    <div className="space-y-8">
      {/* Current Subjects */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              Asignaturas Actuales
            </CardTitle>
            {subjects.length === 0 && !loadingSubjects && (
              <Button 
                onClick={createDefaultSubjects}
                disabled={loading}
                variant="outline"
                size="sm"
              >
                <Plus className="h-4 w-4 mr-2" />
                Crear por defecto
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {loadingSubjects ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="p-4 border rounded-lg">
                  <div className="animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : subjects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {subjects.map((subject) => (
                <div key={subject.id} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <SubjectBadge subject={subject} size="md" className="mb-2" />
                  {subject.description && (
                    <p className="text-sm text-gray-600 mt-2">
                      {subject.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <BookOpen className="h-16 w-16 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No hay asignaturas creadas
              </h3>
              <p className="text-gray-600 mb-4">
                Crea asignaturas para organizar mejor las tareas.
              </p>
              <Button 
                onClick={createDefaultSubjects}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Crear asignaturas por defecto
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create New Subject */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Crear Nueva Asignatura
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre *</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nombre de la asignatura..."
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="color">Color *</Label>
                <Select value={color} onValueChange={setColor} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un color" />
                  </SelectTrigger>
                  <SelectContent>
                    {AVAILABLE_COLORS.map((colorOption) => (
                      <SelectItem key={colorOption.value} value={colorOption.value}>
                        <div className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded-full ${colorOption.value}`} />
                          {colorOption.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="icon">Icono *</Label>
              <Select value={icon} onValueChange={setIcon} required>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona un icono" />
                </SelectTrigger>
                <SelectContent>
                  {AVAILABLE_ICONS.map((iconName) => {
                    const IconComp = Icons[iconName as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
                    return (
                      <SelectItem key={iconName} value={iconName}>
                        <div className="flex items-center gap-2">
                          <IconComp className="h-4 w-4" />
                          {iconName}
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Descripción (opcional)</Label>
              <Input
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Breve descripción de la asignatura..."
              />
            </div>

            {/* Preview */}
            {name && color && icon && (
              <div className="space-y-2">
                <Label>Vista previa:</Label>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <SubjectBadge 
                    subject={{
                      id: 'preview',
                      name,
                      color,
                      icon,
                      description,
                      createdAt: new Date()
                    }} 
                    size="md" 
                  />
                </div>
              </div>
            )}

            <Button 
              type="submit" 
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Creando...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Crear Asignatura
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}