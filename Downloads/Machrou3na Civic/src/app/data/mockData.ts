export interface Project {
  id: string;
  title: { fr: string; ar: string };
  description: { fr: string; ar: string };
  location: { fr: string; ar: string };
  category: 'green' | 'infrastructure' | 'cleaning' | 'community';
  type: 'micro' | 'meso';
  votes: number;
  fundingGoal: number;
  fundingCurrent: number;
  progress: number;
  status: 'pending' | 'approved' | 'inProgress' | 'completed';
  image: string;
  estimatedCost: number;
  beneficiaries: number;
  urgency: 'low' | 'medium' | 'high';
  priorityIndex: number;
  responsible: { fr: string; ar: string };
  launchDate: string;
  lastUpdate: string;
}

export const mockProjects: Project[] = [
  {
    id: '1',
    title: {
      fr: 'Parc urbain du centre-ville',
      ar: 'حديقة حضرية وسط المدينة'
    },
    description: {
      fr: 'Créer un nouvel espace vert de 5000m² avec des zones de jeux pour enfants, des sentiers de promenade et des bancs.',
      ar: 'إنشاء مساحة خضراء جديدة بمساحة 5000 متر مربع مع مناطق لعب للأطفال ومسارات للمشي ومقاعد.'
    },
    location: {
      fr: 'Centre-ville',
      ar: 'وسط المدينة'
    },
    category: 'green',
    type: 'micro',
    votes: 324,
    fundingGoal: 50000,
    fundingCurrent: 35000,
    progress: 70,
    status: 'approved',
    image: 'urban-park',
    estimatedCost: 50000,
    beneficiaries: 500,
    urgency: 'medium',
    priorityIndex: 2,
    responsible: {
      fr: 'Jean Dupont',
      ar: 'ジャン دوبون'
    },
    launchDate: '2023-01-15',
    lastUpdate: '2023-03-10'
  },
  {
    id: '2',
    title: {
      fr: 'Rénovation de la route principale',
      ar: 'تجديد الطريق الرئيسي'
    },
    description: {
      fr: 'Réparation des nids-de-poule et amélioration de la chaussée sur 2 km de route principale.',
      ar: 'إصلاح الحفر وتحسين الطريق على مسافة 2 كيلومتر من الطريق الرئيسي.'
    },
    location: {
      fr: 'Avenue Mohammed V',
      ar: 'شارع محمد الخامس'
    },
    category: 'infrastructure',
    type: 'meso',
    votes: 567,
    fundingGoal: 80000,
    fundingCurrent: 72000,
    progress: 90,
    status: 'approved',
    image: 'road-repair',
    estimatedCost: 80000,
    beneficiaries: 1000,
    urgency: 'high',
    priorityIndex: 1,
    responsible: {
      fr: 'Marie Durand',
      ar: 'ماري دوراند'
    },
    launchDate: '2023-02-20',
    lastUpdate: '2023-04-05'
  },
  {
    id: '3',
    title: {
      fr: 'Jardin communautaire',
      ar: 'حديقة مجتمعية'
    },
    description: {
      fr: 'Un jardin partagé où les résidents peuvent cultiver des légumes et des herbes aromatiques.',
      ar: 'حديقة مشتركة يمكن للسكان زراعة الخضروات والأعشاب العطرية فيها.'
    },
    location: {
      fr: 'Quartier Hay Riad',
      ar: 'حي الرياض'
    },
    category: 'green',
    type: 'micro',
    votes: 189,
    fundingGoal: 15000,
    fundingCurrent: 8500,
    progress: 45,
    status: 'approved',
    image: 'community-garden',
    estimatedCost: 15000,
    beneficiaries: 200,
    urgency: 'low',
    priorityIndex: 3,
    responsible: {
      fr: 'Pierre Martin',
      ar: 'بيير مارتن'
    },
    launchDate: '2023-03-10',
    lastUpdate: '2023-05-01'
  },
  {
    id: '4',
    title: {
      fr: 'Station de recyclage',
      ar: 'محطة إعادة التدوير'
    },
    description: {
      fr: 'Installation de points de collecte pour le tri des déchets et le recyclage.',
      ar: 'تركيب نقاط تجميع لفرز النفايات وإعادة التدوير.'
    },
    location: {
      fr: 'Quartier Agdal',
      ar: 'حي أكدال'
    },
    category: 'cleaning',
    type: 'micro',
    votes: 423,
    fundingGoal: 25000,
    fundingCurrent: 25000,
    progress: 100,
    status: 'completed',
    image: 'recycling-station',
    estimatedCost: 25000,
    beneficiaries: 300,
    urgency: 'medium',
    priorityIndex: 2,
    responsible: {
      fr: 'Sophie Leroy',
      ar: 'سوфи لروي'
    },
    launchDate: '2023-04-05',
    lastUpdate: '2023-06-15'
  },
  {
    id: '5',
    title: {
      fr: 'Centre culturel de quartier',
      ar: 'مركز ثقافي حي'
    },
    description: {
      fr: 'Un espace pour les activités culturelles, les ateliers et les événements communautaires.',
      ar: 'مساحة للأنشطة الثقافية والورش والفعاليات المجتمعية.'
    },
    location: {
      fr: 'Quartier Hassan',
      ar: 'حي حسان'
    },
    category: 'community',
    type: 'meso',
    votes: 678,
    fundingGoal: 120000,
    fundingCurrent: 45000,
    progress: 30,
    status: 'approved',
    image: 'cultural-center',
    estimatedCost: 120000,
    beneficiaries: 500,
    urgency: 'high',
    priorityIndex: 1,
    responsible: {
      fr: 'Lucas Moreau',
      ar: 'لوكاس موراو'
    },
    launchDate: '2023-05-01',
    lastUpdate: '2023-07-01'
  },
  {
    id: '6',
    title: {
      fr: 'Plantation d\'arbres',
      ar: 'زراعة الأشجار'
    },
    description: {
      fr: 'Plantation de 500 arbres dans différents quartiers pour améliorer la qualité de l\'air.',
      ar: 'زراعة 500 شجرة في أحياء مختلفة لتحسين جودة الهواء.'
    },
    location: {
      fr: 'Plusieurs quartiers',
      ar: 'أحياء متعددة'
    },
    category: 'green',
    type: 'micro',
    votes: 892,
    fundingGoal: 30000,
    fundingCurrent: 12000,
    progress: 20,
    status: 'pending',
    image: 'tree-planting',
    estimatedCost: 30000,
    beneficiaries: 400,
    urgency: 'medium',
    priorityIndex: 2,
    responsible: {
      fr: 'Isabelle Dubois',
      ar: 'إيزابيل دوبواز'
    },
    launchDate: '2023-06-15',
    lastUpdate: '2023-08-01'
  }
];

export const impactStats = {
  projectsCompleted: 42,
  treesPlanted: 1250,
  fundsRaised: 450000,
  volunteers: 386
};