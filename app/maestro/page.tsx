'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useAvisos } from '@/hooks/useAvisos';
import { useSubjects } from '@/hooks/useSubjects';
import { AvisoSkeletonList } from '@/components/avisos/AvisoSkeleton';
import { ErrorState } from '@/components/avisos/ErrorState';
import { CreateAvisoForm } from '@/components/maestro/CreateAvisoForm';
import { CreateTareaForm } from '@/components/maestro/CreateTareaForm';
import { ManageSubjects } from '@/components/maestro/ManageSubjects';
import { 
  Settings, 
  Plus, 
  BookOpen, 
  ClipboardList, 
  Palette,
  BarChart3,
  Users
} from 'lucide-react';

export default function MaestroPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { avisos: allAvisos, loading: loadingAvisos } = useAvisos({ limit: 5, type: 'all' });
  const { avisos: recentTareas, loading: loadingTareas } = useAvisos({ limit: 5, type: 'tarea' });
  const { subjects, loading: loadingSubjects } = useSubjects();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-blue-100 rounded-full">
            <Settings className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Panel del Maestro
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Gestiona avisos, tareas y asignaturas del aula
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5 mb-8">
          <TabsTrigger value="dashboard" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </TabsTrigger>
          <TabsTrigger value="create-aviso" className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            <span className="hidden sm:inline">Crear Aviso</span>
          </TabsTrigger>
          <TabsTrigger value="create-tarea" className="flex items-center gap-2">
            <ClipboardList className="h-4 w-4" />
            <span className="hidden sm:inline">Crear Tarea</span>
          </TabsTrigger>
          <TabsTrigger value="subjects" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            <span className="hidden sm:inline">Asignaturas</span>
          </TabsTrigger>
          <TabsTrigger value="students" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span className="hidden sm:inline">Alumnos</span>
          </TabsTrigger>
        </TabsList>

        {/* Dashboard */}
        <TabsContent value="dashboard" className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Total Avisos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">
                  {loadingAvisos ? '...' : allAvisos.filter(a => a.type === 'aviso').length}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Total Tareas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">
                  {loadingTareas ? '...' : recentTareas.length}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Asignaturas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">
                  {loadingSubjects ? '...' : subjects.length}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Actividad Reciente
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loadingAvisos ? (
                <div className="space-y-3">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 border rounded-lg">
                      <Skeleton className="h-4 w-4" />
                      <Skeleton className="h-4 flex-1" />
                      <Skeleton className="h-4 w-20" />
                    </div>
                  ))}
                </div>
              ) : allAvisos.length > 0 ? (
                <div className="space-y-3">
                  {allAvisos.slice(0, 5).map((item) => (
                    <div key={item.id} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                      {item.type === 'tarea' ? (
                        <ClipboardList className="h-4 w-4 text-blue-600" />
                      ) : (
                        <BookOpen className="h-4 w-4 text-green-600" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{item.title}</p>
                        {item.subject && (
                          <p className="text-sm text-gray-600">{item.subject.name}</p>
                        )}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {item.type === 'tarea' ? 'Tarea' : 'Aviso'}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">
                  No hay actividad reciente
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Create Aviso */}
        <TabsContent value="create-aviso">
          <CreateAvisoForm />
        </TabsContent>

        {/* Create Tarea */}
        <TabsContent value="create-tarea">
          <CreateTareaForm />
        </TabsContent>

        {/* Manage Subjects */}
        <TabsContent value="subjects">
          <ManageSubjects />
        </TabsContent>

        {/* Students (TODO) */}
        <TabsContent value="students">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Gestión de Alumnos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Users className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Próximamente
                </h3>
                <p className="text-gray-600">
                  La gestión de alumnos estará disponible en una futura actualización.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}