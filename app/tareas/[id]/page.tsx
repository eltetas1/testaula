'use client';

import { notFound } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import DOMPurify from 'dompurify';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useAviso } from '@/hooks/useAviso';
import { formatDate, formatDueDate, isNew, isOverdue } from '@/lib/format';
import { ArrowLeft, Clock, Calendar, AlertTriangle, ClipboardList } from 'lucide-react';
import { ErrorState } from '@/components/avisos/ErrorState';
import { SubjectBadge } from '@/components/subjects/SubjectBadge';
import { cn } from '@/lib/utils';

interface TareaDetailPageProps {
  params: {
    id: string;
  };
}

export default function TareaDetailPage({ params }: TareaDetailPageProps) {
  const { aviso: tarea, loading, error } = useAviso(params.id);

  if (loading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <Skeleton className="h-10 w-32 mb-8" />
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-6 w-16" />
              </div>
              <div className="flex gap-2 mt-4">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-6 w-20" />
              </div>
              <Skeleton className="h-4 w-32" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <Button asChild variant="outline" className="mb-8">
            <Link href="/tareas" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Volver a tareas
            </Link>
          </Button>
          <ErrorState message={error} />
        </div>
      </div>
    );
  }

  if (!tarea || tarea.type !== 'tarea') {
    notFound();
  }

  const sanitizedBody = DOMPurify.sanitize(tarea.body);
  const isDue = tarea.dueDate && isOverdue(tarea.dueDate);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Button asChild variant="outline" className="mb-8">
          <Link href="/tareas" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Volver a tareas
          </Link>
        </Button>

        {/* Article */}
        <article>
          <Card className={cn(isDue && "border-red-200 bg-red-50/30")}>
            <CardHeader className="pb-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <h1 className="text-3xl font-bold text-gray-900 leading-tight">
                  {tarea.title}
                </h1>
                <div className="flex flex-col gap-2 items-end">
                  {isNew(tarea.createdAt) && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800 flex-shrink-0">
                      Nuevo
                    </Badge>
                  )}
                  <Badge variant="outline" className="border-blue-200 text-blue-700 flex-shrink-0">
                    Tarea
                  </Badge>
                </div>
              </div>
              
              {/* Subject and Due Date */}
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                {tarea.subject && (
                  <SubjectBadge subject={tarea.subject} size="md" />
                )}
                
                {tarea.dueDate && (
                  <div className={cn(
                    "flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium",
                    isDue 
                      ? "bg-red-100 text-red-700" 
                      : "bg-orange-100 text-orange-700"
                  )}>
                    {isDue ? (
                      <AlertTriangle className="h-4 w-4" />
                    ) : (
                      <Calendar className="h-4 w-4" />
                    )}
                    <span>{formatDueDate(tarea.dueDate)}</span>
                  </div>
                )}
              </div>
              
              <div className="flex items-center text-sm text-gray-500">
                <Clock className="h-4 w-4 mr-2" />
                <time dateTime={tarea.createdAt.toDate().toISOString()}>
                  Publicado el {formatDate(tarea.createdAt)}
                </time>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="prose prose-gray max-w-none">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h1: ({ children }) => <h1 className="text-2xl font-bold text-gray-900 mb-4">{children}</h1>,
                    h2: ({ children }) => <h2 className="text-xl font-semibold text-gray-900 mb-3 mt-6">{children}</h2>,
                    h3: ({ children }) => <h3 className="text-lg font-medium text-gray-900 mb-2 mt-4">{children}</h3>,
                    p: ({ children }) => <p className="text-gray-700 leading-relaxed mb-4">{children}</p>,
                    ul: ({ children }) => <ul className="list-disc ml-6 mb-4 space-y-1">{children}</ul>,
                    ol: ({ children }) => <ol className="list-decimal ml-6 mb-4 space-y-1">{children}</ol>,
                    li: ({ children }) => <li className="text-gray-700">{children}</li>,
                    blockquote: ({ children }) => (
                      <blockquote className="border-l-4 border-blue-200 pl-4 py-2 bg-blue-50 rounded-r-md mb-4">
                        {children}
                      </blockquote>
                    ),
                    code: ({ children }) => (
                      <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-gray-800">
                        {children}
                      </code>
                    ),
                    pre: ({ children }) => (
                      <pre className="bg-gray-100 p-4 rounded-md overflow-x-auto mb-4">
                        {children}
                      </pre>
                    ),
                  }}
                >
                  {sanitizedBody}
                </ReactMarkdown>
              </div>
            </CardContent>
          </Card>
        </article>

        {/* Navigation */}
        <div className="flex justify-center mt-12">
          <Button asChild className="bg-blue-600 hover:bg-blue-700">
            <Link href="/tareas" className="flex items-center gap-2">
              <ClipboardList className="h-4 w-4" />
              Ver todas las tareas
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}