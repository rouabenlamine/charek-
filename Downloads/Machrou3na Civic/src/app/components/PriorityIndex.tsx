import { useLanguage } from '../contexts/LanguageContext';
import { Badge } from './ui/badge';
import { TrendingUp, AlertCircle, Users } from 'lucide-react';

interface PriorityIndexProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function PriorityIndex({ score, size = 'md', showLabel = true }: PriorityIndexProps) {
  const { t } = useLanguage();

  const getColor = (score: number) => {
    if (score >= 8) return { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300' };
    if (score >= 5) return { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-300' };
    return { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-300' };
  };

  const getIcon = (score: number) => {
    if (score >= 8) return AlertCircle;
    if (score >= 5) return TrendingUp;
    return Users;
  };

  const colors = getColor(score);
  const Icon = getIcon(score);

  const sizeClasses = {
    sm: 'text-sm px-2 py-1',
    md: 'text-base px-3 py-1.5',
    lg: 'text-lg px-4 py-2'
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  return (
    <div className="flex items-center gap-2">
      {showLabel && (
        <span className="text-sm text-gray-600">{t('project.priorityIndex')}:</span>
      )}
      <Badge className={`${colors.bg} ${colors.text} border ${colors.border} ${sizeClasses[size]} flex items-center gap-1.5`}>
        <Icon className={iconSizes[size]} />
        <span className="font-semibold">{score}/10</span>
      </Badge>
    </div>
  );
}
