import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'fr' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.projects': 'Projets',
    'nav.submit': 'Soumettre',
    'nav.transparency': 'Transparence',
    'nav.admin': 'Admin',
    
    // App Name
    'app.name': 'Charek',
    
    // Home Page
    'home.hero.title': 'Participez à la décision, transformez votre idée en projet',
    'home.hero.subtitle': 'Une plateforme participative qui relie citoyens et municipalités pour proposer, évaluer et soutenir des projets locaux',
    'home.hero.explore': 'Explorer les projets',
    'home.hero.submit': 'Soumettre une idée',
    'home.featured': 'Projets les plus soutenus',
    'home.categories': 'Catégories',
    'home.how.title': 'Comment ça marche',
    'home.how.propose': 'Proposez une idée',
    'home.how.vote': 'Votez pour les projets',
    'home.how.support': 'Soutenez ou participez',
    'home.how.track': 'Suivez l\'exécution',
    
    // Categories
    'category.green': 'Projets environnementaux',
    'category.infrastructure': 'Aménagement urbain',
    'category.cleaning': 'Campagnes de nettoyage',
    'category.community': 'Initiatives communautaires',
    
    // Project Types
    'type.micro': 'Micro-projet',
    'type.meso': 'Méso-projet',
    
    // Project Card
    'project.votes': 'votes',
    'project.progress': 'Progression',
    'project.funded': 'financé',
    'project.location': 'Localisation',
    'project.viewDetail': 'Voir le détail',
    'project.priorityIndex': 'Indice de priorité',
    
    // Project Detail
    'project.vote': 'Voter',
    'project.donate': 'Faire un don',
    'project.volunteer': 'Participer',
    'project.description': 'Description',
    'project.funding': 'Taux de financement',
    'project.completion': 'Taux d\'avancement',
    'project.comments': 'Avis des citoyens',
    'project.addComment': 'Ajouter un commentaire',
    'project.timeline': 'Étapes du projet',
    'project.transparency': 'Transparence',
    'project.budget': 'Budget',
    'project.responsible': 'Responsable',
    'project.launchDate': 'Date de lancement',
    'project.lastUpdate': 'Dernière mise à jour',
    'project.beneficiaries': 'Bénéficiaires estimés',
    'project.urgency': 'Urgence',
    
    // Submit Project
    'submit.title': 'Soumettre une idée de projet',
    'submit.projectTitle': 'Titre du projet',
    'submit.description': 'Description',
    'submit.location': 'Localisation sur la carte',
    'submit.category': 'Catégorie',
    'submit.type': 'Type de projet',
    'submit.cost': 'Coût estimé',
    'submit.beneficiaries': 'Nombre estimé de bénéficiaires',
    'submit.urgency': 'Degré d\'urgence',
    'submit.urgency.low': 'Faible',
    'submit.urgency.medium': 'Moyen',
    'submit.urgency.high': 'Élevé',
    'submit.image': 'Ajouter une image',
    'submit.terms': 'J\'accepte les conditions d\'utilisation',
    'submit.button': 'Envoyer l\'idée',
    'submit.success': 'Idée soumise avec succès!',
    
    // Project List
    'list.title': 'Tous les projets',
    'list.filter': 'Filtrer',
    'list.search': 'Rechercher',
    'list.status': 'Statut',
    'list.all': 'Tous',
    'list.pending': 'En étude',
    'list.approved': 'Approuvé',
    'list.inProgress': 'En cours',
    'list.completed': 'Terminé',
    'list.viewMap': 'Vue carte',
    'list.viewGrid': 'Vue grille',
    
    // Admin Dashboard
    'admin.title': 'Tableau de bord municipal',
    'admin.pending': 'Idées reçues',
    'admin.evaluation': 'Évaluation',
    'admin.approve': 'Approuver',
    'admin.reject': 'Rejeter',
    'admin.modify': 'Demander une modification',
    'admin.justification': 'Justification publique',
    'admin.technical': 'Faisabilité technique',
    'admin.financial': 'Faisabilité financière',
    'admin.legal': 'Légalité',
    'admin.estimatedCost': 'Coût estimé',
    'admin.deadline': 'Délai',
    'admin.analytics': 'Statistiques',
    'admin.totalVotes': 'Projets les plus votés',
    'admin.totalDonations': 'Total des dons',
    'admin.totalVolunteers': 'Total bénévoles',
    'admin.activeProjects': 'Projets actifs',
    'admin.approvedProjects': 'Projets approuvés',
    'admin.gender': 'Répartition par genre',
    'admin.age': 'Répartition par âge',
    'admin.women': 'Femmes',
    'admin.men': 'Hommes',
    'admin.under18': 'Moins de 18',
    'admin.age18to30': '18-30 ans',
    'admin.age30plus': '30+ ans',
    
    // Transparency Dashboard
    'transparency.title': 'Tableau de transparence',
    'transparency.totalDonations': 'Montant total des dons',
    'transparency.volunteers': 'Nombre de bénévoles',
    'transparency.mostVoted': 'Projets les plus votés',
    'transparency.fundingProgress': 'Progression du financement',
    'transparency.projectProgress': 'Avancement des projets',
    'transparency.beforeAfter': 'Avant / Après',
    'transparency.recentUpdates': 'Dernières mises à jour',
    'transparency.realtime': 'En temps réel',
    
    // SDG
    'sdg.title': 'Alignement avec les ODD',
    'sdg.11': 'Villes et communautés durables',
    'sdg.16': 'Institutions fortes et gouvernance participative',
    'sdg.13': 'Action climatique',
    'sdg.17': 'Partenariats',
    'sdg.9': 'Innovation et infrastructure',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.projects': 'المشاريع',
    'nav.submit': 'قدّم فكرة',
    'nav.transparency': 'الشفافية',
    'nav.admin': 'الإدارة',
    
    // App Name
    'app.name': 'شارك',
    
    // Home Page
    'home.hero.title': 'شارك في القرار وخلّي فكرتك تولّي مشروع',
    'home.hero.subtitle': 'منصة تشاركية تجمع المواطنين والبلديات لاقتراح، تقييم، وتمويل المشاريع المحلية',
    'home.hero.explore': 'استكشف المشاريع',
    'home.hero.submit': 'قدّم فكرة',
    'home.featured': 'المشاريع الأكثر دعمًا',
    'home.categories': 'الفئات',
    'home.how.title': 'كيف يعمل',
    'home.how.propose': 'اقترح فكرة',
    'home.how.vote': 'صوّت للمشاريع',
    'home.how.support': 'ادعم أو تطوّع',
    'home.how.track': 'تابع التنفيذ',
    
    // Categories
    'category.green': 'مشاريع بيئية',
    'category.infrastructure': 'تهيئة حضرية',
    'category.cleaning': 'حملات تنظيف',
    'category.community': 'مبادرات مجتمعية',
    
    // Project Types
    'type.micro': 'مشروع صغير',
    'type.meso': 'مشروع متوسط',
    
    // Project Card
    'project.votes': 'صوت',
    'project.progress': 'التقدم',
    'project.funded': 'ممول',
    'project.location': 'الموقع',
    'project.viewDetail': 'عرض التفاصيل',
    'project.priorityIndex': 'مؤشر الأولوية',
    
    // Project Detail
    'project.vote': 'صوّت',
    'project.donate': 'تبرّع',
    'project.volunteer': 'تطوّع',
    'project.description': 'وصف المشروع',
    'project.funding': 'نسبة التمويل',
    'project.completion': 'نسبة الإنجاز',
    'project.comments': 'آراء المواطنين',
    'project.addComment': 'أضف تعليق',
    'project.timeline': 'مراحل المشروع',
    'project.transparency': 'الشفافية',
    'project.budget': 'الميزانية',
    'project.responsible': 'الجهة المشرفة',
    'project.launchDate': 'تاريخ الانطلاق',
    'project.lastUpdate': 'آخر تحيين',
    'project.beneficiaries': 'المستفيدون المتوقعون',
    'project.urgency': 'الأهمية',
    
    // Submit Project
    'submit.title': 'قدّم فكرة مشروع',
    'submit.projectTitle': 'عنوان المشروع',
    'submit.description': 'الوصف',
    'submit.location': 'الموقع على الخريطة',
    'submit.category': 'الفئة',
    'submit.type': 'نوع المشروع',
    'submit.cost': 'التكلفة المقدرة',
    'submit.beneficiaries': 'عدد المستفيدين المتوقع',
    'submit.urgency': 'درجة الأهمية',
    'submit.urgency.low': 'منخفضة',
    'submit.urgency.medium': 'متوسطة',
    'submit.urgency.high': 'عالية',
    'submit.image': 'أضف صورة',
    'submit.terms': 'أوافق على شروط الاستعمال',
    'submit.button': 'إرسال الفكرة',
    'submit.success': 'تم إرسال الفكرة بنجاح!',
    
    // Project List
    'list.title': 'جميع المشاريع',
    'list.filter': 'تصفية',
    'list.search': 'بحث',
    'list.status': 'الحالة',
    'list.all': 'الكل',
    'list.pending': 'قيد الدراسة',
    'list.approved': 'مصادق عليه',
    'list.inProgress': 'قيد التنفيذ',
    'list.completed': 'منجز',
    'list.viewMap': 'عرض الخريطة',
    'list.viewGrid': 'عرض الشبكة',
    
    // Admin Dashboard
    'admin.title': 'لوحة تحكم البلدية',
    'admin.pending': 'الأفكار الواردة',
    'admin.evaluation': 'التقييم',
    'admin.approve': 'قبول المشروع',
    'admin.reject': 'رفض المشروع',
    'admin.modify': 'طلب تعديل',
    'admin.justification': 'التبرير العلني',
    'admin.technical': 'الجدوى التقنية',
    'admin.financial': 'الجدوى المالية',
    'admin.legal': 'الشرعية',
    'admin.estimatedCost': 'التكلفة المقدرة',
    'admin.deadline': 'المدة الزمنية',
    'admin.analytics': 'الإحصائيات',
    'admin.totalVotes': 'الأكثر تصويتًا',
    'admin.totalDonations': 'إجمالي التبرعات',
    'admin.totalVolunteers': 'إجمالي المتطوعين',
    'admin.activeProjects': 'المشاريع النشطة',
    'admin.approvedProjects': 'المشاريع المصادق عليها',
    'admin.gender': 'التوزيع حسب الجنس',
    'admin.age': 'التوزيع حسب العمر',
    'admin.women': 'نساء',
    'admin.men': 'رجال',
    'admin.under18': 'أقل من 18',
    'admin.age18to30': '18-30 سنة',
    'admin.age30plus': '+30 سنة',
    
    // Transparency Dashboard
    'transparency.title': 'لوحة الشفافية',
    'transparency.totalDonations': 'إجمالي التبرعات',
    'transparency.volunteers': 'عدد المتطوعين',
    'transparency.mostVoted': 'أكثر المشاريع تصويتًا',
    'transparency.fundingProgress': 'تقدّم التمويل',
    'transparency.projectProgress': 'تقدّم الإنجاز',
    'transparency.beforeAfter': 'قبل / بعد',
    'transparency.recentUpdates': 'آخر التحيينات',
    'transparency.realtime': 'في الوقت الفعلي',
    
    // SDG
    'sdg.title': 'التوافق مع أهداف التنمية المستدامة',
    'sdg.11': 'مدن ومجتمعات مستدامة',
    'sdg.16': 'مؤسسات قوية وحوكمة تشاركية',
    'sdg.13': 'العمل المناخي',
    'sdg.17': 'الشراكات',
    'sdg.9': 'الابتكار والبنية التحتية',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr');

  useEffect(() => {
    // Update HTML attributes for RTL support
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}