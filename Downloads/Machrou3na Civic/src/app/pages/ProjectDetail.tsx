import { useParams } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { mockProjects } from '../data/mockData';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Card, CardContent } from '../components/ui/card';
import { Textarea } from '../components/ui/textarea';
import { ThumbsUp, DollarSign, Heart, MapPin, Calendar } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useState } from 'react';

const imageMap: Record<string, string> = {
  'urban-park': 'https://images.unsplash.com/photo-1759193532268-d060e7112aa3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHBhcmslMjBncmVlbiUyMHNwYWNlfGVufDF8fHx8MTc3NTY3MzIzNXww&ixlib=rb-4.1.0&q=80&w=1080',
  'road-repair': 'https://images.unsplash.com/photo-1638207849658-e57be0cdc208?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2FkJTIwY29uc3RydWN0aW9uJTIwcmVwYWlyfGVufDF8fHx8MTc3NTY3MzIzNXww&ixlib=rb-4.1.0&q=80&w=1080',
  'community-garden': 'https://images.unsplash.com/photo-1687878269800-c92f8d327aae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBnYXJkZW4lMjB2ZWdldGFibGVzfGVufDF8fHx8MTc3NTY3MzIzNnww&ixlib=rb-4.1.0&q=80&w=1080',
  'recycling-station': 'https://images.unsplash.com/photo-1724500171238-159dc7e3afed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWN5Y2xpbmclMjBzdGF0aW9uJTIwYmluc3xlbnwxfHx8fDE3NzU2NzMyMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'cultural-center': 'https://images.unsplash.com/photo-1773394170417-a177df162f28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMGNlbnRlciUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3NTY3MzIzNnww&ixlib=rb-4.1.0&q=80&w=1080',
  'tree-planting': 'https://images.unsplash.com/photo-1633975531445-94aa5f8d5a26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVlJTIwcGxhbnRpbmclMjB2b2x1bnRlZXJzfGVufDF8fHx8MTc3NTY3MzIzN3ww&ixlib=rb-4.1.0&q=80&w=1080'
};

export function ProjectDetail() {
  const { id } = useParams();
  const { language, t } = useLanguage();
  const [voted, setVoted] = useState(false);
  const [comment, setComment] = useState('');

  const project = mockProjects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-gray-800">Project not found</h1>
        </div>
      </div>
    );
  }

  const fundingPercentage = Math.round((project.fundingCurrent / project.fundingGoal) * 100);

  const categoryColors = {
    green: 'bg-green-100 text-green-800',
    infrastructure: 'bg-blue-100 text-blue-800',
    cleaning: 'bg-yellow-100 text-yellow-800',
    community: 'bg-purple-100 text-purple-800'
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Project Image */}
          <div className="relative h-96 rounded-xl overflow-hidden mb-8">
            <ImageWithFallback
              src={imageMap[project.image]}
              alt={project.title[language]}
              className="w-full h-full object-cover"
            />
            <Badge className={`absolute top-4 ${language === 'ar' ? 'left-4' : 'right-4'} ${categoryColors[project.category]} text-lg px-4 py-2`}>
              {t(`category.${project.category}`)}
            </Badge>
          </div>

          {/* Project Header */}
          <div className="bg-white rounded-xl p-8 shadow-sm mb-6">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              {project.title[language]}
            </h1>
            <div className={`flex items-center gap-2 text-gray-600 mb-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <MapPin className="w-5 h-5" />
              <span className="text-lg">{project.location[language]}</span>
            </div>

            {/* Action Buttons */}
            <div className={`flex gap-4 flex-wrap ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <Button
                size="lg"
                onClick={() => setVoted(!voted)}
                className={`${voted ? 'bg-gray-400' : 'bg-[#2E7D32] hover:bg-[#1B5E20]'} ${language === 'ar' ? 'flex-row-reverse' : ''}`}
              >
                <ThumbsUp className={`w-5 h-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                {t('project.vote')} ({project.votes + (voted ? 1 : 0)})
              </Button>
              <Button size="lg" variant="outline" className={`border-[#2E7D32] text-[#2E7D32] hover:bg-green-50 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <DollarSign className={`w-5 h-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                {t('project.donate')}
              </Button>
              <Button size="lg" variant="outline" className={`border-[#2E7D32] text-[#2E7D32] hover:bg-green-50 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Heart className={`w-5 h-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                {t('project.volunteer')}
              </Button>
            </div>
          </div>

          {/* Project Description */}
          <Card className="mb-6">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                {t('project.description')}
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                {project.description[language]}
              </p>
            </CardContent>
          </Card>

          {/* Progress Section */}
          <Card className="mb-6">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Funding Progress */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">
                    {t('project.funding')}
                  </h3>
                  <div className="space-y-3">
                    <div className={`flex justify-between text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <span className="text-gray-600">{fundingPercentage}% {t('project.funded')}</span>
                      <span className="font-medium">
                        ${project.fundingCurrent.toLocaleString()} / ${project.fundingGoal.toLocaleString()}
                      </span>
                    </div>
                    <Progress value={fundingPercentage} className="h-3" />
                  </div>
                </div>

                {/* Completion Progress */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">
                    {t('project.completion')}
                  </h3>
                  <div className="space-y-3">
                    <div className={`flex justify-between text-sm ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <span className="text-gray-600">{t('project.progress')}</span>
                      <span className="font-medium">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-3" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Comments Section */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                {t('project.comments')}
              </h2>
              <div className="space-y-4">
                <Textarea
                  placeholder={t('project.addComment')}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="min-h-24"
                />
                <Button className="bg-[#2E7D32] hover:bg-[#1B5E20]">
                  {t('project.addComment')}
                </Button>
              </div>
              <div className="mt-6 text-center text-gray-500">
                <p>No comments yet. Be the first to comment!</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
