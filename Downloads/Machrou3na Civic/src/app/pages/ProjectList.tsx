import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { ProjectCard } from '../components/ProjectCard';
import { mockProjects } from '../data/mockData';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Grid3x3, Map } from 'lucide-react';

export function ProjectList() {
  const { t } = useLanguage();
  const [category, setCategory] = useState<string>('all');
  const [status, setStatus] = useState<string>('all');
  const [projectType, setProjectType] = useState<string>('all');
  const [view, setView] = useState<'grid' | 'map'>('grid');

  const filteredProjects = mockProjects.filter(project => {
    if (category !== 'all' && project.category !== category) return false;
    if (status !== 'all' && project.status !== status) return false;
    if (projectType !== 'all' && project.type !== projectType) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-6">{t('list.title')}</h1>
          
          {/* Filters */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex flex-wrap gap-4 items-center justify-between">
              <div className="flex flex-wrap gap-4 items-center">
                <div className="w-48">
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder={t('list.filter')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t('list.all')}</SelectItem>
                      <SelectItem value="green">{t('category.green')}</SelectItem>
                      <SelectItem value="infrastructure">{t('category.infrastructure')}</SelectItem>
                      <SelectItem value="cleaning">{t('category.cleaning')}</SelectItem>
                      <SelectItem value="community">{t('category.community')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-48">
                  <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder={t('list.status')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t('list.all')}</SelectItem>
                      <SelectItem value="pending">{t('list.pending')}</SelectItem>
                      <SelectItem value="approved">{t('list.approved')}</SelectItem>
                      <SelectItem value="completed">{t('list.completed')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-48">
                  <Select value={projectType} onValueChange={setProjectType}>
                    <SelectTrigger>
                      <SelectValue placeholder={t('submit.type')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t('list.all')}</SelectItem>
                      <SelectItem value="micro">{t('type.micro')}</SelectItem>
                      <SelectItem value="meso">{t('type.meso')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant={view === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setView('grid')}
                  className={view === 'grid' ? 'bg-[#2E7D32] hover:bg-[#1B5E20]' : ''}
                >
                  <Grid3x3 className="w-4 h-4 mr-2" />
                  {t('list.viewGrid')}
                </Button>
                <Button
                  variant={view === 'map' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setView('map')}
                  className={view === 'map' ? 'bg-[#2E7D32] hover:bg-[#1B5E20]' : ''}
                >
                  <Map className="w-4 h-4 mr-2" />
                  {t('list.viewMap')}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        {view === 'grid' ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-500">
                <Map className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-lg">Map view - Mock implementation</p>
                <p className="text-sm">Projects would be displayed on an interactive map</p>
              </div>
            </div>
          </div>
        )}

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No projects found matching your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}