import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Sprout, Globe } from 'lucide-react';
import { Button } from './ui/button';

export function Header() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#2E7D32] rounded-lg flex items-center justify-center">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-[#2E7D32]">
              {t('app.name')}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-700 hover:text-[#2E7D32] transition-colors">
              {t('nav.home')}
            </Link>
            <Link to="/projects" className="text-gray-700 hover:text-[#2E7D32] transition-colors">
              {t('nav.projects')}
            </Link>
            <Link to="/submit" className="text-gray-700 hover:text-[#2E7D32] transition-colors">
              {t('nav.submit')}
            </Link>
            <Link to="/transparency" className="text-gray-700 hover:text-[#2E7D32] transition-colors">
              {t('nav.transparency')}
            </Link>
            <Link to="/admin" className="text-gray-700 hover:text-[#2E7D32] transition-colors">
              {t('nav.admin')}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-gray-600" />
            <Button
              variant={language === 'fr' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setLanguage('fr')}
              className={language === 'fr' ? 'bg-[#2E7D32] hover:bg-[#1B5E20]' : ''}
            >
              FR
            </Button>
            <Button
              variant={language === 'ar' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setLanguage('ar')}
              className={language === 'ar' ? 'bg-[#2E7D32] hover:bg-[#1B5E20]' : ''}
            >
              AR
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}