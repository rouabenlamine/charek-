import { useLanguage } from '../contexts/LanguageContext';
import { impactStats, mockProjects } from '../data/mockData';
import { Card, CardContent } from '../components/ui/card';
import { CheckCircle2, TreePine, DollarSign, Users, TrendingUp } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';

export function ImpactDashboard() {
  const { language, t } = useLanguage();

  const completedProjects = mockProjects.filter(p => p.status === 'completed');
  const recentProjects = mockProjects.slice(0, 3);

  const stats = [
    {
      icon: CheckCircle2,
      label: t('impact.completed'),
      value: impactStats.projectsCompleted,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: TreePine,
      label: t('impact.trees'),
      value: impactStats.treesPlanted,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    {
      icon: DollarSign,
      label: t('impact.funds'),
      value: `$${impactStats.fundsRaised.toLocaleString()}`,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Users,
      label: t('impact.volunteers'),
      value: impactStats.volunteers,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              {t('impact.title')}
            </h1>
            <p className="text-xl text-gray-600">
              {language === 'fr' 
                ? 'Ensemble, nous transformons notre communauté'
                : 'معًا، نحوّل مجتمعنا'
              }
            </p>
          </div>

          {/* Impact Stats */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className={`flex flex-col items-center text-center`}>
                      <div className={`w-16 h-16 ${stat.bgColor} rounded-full flex items-center justify-center mb-4`}>
                        <Icon className={`w-8 h-8 ${stat.color}`} />
                      </div>
                      <p className="text-4xl font-bold text-gray-800 mb-2">
                        {stat.value}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {stat.label}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Growth Indicators */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50">
              <CardContent className="p-6">
                <div className={`flex items-center justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div>
                    <p className="text-gray-600 mb-1">
                      {language === 'fr' ? 'Croissance ce mois' : 'النمو هذا الشهر'}
                    </p>
                    <p className="text-3xl font-bold text-green-700">+23%</p>
                  </div>
                  <TrendingUp className="w-12 h-12 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50">
              <CardContent className="p-6">
                <div className={`flex items-center justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div>
                    <p className="text-gray-600 mb-1">
                      {language === 'fr' ? 'Projets actifs' : 'المشاريع النشطة'}
                    </p>
                    <p className="text-3xl font-bold text-blue-700">
                      {mockProjects.filter(p => p.status === 'approved').length}
                    </p>
                  </div>
                  <CheckCircle2 className="w-12 h-12 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-pink-50">
              <CardContent className="p-6">
                <div className={`flex items-center justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div>
                    <p className="text-gray-600 mb-1">
                      {language === 'fr' ? 'Engagement communautaire' : 'المشاركة المجتمعية'}
                    </p>
                    <p className="text-3xl font-bold text-purple-700">94%</p>
                  </div>
                  <Users className="w-12 h-12 text-purple-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Projects */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              {t('impact.recent')}
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {recentProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>

          {/* Impact Statement */}
          <Card className="mt-12 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">
                {language === 'fr' 
                  ? 'Faites partie du changement'
                  : 'كن جزءًا من التغيير'
                }
              </h2>
              <p className="text-xl text-green-50 mb-6">
                {language === 'fr'
                  ? 'Chaque contribution compte. Rejoignez-nous pour construire une meilleure communauté.'
                  : 'كل مساهمة مهمة. انضم إلينا لبناء مجتمع أفضل.'
                }
              </p>
              <div className="flex gap-4 justify-center text-green-50">
                <div className="text-center">
                  <p className="text-4xl font-bold">1,250+</p>
                  <p className="text-sm">
                    {language === 'fr' ? 'Citoyens engagés' : 'مواطن ملتزم'}
                  </p>
                </div>
                <div className="w-px bg-green-400"></div>
                <div className="text-center">
                  <p className="text-4xl font-bold">42</p>
                  <p className="text-sm">
                    {language === 'fr' ? 'Projets réalisés' : 'مشروع منجز'}
                  </p>
                </div>
                <div className="w-px bg-green-400"></div>
                <div className="text-center">
                  <p className="text-4xl font-bold">15</p>
                  <p className="text-sm">
                    {language === 'fr' ? 'Quartiers impactés' : 'حي متأثر'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
