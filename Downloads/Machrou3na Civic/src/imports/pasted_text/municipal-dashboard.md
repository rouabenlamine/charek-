Design a modern bilingual web app prototype called “Charek” (شارك), a participatory civic platform that connects citizens, municipalities, and local actors to co-create and prioritize local projects.

Core concept:
Charek allows citizens to submit project ideas, vote on priorities, support approved projects through donations or volunteering, and track progress transparently. Municipalities evaluate feasibility, cost, legality, and execution. The first MVP should focus mainly on green local projects such as parks, cleaning campaigns, tree planting, and public space improvement.

Main workflow:
Idea → Citizen voting → Municipal validation → Funding / Volunteering → Execution → Tracking & impact

Target users:
- Citizens
- Municipal staff
- Local businesses / sponsors

Language support:
- Arabic and French
- Include a visible language switcher in the top navigation: AR / FR
- Arabic screens should use RTL layout
- French screens should use LTR layout

Branding:
- App name: Charek
- Arabic display name: شارك
- Tone: civic, warm, participatory, trustworthy, modern
- Style: clean government-tech + startup feel
- Use rounded cards, clean spacing, map-based sections, simple icons
- Colors:
  - Primary green: #2E7D32
  - Secondary blue: #1565C0
  - Accent amber: #F9A825
  - White and light gray backgrounds
- Typography:
  - Arabic: Cairo
  - French: Inter or Poppins

Create the following pages:

1) HOME PAGE
Purpose:
Introduce the platform and drive users to explore projects or submit ideas.

Arabic content:
- Logo: شارك
- Hero title: "شارك في القرار وخلّي فكرتك تولّي مشروع"
- Hero subtitle: "منصة تشاركية تجمع المواطنين والبلديات لاقتراح، تقييم، وتمويل المشاريع المحلية"
- Primary CTA: "استكشف المشاريع"
- Secondary CTA: "قدّم فكرة"

Sections:
- Featured projects section title: "المشاريع الأكثر دعمًا"
- Categories:
  - "مشاريع بيئية"
  - "تهيئة حضرية"
  - "حملات تنظيف"
  - "مبادرات مجتمعية"
- Short explanation cards:
  - "اقترح فكرة"
  - "صوّت للمشاريع"
  - "ادعم أو تطوّع"
  - "تابع التنفيذ"

French content:
- Logo: Charek
- Hero title: "Participez à la décision, transformez votre idée en projet"
- Hero subtitle: "Une plateforme participative qui relie citoyens et municipalités pour proposer, évaluer et soutenir des projets locaux"
- Primary CTA: "Explorer les projets"
- Secondary CTA: "Soumettre une idée"

2) PROJECT LIST PAGE
Purpose:
Browse projects by category, status, and location.

Arabic page title:
"جميع المشاريع"

French page title:
"Tous les projets"

Layout:
- Toggle between grid view and map view
- Filters:
  - Category / Catégorie
  - Status / Statut
  - Location / Localisation
  - Project type / Type de projet: Micro / Méso
- Search bar

Project card fields:
- Project title
- Image
- Location
- Number of votes
- Progress percentage
- Priority Index score
- Status badge:
  - "قيد الدراسة"
  - "مصادق عليه"
  - "قيد التنفيذ"
  - "منجز"
- Button:
  - Arabic: "عرض التفاصيل"
  - French: "Voir le détail"

3) PROJECT DETAIL PAGE
Purpose:
Show full information, encourage action, and display transparency.

Arabic:
- Project title
- Category
- Location with map
- Description section title: "وصف المشروع"
- Priority Index section title: "مؤشر الأولوية"
- Buttons:
  - "صوّت"
  - "تبرّع"
  - "تطوّع"
- Progress section:
  - "نسبة التمويل"
  - "نسبة الإنجاز"
- Comments section:
  - "آراء المواطنين"
- Timeline / milestones section:
  - "مراحل المشروع"
- Transparency section:
  - "الميزانية"
  - "الجهة المشرفة"
  - "تاريخ الانطلاق"
  - "آخر تحيين"

French:
- Buttons:
  - "Voter"
  - "Faire un don"
  - "Participer"
