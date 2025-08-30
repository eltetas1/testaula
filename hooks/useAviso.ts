'use client';

import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { AvisoWithId } from '@/types/avisos';
import { Subject } from '@/types/subjects';

interface UseAvisoResult {
  aviso: AvisoWithId | null;
  loading: boolean;
  error: string | null;
}

export function useAviso(id: string): UseAvisoResult {
  const [aviso, setAviso] = useState<AvisoWithId | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAviso() {
      if (!id) return;
      
      try {
        setLoading(true);
        setError(null);
        
        const docRef = doc(db, 'avisos', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists() && docSnap.data().published) {
          const data = docSnap.data();
          let subject: Subject | undefined;
          
          // Fetch subject data if available
          if (data.subjectId) {
            try {
              const subjectDoc = await getDoc(doc(db, 'subjects', data.subjectId));
              if (subjectDoc.exists()) {
                subject = {
                  id: subjectDoc.id,
                  ...subjectDoc.data()
                } as Subject;
              }
            } catch (err) {
              console.warn('Error fetching subject:', err);
            }
          }
          
          setAviso({
            id: docSnap.id,
            title: data.title,
            body: data.body,
            subjectId: data.subjectId,
            subject,
            createdAt: data.createdAt,
            published: data.published,
            dueDate: data.dueDate,
            type: data.type || 'aviso',
          } as AvisoWithId);
        } else {
          setError('Aviso no encontrado o no está publicado.');
        }
      } catch (err) {
        console.error('Error fetching aviso:', err);
        setError('Error al cargar el aviso. Por favor, intenta de nuevo.');
      } finally {
        setLoading(false);
      }
    }

    fetchAviso();
  }, [id]);

  return { aviso, loading, error };
}