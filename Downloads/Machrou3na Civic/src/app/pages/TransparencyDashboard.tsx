import { useLanguage } from '../contexts/LanguageContext';
import { mockProjects, impactStats } from '../data/mockData';
import { Card, CardContent } from '../components/ui/card';
import { DollarSign, Users, TrendingUp, Clock } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { Progress } from '../components/ui/progress';

export function TransparencyDashboard() {
  const { language, t } = useLanguage();

  const topProjects = mockProjects.sort((a, b) => b.votes - a.votes).slice(0, 3);
  const recentUpdates = [
    { 
      project: mockProjects[0].title[language], 
      update: language === 'fr' ? 'Progression de 15%' : 'تقدم 15%',
      time: '2h'
    },
    { 
      project: mockProjects[1].title[language], 
      update: language === 'fr' ? 'Nouveau financement reçu' : 'تمويل جديد',
      time: '5h'
    },
    { 
      project: mockProjects[2].title[language], 
      update: language === 'fr' ? '10 nouveaux bénévoles' : '10 متطوعين جدد',
      time: '1d'
    }
  ];

  const stats = [
    {
      icon: DollarSign,
      label: t('transparency.totalDonations'),
      value: `$${impactStats.fundsRaised.toLocaleString()}`,
      subtext: t('transparency.realtime'),
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: Users,
      label: t('transparency.volunteers'),
      value: impactStats.volunteers,
      subtext: language === 'fr' ? 'Actifs' : 'نشط',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: TrendingUp,
      label: language === 'fr' ? 'Croissance mensuelle' : 'النمو الشهري',
      value: '+18%',
      subtext: language === 'fr' ? 'Comparé au mois dernier' : 'مقارنة بالشهر الماضي',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-8">
            {t('transparency.title')}
          </h1>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className={`flex items-center gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-14 h-14 ${stat.bgColor} rounded-full flex items-center justify-center`}>
                        <Icon className={`w-7 h-7 ${stat.color}`} />
                      </div>
                      <div className={language === 'ar' ? 'text-right' : ''}>
                        <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                        <p className="text-sm text-gray-600">{stat.label}</p>
                        <p className="text-xs text-gray-500 mt-1">{stat.subtext}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Most Voted Projects */}
          <Card className="mb-12">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                {t('transparency.mostVoted')}
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {topProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Funding Progress */}
          <Card className="mb-12">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                {t('transparency.fundingProgress')}
              </h2>
              <div className="space-y-6">
                {mockProjects.filter(p => p.status !== 'completed').slice(0, 4).map((project) => {
                  const fundingPercentage = Math.round((project.fundingCurrent / project.fundingGoal) * 100);
                  return (
                    <div key={project.id}>
                      <div className={`flex justify-between mb-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <span className="font-medium">{project.title[language]}</span>
                        <span className="text-gray-600">{fundingPercentage}%</span>
                      </div>
                      <Progress value={fundingPercentage} className="h-3" />
                      <p className={`text-sm text-gray-500 mt-1 ${language === 'ar' ? 'text-right' : ''}`}>
                        ${project.fundingCurrent.toLocaleString()} / ${project.fundingGoal.toLocaleString()}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Updates */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                {t('transparency.recentUpdates')}
              </h2>
              <div className="space-y-4">
                {recentUpdates.map((update, index) => (
                  <div key={index} className={`flex items-start gap-4 p-4 bg-gray-50 rounded-lg ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className="w-10 h-10 bg-[#2E7D32] rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-white" />
                    </div>
                    <div className={`flex-1 ${language === 'ar' ? 'text-right' : ''}`}>
                      <p className="font-medium text-gray-800">{update.project}</p>
                      <p className="text-sm text-gray-600">{update.update}</p>
                    </div>
                    <span className="text-sm text-gray-500">{update.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