- Sections:
  - "Description"
  - "Indice de priorité"
  - "Taux de financement"
  - "Taux d’avancement"
  - "Avis des citoyens"
  - "Étapes du projet"
  - "Budget"
  - "Responsable"
  - "Date de lancement"
  - "Dernière mise à jour"

4) SUBMIT IDEA PAGE
Purpose:
Citizens submit project proposals.

Arabic title:
"قدّم فكرة مشروع"

French title:
"Soumettre une idée de projet"

Form fields:
- Project title / Titre du projet
- Description / Description
- Category / Catégorie
- Location on map / Localisation sur la carte
- Estimated cost / Coût estimé
- Expected beneficiaries / Nombre estimé de bénéficiaires
- Urgency level / Degré d’urgence
- Upload image / Ajouter une image
- Checkbox:
  - Arabic: "أوافق على شروط الاستعمال"
  - French: "J’accepte les conditions d’utilisation"
- Submit button:
  - Arabic: "إرسال الفكرة"
  - French: "Envoyer l’idée"

5) MUNICIPAL BACK-OFFICE DASHBOARD
Purpose:
Municipal staff evaluate, justify, validate, and monitor projects.

Arabic title:
"لوحة تحكم البلدية"

French title:
"Tableau de bord municipal"

Sections:
- Incoming ideas list
- Evaluation panel with:
  - Technical feasibility / faisabilité technique
  - Financial feasibility / faisabilité financière
  - Legality / légalité
  - Estimated cost / coût estimé
  - Deadline / délai
- Action buttons:
  - Arabic:
    - "قبول المشروع"
    - "رفض المشروع"
    - "طلب تعديل"
  - French:
    - "Approuver"
    - "Rejeter"
    - "Demander une modification"
- Required public justification text area:
  - Arabic: "التبرير العلني"
  - French: "Justification publique"

Statistics widgets:
- Most voted projects
- Pie chart for gender:
  - women / men
- Bar chart for age groups:
  - under 18
  - 18–30
  - 30+
- Total active projects
- Total approved projects
- Total donations
- Total volunteers

6) PUBLIC TRANSPARENCY DASHBOARD
Purpose:
Show trust and impact publicly.

Arabic title:
"لوحة الشفافية"

French title:
"Tableau de transparence"

Widgets:
- Total donations in real time
- Number of active volunteers
- Most voted projects
- Funding progress gauges
- Project completion progress bars
- Before / After gallery for completed projects
- Recent updates feed

Arabic labels:
- "إجمالي التبرعات"
- "عدد المتطوعين"
- "أكثر المشاريع تصويتًا"
- "تقدّم التمويل"
- "تقدّم الإنجاز"
- "قبل / بعد"
- "آخر التحيينات"

French labels:
- "Montant total des dons"
- "Nombre de bénévoles"
- "Projets les plus votés"
- "Progression du financement"
- "Avancement des projets"
- "Avant / Après"
- "Dernières mises à jour"

7) PRIORITY INDEX COMPONENT
Create a reusable smart score component called:
- Arabic: "مؤشر الأولوية"
- French: "Indice de priorité"

The score should be visually displayed as a badge or progress meter and be based on:
- Number of citizen votes
- Urgency
- Estimated number of beneficiaries
- Environmental and social impact
- Technical and financial feasibility

8) PROJECT TYPES SECTION
Add a section or filter that explains two project types:
- Micro-projects:
  - examples: cleaning a neighborhood, planting trees, adding benches, improving street lighting
- Méso-projects:
  - examples: creating parks, improving public spaces, small community infrastructure

9) IMPACT / SDG SECTION
Add a section to selected pages showing impact alignment:
- ODD 11: Sustainable cities and communities
- ODD 16: Strong institutions and participatory governance
- ODD 13: Climate action
- ODD 17: Partnerships
- ODD 9: Innovation and infrastructure

10) DESIGN REQUIREMENTS
- Make the prototype feel real and clickable
- Use a modern dashboard style
- Show both Arabic RTL and French LTR screens
- Include maps, charts, status chips, progress bars, and donation/volunteer cards
- Prioritize mobile-responsive web app layouts but design first for desktop
- Make the experience suitable for a hackathon demo: polished, intuitive, and high-impact

Create the prototype as a coherent product system with shared components, consistent buttons, cards, and navigation.