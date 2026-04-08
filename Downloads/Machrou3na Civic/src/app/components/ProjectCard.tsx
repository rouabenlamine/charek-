import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Project } from '../data/mockData';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ThumbsUp, MapPin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { PriorityIndex } from './PriorityIndex';

interface ProjectCardProps {
  project: Project;
}

const imageMap: Record<string, string> = {
  'urban-park': 'https://images.unsplash.com/photo-1759193532268-d060e7112aa3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHBhcmslMjBncmVlbiUyMHNwYWNlfGVufDF8fHx8MTc3NTY3MzIzNXww&ixlib=rb-4.1.0&q=80&w=1080',
  'road-repair': 'https://images.unsplash.com/photo-1638207849658-e57be0cdc208?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2FkJTIwY29uc3RydWN0aW9uJTIwcmVwYWlyfGVufDF8fHx8MTc3NTY3MzIzNXww&ixlib=rb-4.1.0&q=80&w=1080',
  'community-garden': 'https://images.unsplash.com/photo-1687878269800-c92f8d327aae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBnYXJkZW4lMjB2ZWdldGFibGVzfGVufDF8fHx8MTc3NTY3MzIzNnww&ixlib=rb-4.1.0&q=80&w=1080',
  'recycling-station': 'https://images.unsplash.com/photo-1724500171238-159dc7e3afed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWN5Y2xpbmclMjBzdGF0aW9uJTIwYmluc3xlbnwxfHx8fDE3NzU2NzMyMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'cultural-center': 'https://images.unsplash.com/photo-1773394170417-a177df162f28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMGNlbnRlciUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3NTY3MzIzNnww&ixlib=rb-4.1.0&q=80&w=1080',
  'tree-planting': 'https://images.unsplash.com/photo-1633975531445-94aa5f8d5a26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVlJTIwcGxhbnRpbmclMjB2b2x1bnRlZXJzfGVufDF8fHx8MTc3NTY3MzIzN3ww&ixlib=rb-4.1.0&q=80&w=1080'
};

export function ProjectCard({ project }: ProjectCardProps) {
  const { language, t } = useLanguage();

  const categoryColors = {
    green: 'bg-green-100 text-green-800',
    infrastructure: 'bg-blue-100 text-blue-800',
    cleaning: 'bg-yellow-100 text-yellow-800',
    community: 'bg-purple-100 text-purple-800'
  };

  return (
    <Link to={`/projects/${project.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
        <div className="relative h-48 overflow-hidden">
          <ImageWithFallback
            src={imageMap[project.image]}
            alt={project.title[language]}
            className="w-full h-full object-cover"
          />
          <Badge className={`absolute top-3 ${language === 'ar' ? 'left-3' : 'right-3'} ${categoryColors[project.category]}`}>
            {t(`category.${project.category}`)}
          </Badge>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2">
            {project.title[language]}
          </h3>
          <div className={`flex items-center gap-1 text-sm text-gray-600 mb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <MapPin className="w-4 h-4" />
            <span>{project.location[language]}</span>
          </div>
          <div className={`flex items-center gap-2 mb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <ThumbsUp className="w-4 h-4 text-[#2E7D32]" />
            <span className="text-sm font-medium">{project.votes} {t('project.votes')}</span>
          </div>
          <div className="space-y-2">
            <div className={`flex justify-between text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <span className="text-gray-600">{t('project.progress')}</span>
              <span className="font-medium">{project.progress}%</span>
            </div>
            <Progress value={project.progress} className="h-2" />
          </div>
          <div className="mt-3">
            <PriorityIndex score={project.priorityIndex * 10 / 3} size="sm" showLabel={false} />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}