'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useSubjects } from '@/hooks/useSubjects';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { ClipboardList, Send, Calendar } from 'lucide-react';
import { SubjectBadge } from '@/components/subjects/SubjectBadge';

export function CreateTareaForm() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [published, setPublished] = useState(true);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { subjects, loading: loadingSubjects } = useSubjects();

  const selectedSubject = subjects.find(s => s.id === subjectId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !body.trim() || !subjectId) {
      toast({
        title: "Error",
        description: "Por favor, completa todos los campos obligatorios.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    try {
      const tareaData: any = {
        title: title.trim(),
        body: body.trim(),
        type: 'tarea',
        subjectId,
        published,
        createdAt: Timestamp.now(),
      };

      if (dueDate) {
        tareaData.dueDate = Timestamp.fromDate(new Date(dueDate));
      }

      await addDoc(collection(db, 'avisos'), tareaData);

      toast({
        title: "¡Éxito!",
        description: "La tarea ha sido creada correctamente.",
      });

      // Reset form
      setTitle('');
      setBody('');
      setSubjectId('');
      setDueDate('');
      setPublished(true);
    } catch (error) {
      console.error('Error creating tarea:', error);
      toast({
        title: "Error",
        description: "No se pudo crear la tarea. Inténtalo de nuevo.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ClipboardList className="h-5 w-5" />
          Crear Nueva Tarea
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="title">Título *</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Título de la tarea..."
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">Asignatura *</Label>
              <Select value={subjectId} onValueChange={setSubjectId} required>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona una asignatura" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject.id} value={subject.id}>
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${subject.color}`} />
                        {subject.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedSubject && (
                <div className="mt-2">
                  <SubjectBadge subject={selectedSubject} size="sm" />
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dueDate">Fecha de entrega (opcional)</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="dueDate"
                type="datetime-local"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="body">Descripción de la tarea *</Label>
            <Textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Describe la tarea, instrucciones, materiales necesarios... (Puedes usar Markdown)"
              rows={8}
              required
            />
            <p className="text-xs text-gray-500">
              Puedes usar Markdown para formato: **negrita**, *cursiva*, listas, etc.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="published"
              checked={published}
              onCheckedChange={setPublished}
            />
            <Label htmlFor="published">Publicar inmediatamente</Label>
          </div>

          <Button 
            type="submit" 
            disabled={loading || loadingSubjects}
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
                Crear Tarea
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}