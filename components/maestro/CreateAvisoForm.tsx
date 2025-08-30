'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { BookOpen, Send } from 'lucide-react';

export function CreateAvisoForm() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [published, setPublished] = useState(true);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !body.trim()) {
      toast({
        title: "Error",
        description: "Por favor, completa todos los campos obligatorios.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    try {
      await addDoc(collection(db, 'avisos'), {
        title: title.trim(),
        body: body.trim(),
        type: 'aviso',
        published,
        createdAt: Timestamp.now(),
      });

      toast({
        title: "¡Éxito!",
        description: "El aviso ha sido creado correctamente.",
      });

      // Reset form
      setTitle('');
      setBody('');
      setPublished(true);
    } catch (error) {
      console.error('Error creating aviso:', error);
      toast({
        title: "Error",
        description: "No se pudo crear el aviso. Inténtalo de nuevo.",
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
          <BookOpen className="h-5 w-5" />
          Crear Nuevo Aviso
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Título *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Título del aviso..."
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="body">Contenido *</Label>
            <Textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Escribe el contenido del aviso aquí... (Puedes usar Markdown)"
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
                Crear Aviso
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}