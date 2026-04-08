import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { ProjectCard } from '../components/ProjectCard';
import { mockProjects } from '../data/mockData';
import { ArrowRight, Leaf, Building2, Trash2, Users, Lightbulb, Vote, Heart, BarChart3 } from 'lucide-react';

export function Home() {
  const { language, t } = useLanguage();

  const featuredProjects = mockProjects.filter(p => p.status === 'approved').slice(0, 3);

  const categories = [
    { key: 'green', icon: Leaf, color: 'bg-green-50 text-green-700 border-green-200' },
    { key: 'infrastructure', icon: Building2, color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { key: 'cleaning', icon: Trash2, color: 'bg-amber-50 text-amber-700 border-amber-200' },
    { key: 'community', icon: Users, color: 'bg-purple-50 text-purple-700 border-purple-200' }
  ];

  const howItWorks = [
    { icon: Lightbulb, key: 'propose', color: 'text-[#F9A825]' },
    { icon: Vote, key: 'vote', color: 'text-[#1565C0]' },
    { icon: Heart, key: 'support', color: 'text-[#2E7D32]' },
    { icon: BarChart3, key: 'track', color: 'text-[#F9A825]' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#2E7D32] via-[#1565C0] to-[#2E7D32] text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {t('home.hero.title')}
            </h1>
            <p className="text-xl mb-8 text-green-50">
              {t('home.hero.subtitle')}
            </p>
            <div className={`flex gap-4 justify-center flex-wrap ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <Link to="/projects">
                <Button size="lg" variant="secondary" className={`text-lg ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  {t('home.hero.explore')}
                  <ArrowRight className={`${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'} w-5 h-5`} />
                </Button>
              </Link>
              <Link to="/submit">
                <Button size="lg" variant="outline" className="text-lg bg-white/10 hover:bg-white/20 text-white border-white/30">
                  {t('home.hero.submit')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            {t('home.how.title')}
          </h2>
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {howItWorks.map(({ icon: Icon, key, color }, index) => (
              <div key={key} className="text-center">
                <div className={`w-16 h-16 ${color} bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-gray-100`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{t(`home.how.${key}`)}</h3>
                {index < 3 && (
                  <div className={`hidden md:block absolute ${language === 'ar' ? 'left-0 rotate-180' : 'right-0'} top-8 text-gray-300`}>
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
            {t('home.categories')}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map(({ key, icon: Icon, color }) => (
              <div
                key={key}
                className={`${color} border rounded-xl p-6 text-center cursor-pointer hover:scale-105 transition-transform`}
              >
                <Icon className="w-12 h-12 mx-auto mb-3" />
                <h3 className="font-semibold">{t(`category.${key}`)}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
            {t('home.featured')}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div className="text-center">
            <Link to="/projects">
              <Button size="lg" className="bg-[#2E7D32] hover:bg-[#1B5E20]">
                {t('home.hero.explore')}
                <ArrowRight className={`${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'} w-5 h-5`} />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}