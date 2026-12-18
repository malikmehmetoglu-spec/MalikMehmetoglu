export type Locale = 'en' | 'ar';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface HeroStat {
  id: string;
  value: number;
  suffix: string;
  label: BilingualText;
}

export interface LanguageProficiency {
  id: string;
  name: BilingualText;
  nativeName: string;
  scriptEmblem: string;
  cefr: string;
  levelLabel: BilingualText;
  scores: {
    reading: number;
    writing: number;
    speaking: number;
    listening: number;
  };
  greeting: string;
  phonetic: string;
  meaning: BilingualText;
}

export type SoftwareCategory = 'design' | '3d-gis' | 'web-cloud' | 'ai-stack';

export interface SoftwareTool {
  id: string;
  name: string;
  monogram: string;
  category: SoftwareCategory;
  proficiency: number;
  years: number;
  workflowTag: BilingualText;
  accentHex: string;
  deliverables: BilingualText[];
  linkedSection: 'design' | 'lab';
  linkedFilter: string;
}

export interface SkillAxis {
  id: string;
  label: BilingualText;
  creativeScore: number;
  technicalScore: number;
  balancedScore: number;
  philosophy: BilingualText;
  deliverables: BilingualText[];
  tools: string[];
  proofProjectId: string;
  proofLabel: BilingualText;
}

export type DesignDiscipline =
  | 'Branding'
  | 'Editorial'
  | 'Packaging'
  | 'Illustration'
  | 'Print';

export interface DesignProject {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  discipline: DesignDiscipline;
  year: string;
  client: BilingualText;
  clientLogoId: string;
  role: BilingualText;
  format: BilingualText;
  deliverables: BilingualText[];
  software: string[];
  visualTheme:
    | 'tayarat-waraq'
    | 'home-optical'
    | 'bosphorus-atlas'
    | 'noor-roast'
    | 'anatolia-isometric'
    | 'kinetix-editorial';
  beforeLabel: BilingualText;
  afterLabel: BilingualText;
  challenge: BilingualText;
  concept: BilingualText;
  execution: BilingualText;
  outcome: BilingualText;
  featuredSpan?: 'wide' | 'tall' | 'standard';
  coverImage?: string;
  galleryImages?: string[];
  videoEmbeds?: string[];
  behanceUrl?: string;
}

export interface ArchitectureLayer {
  id: string;
  stage: BilingualText;
  tech: string;
  detail: BilingualText;
}

export interface DigitalLabApp {
  id: string;
  index: string;
  title: BilingualText;
  tagline: BilingualText;
  status: 'LIVE' | 'PROTOTYPE' | 'CONCEPT';
  urlDisplay: string;
  liveUrl: string;
  githubUrl: string;
  previewType: 'live-iframe' | 'protected-portal' | 'nabd-clinic' | 'car-gps' | 'isometric-farm' | 'tayarat-archive' | 'spatial-gis';
  techStack: string[];
  highlights: BilingualText[];
  architecture: ArchitectureLayer[];
  clientLogoId?: string;
}

export type ExperienceCategory = 'creative' | 'publishing' | 'web-tech' | 'freelance';

export interface ExperienceItem {
  id: string;
  role: BilingualText;
  organization: BilingualText;
  clientLogoId?: string;
  employmentType: BilingualText;
  category: ExperienceCategory;
  period: string;
  location: BilingualText;
  summary: BilingualText;
  achievements: BilingualText[];
  tools: string[];
  story: BilingualText;
}

export interface ClientLogo {
  id: string;
  name: string;
  year: string;
  category: BilingualText;
  emblemType:
    | 'tayarat'
    | 'home-optical'
    | 'atlas-geo'
    | 'horizon-auto'
    | 'noor-roast'
    | 'anatolia-play'
    | 'kinetix-press'
    | 'med-visuals'
    | 'nomad-cloud'
    | 'levant-print';
  targetSection: 'design' | 'lab' | 'experience';
  filterKey?: string;
}

export interface CertificateItem {
  id: string;
  title: BilingualText;
  issuer: BilingualText;
  date: string;
  credentialId: string;
  category: BilingualText;
  verifyUrl: string;
  summary: BilingualText;
}

export interface AwardItem {
  id: string;
  title: BilingualText;
  body: BilingualText;
  year: string;
  category: BilingualText;
  winningProjectId: string;
  winningProjectTitle: BilingualText;
  winningProjectSection: 'design' | 'lab';
}

export interface SocialLink {
  id: string;
  platform: string;
  handle: string;
  url: string;
  description: BilingualText;
}

export interface PortfolioData {
  profile: {
    fullName: BilingualText;
    monogram: string;
    heroImageUrl: string;
    availability: BilingualText;
    location: BilingualText;
    headlineLine1: BilingualText;
    headlineAccent: BilingualText;
    headlineLine2: BilingualText;
    roles: BilingualText[];
    bio: BilingualText;
    email: string;
    whatsappNumber: string; // International digits only without +
    magnificUrl: string;
    behanceUrl: string;
    magnificStats: {
      assets: string;
      downloads: string;
      categories: BilingualText[];
    };
    behanceStats: {
      views: string;
      appreciations: string;
      projects: string;
    };
  };
  heroStats: HeroStat[];
  heroToolChips: string[];
  languages: LanguageProficiency[];
  software: SoftwareTool[];
  skillAxes: SkillAxis[];
  designProjects: DesignProject[];
  digitalApps: DigitalLabApp[];
  experiences: ExperienceItem[];
  clientLogos: ClientLogo[];
  certificates: CertificateItem[];
  awards: AwardItem[];
  socials: SocialLink[];
}

const PREVIOUS_DEFAULT_HERO_PORTRAIT =
  '/assets/aistudio/Gemini_Generated_Image_7403cc4b8d442a90_577e331e.jpeg';

export const DEFAULT_HERO_PORTRAIT =
  '/assets/aistudio/Gemini_Generated_Image_6513aacc2b2c5a28_574af6af.jpeg';

export const STORAGE_KEY = 'liquid_amber_portfolio_cms_v11';

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    fullName: {
      en: 'Malik Mehmetoglu',
      ar: 'مالك مهمت أوغلو',
    },
    monogram: 'MM',
    heroImageUrl: DEFAULT_HERO_PORTRAIT,
    availability: {
      en: 'Visual Presentation Senior Officer · The White Helmets',
      ar: 'أخصائي أول للعروض البصرية ومعالجة المعلومات · الخوذ البيضاء',
    },
    location: {
      en: 'Gaziantep, Türkiye · Syrian-Turkish',
      ar: 'غازي عنتاب، تركيا · سوري - تركي',
    },
    headlineLine1: {
      en: 'Art Direction.',
      ar: 'إخراج فني.',
    },
    headlineAccent: {
      en: 'Architecture',
      ar: 'وهندسة',
    },
    headlineLine2: {
      en: '& Visual Data.',
      ar: 'البيانات البصرية.',
    },
    roles: [
      { en: 'Art Director', ar: 'مدير فني' },
      { en: 'Architect (B.Arch)', ar: 'مهندس معماري' },
      { en: 'Visual Presentation Senior Officer', ar: 'أخصائي أول عروض بصرية' },
      { en: 'Social Media & Brand Strategist', ar: 'استراتيجي إعلام وهويات بصرية' },
      { en: '3D & Data Visualizer', ar: 'مصمم ثلاثي الأبعاد وبيانات' },
    ],
    bio: {
      en: 'Accomplished Art Director and Architect with a background in Graphic Design and Bachelor’s degrees in Architecture (2020), Media & Communication (2022), and Business Administration (2024). Proven expertise in leading creative teams, data visualization, 3D modeling, and impactful humanitarian & commercial campaigns.',
      ar: 'مدير فني ومهندس معماري بخلفية متعمقة في التصميم الجرافيكي وثلاث درجات بكالوريوس في الهندسة المعمارية (2020)، والإعلام والاتصال (2022)، وإدارة الأعمال (2024). خبرة واسعة في قيادة الفرق الإبداعية، وتصوير البيانات، والنمذجة ثلاثية الأبعاد، وإدارة الحملات الإعلامية الإنسانية والتجارية.',
    },
    email: 'Malik.mehmetoglu@gmail.com',
    whatsappNumber: '905383733263',
    magnificUrl: 'https://www.freepik.com/author/malekomega',
    behanceUrl: 'https://www.behance.net/malik_mehmetoglu',
    magnificStats: {
      assets: '240+',
      downloads: '18.4K',
      categories: [
        { en: 'Vectors', ar: 'فيكتور' },
        { en: 'Illustrations', ar: 'رسوم توضيحية' },
        { en: 'PSD Mockups', ar: 'نماذج PSD' },
        { en: 'Graphic Templates', ar: 'قوالب جرافيك' },
      ],
    },
    behanceStats: {
      views: '94.2K',
      appreciations: '7.8K',
      projects: '36',
    },
  },

  heroStats: [
    {
      id: 'years',
      value: 11,
      suffix: '+',
      label: { en: 'Years Experience', ar: 'سنوات خبرة' },
    },
    {
      id: 'degrees',
      value: 3,
      suffix: ' B.A.',
      label: { en: 'Bachelor Degrees', ar: 'درجات بكالوريوس' },
    },
    {
      id: 'orgs',
      value: 15,
      suffix: '+',
      label: { en: 'Organizations & NGOs', ar: 'مؤسسة ومنظمة' },
    },
  ],

  heroToolChips: ['Illustrator', 'Photoshop', 'Blender', 'Spline', 'QGIS', 'ArcGIS', 'Power BI', 'Claude AI', 'Antigravity'],

  languages: [
    {
      id: 'ar',
      name: { en: 'Arabic', ar: 'العربية' },
      nativeName: 'العربية',
      scriptEmblem: 'ض',
      cefr: 'Mother Tongue',
      levelLabel: { en: 'Mother Tongue · Native Mastery', ar: 'اللغة الأم · إتقان كامل' },
      scores: { reading: 100, writing: 100, speaking: 100, listening: 100 },
      greeting: 'نُصمّم التفاصيل لتبقى في الذاكرة وتنبض بالحياة.',
      phonetic: 'Nuṣammim al-tafāṣīl li-tabqā fī al-dhākirah wa-tanbiḍ bi-l-ḥayāh.',
      meaning: {
        en: 'Native editorial, humanitarian, and strategic communication leadership.',
        ar: 'قيادة تحريرية وإعلامية واستراتيجية كاملة باللغة الأم.',
      },
    },
    {
      id: 'tr',
      name: { en: 'Turkish', ar: 'التركية' },
      nativeName: 'Türkçe',
      scriptEmblem: 'Ğğ',
      cefr: 'Advanced',
      levelLabel: { en: 'Advanced · Professional Fluency', ar: 'متقدم · طلاقة مهنية' },
      scores: { reading: 90, writing: 86, speaking: 92, listening: 92 },
      greeting: 'Tasarım ve mimariyi tek bir görsel dilde buluşturuyoruz.',
      phonetic: 'Ta-sa-rım ve mi-ma-ri-yi tek bir gör-sel dil-de bu-luş-tu-ru-yo-ruz.',
      meaning: {
        en: 'Academic & professional fluency across Gaziantep & Anadolu universities and Turkish teams.',
        ar: 'طلاقة أكاديمية ومهنية مكتسبة من الدراسة الجامعية والعمل في تركيا.',
      },
    },
    {
      id: 'en',
      name: { en: 'English', ar: 'الإنجليزية' },
      nativeName: 'English',
      scriptEmblem: 'Aa',
      cefr: 'Intermediate',
      levelLabel: { en: 'Intermediate · Working Proficiency', ar: 'متوسط · كفاءة مهنية' },
      scores: { reading: 82, writing: 76, speaking: 74, listening: 80 },
      greeting: 'Turning complex data and design into clear visual narratives.',
      phonetic: '/ˈtɜːrnɪŋ ˈkɒmpleks ˈdeɪtə ˈɪntuː klɪər ˈvɪʒuəl ˈnærətɪvz/',
      meaning: {
        en: 'International NGO reporting, stakeholder presentations, and global remote collaboration.',
        ar: 'إعداد التقارير الدولية والعروض التقديمية والتواصل مع الفرق العالمية.',
      },
    },
  ],

  software: [
    {
      id: 'illustrator',
      name: 'Adobe Illustrator',
      monogram: 'Ai',
      category: 'design',
      proficiency: 96,
      years: 11,
      workflowTag: { en: 'Brand Identities, Infographics & Vectors', ar: 'الهويات البصرية والإنفوجرافيك والفيكتور' },
      accentHex: '#FF9A00',
      deliverables: [
        { en: 'Brand Guidelines & Corporate Identity Systems', ar: 'أدلة الهوية البصرية والشعارات المؤسسية' },
        { en: 'Humanitarian & Journalistic Infographics', ar: 'الإنفوجرافيك الصحفي والإنساني' },
      ],
      linkedSection: 'design',
      linkedFilter: 'Branding',
    },
    {
      id: 'photoshop',
      name: 'Adobe Photoshop',
      monogram: 'Ps',
      category: 'design',
      proficiency: 96,
      years: 11,
      workflowTag: { en: 'Retouching, Campaigns & Visual Compositing', ar: 'المعالجة البصرية والحملات الرقمية' },
      accentHex: '#31A8FF',
      deliverables: [
        { en: 'Social Media & Advocacy Campaign Visuals', ar: 'تصاميم حملات التواصل الاجتماعي والمناصرة' },
        { en: 'Packaging Mockups & Photo Manipulation', ar: 'نماذج التغليف ومعالجة الصور المتقدمة' },
      ],
      linkedSection: 'design',
      linkedFilter: 'Print',
    },
    {
      id: 'indesign',
      name: 'Adobe InDesign',
      monogram: 'Id',
      category: 'design',
      proficiency: 93,
      years: 10,
      workflowTag: { en: 'Editorial Layouts, Reports & Brochures', ar: 'التصميم التحريري والتقارير والكتيبات' },
      accentHex: '#FF3366',
      deliverables: [
        { en: 'NGO Annual Reports & Informational Brochures', ar: 'التقارير السنوية والكتيبات التوعوية' },
        { en: 'Bilingual Editorial & Presentation Systems', ar: 'أنظمة النشر والعروض ثنائية اللغة' },
      ],
      linkedSection: 'design',
      linkedFilter: 'Editorial',
    },
    {
      id: 'aftereffects',
      name: 'Adobe AfterEffects',
      monogram: 'Ae',
      category: 'design',
      proficiency: 84,
      years: 7,
      workflowTag: { en: 'Motion Graphics & Animated Infographics', ar: 'الموشن جرافيك والإنفوجرافيك المتحرك' },
      accentHex: '#9999FF',
      deliverables: [
        { en: 'Animated Campaign Explainers & Lower Thirds', ar: 'فيديوهات توضيحية متحركة للحملات' },
        { en: 'Data-Driven Motion Storytelling', ar: 'سرد قصصي متحرك للبيانات والتقارير' },
      ],
      linkedSection: 'design',
      linkedFilter: 'Editorial',
    },
    {
      id: 'premiere',
      name: 'Adobe Premiere',
      monogram: 'Pr',
      category: 'design',
      proficiency: 86,
      years: 8,
      workflowTag: { en: 'Video Editing & Documentary Narratives', ar: 'المونتاج وسرد القصص المرئية' },
      accentHex: '#EA77FF',
      deliverables: [
        { en: 'Humanitarian & Educational Video Narratives', ar: 'أفلام قصيرة وتقارير مرئية إنسانية' },
        { en: 'Digital Platform & Social Video Reels', ar: 'مقاطع فيديو ترويجية للمنصات الرقمية' },
      ],
      linkedSection: 'design',
      linkedFilter: 'Editorial',
    },
    {
      id: 'blender',
      name: 'Blender',
      monogram: 'Bl',
      category: '3d-gis',
      proficiency: 89,
      years: 6,
      workflowTag: { en: '3D Modeling, Animation & Product Renders', ar: 'النمذجة ثلاثية الأبعاد والتحريك والتصيير' },
      accentHex: '#EA7600',
      deliverables: [
        { en: '3D Modeling Curricula (ISRAR Project Trainer)', ar: 'مناهج تدريب النمذجة ثلاثية الأبعاد' },
        { en: 'Architectural & Packaging 3D Visualizations', ar: 'تصييرات معمارية وتغليف ثلاثي الأبعاد' },
      ],
      linkedSection: 'lab',
      linkedFilter: 'fatema-beauty',
    },
    {
      id: 'spline',
      name: 'Spline',
      monogram: 'Sp',
      category: '3d-gis',
      proficiency: 86,
      years: 3,
      workflowTag: { en: 'Interactive 3D Web Scenes & Real-Time Assets', ar: 'مشاهد ثلاثية الأبعاد تفاعلية للويب' },
      accentHex: '#A855F7',
      deliverables: [
        { en: 'Interactive 3D Hero Scenes & Product Showcases', ar: 'مشاهد 3D تفاعلية للواجهات والمنتجات' },
        { en: 'Lightweight Real-Time Web 3D Exports', ar: 'تصدير نماذج ثلاثية الأبعاد خفيفة للويب' },
      ],
      linkedSection: 'lab',
      linkedFilter: 'fatema-beauty',
    },
    {
      id: 'rhinoceros7',
      name: 'Rhinoceros7',
      monogram: 'Rh',
      category: '3d-gis',
      proficiency: 85,
      years: 5,
      workflowTag: { en: 'NURBS Architectural & Industrial Modeling', ar: 'النمذجة المعمارية والصناعية الدقيقة' },
      accentHex: '#E5E7EB',
      deliverables: [
        { en: 'Parametric Architectural Form Studies', ar: 'دراسات الكتل المعمارية البارامترية' },
        { en: 'Precision Product & Packaging Prototypes', ar: 'نماذج أولية دقيقة للمنتجات والتغليف' },
      ],
      linkedSection: 'design',
      linkedFilter: 'Packaging',
    },
    {
      id: 'autocad',
      name: 'AutoCad',
      monogram: 'Ac',
      category: '3d-gis',
      proficiency: 78,
      years: 6,
      workflowTag: { en: 'Architectural Drafting & Technical Plans', ar: 'الرسم المعماري والمخططات التنفيذية' },
      accentHex: '#E51937',
      deliverables: [
        { en: '2D Architectural Floor Plans & Elevations', ar: 'المساقط الأفقية والواجهات المعمارية' },
        { en: 'Spatial & Exhibition Layout Blueprints', ar: 'مخططات توزيع المساحات والمعارض' },
      ],
      linkedSection: 'design',
      linkedFilter: 'Print',
    },
    {
      id: 'lumion',
      name: 'Lumion',
      monogram: 'Lm',
      category: '3d-gis',
      proficiency: 82,
      years: 5,
      workflowTag: { en: 'Real-Time Architectural Visualization', ar: 'الإظهار المعماري الفوري والبيئات' },
      accentHex: '#38BDF8',
      deliverables: [
        { en: 'Sustainable Space & Exterior Walkthroughs', ar: 'جولات معمارية واقعية للمشاريع المستدامة' },
        { en: 'Photorealistic Environmental Lighting', ar: 'إضاءة بيئية واقعية للمشاهد المعمارية' },
      ],
      linkedSection: 'lab',
      linkedFilter: 'sys-childguardians',
    },
    {
      id: 'qgis',
      name: 'QGIS',
      monogram: 'Qg',
      category: '3d-gis',
      proficiency: 91,
      years: 6,
      workflowTag: { en: 'Open-Source GIS Cartography & Elevation Data', ar: 'الخرائط الجغرافية والبيانات المكانية' },
      accentHex: '#589632',
      deliverables: [
        { en: 'Humanitarian & Environmental Spatial Maps', ar: 'خرائط مكانية إنسانية وبيئية عالية الدقة' },
        { en: 'Shapefile Processing & GeoJSON Layers', ar: 'معالجة الطبقات الجغرافية وبيانات التضاريس' },
      ],
      linkedSection: 'design',
      linkedFilter: 'Print',
    },
    {
      id: 'arcgis',
      name: 'ArcGIS',
      monogram: 'Ag',
      category: '3d-gis',
      proficiency: 88,
      years: 5,
      workflowTag: { en: 'Enterprise GIS Analysis & Humanitarian Mapping', ar: 'تحليل نظم المعلومات الجغرافية الاحترافي' },
      accentHex: '#0079C1',
      deliverables: [
        { en: 'Geospatial Dashboards & Field Data Maps', ar: 'خرائط البيانات الميدانية ولوحات GIS' },
        { en: 'Multi-Layer Cartographic Reporting', ar: 'إعداد التقارير والخرائط متعددة الطبقات' },
      ],
      linkedSection: 'lab',
      linkedFilter: 'sys-childguardians',
    },
    {
      id: 'powerbi',
      name: 'Power BI',
      monogram: 'BI',
      category: 'web-cloud',
      proficiency: 90,
      years: 5,
      workflowTag: { en: 'Interactive BI Dashboards & Data Modeling', ar: 'لوحات تحليل البيانات التفاعلية وذكاء الأعمال' },
      accentHex: '#F2C811',
      deliverables: [
        { en: 'Humanitarian Information Processing Dashboards', ar: 'لوحات معالجة البيانات والمعلومات الإنسانية' },
        { en: 'Executive KPI & Impact Visual Reports', ar: 'تقارير مؤشرات الأداء والأثر لصناع القرار' },
      ],
      linkedSection: 'lab',
      linkedFilter: 'sys-childguardians',
    },
    {
      id: 'microsoft-office',
      name: 'Microsoft Office',
      monogram: 'Ms',
      category: 'web-cloud',
      proficiency: 95,
      years: 11,
      workflowTag: { en: 'Excel · PowerPoint · Word · Outlook · Access Suite', ar: 'حزمة أوفيس الكاملة: إكسل، باوربوينت، وورد، أوتلوك' },
      accentHex: '#D83B01',
      deliverables: [
        { en: 'Advanced Excel Data Analysis & Stakeholder PowerPoints', ar: 'تحليل البيانات في Excel وعروض PowerPoint الاحترافية' },
        { en: 'Executive Reports, Proposals & Office Automation', ar: 'التقارير المؤسسية والمقترحات وأتمتة العمل المكتبي' },
      ],
      linkedSection: 'design',
      linkedFilter: 'Editorial',
    },
    {
      id: 'tableau',
      name: 'Tableau',
      monogram: 'Tb',
      category: 'web-cloud',
      proficiency: 84,
      years: 4,
      workflowTag: { en: 'Complex Dataset Visual Storytelling', ar: 'تحويل البيانات المعقدة إلى قصص بصرية' },
      accentHex: '#E97627',
      deliverables: [
        { en: 'Interactive Charts, Maps & Trend Reports', ar: 'رسوم بيانية وخرائط تفاعلية للاتجاهات' },
        { en: 'Reporting Visuals for International NGOs', ar: 'مخرجات بصرية لتقارير المنظمات الدولية' },
      ],
      linkedSection: 'design',
      linkedFilter: 'Print',
    },
    {
      id: 'claude-ai',
      name: 'Claude AI',
      monogram: 'Cl',
      category: 'ai-stack',
      proficiency: 94,
      years: 3,
      workflowTag: { en: 'AI Strategy, Copywriting & Code Synthesis', ar: 'الذكاء الاصطناعي في التحليل والبرمجة والمحتوى' },
      accentHex: '#D97757',
      deliverables: [
        { en: 'Structured Data Workflows & Rapid Web Prototyping', ar: 'أتمتة تحليل البيانات وبناء النماذج السريعة' },
        { en: 'Bilingual Editorial & Campaign Strategy Assistance', ar: 'صياغة المحتوى الاستراتيجي ثنائي اللغة' },
      ],
      linkedSection: 'lab',
      linkedFilter: 'ruwaad-app',
    },
    {
      id: 'antigravity',
      name: 'Antigravity',
      monogram: 'Ag',
      category: 'ai-stack',
      proficiency: 93,
      years: 2,
      workflowTag: { en: 'Agentic Full-Stack Engineering & Creative Apps', ar: 'هندسة التطبيقات الوكيلة وبناء المواقع التفاعلية' },
      accentHex: '#FFD166',
      deliverables: [
        { en: 'End-to-End Interactive Web Apps & Portfolios', ar: 'بناء تطبيقات ومواقع تفاعلية متكاملة بسرعة قياسية' },
        { en: 'Automated Deployment & Design-to-Code Workflows', ar: 'تحويل التصميم مباشرة إلى كود ونشر سحابي' },
      ],
      linkedSection: 'lab',
      linkedFilter: 'nabd-clinic',
    },
    {
      id: 'google-adwords',
      name: 'Google AdWords',
      monogram: 'Ad',
      category: 'ai-stack',
      proficiency: 85,
      years: 5,
      workflowTag: { en: 'Digital Marketing & Audience Targeting', ar: 'التسويق الرقمي واستهداف الجمهور' },
      accentHex: '#4285F4',
      deliverables: [
        { en: 'Paid Search & Brand Visibility Campaigns', ar: 'حملات إعلانية مدفوعة لتعزيز الظهور' },
        { en: 'Conversion-Focused Campaign Analytics', ar: 'تحليل نتائج الحملات وتحسين الوصول' },
      ],
      linkedSection: 'lab',
      linkedFilter: 'nabd-clinic',
    },
  ],

  skillAxes: [
    {
      id: 'content-making',
      label: { en: 'Content Making', ar: 'صناعة المحتوى' },
      creativeScore: 96,
      technicalScore: 86,
      balancedScore: 94,
      philosophy: {
        en: 'Crafting compelling visual and editorial content for social media and websites that bridges storytelling with measurable audience engagement.',
        ar: 'صناعة محتوى بصري وتحريري مؤثر لمنصات التواصل والمواقع الإلكترونية يجمع بين قوة السرد ونتائج التفاعل.',
      },
      deliverables: [
        { en: 'Social Media & Web Visual Campaigns', ar: 'حملات بصرية لمنصات التواصل والويب' },
        { en: 'Video Narratives & Editorial Infographics', ar: 'سرد مرئي بالفيديو وإنفوجرافيك تحريري' },
      ],
      tools: ['Illustrator', 'Photoshop', 'Premiere', 'AfterEffects'],
      proofProjectId: 'spark-digital-channel',
      proofLabel: { en: 'Spark Digital Channel', ar: 'قناة سبارك الرقمية' },
    },
    {
      id: 'data-analysis',
      label: { en: 'Data Analysis', ar: 'تحليل البيانات' },
      creativeScore: 84,
      technicalScore: 94,
      balancedScore: 90,
      philosophy: {
        en: 'Transforming raw humanitarian and business datasets in Excel, Power BI, and Tableau into clear, accurate, stakeholder-ready presentations.',
        ar: 'تحويل البيانات الخام في Excel و Power BI و Tableau إلى عروض بصرية دقيقة وواضحة لصناع القرار.',
      },
      deliverables: [
        { en: 'Excel & Power BI Analytical Dashboards', ar: 'لوحات تحليل البيانات بـ Excel و Power BI' },
        { en: 'Maps, Charts & Reporting Infographics', ar: 'خرائط ورسوم بيانية لتقارير المنظمات' },
      ],
      tools: ['Excel & Power BI', 'Tableau', 'Illustrator'],
      proofProjectId: 'acu-identity',
      proofLabel: { en: 'ACU Visual Campaigns', ar: 'حملات وحدة تنسيق الدعم ACU' },
    },
    {
      id: 'branding',
      label: { en: 'Branding', ar: 'بناء الهوية' },
      creativeScore: 98,
      technicalScore: 84,
      balancedScore: 95,
      philosophy: {
        en: 'Building cohesive brand identities—slogans, visual identity, and color psychology—that resonate with target audiences across every channel.',
        ar: 'بناء هويات بصرية متكاملة تشمل الشعارات والألوان والرسائل الإبداعية لضمان حضور متسق ومؤثر.',
      },
      deliverables: [
        { en: 'Logo Systems, Slogans & Color Palettes', ar: 'أنظمة الشعارات والشعارات اللفظية والألوان' },
        { en: 'Brand Guidelines & Cross-Channel Kits', ar: 'أدلة الهوية والمواد التسويقية الموحدة' },
      ],
      tools: ['Illustrator', 'Photoshop', 'InDesign'],
      proofProjectId: 'truth-guardians-identity',
      proofLabel: { en: 'Truth Guardians Identity', ar: 'هوية حُرّاس الحقيقة' },
    },
    {
      id: 'photography',
      label: { en: 'Photography', ar: 'التصوير الفوتوغرافي' },
      creativeScore: 90,
      technicalScore: 85,
      balancedScore: 88,
      philosophy: {
        en: 'Using modern photography techniques to document humanitarian initiatives, educational programs, and commercial stories with authenticity.',
        ar: 'توظيف تقنيات التصوير الحديثة لتوثيق البرامج التعليمية والمبادرات الإنسانية بروح بصرية صادقة.',
      },
      deliverables: [
        { en: 'Event & Field Program Documentation', ar: 'توثيق الفعاليات والبرامج الميدانية' },
        { en: 'Promotional & Reporting Photo Stories', ar: 'قصص مصورة للتقارير والترويج' },
      ],
      tools: ['Photoshop', 'Premiere'],
      proofProjectId: 'child-guardians-behance',
      proofLabel: { en: 'Child Guardians Visuals', ar: 'تصاميم حُرّاس الطفولة' },
    },
    {
      id: 'digital-marketing',
      label: { en: 'Digital Marketing', ar: 'التسويق الرقمي' },
      creativeScore: 86,
      technicalScore: 90,
      balancedScore: 89,
      philosophy: {
        en: 'Leveraging Google AdWords, analytics, and strategic messaging to maximize brand visibility and stakeholder engagement.',
        ar: 'توظيف Google AdWords والتحليلات والرسائل الاستراتيجية لتعظيم الظهور الرقمي والتفاعل.',
      },
      deliverables: [
        { en: 'Google AdWords & Paid Reach Campaigns', ar: 'حملات Google AdWords والوصول المدفوع' },
        { en: 'PR Liaison & Stakeholder Engagement', ar: 'إدارة العلاقات العامة والتواصل المؤسسي' },
      ],
      tools: ['Google AdWords', 'Excel & Power BI'],
      proofProjectId: 'burency-behance',
      proofLabel: { en: 'BURENCY Brand & Campaigns', ar: 'حملات وهوية BURENCY' },
    },
    {
      id: 'modeling-3d',
      label: { en: '3D Modeling', ar: 'النمذجة ثلاثية الأبعاد' },
      creativeScore: 90,
      technicalScore: 90,
      balancedScore: 90,
      philosophy: {
        en: 'Combining architectural precision (AutoCAD, Rhinoceros 7, Lumion) with Blender 3D for spatial visualization, web assets, and training.',
        ar: 'الجمع بين الدقة المعمارية في AutoCAD و Rhino 7 و Lumion مع Blender 3D للإظهار والتدريب.',
      },
      deliverables: [
        { en: '3D Architectural & Product Renders', ar: 'تصيير معماري وثلاثي الأبعاد للمنتجات' },
        { en: '3D Modeling Training & Curricula', ar: 'تدريب ومناهج النمذجة ثلاثية الأبعاد' },
      ],
      tools: ['Blender 3D', 'Rhinoceros7', 'AutoCad', 'Lumion'],
      proofProjectId: 'rg-website-3d',
      proofLabel: { en: 'RG Website 3D & UI', ar: 'تصميم RG Website ثلاثي الأبعاد' },
    },
    {
      id: 'social-media-mgmt',
      label: { en: 'Social Media Mgmt', ar: 'إدارة التواصل الاجتماعي' },
      creativeScore: 95,
      technicalScore: 88,
      balancedScore: 93,
      philosophy: {
        en: 'Leading multi-platform social strategies, creative content calendars, and public relations backed by a Bachelor’s in Media & Communication.',
        ar: 'قيادة استراتيجيات التواصل الاجتماعي وتقويمات المحتوى الإبداعي والعلاقات العامة بخلفية أكاديمية متخصصة.',
      },
      deliverables: [
        { en: 'Multi-Platform Content & Post Design', ar: 'تصميم المنشورات وإدارة المنصات المتعددة' },
        { en: 'Global NGO & Corporate Media Strategy', ar: 'استراتيجيات الإعلام للمنظمات والشركات' },
      ],
      tools: ['Photoshop', 'Illustrator', 'Premiere', 'AfterEffects'],
      proofProjectId: 'rahal-group-behance',
      proofLabel: { en: 'Rahal Group Media', ar: 'حملات مجموعة رحال' },
    },
    {
      id: 'survey-packaging',
      label: { en: 'Survey & Packaging', ar: 'التغليف وتصميم الاستبيانات' },
      creativeScore: 91,
      technicalScore: 86,
      balancedScore: 89,
      philosophy: {
        en: 'Designing tactile packaging systems alongside structured survey & information-gathering tools for accurate implementation.',
        ar: 'تصميم أنظمة التغليف الإبداعية إلى جانب تصميم وتنفيذ أدوات المسح والاستبيانات الميدانية بدقة.',
      },
      deliverables: [
        { en: 'Packaging Die-Lines & Implementation', ar: 'تصميم وتنفيذ هياكل التغليف' },
        { en: 'Structured Survey & Reporting Tools', ar: 'تصميم الاستبيانات وأدوات جمع البيانات' },
      ],
      tools: ['Illustrator', 'InDesign', 'Rhinoceros7'],
      proofProjectId: 'smartkids-identity',
      proofLabel: { en: 'SmartKids Identity', ar: 'هوية SmartKids' },
    },
  ],

  designProjects: [
    {
      id: 'truth-guardians-identity',
      title: {
        en: 'Truth Guardians Identity',
        ar: 'هوية حُرّاس الحقيقة — Truth Guardians Identity',
      },
      subtitle: {
        en: 'Complete Visual Identity, Logo System & Social Media Brand Guidelines (22 Slides)',
        ar: 'نظام هوية بصرية متكامل، تصميم الشعار، وتطبيقات منصات التواصل الاجتماعي (22 لوحة عرض)',
      },
      discipline: 'Branding',
      year: '2026',
      client: { en: 'Truth Guardians', ar: 'حُرّاس الحقيقة — Truth Guardians' },
      clientLogoId: 'truth-guardians',
      role: { en: 'Art Director & Brand Identity Designer', ar: 'مدير فني ومصمم هوية بصرية' },
      format: { en: 'Full Brand Identity · Logo · Social Media System', ar: 'هوية بصرية كاملة · شعار · نظام تواصل اجتماعي' },
      deliverables: [
        { en: 'Logo Architecture & Visual Identity System', ar: 'بناء الشعار ونظام الهوية البصرية الكامل' },
        { en: 'Color Palette, Typography & Grid Guidelines', ar: 'لوحة الألوان والخطوط وقواعد الاستخدام' },
        { en: 'Social Media Templates & Campaign Applications', ar: 'قوالب منصات التواصل وتطبيقات الحملات' },
      ],
      software: ['Adobe Illustrator', 'Adobe Photoshop'],
      visualTheme: 'home-optical',
      beforeLabel: { en: 'Brand Grid', ar: 'الشبكة البصرية' },
      afterLabel: { en: 'Final Identity', ar: 'الهوية النهائية' },
      challenge: {
        en: 'Craft an authoritative, trustworthy, and contemporary visual identity for Truth Guardians capable of standing out across digital journalism and social media platforms.',
        ar: 'ابتكار هوية بصرية موثوقة ومعاصرة لمبادرة حُرّاس الحقيقة تفرض حضورها بوضوح ومصداقية عبر المنصات الرقمية ووسائل التواصل الاجتماعي.',
      },
      concept: {
        en: 'Built a cohesive brand identity anchored by a memorable logo mark, disciplined color contrast, and modular layout templates for rapid, consistent publishing.',
        ar: 'بناء نظام هوية متماسك يرتكز على شعار رمزي قوي وتباين لوني مدروس وقوالب تصميم مرنة للنشر السريع والمتسق.',
      },
      execution: {
        en: 'Developed 22 comprehensive presentation boards covering logo construction, typography, color hierarchy, stationery, and social media post applications in Illustrator and Photoshop.',
        ar: 'تنفيذ 22 لوحة عرض متكاملة تغطي هندسة الشعار والخطوط والألوان والمطبوعات وتطبيقات منشورات التواصل الاجتماعي عبر Illustrator و Photoshop.',
      },
      outcome: {
        en: 'Delivered a complete, ready-to-deploy visual identity and social media design system published on Behance.',
        ar: 'تسليم نظام هوية بصرية وتواصل اجتماعي جاهز للتطبيق الفوري ومنشور بالكامل على Behance.',
      },
      featuredSpan: 'wide',
      behanceUrl: 'https://www.behance.net/gallery/245173897/Truth-Guardians-Identity',
      coverImage:
        'https://mir-s3-cdn-cf.behance.net/projects/max_808/1d1e2a245173897.Y3JvcCwyODc2LDIyNTAsMTExNyww.jpg',
      galleryImages: [
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1dfbd4245173897.69a7e179629fc.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/236a36245173897.69a7e17963bd2.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2682f0245173897.69a7e179643f9.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2be908245173897.69a7e17966f74.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a3dec9245173897.69a7e1796cc3d.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/6d1606245173897.69a7e1796c3cc.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1d388d245173897.69a7e179677f3.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/df42c4245173897.69a7e17967dfa.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/51a699245173897.69a7e1796a49c.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/0c9ec0245173897.69a7e1796d16d.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/08e318245173897.69a7e1796b63b.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/53f981245173897.69a7e1796bc4d.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/78ef81245173897.69a7e179692f3.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b630a7245173897.69a7e17965560.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/765cd3245173897.69a7e17968bb1.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/351447245173897.69a7e1796ae45.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/5139fc245173897.69a7e179684ef.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2e603b245173897.69a7e179668f0.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f12d87245173897.69a7e17964bd5.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2dce16245173897.69a7e17969a16.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/88800f245173897.69a7e17965d3d.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/5096fe245173897.69a7e179631d9.jpg',
      ],
    },
    {
      id: 'spark-digital-channel',
      title: {
        en: 'Spark Digital Channel',
        ar: 'قناة سبارك الرقمية — Spark Digital Channel',
      },
      subtitle: {
        en: 'Digital Channel Visual Identity, Illustration & Graphic System (13 Boards)',
        ar: 'الهوية البصرية والرسوم التوضيحية ونظام التصميم لقناة سبارك الرقمية (13 لوحة)',
      },
      discipline: 'Illustration',
      year: '2024',
      client: { en: 'Spark Digital Channel', ar: 'قناة سبارك الرقمية' },
      clientLogoId: 'spark-digital',
      role: { en: 'Art Director & Graphic Designer', ar: 'مدير فني ومصمم جرافيك' },
      format: { en: 'Graphic Design · Illustration · Digital Media', ar: 'تصميم جرافيك · رسوم توضيحية · إعلام رقمي' },
      deliverables: [
        { en: 'Digital Channel Visual Direction & Templates', ar: 'التوجيه البصري وقوالب القناة الرقمية' },
        { en: 'Custom Editorial Illustrations & Social Assets', ar: 'رسوم توضيحية مخصصة وأصول تواصل اجتماعي' },
      ],
      software: ['Adobe Illustrator', 'Adobe Photoshop'],
      visualTheme: 'anatolia-isometric',
      beforeLabel: { en: 'Concept', ar: 'الفكرة' },
      afterLabel: { en: 'Final', ar: 'النهائي' },
      challenge: {
        en: 'Create a vibrant, cohesive visual language for Spark Digital Channel that stands out across fast-paced digital feeds.',
        ar: 'ابتكار لغة بصرية حيوية ومتماسكة لقناة سبارك الرقمية تبرز بوضوح وسط المحتوى الرقمي المتسارع.',
      },
      concept: {
        en: 'Paired bold geometric graphic layouts with expressive custom illustrations designed for instant audience recognition.',
        ar: 'الجمع بين التخطيطات الجرافيكية الجريئة والرسوم التوضيحية المعبّرة لخلق بصمة بصرية فورية.',
      },
      execution: {
        en: 'Crafted 13 high-resolution graphic and illustration boards in Illustrator and Photoshop ready for multi-platform digital publishing.',
        ar: 'تنفيذ 13 لوحة تصميم ورسم توضيحي عالية الدقة باستخدام Illustrator و Photoshop للنشر متعدد المنصات.',
      },
      outcome: {
        en: 'Delivered a distinctive digital channel aesthetic published on Behance.',
        ar: 'تسليم هوية رقمية مميزة لقناة سبارك ومنشورة بالكامل على Behance.',
      },
      featuredSpan: 'wide',
      behanceUrl: 'https://www.behance.net/gallery/213403369/Spark-Digital-Channel',
      coverImage:
        'https://mir-s3-cdn-cf.behance.net/projects/max_808/ef0286213403369.Y3JvcCwyODc3LDIyNTEsNTYyLDA.jpg',
      galleryImages: [
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/9ac374213403369.6745e22e1040e.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/f640e1213403369.6745e22e10caf.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/a994e9213403369.6745e22e12e2e.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/167d9b213403369.6745e22e15508.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/6d0936213403369.6745e22e127fd.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/6353b6213403369.6745e22e1197e.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/3082ed213403369.6745e22e13ef6.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/33c4dd213403369.6745e22e112f8.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/15c1da213403369.6745e22e15c75.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/1d4119213403369.6745e22e11ff2.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/2d7f78213403369.6745e22e1361c.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/e2565e213403369.6745e22e146c1.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/000a56213403369.6745e22e14f6a.jpg',
      ],
    },
    {
      id: 'acu-identity',
      title: {
        en: 'ACU — Assistance Coordination Unit',
        ar: 'وحدة تنسيق الدعم — ACU',
      },
      subtitle: {
        en: 'Humanitarian Visual Communications, Infographics & Campaign Archive (29 Boards)',
        ar: 'الاتصال البصري الإنساني والإنفوجرافيك وحملات وحدة تنسيق الدعم (29 لوحة)',
      },
      discipline: 'Editorial',
      year: '2024',
      client: { en: 'Assistance Coordination Unit (ACU)', ar: 'وحدة تنسيق الدعم — ACU' },
      clientLogoId: 'acu',
      role: { en: 'Senior Media Officer & Visual Designer', ar: 'مسؤول إعلامي أول ومصمم بصري' },
      format: { en: 'Humanitarian Campaigns · Reports · Social Media', ar: 'حملات إنسانية · تقارير · تواصل اجتماعي' },
      deliverables: [
        { en: 'Humanitarian Awareness & Advocacy Visuals', ar: 'تصاميم التوعية والمناصرة الإنسانية' },
        { en: 'Information Graphics & Institutional Reports', ar: 'الإنفوجرافيك والتقارير المؤسسية' },
      ],
      software: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe InDesign'],
      visualTheme: 'bosphorus-atlas',
      beforeLabel: { en: 'Draft', ar: 'مسودة' },
      afterLabel: { en: 'Final', ar: 'النهائي' },
      challenge: {
        en: 'Communicate vital humanitarian data, assessments, and relief initiatives clearly to both local communities and international stakeholders.',
        ar: 'تقديم البيانات الإنسانية والتقييمات ومبادرات الإغاثة بوضوح ودقة للمجتمع المحلي والشركاء الدوليين.',
      },
      concept: {
        en: 'Unified institutional visual guidelines balancing human warmth with analytical clarity across campaigns and publications.',
        ar: 'توحيد الخط البصري المؤسسي بموازنة الدفء الإنساني مع دقة عرض المعلومات والبيانات.',
      },
      execution: {
        en: 'Produced an extensive 29-board portfolio spanning campaign visuals, educational graphics, and reporting outputs.',
        ar: 'إنتاج مجموعة واسعة من 29 لوحة تشمل الحملات والإنفوجرافيك والمخرجات الإعلامية المتكاملة.',
      },
      outcome: {
        en: 'Elevated ACU’s visual storytelling and public outreach across regional and global platforms.',
        ar: 'تعزيز الحضور البصري والتواصل الإعلامي لوحدة تنسيق الدعم عبر المنصات الإقليمية والدولية.',
      },
      featuredSpan: 'standard',
      behanceUrl: 'https://www.behance.net/gallery/173665145/ACU',
      coverImage:
        'https://mir-s3-cdn-cf.behance.net/projects/max_808/a161e1173665145.Y3JvcCw5MDcsNzEwLDg1Myww.png',
      galleryImages: [
        'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/188cc8173665145.64940298ece51.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/ecdc5a173665145.649402987c79d.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/eac90e173665145.6494029878c4b.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a84968173665145.6494029877c9e.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/57e7b2173665145.6494029879f38.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/bf4266173665145.649402987b1f9.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/ac858d173665145.64940d072c639.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/191481173665145.64940d04ce0da.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/882515173665145.64940d04cee2c.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/aba0b5173665145.64940d04cc3a5.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/dccf55173665145.64940d04cfbb1.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/e1f1f5173665145.64940d04d08f2.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/c5ae9c173665145.64940d04d1712.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/37cf8a173665145.64940d04cd2ab.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/4b4eeb173665145.64940d0568c86.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/d55b26173665145.64940d05673c9.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/9487ad173665145.64940d056670c.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/72efd6173665145.64940d05680c5.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/52121b173665145.64940d0569992.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8fb4ad173665145.64940d06174ec.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/e3bb01173665145.64940d0615928.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/7e83b0173665145.64940d06184f5.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/b177e5173665145.64940d0616765.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/735494173665145.64940d06953cc.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/b7d2b4173665145.64940d06924a4.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/b8f857173665145.64940d0693e3b.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/ac0d39173665145.64940d069326c.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/6f9218173665145.64940d069495e.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/78e133173665145.64940d06915b6.jpg',
      ],
    },
    {
      id: 'smartkids-identity',
      title: {
        en: 'SmartKids Identity',
        ar: 'هوية سمارت كيدز — SmartKids Identity',
      },
      subtitle: {
        en: 'Playful Educational Brand Identity, Illustration & Collateral (12 Boards)',
        ar: 'هوية بصرية تعليمية مبهجة ورسوم توضيحية ومطبوعات لـ SmartKids (12 لوحة)',
      },
      discipline: 'Branding',
      year: '2024',
      client: { en: 'SmartKids Kindergarten', ar: 'روضة سمارت كيدز — SmartKids' },
      clientLogoId: 'onsur',
      role: { en: 'Brand & Illustration Designer', ar: 'مصمم هوية ورسوم توضيحية' },
      format: { en: 'Branding · Illustration · Educational Print', ar: 'هوية بصرية · رسوم توضيحية · مطبوعات تعليمية' },
      deliverables: [
        { en: 'Friendly Educational Logo & Character Elements', ar: 'شعار تعليمي محبّب وعناصر رسومية للأطفال' },
        { en: 'Stationery, Uniforms & Promotional Materials', ar: 'المطبوعات والزي المدرسي والمواد الترويجية' },
      ],
      software: ['Adobe Illustrator', 'Adobe Photoshop'],
      visualTheme: 'tayarat-waraq',
      beforeLabel: { en: 'Sketch', ar: 'اسكتش' },
      afterLabel: { en: 'Final', ar: 'النهائي' },
      challenge: {
        en: 'Design a joyful, trustworthy brand identity tailored for young learners and reassuring for parents.',
        ar: 'تصميم هوية بصرية مبهجة ومحببة للأطفال تبعث في الوقت ذاته الثقة والاحترافية لدى أولياء الأمور.',
      },
      concept: {
        en: 'Combined playful rounded shapes, bright educational color coding, and custom illustrations.',
        ar: 'الجمع بين الأشكال الدائرية اللطيفة والألوان التعليمية المشرقة والرسوم التوضيحية المخصصة.',
      },
      execution: {
        en: 'Crafted 12 complete identity presentation boards covering logo marks, colors, print applications, and promotional mockups.',
        ar: 'إعداد 12 لوحة عرض متكاملة تغطي الشعار والألوان وتطبيقات المطبوعات والنماذج الترويجية.',
      },
      outcome: {
        en: 'Gave SmartKids a warm, recognizable visual presence across its learning environment and marketing.',
        ar: 'منح SmartKids حضوراً بصرياً دافئاً ولافتاً في البيئة التعليمية والحملات الترويجية.',
      },
      featuredSpan: 'standard',
      behanceUrl: 'https://www.behance.net/gallery/211598285/SmartKids-Identity',
      coverImage:
        'https://mir-s3-cdn-cf.behance.net/projects/max_808/93979f211598285.Y3JvcCwyODc3LDIyNTEsNTYyLDA.jpg',
      galleryImages: [
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/a6b6d8211598285.672623cdcb637.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/da1518211598285.672623cdcbf25.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/16307c211598285.672623cdc8bf5.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/827b12211598285.672623cdc6230.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/0a9131211598285.672623cdc6928.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/d72bc4211598285.672623cdc7326.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/3cc7c0211598285.672623cdc7d39.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/cd69b6211598285.672623cdc84d2.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/f6535b211598285.672623cdca686.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/05ec0b211598285.672623cdc9592.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/a08fa8211598285.672623cdc9e0c.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/b35411211598285.672623cdcacb4.jpg',
      ],
    },
    {
      id: 'rg-website-3d',
      title: {
        en: 'RG Website — 3D & Digital Direction',
        ar: 'موقع RG — التوجيه الرقمي والتصميم ثلاثي الأبعاد',
      },
      subtitle: {
        en: 'Web Visual Design, 3D Modeling & Custom Illustrations (7 Boards)',
        ar: 'تصميم واجهات الويب والنمذجة ثلاثية الأبعاد والرسوم المخصصة (7 لوحات)',
      },
      discipline: 'Illustration',
      year: '2024',
      client: { en: 'RG Gold / Rahal Group', ar: 'مجموعة رحال — RG' },
      clientLogoId: 'rg-gold',
      role: { en: 'Art Director & 3D Web Designer', ar: 'مدير فني ومصمم ويب ثلاثي الأبعاد' },
      format: { en: 'Web UI · 3D Modeling · Illustration', ar: 'واجهات ويب · نمذجة 3D · رسوم توضيحية' },
      deliverables: [
        { en: 'Custom Blender 3D Hero Visuals & Icons', ar: 'تصييرات وعناصر 3D مخصصة عبر Blender' },
        { en: 'Modern Corporate Web Page Art Direction', ar: 'التوجيه الفني الحديث لصفحات الموقع' },
      ],
      software: ['Blender', 'Adobe Illustrator', 'Adobe Photoshop'],
      visualTheme: 'noor-roast',
      beforeLabel: { en: '3D Wireframe', ar: 'نموذج أولي' },
      afterLabel: { en: 'Final Render', ar: 'التصيير النهائي' },
      challenge: {
        en: 'Elevate the digital web presence of RG with bespoke 3D visual assets and clean, modern UI layouts.',
        ar: 'الارتقاء بالحضور الرقمي لموقع RG باستخدام أصول ثلاثية الأبعاد مخصصة وتصميم واجهات عصري.',
      },
      concept: {
        en: 'Blended studio-lit Blender 3D objects with sharp typography and cohesive corporate branding.',
        ar: 'دمج عناصر Blender ثلاثية الأبعاد المضاءة باحترافية مع طباعة نظيفة وهوية مؤسسية متماسكة.',
      },
      execution: {
        en: 'Modeled custom 3D visuals in Blender and composed 7 high-impact web presentation boards in Photoshop and Illustrator.',
        ar: 'نمذجة العناصر ثلاثية الأبعاد في Blender وتنسيق 7 لوحات عرض ويب عالية التأثير في Photoshop و Illustrator.',
      },
      outcome: {
        en: 'Delivered a distinctive 3D-driven web design showcase published on Behance.',
        ar: 'تقديم تجربة تصميم ويب مميزة مدعومة بالنمذجة ثلاثية الأبعاد ومنشورة على Behance.',
      },
      featuredSpan: 'standard',
      behanceUrl: 'https://www.behance.net/gallery/211596303/RG-Website',
      coverImage:
        'https://mir-s3-cdn-cf.behance.net/projects/max_808/ac39da211596303.Y3JvcCwzNDEwLDI2NjgsMCww.png',
      galleryImages: [
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/d72e78211596303.67261a5d56406.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/50d5c2211596303.67261a5d58074.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/9b26ca211596303.67261a5d572a8.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/d821d7211596303.67261a5d5548e.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/214ddc211596303.67261a5d5784d.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/b4e60a211596303.67261a5d56a75.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/f9ce19211596303.67261a5d55b31.png',
      ],
    },
    {
      id: 'child-guardians-behance',
      title: {
        en: 'Child Guardians — Visual Campaigns',
        ar: 'حُرّاس الطفولة — الحملات البصرية والتوعوية',
      },
      subtitle: {
        en: 'Child Rights Advocacy, Educational Visuals & Illustrations (33 Boards)',
        ar: 'حملات مناصرة حقوق الطفل والتصاميم التوعوية والرسوم التوضيحية (33 لوحة)',
      },
      discipline: 'Editorial',
      year: '2024',
      client: { en: 'Child Guardians (NGO)', ar: 'منظمة حُرّاس الطفولة' },
      clientLogoId: 'child-guardians',
      role: { en: 'Art Director', ar: 'مدير فني' },
      format: { en: 'Advocacy Campaigns · Illustration · Social Media', ar: 'حملات مناصرة · رسوم توضيحية · تواصل اجتماعي' },
      deliverables: [
        { en: '33-Board Child Protection Visual Archive', ar: 'أرشيف بصري من 33 لوحة لبرامج حماية الطفولة' },
        { en: 'Sensitive Storytelling & Educational Graphics', ar: 'معالجة بصرية حساسة ومحتوى تعليمي وتوعوي' },
      ],
      software: ['Adobe Illustrator', 'Adobe Photoshop'],
      visualTheme: 'kinetix-editorial',
      beforeLabel: { en: 'Draft', ar: 'مسودة' },
      afterLabel: { en: 'Final', ar: 'النهائي' },
      challenge: {
        en: 'Communicate sensitive child protection themes with dignity, empathy, and visual impact across diverse audiences.',
        ar: 'إيصال قضايا حماية الطفولة الحساسة بكرامة وتعاطف وتأثير بصري قوي لمختلف شرائح الجمهور.',
      },
      concept: {
        en: 'Developed an emotionally resonant graphic and illustration language aligned with Child Guardians’ humanitarian values.',
        ar: 'تطوير لغة جرافيكية وتوضيحية مؤثرة تتماشى مع القيم الإنسانية لمنظمة حُرّاس الطفولة.',
      },
      execution: {
        en: 'Directed and designed 33 campaign and educational boards covering advocacy initiatives and community outreach.',
        ar: 'إخراج وتصميم 33 لوحة حملات وتوعية تغطي مبادرات المناصرة والتواصل المجتمعي.',
      },
      outcome: {
        en: 'Strengthened Child Guardians’ advocacy impact and visual recognition across digital platforms.',
        ar: 'تعزيز أثر حملات المناصرة والحضور البصري لمنظمة حُرّاس الطفولة عبر المنصات الرقمية.',
      },
      featuredSpan: 'standard',
      behanceUrl: 'https://www.behance.net/gallery/208437281/Child-Guardians',
      coverImage:
        'https://mir-s3-cdn-cf.behance.net/projects/max_808/4ad160208437281.Y3JvcCwyODU5LDIyMzcsMCw3.jpg',
      galleryImages: [
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/6ecc64208437281.66ee8dfb39fe3.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/a3ed64208437281.66ee8dfb3a579.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/5056cb208437281.66ee8e00ca02a.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/c82e55208437281.66ee8dfc39d5f.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/5b0e76208437281.66ee8dfc3a5de.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/83a135208437281.66ee8e00cab87.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/4d6d4b208437281.66ee8dfd4ac2e.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/e6617f208437281.66ee8dfd4a644.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/5cb8fd208437281.66ee8dff31aca.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/2e5bc5208437281.66ee8dfe5df52.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/a57b80208437281.66ee8dfe5d8e7.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/062e97208437281.66ee8e00cb6de.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/33352e208437281.66eeaa4c68678.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/52f037208437281.66eeaa4c68e0c.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/158612208437281.66eeaa4c67e60.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/1633aa208437281.66eeaa4db5d3c.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/855fe3208437281.66eeaa4db638e.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/33c6bf208437281.66eeaa4eb0bcf.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/e80b93208437281.66eeaa4eb047f.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/c1f7ca208437281.66eeaa4eafeb9.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/1556db208437281.66eeffb06903f.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/f0cdf9208437281.66ef01d633203.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/c2a36e208437281.66ef01d633cdf.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/93fd05208437281.66ef01d631c37.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/dd0776208437281.66ef01d634517.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/f6ca10208437281.66ef01d6326f6.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/5f83ac208437281.66ef01d63112b.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/d3c97f208437281.66ef01d7ce31b.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/9a8f26208437281.66ef01d7cd6a0.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/08ef09208437281.66ef01d7cc88b.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/009b3b208437281.66ef01d7cc0d1.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/a5f8a3208437281.66ef01d7ccfa4.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/c664cb208437281.66ef01d7cdc08.png',
      ],
    },
    {
      id: 'rahal-group-behance',
      title: {
        en: 'Rahal Group — Brand & Motion',
        ar: 'مجموعة رحال — الهوية والموشن جرافيك',
      },
      subtitle: {
        en: 'Corporate Branding, Campaigns & Motion Graphics Showcase (31 Boards + 2 Videos)',
        ar: 'الهوية المؤسسية والحملات الإعلانية وفيديوهات الموشن جرافيك (31 لوحة + فيديوهان)',
      },
      discipline: 'Branding',
      year: '2023',
      client: { en: 'Rahal Group Capital', ar: 'مجموعة رحال كابيتال' },
      clientLogoId: 'rahal-group',
      role: { en: 'Art Director', ar: 'مدير فني' },
      format: { en: 'Branding · Graphic Design · Motion Graphics', ar: 'هوية بصرية · تصميم جرافيك · موشن جرافيك' },
      deliverables: [
        { en: 'Unified Corporate Brand & Marketing Visuals', ar: 'هوية مؤسسية ومواد تسويقية موحّدة' },
        { en: 'Motion Graphics & Video Campaign Reels', ar: 'مقاطع موشن جرافيك وحملات مرئية' },
      ],
      software: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe Premiere Pro', 'Adobe After Effects'],
      visualTheme: 'home-optical',
      beforeLabel: { en: 'Concept', ar: 'الفكرة' },
      afterLabel: { en: 'Final', ar: 'النهائي' },
      challenge: {
        en: 'Unify Rahal Group’s corporate image across investment, marketing, print, and motion channels.',
        ar: 'توحيد الصورة المؤسسية لمجموعة رحال عبر قنوات الاستثمار والتسويق والمطبوعات والموشن جرافيك.',
      },
      concept: {
        en: 'Built a bold, refined corporate design system spanning static campaigns and dynamic motion reels.',
        ar: 'بناء نظام تصميم مؤسسي راقٍ يجمع بين الحملات الثابتة وفيديوهات الموشن الديناميكية.',
      },
      execution: {
        en: 'Directed 31 presentation boards alongside 2 motion graphics videos using Illustrator, Photoshop, Premiere Pro, and After Effects.',
        ar: 'إخراج 31 لوحة عرض مع مقطعي موشن جرافيك باستخدام Illustrator و Photoshop و Premiere Pro و After Effects.',
      },
      outcome: {
        en: 'Elevated Rahal Group’s brand prestige and cross-channel marketing consistency.',
        ar: 'رفع مكانة العلامة التجارية لمجموعة رحال وتعزيز اتساقها عبر جميع القنوات.',
      },
      featuredSpan: 'wide',
      behanceUrl: 'https://www.behance.net/gallery/172768317/Rahal-Group',
      coverImage:
        'https://mir-s3-cdn-cf.behance.net/projects/max_808/674dbe172768317.Y3JvcCwxNjEwLDEyNjAsODU3LDA.jpg',
      galleryImages: [
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/26c437172768317.6484d5a87d274.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/d5a1f2172768317.6484d5a6a99a7.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/ba805b172768317.6484d5a6a5d5a.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/63571c172768317.6484d5a6ada19.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/200db4172768317.6484d5a69f489.jpeg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/f9cebf172768317.6484d5a6a14d9.jpeg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/0c71c0172768317.6484d5a6b7069.jpeg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/62b1d6172768317.6484d5a6a211c.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/651d10172768317.6484d5a6b542a.jpeg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/fb49cd172768317.6484d5a6a7467.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/7e3a62172768317.6484d5a6b43aa.jpeg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/274323172768317.6484d5a6b3165.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c81c86172768317.6484d5a6b11ed.jpeg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/ec32c7172768317.6484d5a6b07c3.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/f046dd172768317.6484d5a6b81eb.jpeg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/7c4652172768317.6484d5a6af78e.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/b34428172768317.6484d5a6ababe.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/b0ea01172768317.6484d5a6ae9e5.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/ee521b172768317.6484d5a6ac9c5.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/af1645172768317.6484d5a6a4604.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/d51274172768317.6484d5a6aad8d.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/495288172768317.6484d5a6a850b.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/66c785172768317.6484d5a6b64ae.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e521ff172768317.6484d5a6a0628.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/720279172768317.6484d5a6b2153.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ae7cdf172768317.6484d5a6a2f09.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/6bf80b172768317.6484d5a6b9f8a.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/38c709172768317.6484d5a7862e7.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/8e7d4d172768317.6484d5a785220.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/5ecdbe172768317.6484d5a787c0e.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/3636e9172768317.6484d5a786fdd.jpg',
      ],
      videoEmbeds: [
        'https://www-ccv.adobe.io/v1/player/ccv/FXaoqyLm3_h/embed?api_key=behance1&bgcolor=%23191919',
        'https://www-ccv.adobe.io/v1/player/ccv/5_vBRrgKyjW/embed?api_key=behance1&bgcolor=%23191919',
      ],
    },
    {
      id: 'burency-behance',
      title: {
        en: 'BURENCY — Crypto Brand & 3D Campaigns',
        ar: 'بورينسي (BURENCY) — الهوية والحملات ثلاثية الأبعاد',
      },
      subtitle: {
        en: 'Comprehensive Crypto Brand Visuals, 3D Assets & Digital Campaigns (88 Boards)',
        ar: 'أرشيف بصري متكامل للعلامة التجارية والتصاميم ثلاثية الأبعاد والحملات الرقمية (88 لوحة)',
      },
      discipline: 'Print',
      year: '2023',
      client: { en: 'Burency', ar: 'بورينسي — Burency' },
      clientLogoId: 'burency',
      role: { en: 'Media Manager & Visual Designer', ar: 'مدير إعلامي ومصمم بصري' },
      format: { en: 'Graphic Design · 3D Visualization · FinTech Campaigns', ar: 'تصميم جرافيك · إظهار 3D · حملات تقنية مالية' },
      deliverables: [
        { en: '88-Board Multi-Channel FinTech & Crypto Campaign Suite', ar: '88 لوحة حملات ومحتوى رقمي لقطاع العملات الرقمية' },
        { en: 'Custom 3D Renders in Rhinoceros & Cinema 4D', ar: 'تصييرات ثلاثية الأبعاد مخصصة عبر Rhino و Cinema 4D' },
      ],
      software: ['Adobe Illustrator', 'Adobe Photoshop', 'Rhinoceros', 'Cinema 4D'],
      visualTheme: 'bosphorus-atlas',
      beforeLabel: { en: '3D Blockout', ar: 'نموذج 3D' },
      afterLabel: { en: 'Final', ar: 'النهائي' },
      challenge: {
        en: 'Build massive, high-energy visual communications for Burency’s cryptocurrency ecosystem across global digital platforms.',
        ar: 'بناء منظومة اتصال بصري ضخمة وعالية التأثير لخدمات بورينسي في قطاع العملات الرقمية عبر المنصات العالمية.',
      },
      concept: {
        en: 'Combined futuristic 3D visual elements with crisp editorial layouts and consistent crypto brand language.',
        ar: 'دمج العناصر ثلاثية الأبعاد العصرية مع تخطيطات رقمية واضحة ولغة بصرية متسقة.',
      },
      execution: {
        en: 'Produced an expansive 88-board showcase utilizing Illustrator, Photoshop, Rhinoceros, and Cinema 4D.',
        ar: 'إنتاج معرض ضخم من 88 لوحة باستخدام Illustrator و Photoshop و Rhinoceros و Cinema 4D.',
      },
      outcome: {
        en: 'Scaled Burency’s digital brand presence and stakeholder engagement across international crypto audiences.',
        ar: 'توسيع الحضور الرقمي لبورينسي وزيادة تفاعل الجمهور الدولي في قطاع التقنية المالية.',
      },
      featuredSpan: 'wide',
      behanceUrl: 'https://www.behance.net/gallery/172760019/BURENCY',
      coverImage:
        'https://mir-s3-cdn-cf.behance.net/projects/max_808/b1cab7172760019.Y3JvcCw5NTgsNzUwLDcyMSww.png',
      galleryImages: [
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/43d5a3172760019.6484c53c369b6.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/87f892172760019.6484af38bbba2.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/ec971f172760019.6484af38bcc58.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/d95048172760019.6484af38c1683.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/6bd6fd172760019.6484af38bdc23.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/88306c172760019.6484af38c244e.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/bc6e2d172760019.6484af38b9ceb.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/dc88e1172760019.6484af38c31d9.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/fc3c25172760019.6484af38c0461.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/e080aa172760019.6484af38bec08.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/f343ed172760019.6484af38baace.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/1ab148172760019.6484af3971841.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/f5d910172760019.6484af39761a2.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/e6d7cd172760019.6484af39754f9.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/9dbd94172760019.6484af3970682.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/1cc142172760019.6484af39771fc.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/5c685c172760019.6484af3978d3a.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/d641a2172760019.6484af3977fdf.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/e8934f172760019.6484af3974377.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/f070e9172760019.6484af39727ee.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/637f9c172760019.6484af39735a7.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/147fb7172760019.6484af3a1bc06.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/b68f84172760019.6484af3a20f4c.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/f8c306172760019.6484af3a1a340.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/c95b37172760019.6484af3a19586.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/83e06a172760019.6484af3a1e609.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/b4c4fe172760019.6484af3a20343.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/fc322d172760019.6484af3a1f60e.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/52d06f172760019.6484af3a1b07b.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/d54d2e172760019.6484af3a1c948.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/f16cd3172760019.6484af3a1d8d4.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/4d2f75172760019.6484c53a0fe9a.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/c14325172760019.6484c53a118a4.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/ae1f74172760019.6484c53a0efb0.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/df7b4d172760019.6484c53a125b2.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/a11089172760019.6484c53a10ba0.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/bf71fc172760019.6484c53a0e145.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/92c27e172760019.6484c53a0b59c.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/a5838d172760019.6484c53a0d43b.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/303d3c172760019.6484c53a0a908.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/cfd605172760019.6484c53a0c3f9.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/8a602f172760019.6484c53c34de4.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/eb155d172760019.6484af3ab56a1.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/b2b118172760019.6484af3ab8107.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/41700e172760019.6484af3ab6bed.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/f33adb172760019.6484af3ab8ba2.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/aa3ef8172760019.6484af3ab6157.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/f38030172760019.6484af3ab7686.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/afce35172760019.6484af3ab998f.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/1400/bc1dbb172760019.6484af3ab4828.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/b1fa9f172760019.6484bf07730f3.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/d74634172760019.6484b92cb562f.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/cea45e172760019.6484b92cb486d.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/ef0dc9172760019.6484b92cb3779.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/84673f172760019.6484b92cb616f.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/09cc5c172760019.6484c53a93ee9.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/9aa9c1172760019.6484b95aa5fcc.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/5428f9172760019.6484b95aa6d38.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3f9afa172760019.6484b95aa7832.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/090faf172760019.6484b9c36c580.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/eb32d6172760019.6484b9c36f379.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/8622f6172760019.6484b9c36b721.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/cf5796172760019.6484b9c36dc3d.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/7bac8f172760019.6484b9c370793.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/b35951172760019.6484bd23e1341.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/d2adf1172760019.6484bd23e338a.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/94eb8b172760019.6484bd23e2238.jpg',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/b56097172760019.6484c53c35c98.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/25dd79172760019.6484af3b6e62d.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/9ea892172760019.6484af3b6f4f1.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/ec499b172760019.6484af3b70680.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/6fed48172760019.6484af3b726ef.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/cfa98b172760019.6484af3b734ea.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/a6fa65172760019.6484af3b7178f.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/f7f8b7172760019.6484c53b1977e.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/0b54e7172760019.6484c53b1bf98.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/f6928e172760019.6484c53b1a44c.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/689801172760019.6484c53b18722.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/2394b0172760019.6484c53b1b2ef.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/06d159172760019.6484c53b1cf44.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/9c30d0172760019.6484c53bb244d.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/901460172760019.6484c53bb4b0c.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/f77ddf172760019.6484c53bb35f2.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/b533c1172760019.6484bf06c232a.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/b80556172760019.6484bf06c2fb4.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/86e170172760019.6484bf06c4ba7.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/fcfdce172760019.6484bf06c3f55.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/d04913172760019.6484bf06c1612.png',
      ],
    },
  ],

  digitalApps: [
    {
      id: 'nabd-clinic',
      index: '01',
      title: {
        en: 'NABD — Clinic & Pharmacy Management System',
        ar: 'نبض (NABD) — نظام إدارة العيادات والصيدليات',
      },
      tagline: {
        en: 'Cloud platform for medical clinics & pharmacies: appointment booking, patient records, prescriptions, billing, and realtime notifications.',
        ar: 'نظام سحابي متكامل لإدارة العيادات الطبية والصيدليات: حجز المواعيد، ملفات المرضى، الوصفات، المدفوعات، وإشعارات لحظية متوافق مع الموبايل والكمبيوتر.',
      },
      status: 'LIVE',
      urlDisplay: 'nabd.clinic',
      liveUrl: 'https://nabd.clinic',
      githubUrl: 'https://github.com/malikmehmetoglu-spec',
      previewType: 'live-iframe',
      techStack: ['React', 'TypeScript', 'Supabase Realtime', 'Cloud SaaS', 'Mobile-First UI'],
      highlights: [
        {
          en: 'End-to-end appointment scheduling, electronic patient records, and digital prescriptions',
          ar: 'حجز المواعيد، إدارة ملفات المرضى الإلكترونية، وإصدار الوصفات الطبية بسلاسة',
        },
        {
          en: 'Integrated billing & payment tracking with instant realtime notifications',
          ar: 'إدارة المدفوعات والفواتير مع إشعارات لحظية فورية للأطباء والمرضى',
        },
        {
          en: 'Fully responsive cloud experience engineered for both mobile and desktop workflows',
          ar: 'واجهة سحابية متجاوبة بالكامل متوافقة مع الهواتف والحواسيب للعيادات والصيدليات',
        },
      ],
      architecture: [
        {
          id: 'fe',
          stage: { en: 'Clinic & Rx UI', ar: 'واجهة العيادة' },
          tech: 'React + TypeScript',
          detail: {
            en: 'Responsive Arabic-first interface tailored for doctors, receptionists, and pharmacists.',
            ar: 'واجهة عربية متجاوبة مصممة للأطباء وموظفي الاستقبال والصيادلة.',
          },
        },
        {
          id: 'auth',
          stage: { en: 'Role Access', ar: 'الصلاحيات والأمان' },
          tech: 'Cloud Auth + RBAC',
          detail: {
            en: 'Multi-role access separating clinics, doctors, pharmacies, and patient records.',
            ar: 'نظام صلاحيات متعدد الأدوار لحماية خصوصية ملفات المرضى والعيادات.',
          },
        },
        {
          id: 'db',
          stage: { en: 'Medical DB', ar: 'قاعدة البيانات' },
          tech: 'PostgreSQL Realtime',
          detail: {
            en: 'Live sync for appointments, prescriptions, inventory, and payment ledgers.',
            ar: 'مزامنة لحظية للمواعيد والوصفات الطبية والمدفوعات والإشعارات.',
          },
        },
        {
          id: 'edge',
          stage: { en: 'Cloud Hosting', ar: 'النشر السحابي' },
          tech: 'nabd.clinic Production',
          detail: {
            en: 'Fast, always-on HTTPS cloud deployment accessible across desktop and mobile.',
            ar: 'استضافة سحابية سريعة وآمنة تعمل على مدار الساعة عبر nabd.clinic.',
          },
        },
      ],
    },
    {
      id: 'ruwaad-app',
      index: '02',
      title: {
        en: 'Ruwaad — Training Institutes & LMS Platform',
        ar: 'رُوّاد (Ruwaad) — نظام إدارة المعاهد والتدريبات',
      },
      tagline: {
        en: 'All-in-one Arabic platform for training institutes: courses, auto-graded exams, live challenges, QR-verified certificates, digital attendance, and trainer dashboards.',
        ar: 'نظام متكامل لإدارة المعاهد والتدريبات: كورسات، امتحانات تُصحَّح تلقائياً، تحديات حيّة، شهادات موثّقة بـ QR، حضور رقمي، ولوحة تحكم موحّدة للمدرّبين أونلاين وأوفلاين.',
      },
      status: 'LIVE',
      urlDisplay: 'www.ruwaad.app',
      liveUrl: 'https://www.ruwaad.app',
      githubUrl: 'https://github.com/malikmehmetoglu-spec',
      previewType: 'live-iframe',
      techStack: ['React', 'Next.js', 'Supabase', 'QR Verification', 'Vercel Edge'],
      highlights: [
        {
          en: 'Courses, auto-graded exams, and live interactive challenges for online & offline training',
          ar: 'إدارة الكورسات والامتحانات ذات التصحيح التلقائي والتحديات الحية أونلاين وأوفلاين',
        },
        {
          en: 'QR-verified digital certificates and smart attendance tracking per cohort',
          ar: 'إصدار شهادات رقمية موثّقة برمز QR ونظام حضور رقمي دقيق للمتدربين',
        },
        {
          en: 'Unified institute & trainer control dashboard built for Arabic educational workflows',
          ar: 'لوحة تحكم موحّدة لإدارة المعهد والمدربين بتجربة عربية متكاملة',
        },
      ],
      architecture: [
        {
          id: 'fe',
          stage: { en: 'LMS Frontend', ar: 'واجهة المنصة' },
          tech: 'Next.js + RTL UI',
          detail: {
            en: 'Fast Arabic-first learning portal for students, trainers, and institute admins.',
            ar: 'بوابة تعليمية عربية سريعة للمتدربين والمدربين وإدارة المعاهد.',
          },
        },
        {
          id: 'exams',
          stage: { en: 'Assessment Engine', ar: 'محرك الاختبارات' },
          tech: 'Auto-Grading + Live',
          detail: {
            en: 'Instant exam grading, live challenges, and progress analytics.',
            ar: 'تصحيح تلقائي فوري للامتحانات وتحديات تفاعلية حية وتحليلات أداء.',
          },
        },
        {
          id: 'certs',
          stage: { en: 'QR Credentials', ar: 'شهادات QR' },
          tech: 'Verified QR + Attendance',
          detail: {
            en: 'Tamper-evident QR certificate verification and digital attendance logs.',
            ar: 'توثيق الشهادات برمز QR قابل للتحقق وسجلات حضور رقمية.',
          },
        },
        {
          id: 'edge',
          stage: { en: 'Cloud Hosting', ar: 'الاستضافة السحابية' },
          tech: 'Vercel Production',
          detail: {
            en: 'High-availability deployment on www.ruwaad.app across mobile and desktop.',
            ar: 'نشر سحابي مستقر وسريع عبر www.ruwaad.app على الهاتف والكمبيوتر.',
          },
        },
      ],
    },
    {
      id: 'childguardians-ngo',
      index: '03',
      title: {
        en: 'Child Guardians — Humanitarian NGO Portal',
        ar: 'حُرّاس الطفولة — الموقع الرسمي للمنظمة',
      },
      tagline: {
        en: 'Official humanitarian web platform advocating for children’s rights, protection programs, impact reporting, and donor engagement.',
        ar: 'البوابة الرسمية لمنظمة حُرّاس الطفولة لعرض برامج حماية الطفل، تقارير الأثر الإنساني، حملات المناصرة، والتواصل مع الشركاء.',
      },
      status: 'LIVE',
      urlDisplay: 'childguardians.ngo',
      liveUrl: 'https://childguardians.ngo',
      githubUrl: 'https://github.com/malikmehmetoglu-spec',
      previewType: 'live-iframe',
      techStack: ['Web Platform', 'Responsive UI', 'NGO Advocacy', 'Bilingual Content'],
      highlights: [
        {
          en: 'Clear humanitarian storytelling showcasing child protection programs & field impact',
          ar: 'عرض بصري إنساني واضح لبرامج حماية الطفولة والأثر الميداني للمنظمة',
        },
        {
          en: 'Structured donor, partner, and community outreach pathways',
          ar: 'مسارات منظمة للتواصل مع المانحين والشركاء والجمهور الدولي',
        },
        {
          en: 'Optimized responsive performance across desktop and mobile devices',
          ar: 'أداء متجاوب وسريع عبر جميع شاشات الحاسوب والهواتف الذكية',
        },
      ],
      architecture: [
        {
          id: 'fe',
          stage: { en: 'NGO Frontend', ar: 'الواجهة الرئيسية' },
          tech: 'Responsive Web UI',
          detail: {
            en: 'Clean visual hierarchy built for humanitarian credibility and readability.',
            ar: 'تسلسل بصري واضح مصمم لتعزيز الثقة وسهولة تصفح البرامج الإنسانية.',
          },
        },
        {
          id: 'content',
          stage: { en: 'Programs & Media', ar: 'البرامج والإعلام' },
          tech: 'Dynamic Publishing',
          detail: {
            en: 'Organized sections for field campaigns, reports, and advocacy updates.',
            ar: 'أقسام منظمة للحملات الميدانية والتقارير الدورية وأخبار المناصرة.',
          },
        },
        {
          id: 'trust',
          stage: { en: 'Partner Access', ar: 'بوابة الشركاء' },
          tech: 'HTTPS + SEO',
          detail: {
            en: 'Search-indexed NGO presence supporting global humanitarian visibility.',
            ar: 'حضور رقمي موثّق ومهيأ لمحركات البحث لدعم الشراكات الدولية.',
          },
        },
        {
          id: 'edge',
          stage: { en: 'Production Host', ar: 'الاستضافة' },
          tech: 'childguardians.ngo',
          detail: {
            en: 'Always-on live deployment serving global visitors and stakeholders.',
            ar: 'استضافة مستقرة تعمل على مدار الساعة لخدمة الزوار والشركاء.',
          },
        },
      ],
    },
    {
      id: 'sys-childguardians',
      index: '04',
      title: {
        en: 'Child Guardians — Encrypted Case & Safeguarding System',
        ar: 'حُرّاس الطفولة — المنصة الموحّدة لإدارة الحالات والصون',
      },
      tagline: {
        en: 'Enterprise unified case management and encrypted safeguarding platform engineered for child protection teams.',
        ar: 'النظام المؤسسي الموحّد لإدارة حالات حماية الطفولة ووحدة الصون المشفّرة — مصمم لفرق العمل الإنساني بأعلى معايير الأمان.',
      },
      status: 'LIVE',
      urlDisplay: 'sys.childguardians.ngo',
      liveUrl: 'https://sys.childguardians.ngo',
      githubUrl: 'https://github.com/malikmehmetoglu-spec',
      previewType: 'protected-portal',
      techStack: ['Encrypted SaaS', 'Case Management', 'Safeguarding', 'X-Frame Security'],
      highlights: [
        {
          en: 'Unified institutional case management for child protection & encrypted safeguarding unit',
          ar: 'إدارة موحّدة لحالات حماية الطفولة ووحدة الصون المشفّرة للمؤسسة',
        },
        {
          en: 'Hardened browser security headers (X-Frame-Options: DENY) preventing clickjacking',
          ar: 'حماية أمنية مشددة على مستوى المتصفح لمنع التضمين غير المصرح وحماية البيانات الحساسة',
        },
        {
          en: 'Role-based workflows built for field officers, supervisors, and safeguarding leads',
          ar: 'مسارات عمل مقسّمة حسب الصلاحيات للفرق الميدانية والمشرفين ومسؤولي الصون',
        },
      ],
      architecture: [
        {
          id: 'fe',
          stage: { en: 'Secure Portal', ar: 'بوابة مشفرة' },
          tech: 'Protected Web App',
          detail: {
            en: 'Authenticated institutional portal with strict anti-framing security policies.',
            ar: 'بوابة مؤسسية محمية بسياسات أمان صارمة لحماية بيانات المستفيدين.',
          },
        },
        {
          id: 'auth',
          stage: { en: 'Safeguarding RBAC', ar: 'صلاحيات الصون' },
          tech: 'Encrypted Access',
          detail: {
            en: 'Granular role isolation for sensitive child protection case records.',
            ar: 'عزل دقيق للصلاحيات والوصول لملفات الحالات الحساسة.',
          },
        },
        {
          id: 'db',
          stage: { en: 'Case Engine', ar: 'محرك الحالات' },
          tech: 'Structured Case DB',
          detail: {
            en: 'End-to-end intake, referral, follow-up, and safeguarding audit logs.',
            ar: 'تسجيل الحالات والإحالات والمتابعة وسجلات التدقيق الموثّقة.',
          },
        },
        {
          id: 'edge',
          stage: { en: 'Production', ar: 'النشر الآمن' },
          tech: 'sys.childguardians.ngo',
          detail: {
            en: 'Dedicated subdomain with enforced TLS and X-Frame-Options: DENY.',
            ar: 'نطاق فرعي مخصص مع تشفير TLS وحماية كاملة ضد التضمين.',
          },
        },
      ],
    },
    {
      id: 'va-healthservices',
      index: '05',
      title: {
        en: 'Virginia HealthCare Services',
        ar: 'فيرجينيا للرعاية الصحية — Virginia HealthCare',
      },
      tagline: {
        en: 'Home health care web platform in Northern Virginia showcasing skilled nursing, therapy, aide services, and specialty care programs.',
        ar: 'منصة خدمات الرعاية الصحية المنزلية في شمال فيرجينيا: التمريض المختص، العلاج الطبيعي، خدمات المساعدة الطبية، وبرامج الرعاية التخصصية.',
      },
      status: 'LIVE',
      urlDisplay: 'va-healthservices.com',
      liveUrl: 'https://va-healthservices.com/',
      githubUrl: 'https://github.com/malikmehmetoglu-spec',
      previewType: 'live-iframe',
      techStack: ['Healthcare Web', 'Responsive UI', 'UX Architecture', 'SEO Optimized'],
      highlights: [
        {
          en: 'Clear, accessible service directory for skilled nursing, therapy, and home aide care',
          ar: 'دليل خدمات واضح وسهل الوصول للتمريض المختص والعلاج والرعاية المنزلية',
        },
        {
          en: 'Trust-centered healthcare branding tailored for patients and families in Northern Virginia',
          ar: 'هوية رقمية طبية تبعث على الثقة مصممة للمرضى والعائلات في شمال فيرجينيا',
        },
        {
          en: 'Streamlined patient inquiry and care-program navigation across all devices',
          ar: 'تنقل سلس بين برامج الرعاية واستفسارات المرضى عبر الهاتف والكمبيوتر',
        },
      ],
      architecture: [
        {
          id: 'fe',
          stage: { en: 'Healthcare UI', ar: 'واجهة الرعاية' },
          tech: 'Accessible Web UI',
          detail: {
            en: 'High-contrast, calm typography and layout built for patients and caregivers.',
            ar: 'تصميم هادئ وعالي الوضوح مريح للمرضى ومقدمي الرعاية.',
          },
        },
        {
          id: 'services',
          stage: { en: 'Care Programs', ar: 'برامج الرعاية' },
          tech: 'Structured Content',
          detail: {
            en: 'Dedicated service architecture for nursing, therapy, and specialty programs.',
            ar: 'هيكلة واضحة لبرامج التمريض والعلاج والرعاية التخصصية.',
          },
        },
        {
          id: 'seo',
          stage: { en: 'Local Discovery', ar: 'الظهور المحلي' },
          tech: 'Healthcare SEO',
          detail: {
            en: 'Optimized metadata and structure for Northern Virginia home health search.',
            ar: 'تهيئة دقيقة لمحركات البحث للوصول للمرضى في شمال فيرجينيا.',
          },
        },
        {
          id: 'edge',
          stage: { en: 'Live Hosting', ar: 'الاستضافة الحية' },
          tech: 'va-healthservices.com',
          detail: {
            en: 'Reliable HTTPS production hosting with fast page loads.',
            ar: 'استضافة موثوقة وسريعة عبر va-healthservices.com.',
          },
        },
      ],
    },
    {
      id: 'fatema-beauty',
      index: '06',
      title: {
        en: 'Fatema Beauty — Skin Care Center',
        ar: 'فاطمة بيوتي (Fatema Beauty) — مركز العناية بالبشرة',
      },
      tagline: {
        en: 'Editorial beauty & skin care center web experience featuring treatments, brand elegance, and seamless client booking journeys.',
        ar: 'منصة رقمية فاخرة لمركز فاطمة بيوتي للعناية بالبشرة تعرض الجلسات والعلاجات بأسلوب بصري أنيق وتجربة حجز سلسة.',
      },
      status: 'LIVE',
      urlDisplay: 'www.fatema.beauty',
      liveUrl: 'https://www.fatema.beauty',
      githubUrl: 'https://github.com/malikmehmetoglu-spec',
      previewType: 'live-iframe',
      techStack: ['Brand Web Design', 'React', 'Mobile-First UX', 'Vercel'],
      highlights: [
        {
          en: 'Refined luxury aesthetic uniting editorial typography with skincare photography',
          ar: 'هوية رقمية فاخرة تجمع بين الأناقة التحريرية وعرض خدمات العناية بالبشرة',
        },
        {
          en: 'Mobile-first experience designed for effortless treatment browsing & booking',
          ar: 'تجربة مخصصة للهواتف لتصفح الجلسات التجميلية وحجز المواعيد بسهولة',
        },
        {
          en: 'Fast cloud deployment with crisp responsive layouts on every screen',
          ar: 'أداء سريع وتصميم متجاوب فائق الدقة على جميع الأجهزة',
        },
      ],
      architecture: [
        {
          id: 'fe',
          stage: { en: 'Luxury UI', ar: 'واجهة فاخرة' },
          tech: 'Modern Web + Motion',
          detail: {
            en: 'Polished skincare center presentation with smooth transitions and clean cards.',
            ar: 'عرض راقٍ لخدمات المركز مع انتقالات ناعمة وبطاقات منظمة.',
          },
        },
        {
          id: 'brand',
          stage: { en: 'Visual Identity', ar: 'الهوية البصرية' },
          tech: 'Art Direction',
          detail: {
            en: 'Cohesive digital translation of the Fatema Beauty brand identity.',
            ar: 'ترجمة رقمية متناسقة لهوية فاطمة بيوتي البصرية.',
          },
        },
        {
          id: 'ux',
          stage: { en: 'Client Flow', ar: 'رحلة العميلة' },
          tech: 'Mobile-First Booking',
          detail: {
            en: 'Direct paths from treatment discovery to center contact and booking.',
            ar: 'مسارات مباشرة من استكشاف الخدمات حتى التواصل والحجز.',
          },
        },
        {
          id: 'edge',
          stage: { en: 'Edge Hosting', ar: 'الاستضافة' },
          tech: 'www.fatema.beauty',
          detail: {
            en: 'Global CDN delivery ensuring instant loading for media-rich beauty pages.',
            ar: 'توزيع سريع عبر CDN لضمان تحميل فوري للصور والصفحات.',
          },
        },
      ],
    },
    {
      id: 'shaghalat-banat',
      index: '07',
      title: {
        en: 'Shaghalat Banat — Women’s Fashion E-Commerce',
        ar: 'شغلات بنات — متجر إلكتروني للأزياء والعطور',
      },
      tagline: {
        en: 'Complete Arabic women’s e-commerce storefront for abayas, perfumes, lingerie, pajamas, and accessories.',
        ar: 'متجر إلكتروني عربي متكامل يجمع كل ما تحبه البنات في مكان واحد: لانجري، عبايات، عطور، بيجامات، وإكسسوارات بتجربة تسوق عصرية.',
      },
      status: 'LIVE',
      urlDisplay: 'www.shaghalat-banat.com',
      liveUrl: 'https://www.shaghalat-banat.com',
      githubUrl: 'https://github.com/malikmehmetoglu-spec',
      previewType: 'live-iframe',
      techStack: ['E-Commerce', 'Arabic RTL Store', 'Product Catalog', 'Vercel'],
      highlights: [
        {
          en: 'Multi-category fashion & lifestyle catalog (abayas, perfumes, pajamas, accessories)',
          ar: 'كتالوج متعدد الفئات للأزياء والعبايات والعطور والبيجامات والإكسسوارات',
        },
        {
          en: 'Native Arabic RTL shopping experience built for fast mobile browsing and checkout',
          ar: 'تجربة تسوق عربية RTL سلسة وسريعة مصممة خصيصاً للهواتف الذكية',
        },
        {
          en: 'Clean visual merchandising showcasing product collections with high conversion clarity',
          ar: 'عرض بصري جذاب للمنتجات والتصنيفات يسهّل التصفح والشراء',
        },
      ],
      architecture: [
        {
          id: 'fe',
          stage: { en: 'Storefront UI', ar: 'واجهة المتجر' },
          tech: 'RTL E-Commerce UI',
          detail: {
            en: 'Responsive Arabic storefront with intuitive category browsing and product cards.',
            ar: 'واجهة متجر عربية متجاوبة لتصفح التصنيفات والمنتجات بسهولة.',
          },
        },
        {
          id: 'catalog',
          stage: { en: 'Catalog System', ar: 'إدارة المنتجات' },
          tech: 'Dynamic Inventory',
          detail: {
            en: 'Structured collections across fashion, fragrances, and accessories.',
            ar: 'تنظيم مرن للمجموعات والتصنيفات والمنتجات.',
          },
        },
        {
          id: 'cart',
          stage: { en: 'Shopping Flow', ar: 'تجربة الشراء' },
          tech: 'Fast Checkout UX',
          detail: {
            en: 'Mobile-friendly cart and ordering journey with minimal friction.',
            ar: 'سلة تسوق ومسار طلب مبسط ومريح لمستخدمي الهاتف.',
          },
        },
        {
          id: 'edge',
          stage: { en: 'Cloud Store', ar: 'النشر السحابي' },
          tech: 'www.shaghalat-banat.com',
          detail: {
            en: 'Fast production hosting with global edge caching.',
            ar: 'استضافة سحابية سريعة ومستقرة على مدار الساعة.',
          },
        },
      ],
    },
    {
      id: 'sr-memory',
      index: '08',
      title: {
        en: 'Syrian Revolution Memory — Digital Archive',
        ar: 'ذاكرة الثورة السورية — منصة الأرشفة والتوثيق',
      },
      tagline: {
        en: 'Comprehensive digital historical archive and documentation platform preserving timelines, testimonies, and visual records.',
        ar: 'منصة رقمية شاملة للأرشفة والتوثيق التاريخي تحفظ المحطات الزمنية والشهادات والوثائق والذاكرة البصرية بأسلوب تفاعلي منظم.',
      },
      status: 'LIVE',
      urlDisplay: 'sr-memory.net/ar',
      liveUrl: 'https://sr-memory.net/ar',
      githubUrl: 'https://github.com/malikmehmetoglu-spec',
      previewType: 'live-iframe',
      techStack: ['Digital Archive', 'Multilingual Web', 'Searchable Records', 'Editorial UX'],
      highlights: [
        {
          en: 'Structured historical archive organizing events, records, and multimedia documentation',
          ar: 'أرشيف تاريخي منظم يوثّق الأحداث والشهادات والمواد البصرية والوسائط المتعددة',
        },
        {
          en: 'Editorial reading experience built for clarity, preservation, and research accessibility',
          ar: 'تجربة قراءة وبحث تحريرية مصممة للوضوح وسهولة الوصول للباحثين والجمهور',
        },
        {
          en: 'Responsive multilingual architecture supporting Arabic RTL navigation across devices',
          ar: 'بنية متعددة اللغات متجاوبة بالكامل تدعم التصفح العربي RTL على جميع الأجهزة',
        },
      ],
      architecture: [
        {
          id: 'fe',
          stage: { en: 'Archival UI', ar: 'واجهة الأرشيف' },
          tech: 'Multilingual RTL Web',
          detail: {
            en: 'Editorial archival presentation with clear navigation across historical records.',
            ar: 'عرض تحريري رصين يسهل استكشاف السجلات والمحطات التاريخية.',
          },
        },
        {
          id: 'index',
          stage: { en: 'Search & Taxonomy', ar: 'الفهرسة والبحث' },
          tech: 'Structured Archive DB',
          detail: {
            en: 'Categorized timelines, entries, and cross-referenced documentation.',
            ar: 'تصنيف زمني وموضوعي منظم للمواد والوثائق التاريخية.',
          },
        },
        {
          id: 'media',
          stage: { en: 'Visual Preservation', ar: 'حفظ الوسائط' },
          tech: 'Optimized Media CDN',
          detail: {
            en: 'Fast delivery of archival imagery and editorial articles.',
            ar: 'توزيع سريع للصور الأرشيفية والمقالات التوثيقية.',
          },
        },
        {
          id: 'edge',
          stage: { en: 'Live Platform', ar: 'المنصة الحية' },
          tech: 'sr-memory.net/ar',
          detail: {
            en: 'Reliable HTTPS hosting accessible worldwide on desktop and mobile.',
            ar: 'استضافة موثوقة ومتاحة عالمياً عبر الحاسوب والهاتف.',
          },
        },
      ],
    },
  ],

  experiences: [
    {
      id: 'exp-white-helmets',
      role: {
        en: 'Visual Presentation and Information Processing Senior Officer',
        ar: 'أخصائي أول للعروض البصرية ومعالجة المعلومات',
      },
      organization: {
        en: 'The White Helmets',
        ar: 'الخوذ البيضاء — The White Helmets',
      },
      clientLogoId: 'white-helmets',
      employmentType: { en: 'Media Experience · Full-Time', ar: 'خبرة إعلامية · دوام كامل' },
      category: 'creative',
      period: 'Oct 2024 — Till now',
      location: { en: 'Humanitarian Operations', ar: 'العمل الإنساني' },
      summary: {
        en: 'Designing and managing visual content and data for The White Helmets, creating clear and impactful presentations that highlight the organization’s humanitarian efforts.',
        ar: 'تصميم وإدارة المحتوى البصري والبيانات لمنظمة الخوذ البيضاء، مع التركيز على إعداد عروض تقديمية واضحة ومؤثرة تسلط الضوء على الجهود الإنسانية.',
      },
      achievements: [
        { en: 'Data analysis & visual strategy alignment across humanitarian reports', ar: 'تحليل البيانات ومواءمة الاستراتيجية البصرية في التقارير الإنسانية' },
        { en: 'Ensuring information accuracy for effective stakeholder communication', ar: 'ضمان دقة المعلومات للتواصل الفعال مع الشركاء وأصحاب المصلحة' },
      ],
      tools: ['Power BI', 'Excel', 'Illustrator', 'InDesign', 'Photoshop'],
      story: {
        en: 'Combines expertise in graphic design and data handling to support the organization’s mission in promoting transparent and accountable humanitarian aid.',
        ar: 'الجمع بين الخبرة في التصميم الجرافيكي ومعالجة البيانات لدعم رسالة المنظمة في تعزيز الشفافية والمساءلة في العمل الإنساني.',
      },
    },
    {
      id: 'exp-rahal',
      role: {
        en: 'Art Director',
        ar: 'مدير فني (Art Director)',
      },
      organization: {
        en: 'Rahal Group Capital',
        ar: 'مجموعة رحال كابيتال — Rahal Group Capital',
      },
      clientLogoId: 'rahal-group',
      employmentType: { en: 'Media Experience · Leadership', ar: 'خبرة إعلامية · قيادة فنية' },
      category: 'creative',
      period: 'Sep 2022 — Sep 2024',
      location: { en: 'Corporate & Investment', ar: 'قطاع الشركات والاستثمار' },
      summary: {
        en: 'Oversaw the visual and artistic direction of the company’s projects, guiding a team of designers in producing compelling designs across various media.',
        ar: 'الإشراف على التوجيه البصري والفني لمشاريع الشركة، وقيادة فريق من المصممين لإنتاج تصاميم جذابة ومتناسقة عبر مختلف الوسائط.',
      },
      achievements: [
        { en: 'Conceptualized and implemented unified design strategies & brand consistency', ar: 'وضع وتنفيذ استراتيجيات التصميم وضمان اتساق الهوية البصرية' },
        { en: 'Collaborated cross-departmentally to drive visual presentation of all project outputs', ar: 'التعاون مع الأقسام المختلفة لتعزيز المخرجات البصرية والتسويقية' },
      ],
      tools: ['Illustrator', 'Photoshop', 'InDesign', 'AfterEffects', 'Blender 3D'],
      story: {
        en: 'Played a critical role in enhancing the company’s image, engaging audiences, and driving the visual presentation of all project outputs.',
        ar: 'دور محوري في تعزيز صورة الشركة وجذب الجمهور ورفع جودة العرض البصري لجميع مخرجات المشاريع.',
      },
    },
    {
      id: 'exp-acu',
      role: {
        en: 'Senior Media Officer',
        ar: 'مسؤول إعلامي أول',
      },
      organization: {
        en: 'Assistance Coordination Unit (ACU)',
        ar: 'وحدة تنسيق الدعم — ACU',
      },
      clientLogoId: 'acu',
      employmentType: { en: 'Media Experience · NGO', ar: 'خبرة إعلامية · منظمة غير حكومية' },
      category: 'publishing',
      period: 'Mar 2020 — Sep 2022',
      location: { en: 'Humanitarian & Advocacy', ar: 'العمل الإنساني والمناصرة' },
      summary: {
        en: 'Led media and communications efforts to promote the NGO’s initiatives and achievements, crafting media strategies and overseeing multi-platform content production.',
        ar: 'قيادة الجهود الإعلامية والاتصالية للترويج لمبادرات وإنجازات المنظمة، وصياغة الاستراتيجيات الإعلامية وإدارة العلاقات العامة.',
      },
      achievements: [
        { en: 'Awarded Best Trainer Award at ACU in 2020', ar: 'حاصل على جائزة أفضل مدرب في وحدة تنسيق الدعم عام 2020' },
        { en: 'Managed PR, storytelling, and content liaison for a global audience', ar: 'إدارة العلاقات العامة وسرد القصص والتواصل الإعلامي لجمهور عالمي' },
      ],
      tools: ['Illustrator', 'InDesign', 'Premiere', 'Photoshop', 'Tableau'],
      story: {
        en: 'Collaborated closely with multiple departments to ensure cohesive messaging and enhance the organization’s visibility and advocacy efforts.',
        ar: 'التعاون الوثيق مع مختلف الأقسام لضمان رسائل متماسكة وتعزيز حضور المنظمة وجهود المناصرة.',
      },
    },
    {
      id: 'exp-burency',
      role: {
        en: 'Media Manager',
        ar: 'مدير إعلامي',
      },
      organization: {
        en: 'Burency',
        ar: 'بورينسي — Burency',
      },
      clientLogoId: 'burency',
      employmentType: { en: 'Media Experience · FinTech / Crypto', ar: 'خبرة إعلامية · تقنية مالية' },
      category: 'web-tech',
      period: 'Mar 2019 — Sep 2022',
      location: { en: 'Digital Platforms', ar: 'المنصات الرقمية' },
      summary: {
        en: 'Crafted and executed media strategies to promote cryptocurrency offerings, managing public relations, digital content creation, and brand visibility.',
        ar: 'صياغة وتنفيذ الاستراتيجيات الإعلامية للترويج لخدمات العملات الرقمية، وإدارة العلاقات العامة وإنشاء المحتوى الرقمي.',
      },
      achievements: [
        { en: 'Scaled brand visibility and stakeholder engagement across digital channels', ar: 'تعزيز الظهور الرقمي والتفاعل مع أصحاب المصلحة عبر المنصات' },
        { en: 'Aligned media trends and crypto communications with marketing goals', ar: 'مواءمة اتجاهات الإعلام الرقمي مع الأهداف التسويقية للشركة' },
      ],
      tools: ['Photoshop', 'Illustrator', 'AfterEffects', 'Google AdWords'],
      story: {
        en: 'Expertise in media trends and cryptocurrency was essential for effectively engaging stakeholders and supporting the company’s marketing goals.',
        ar: 'الجمع بين فهم اتجاهات الإعلام وتقنيات العملات الرقمية لدعم أهداف التسويق والتواصل المؤسسي.',
      },
    },
    {
      id: 'exp-child-guardians',
      role: {
        en: 'Art Director',
        ar: 'مدير فني',
      },
      organization: {
        en: 'Child Guardians (NGO)',
        ar: 'حماة الطفولة — Child Guardians (NGO)',
      },
      clientLogoId: 'child-guardians',
      employmentType: { en: 'Media Experience · NGO', ar: 'خبرة إعلامية · منظمة غير حكومية' },
      category: 'creative',
      period: 'Jan 2019 — Jan 2020',
      location: { en: 'Child Rights & Advocacy', ar: 'حقوق الطفل والمناصرة' },
      summary: {
        en: 'Led creative development and execution of visual communications supporting the organization’s mission to protect and advocate for children’s rights.',
        ar: 'قيادة التطوير الإبداعي وتنفيذ الاتصالات البصرية الداعمة لرسالة المنظمة في حماية حقوق الطفل والمناصرة لها.',
      },
      achievements: [
        { en: 'Guided creative team in designing impactful marketing & educational content', ar: 'توجيه الفريق الإبداعي في تصميم المواد التسويقية والتوعوية المؤثرة' },
        { en: 'Ensured sensitive, powerful visual storytelling aligned with NGO values', ar: 'ضمان معالجة بصرية حساسة ومؤثرة تتماشى مع قيم المنظمة' },
      ],
      tools: ['Illustrator', 'Photoshop', 'InDesign', 'Premiere'],
      story: {
        en: 'Collaborated with various departments to strategize and execute cohesive and purpose-driven artistic and graphical content.',
        ar: 'التنسيق مع الأقسام المختلفة لتخطيط وتنفيذ محتوى فني وجرافيكي هادف ومتماسك.',
      },
    },
    {
      id: 'exp-nedaa-post',
      role: {
        en: 'Graphic Designer',
        ar: 'مصمم جرافيك',
      },
      organization: {
        en: 'Nedaa Post',
        ar: 'نداء بوست — Nedaa Post',
      },
      clientLogoId: 'nedaa-post',
      employmentType: { en: 'Media Experience · Journalism', ar: 'خبرة إعلامية · صحافة وإعلام' },
      category: 'publishing',
      period: 'Jan 2018 — Mar 2019',
      location: { en: 'News & Digital Media', ar: 'الأخبار والإعلام الرقمي' },
      summary: {
        en: 'Created visual content that enhanced news stories and digital campaigns, designing infographics, social media graphics, and editorial illustrations.',
        ar: 'إنتاج محتوى بصري يدعم القصص الإخبارية والحملات الرقمية عبر تصميم الإنفوجرافيك ورسوم التواصل الاجتماعي والرسوم التحريرية.',
      },
      achievements: [
        { en: 'Aligned visual journalism with strict editorial standards', ar: 'تطوير محتوى بصري متوافق مع المعايير الصحفية الدقيقة' },
        { en: 'Collaborated with journalists & editors to visualize complex information', ar: 'التعاون مع الصحفيين والمحررين لتبسيط المعلومات المعقدة بصرياً' },
      ],
      tools: ['Illustrator', 'Photoshop', 'InDesign'],
      story: {
        en: 'Ensured consistent branding across all media outputs while engaging a wide digital readership.',
        ar: 'ضمان اتساق الهوية البصرية عبر جميع المخرجات الإعلامية وجذب جمهور واسع من القراء.',
      },
    },
    {
      id: 'exp-mandat',
      role: {
        en: 'Media Coordinator',
        ar: 'منسق إعلامي',
      },
      organization: {
        en: 'Mandat International',
        ar: 'ماندا الدولية — Mandat International',
      },
      clientLogoId: 'mandat',
      employmentType: { en: 'Media Experience · International NGO', ar: 'خبرة إعلامية · منظمة دولية' },
      category: 'publishing',
      period: 'Mar 2015 — Dec 2017',
      location: { en: 'Global Outreach', ar: 'التواصل العالمي' },
      summary: {
        en: 'Managed the NGO’s media strategies and public relations efforts, coordinating content creation, media outreach, and social media across global platforms.',
        ar: 'إدارة الاستراتيجيات الإعلامية وجهود العلاقات العامة للمنظمة، وتنسيق إنتاج المحتوى وإدارة منصات التواصل العالمية.',
      },
      achievements: [
        { en: 'Enhanced international visibility and engagement across global platforms', ar: 'تعزيز الحضور الدولي والتفاعل عبر المنصات العالمية' },
        { en: 'Aligned all communications with organizational mission and outreach goals', ar: 'مواءمة جميع المخرجات الإعلامية مع رسالة المنظمة وأهدافها' },
      ],
      tools: ['Photoshop', 'Illustrator', 'InDesign', 'Premiere'],
      story: {
        en: 'Supported organizational initiatives by effectively disseminating information and raising awareness about projects to a diverse audience.',
        ar: 'دعم مبادرات المنظمة عبر نشر المعلومات بفعالية ورفع الوعي حول المشاريع لدى جمهور متنوع.',
      },
    },
    {
      id: 'exp-syria-inside',
      role: {
        en: 'Data Visualizer',
        ar: 'مصمم تصوير بيانات (Data Visualizer)',
      },
      organization: {
        en: 'Syria Inside',
        ar: 'سوريا من الداخل — Syria Inside',
      },
      employmentType: { en: 'Media Experience · Analytics', ar: 'خبرة إعلامية · تحليل بيانات' },
      category: 'web-tech',
      period: 'Jan 2014 — Feb 2015',
      location: { en: 'Reporting & Research', ar: 'التقارير والأبحاث' },
      summary: {
        en: 'Transformed complex datasets into clear, impactful visual representations—intuitive charts, maps, and infographics—to support analytical reporting.',
        ar: 'تحويل مجموعات البيانات المعقدة إلى رسوم بيانية وخرائط وإنفوجرافيك واضح ومؤثر لدعم احتياجات التقارير والتحليل.',
      },
      achievements: [
        { en: 'Built accurate, accessible data narratives for diverse audiences', ar: 'بناء سرد بصري دقيق وميسر للبيانات لمختلف شرائح الجمهور' },
        { en: 'Applied advanced data visualization tools to highlight key trends', ar: 'توظيف أدوات تصوير البيانات لإبراز المؤشرات والاتجاهات' },
      ],
      tools: ['Illustrator', 'Excel', 'Tableau'],
      story: {
        en: 'Required a strong understanding of data interpretation and graphic design to ensure information was both accurate and visually compelling.',
        ar: 'تطلب الدور فهماً عميقاً لتفسير البيانات والتصميم الجرافيكي لضمان الدقة والجاذبية البصرية معاً.',
      },
    },
    {
      id: 'exp-geo-expertise',
      role: {
        en: 'Graphic Designer',
        ar: 'مصمم جرافيك',
      },
      organization: {
        en: 'Geo Expertise',
        ar: 'جيو إكسبرتيز — Geo Expertise',
      },
      clientLogoId: 'geo-expertise',
      employmentType: { en: 'Media Experience · GIS & Environment', ar: 'خبرة إعلامية · خرائط وبيئة' },
      category: 'creative',
      period: 'June 2013 — Jan 2014',
      location: { en: 'Geographical & Environmental', ar: 'الدراسات الجغرافية والبيئية' },
      summary: {
        en: 'Specialized in creating geographical and environmental visual content—maps, data visualizations, and informational brochures—conveying complex research.',
        ar: 'تخصصت في إنتاج المحتوى البصري الجغرافي والبيئي، بما في ذلك تصميم الخرائط وتصوير البيانات والكتيبات التعريفية.',
      },
      achievements: [
        { en: 'Collaborated with environmental scientists & project managers on visual accuracy', ar: 'التعاون مع العلماء ومديري المشاريع لضمان الدقة العلمية والبصرية' },
        { en: 'Enhanced environmental advocacy and educational outreach materials', ar: 'تعزيز أثر المواد التوعوية والبيئية من خلال التصميم' },
      ],
      tools: ['Illustrator', 'Photoshop', 'InDesign'],
      story: {
        en: 'Produced visuals that were both scientifically accurate and visually compelling, launching a decade-long career in visual communication.',
        ar: 'إنتاج مخرجات تجمع بين الدقة العلمية والجاذبية البصرية، مما شكل انطلاقة مسيرة مهنية تمتد لأكثر من عقد.',
      },
    },
    {
      id: 'exp-israr',
      role: {
        en: '3D Modeling Trainer',
        ar: 'مدرب نمذجة ثلاثية الأبعاد',
      },
      organization: {
        en: 'ISRAR Project',
        ar: 'مشروع إصرار — ISRAR Project',
      },
      employmentType: { en: 'Training Experience · Instructor', ar: 'خبرة تدريبية · مدرب' },
      category: 'creative',
      period: 'Mar 2019 — Sep 2019',
      location: { en: '3D Design Education', ar: 'التعليم والتدريب ثلاثي الأبعاد' },
      summary: {
        en: 'Developed and led training sessions in 3D modeling, focusing on software skills, practical design applications, comprehensive curricula, and mentorship.',
        ar: 'تطوير وتقديم دورات تدريبية في النمذجة ثلاثية الأبعاد مع التركيز على المهارات البرمجية والتطبيق العملي وإعداد المناهج.',
      },
      achievements: [
        { en: 'Created comprehensive 3D modeling curricula & practical workshops', ar: 'تصميم مناهج شاملة وورش عمل تطبيقية للنمذجة ثلاثية الأبعاد' },
        { en: 'Adapted teaching methods to diverse participant skill levels', ar: 'تكييف أساليب التدريب لتناسب مستويات المتدربين المتنوعة' },
      ],
      tools: ['Blender 3D', 'Rhinoceros7', 'AutoCad'],
      story: {
        en: 'Mentored aspiring designers in translating spatial concepts into functional 3D models.',
        ar: 'توجيه المصممين الناشئين نحو تحويل الأفكار الفراغية إلى نماذج ثلاثية الأبعاد متقنة.',
      },
    },
    {
      id: 'exp-irc',
      role: {
        en: 'Graphic Design Instructor',
        ar: 'مدرب تصميم جرافيك',
      },
      organization: {
        en: 'International Rescue Committee (IRC)',
        ar: 'لجنة الإنقاذ الدولية — IRC',
      },
      employmentType: { en: 'Training Experience · Instructor', ar: 'خبرة تدريبية · مدرب' },
      category: 'publishing',
      period: 'Jun 2014 — Jan 2016',
      location: { en: 'Vocational Training', ar: 'التدريب المهني' },
      summary: {
        en: 'Taught graphic design theory, software skills, typography, layout, and digital imaging through hands-on training and structured student evaluation.',
        ar: 'تدريس التصميم الجرافيكي ونظرياته وتطبيقاته العملية من التايبوغرافي والتخطيط إلى المعالجة الرقمية مع تقييم أعمال الطلاب.',
      },
      achievements: [
        { en: 'Developed full lesson plans from typography basics to advanced digital imaging', ar: 'إعداد خطط دراسية متكاملة من أساسيات الخطوط حتى المعالجة المتقدمة' },
        { en: 'Equipped students with practical tools to enter the graphic design field', ar: 'تأهيل الطلاب بالمهارات العملية لدخول سوق العمل التصميمي' },
      ],
      tools: ['Photoshop', 'Illustrator', 'InDesign'],
      story: {
        en: 'Strived to inspire creativity and critical thinking, guiding learners through hands-on critiques and portfolio projects.',
        ar: 'تحفيز الإبداع والتفكير النقدي لدى المتدربين عبر التوجيه العملي ومشاريع التخرج.',
      },
    },
    {
      id: 'exp-homs-league',
      role: {
        en: 'Branding Instructor',
        ar: 'مدرب بناء الهوية التجارية (Branding)',
      },
      organization: {
        en: 'HOMS League',
        ar: 'رابطة حمص — HOMS League',
      },
      employmentType: { en: 'Training Experience · Instructor', ar: 'خبرة تدريبية · مدرب' },
      category: 'creative',
      period: 'Jan 2014 — Dec 2014',
      location: { en: 'Brand Strategy Education', ar: 'تدريب استراتيجيات العلامة' },
      summary: {
        en: 'Taught branding fundamentals and advanced strategies, guiding students through creating strong brand identities, market trends, and branding psychology.',
        ar: 'تدريس أساسيات واستراتيجيات بناء العلامات التجارية، وتوجيه الطلاب في تصميم هويات قوية وفهم سيكولوجية العلامة.',
      },
      achievements: [
        { en: 'Designed branding curriculum covering identity systems & brand psychology', ar: 'تصميم منهج متكامل للهوية البصرية وسيكولوجية العلامة التجارية' },
        { en: 'Evaluated student brand projects for effective communication', ar: 'تقييم مشاريع الطلاب وتطوير قدراتهم في الاتصال البصري' },
      ],
      tools: ['Illustrator', 'Photoshop'],
      story: {
        en: 'Focused on bridging strategic brand thinking with hands-on visual execution.',
        ar: 'التركيز على ربط التفكير الاستراتيجي للعلامة التجارية بالتنفيذ البصري المتقن.',
      },
    },
    {
      id: 'exp-remote-global-justice',
      role: {
        en: 'Art Director (Remote)',
        ar: 'مدير فني (عمل عن بُعد)',
      },
      organization: {
        en: 'Global Justice',
        ar: 'العدالة العالمية — Global Justice',
      },
      employmentType: { en: 'Remote Work Experience', ar: 'خبرة عمل عن بُعد' },
      category: 'freelance',
      period: 'Remote Collaboration',
      location: { en: 'International Advocacy', ar: 'مناصرة دولية' },
      summary: {
        en: 'Led the creative strategy and design production for advocacy campaigns, directing a team to create impactful visuals communicating global justice issues.',
        ar: 'قيادة الاستراتيجية الإبداعية وإنتاج التصاميم لحملات المناصرة وتوجيه الفريق لإيصال قضايا العدالة العالمية بفعالية.',
      },
      achievements: [
        { en: 'Directed remote design production for international advocacy campaigns', ar: 'إدارة الإنتاج التصميمي عن بُعد لحملات المناصرة الدولية' },
      ],
      tools: ['Illustrator', 'Photoshop', 'InDesign'],
      story: {
        en: 'Translated complex global justice themes into clear, resonant visual campaigns.',
        ar: 'ترجمة قضايا العدالة الدولية المعقدة إلى حملات بصرية واضحة ومؤثرة.',
      },
    },
    {
      id: 'exp-remote-rg-gold',
      role: {
        en: 'Brand Developer (Remote)',
        ar: 'مطور علامة تجارية (عمل عن بُعد)',
      },
      organization: {
        en: 'RG Gold',
        ar: 'آر جي غولد — RG Gold',
      },
      clientLogoId: 'rg-gold',
      employmentType: { en: 'Remote Work Experience', ar: 'خبرة عمل عن بُعد' },
      category: 'freelance',
      period: 'Remote Collaboration',
      location: { en: 'Brand & Marketing', ar: 'العلامة التجارية والتسويق' },
      summary: {
        en: 'Spearheaded development and refinement of the brand’s identity, designing brand elements, crafting marketing materials, and ensuring cross-channel consistency.',
        ar: 'قيادة تطوير وصقل الهوية البصرية للعلامة التجارية وتصميم عناصرها والمواد التسويقية لضمان الاتساق عبر جميع القنوات.',
      },
      achievements: [
        { en: 'Created a cohesive luxury brand image resonating with target markets', ar: 'بناء صورة بصرية متماسكة تخاطب الجمهور المستهدف' },
      ],
      tools: ['Illustrator', 'Photoshop', 'InDesign'],
      story: {
        en: 'Collaborated closely with marketing teams to unify visual messaging across digital and print channels.',
        ar: 'التعاون مع فرق التسويق لتوحيد الرسائل البصرية عبر القنوات الرقمية والمطبوعة.',
      },
    },
    {
      id: 'exp-remote-babil-fx',
      role: {
        en: 'Professional Consultant (Remote)',
        ar: 'مستشار إعلامي محترف (عمل عن بُعد)',
      },
      organization: {
        en: 'Babil FX',
        ar: 'بابل إف إكس — Babil FX',
      },
      employmentType: { en: 'Remote Work Experience', ar: 'خبرة عمل عن بُعد' },
      category: 'freelance',
      period: 'Remote Collaboration',
      location: { en: 'FinTech & Digital Media', ar: 'التقنية المالية والإعلام' },
      summary: {
        en: 'Developed media strategies and content plans to enhance the company’s digital presence, advising on media best practices and aligning with business goals.',
        ar: 'تطوير الاستراتيجيات الإعلامية وخطط المحتوى لتعزيز الحضور الرقمي وتقديم الاستشارات لربط الإعلام بأهداف العمل.',
      },
      achievements: [
        { en: 'Aligned digital media workflows with overall commercial objectives', ar: 'مواءمة خطط المحتوى الرقمي مع الأهداف التجارية للشركة' },
      ],
      tools: ['Google AdWords', 'Photoshop', 'Excel'],
      story: {
        en: 'Partnered with marketing teams to establish a cohesive and credible brand message.',
        ar: 'العمل مع فرق التسويق لترسيخ رسالة إعلامية متماسكة وموثوقة.',
      },
    },
    {
      id: 'exp-remote-education-visuals',
      role: {
        en: 'Graphic Designer & Photographer (Remote)',
        ar: 'مصمم جرافيك ومصور فوتوغرافي (عمل عن بُعد)',
      },
      organization: {
        en: 'Onsur · Smart Kids · Syria Education Committee',
        ar: 'عنصر · سمارت كيدز · لجنة التعليم السورية',
      },
      clientLogoId: 'onsur',
      employmentType: { en: 'Remote Work Experience', ar: 'خبرة عمل عن بُعد' },
      category: 'freelance',
      period: 'Remote Collaborations',
      location: { en: 'Education & NGOs', ar: 'التعليم والمنظمات' },
      summary: {
        en: 'Designed engaging educational visuals and promotional materials for Onsur and Smart Kids, and documented educational programs as Photographer for Syria Education Committee.',
        ar: 'تصميم مواد بصرية وتعليمية وترويجية لـ Onsur و Smart Kids، وتوثيق البرامج والفعاليات التعليمية كمصور للجنة التعليم السورية.',
      },
      achievements: [
        { en: 'Created tailored visual learning materials for young learners', ar: 'إنتاج مواد تعليمية بصرية مخصصة للناشئة والأطفال' },
        { en: 'Documented community education initiatives for reporting & awareness', ar: 'توثيق المبادرات التعليمية لأغراض التقارير والتوعية' },
      ],
      tools: ['Illustrator', 'Photoshop', 'Photography'],
      story: {
        en: 'Combined educational design sensitivity with documentary photography to support community learning initiatives.',
        ar: 'الجمع بين التصميم التعليمي والتصوير التوثيقي لدعم المبادرات التعليمية المجتمعية.',
      },
    },
  ],

  clientLogos: [
    {
      id: 'white-helmets',
      name: 'The White Helmets',
      year: '2024–Present',
      category: { en: 'Visual Data & Media', ar: 'البيانات البصرية والإعلام' },
      emblemType: 'atlas-geo',
      targetSection: 'experience',
    },
    {
      id: 'rahal-group',
      name: 'Rahal Group Capital',
      year: '2022–2024',
      category: { en: 'Art Direction', ar: 'الإخراج الفني' },
      emblemType: 'home-optical',
      targetSection: 'experience',
    },
    {
      id: 'acu',
      name: 'ACU · Assistance Coordination Unit',
      year: '2020–2022',
      category: { en: 'Senior Media Officer', ar: 'مسؤول إعلامي أول' },
      emblemType: 'tayarat',
      targetSection: 'experience',
    },
    {
      id: 'burency',
      name: 'Burency',
      year: '2019–2022',
      category: { en: 'Media Manager', ar: 'مدير إعلامي' },
      emblemType: 'nomad-cloud',
      targetSection: 'experience',
    },
    {
      id: 'nedaa-post',
      name: 'Nedaa Post',
      year: '2018–2019',
      category: { en: 'Editorial & Infographics', ar: 'التحرير والإنفوجرافيك' },
      emblemType: 'kinetix-press',
      targetSection: 'design',
      filterKey: 'Editorial',
    },
    {
      id: 'child-guardians',
      name: 'Child Guardians NGO',
      year: '2019–2020',
      category: { en: 'Art Direction', ar: 'الإخراج الفني' },
      emblemType: 'anatolia-play',
      targetSection: 'experience',
    },
    {
      id: 'mandat',
      name: 'Mandat International',
      year: '2015–2017',
      category: { en: 'Media Coordination', ar: 'التنسيق الإعلامي' },
      emblemType: 'horizon-auto',
      targetSection: 'experience',
    },
    {
      id: 'geo-expertise',
      name: 'Geo Expertise',
      year: '2013–2014',
      category: { en: 'GIS & Visual Content', ar: 'الخرائط والمحتوى البصري' },
      emblemType: 'atlas-geo',
      targetSection: 'design',
      filterKey: 'Print',
    },
    {
      id: 'rg-gold',
      name: 'RG Gold',
      year: 'Remote',
      category: { en: 'Brand Development', ar: 'تطوير العلامة' },
      emblemType: 'noor-roast',
      targetSection: 'design',
      filterKey: 'Branding',
    },
    {
      id: 'onsur',
      name: 'Onsur · IRC · ISRAR',
      year: '2014–2019',
      category: { en: 'Training & Design', ar: 'التدريب والتصميم' },
      emblemType: 'levant-print',
      targetSection: 'experience',
    },
  ],

  certificates: [
    {
      id: 'edu-bba-2024',
      title: {
        en: 'Bachelor in Business Administration',
        ar: 'بكالوريوس في إدارة الأعمال',
      },
      issuer: { en: 'University of the People · Open Education', ar: 'جامعة الشعب (UoPeople) · تعليم مفتوح' },
      date: '2024',
      credentialId: 'B.A. · Business Admin',
      category: { en: 'Academic Degree', ar: 'درجة جامعية' },
      verifyUrl: 'https://www.uopeople.edu/',
      summary: {
        en: 'Focused on essential business principles including management, finance, marketing, and strategic planning adaptable to diverse environments.',
        ar: 'دراسة شاملة لمبادئ الإدارة والمالية والتسويق والتخطيط الاستراتيجي مع ربط المهارات العملية بالمعرفة النظرية.',
      },
    },
    {
      id: 'edu-media-2022',
      title: {
        en: 'Bachelor in Media and Communication',
        ar: 'بكالوريوس في الإعلام والاتصال',
      },
      issuer: { en: 'Anadolu University · Open Education', ar: 'جامعة الأناضول · التعليم المفتوح' },
      date: '2022',
      credentialId: 'B.A. · Media & Comm',
      category: { en: 'Academic Degree', ar: 'درجة جامعية' },
      verifyUrl: 'https://www.anadolu.edu.tr/',
      summary: {
        en: 'Provided comprehensive skills in media theory, content creation, social media management, and strategic communication.',
        ar: 'تأهيل أكاديمي متكامل في نظريات الإعلام وصناعة المحتوى وإدارة منصات التواصل والاتصال الاستراتيجي.',
      },
    },
    {
      id: 'edu-arch-2020',
      title: {
        en: 'Bachelor in Architecture',
        ar: 'بكالوريوس في الهندسة المعمارية',
      },
      issuer: { en: 'Gaziantep University · Gaziantep, Türkiye', ar: 'جامعة غازي عنتاب · تركيا' },
      date: '2020',
      credentialId: 'B.Arch · Architecture',
      category: { en: 'Academic Degree', ar: 'درجة جامعية' },
      verifyUrl: 'https://www.gantep.edu.tr/',
      summary: {
        en: 'Deep understanding of design principles, sustainable solutions, and architectural software (AutoCAD, Rhinoceros 7, Lumion) to create functional, impactful spaces.',
        ar: 'فهم عميق لمبادئ التصميم والحلول المستدامة وبرامج العمارة لابتكار مساحات جمالية ووظيفية مؤثرة.',
      },
    },
    {
      id: 'course-adv-gd',
      title: {
        en: 'Advanced Graphic Design Techniques',
        ar: 'تقنيات التصميم الجرافيكي المتقدمة',
      },
      issuer: { en: 'Professional Specialization Course', ar: 'دورة تخصصية مهنية' },
      date: 'Course',
      credentialId: 'Typography · Layout · Color',
      category: { en: 'Design Course', ar: 'دورة تصميم' },
      verifyUrl: 'https://www.behance.net/malik_mehmetoglu',
      summary: {
        en: 'Explored advanced concepts in typography, layout, and color theory using industry-standard software for multi-platform visuals.',
        ar: 'مفاهيم متقدمة في التايبوغرافي والتخطيط ونظرية الألوان لإنتاج تصاميم احترافية لمختلف المنصات.',
      },
    },
    {
      id: 'course-branding',
      title: {
        en: 'Creative Branding Solutions & Adobe Suite Mastery',
        ar: 'حلول الهوية الإبداعية وإتقان حزمة Adobe',
      },
      issuer: { en: 'Professional Specialization Courses', ar: 'دورات تخصصية مهنية' },
      date: 'Course',
      credentialId: 'Branding · Ps · Ai · Id',
      category: { en: 'Branding & Suite', ar: 'هوية وبرامج' },
      verifyUrl: 'https://www.behance.net/malik_mehmetoglu',
      summary: {
        en: 'Combined strategic logo & brand guideline creation with mastery of Photoshop, Illustrator, and InDesign for print and digital outputs.',
        ar: 'الجمع بين التفكير الاستراتيجي لتصميم الشعارات وأدلة الهوية وإتقان Photoshop و Illustrator و InDesign.',
      },
    },
    {
      id: 'course-digital-ux',
      title: {
        en: 'Digital Media Strategies, Content & UX/UI Principles',
        ar: 'استراتيجيات الإعلام الرقمي والمحتوى ومبادئ UX/UI',
      },
      issuer: { en: 'Professional Specialization Courses', ar: 'دورات تخصصية مهنية' },
      date: 'Course',
      credentialId: 'Digital · UX/UI · Content',
      category: { en: 'Digital & UX/UI', ar: 'رقمي وتجربة مستخدم' },
      verifyUrl: 'https://www.linkedin.com/in/malik-mehmetoglu/',
      summary: {
        en: 'Covered social media, web, and email analytics, digital content strategies, and user-centered UX/UI interface design.',
        ar: 'تغطية تحليلات الإعلام الرقمي واستراتيجيات المحتوى وتصميم واجهات وتجربة المستخدم UX/UI.',
      },
    },
    {
      id: 'course-data-pm-3d',
      title: {
        en: 'Data Visualization, 3D Modeling & Creative PM',
        ar: 'تصوير البيانات والنمذجة ثلاثية الأبعاد وإدارة المشاريع',
      },
      issuer: { en: 'Professional Specialization Courses', ar: 'دورات تخصصية مهنية' },
      date: 'Course',
      credentialId: 'Tableau · Blender · Maya · PM',
      category: { en: 'Data, 3D & PM', ar: 'بيانات و3D وإدارة' },
      verifyUrl: 'https://www.linkedin.com/in/malik-mehmetoglu/',
      summary: {
        en: 'Infographics with Tableau & Illustrator, 3D modeling & animation in Blender & Maya, and resource/time management for creative teams.',
        ar: 'تصوير البيانات بـ Tableau و Illustrator، والنمذجة ثلاثية الأبعاد بـ Blender و Maya، وإدارة المشاريع الإبداعية.',
      },
    },
  ],

  awards: [
    {
      id: 'aw-acu-trainer',
      title: {
        en: 'Best Trainer Award',
        ar: 'جائزة أفضل مدرب (Best Trainer Award)',
      },
      body: { en: 'Assistance Coordination Unit (ACU)', ar: 'وحدة تنسيق الدعم — ACU' },
      year: '2020',
      category: { en: 'Training & Leadership', ar: 'التدريب والقيادة' },
      winningProjectId: 'acu-identity',
      winningProjectTitle: { en: 'ACU Visual Communications', ar: 'حملات وحدة تنسيق الدعم ACU' },
      winningProjectSection: 'design',
    },
    {
      id: 'aw-kudra-funding',
      title: {
        en: 'Won Funding for My Project',
        ar: 'الفوز بتمويل المشروع (Kudra Funding)',
      },
      body: { en: 'Kudra Initiative', ar: 'مبادرة قدرة — Kudra' },
      year: '2019',
      category: { en: 'Project Grant', ar: 'منحة وتمويل مشاريع' },
      winningProjectId: 'truth-guardians-identity',
      winningProjectTitle: { en: 'Truth Guardians Identity', ar: 'هوية حُرّاس الحقيقة' },
      winningProjectSection: 'design',
    },
    {
      id: 'aw-spark-2018',
      title: {
        en: 'Best Entrepreneurial Project',
        ar: 'جائزة أفضل مشروع ريادي (Best Entrepreneurial Project)',
      },
      body: { en: 'Spark', ar: 'منظمة سبارك — Spark' },
      year: '2018',
      category: { en: 'Entrepreneurship', ar: 'ريادة الأعمال' },
      winningProjectId: 'spark-digital-channel',
      winningProjectTitle: { en: 'Spark Digital Channel', ar: 'قناة سبارك الرقمية' },
      winningProjectSection: 'design',
    },
  ],

  socials: [
    {
      id: 'behance',
      platform: 'Behance',
      handle: '@malik_mehmetoglu',
      url: 'https://www.behance.net/malik_mehmetoglu',
      description: { en: 'Detailed project case studies and creative designs', ar: 'دراسات الحالة والمشاريع الإبداعية الكاملة' },
    },
    {
      id: 'magnific',
      platform: 'Freepik',
      handle: '@malekomega',
      url: 'https://www.freepik.com/author/malekomega',
      description: { en: 'Graphic resources, vectors & templates portfolio', ar: 'موارد التصميم الجرافيكي والفيكتور والقوالب' },
    },
    {
      id: 'linkedin',
      platform: 'LinkedIn',
      handle: 'in/malik-mehmetoglu',
      url: 'https://www.linkedin.com/in/malik-mehmetoglu/',
      description: { en: 'Executive profile, NGOs & academic credentials', ar: 'الملف المهني والخبرات والشهادات الأكاديمية' },
    },
    {
      id: 'github',
      platform: 'GitHub',
      handle: '@malikmehmetoglu-spec',
      url: 'https://github.com/malikmehmetoglu-spec',
      description: { en: 'Web projects and interactive portfolio builds', ar: 'مشاريع الويب وبناء المعرض التفاعلي' },
    },
  ],
};

export const UI_STRINGS = {
  nav: {
    work: { en: 'Work', ar: 'الأعمال' },
    lab: { en: 'Digital Lab', ar: 'المختبر الرقمي' },
    arsenal: { en: 'Arsenal', ar: 'الأدوات' },
    journey: { en: 'Experience', ar: 'الخبرات' },
    credentials: { en: 'Credentials', ar: 'الشهادات' },
    contact: { en: 'Contact', ar: 'تواصل' },
    quickScan: { en: 'Quick CV', ar: 'ملخص سريع' },
    search: { en: 'Search', ar: 'بحث' },
    downloadCv: { en: 'Print A4 CV', ar: 'طباعة CV' },
  },
  hero: {
    exploreCta: { en: 'Explore Projects', ar: 'استكشف الأعمال' },
    talkCta: { en: "Let's Talk", ar: 'تواصل مباشرة' },
    statusTitle: { en: 'Interactive CV', ar: 'السيرة التفاعلية' },
    scrollPrompt: { en: 'Scroll to Explore', ar: 'مرّر للاستكشاف' },
    edition: { en: '2026 Monograph', ar: 'إصدار 2026' },
  },
  sections: {
    languagesKicker: { en: '01. Linguistic Frequency Matrix', ar: '01. مصفوفة الإتقان اللغوي' },
    languagesTitle: { en: 'Languages Mastered', ar: 'اللغات التي أتقنها' },
    languagesSub: {
      en: 'Select any language card to inspect its four-axis fluency dial and live editorial expression.',
      ar: 'اختر أي بطاقة لغة لاستعراض قرص الطلاقة الرباعي والتعبير التحريري الحي بنفس اللغة.',
    },
    workbenchKicker: { en: '02. The Interactive Workbench', ar: '02. منضدة العمل التفاعلية' },
    workbenchTitle: { en: 'Software & Creative-Tech Arsenal', ar: 'ترسانة البرامج والتقنيات' },
    workbenchSub: {
      en: 'Click any tool to reveal concrete deliverables and jump directly to matching projects below.',
      ar: 'انقر على أي أداة لاستعراض المخرجات الفعلية والانتقال مباشرة إلى المشاريع المرتبطة بها أدناه.',
    },
    radarKicker: { en: '03. Dual-Axis Capability Radar', ar: '03. رادار القدرات المزدوج' },
    radarTitle: { en: 'Creative Vision Meets Technical Execution', ar: 'الرؤية الإبداعية تلتقي بالتنفيذ التقني' },
    radarSub: {
      en: 'Hover or tap any vertex on the radar to inspect workflow philosophy, deliverables, and proof of craft.',
      ar: 'مرّر أو انقر على أي محور في الرادار لاستكشاف فلسفة العمل والمخرجات والمشروع الإثباتي.',
    },
    designKicker: { en: '04. Design Exhibition', ar: '04. معرض التصميم البصري' },
    designTitle: { en: 'Editorial, Brand & Packaging Craft', ar: 'مختارات الهوية والتحرير والتغليف' },
    designSub: {
      en: 'Switch seamlessly between the 3D spatial stage, horizontal artbook strip, and curated masonry grid.',
      ar: 'تنقّل بسلاسة بين المنصة ثلاثية الأبعاد، الشريط التحريري الأفقي، والشبكة الفنية المنسّقة.',
    },
    labKicker: { en: '05. Digital Product Lab', ar: '05. مختبر المنتجات الرقمية' },
    labTitle: { en: 'Coded Apps & Interactive Systems', ar: 'التطبيقات المبرمجة وتجارب الويب' },
    labSub: {
      en: 'Interact directly inside the morphing device viewport and inspect the cloud architecture powering each build.',
      ar: 'تفاعل مباشرة داخل شاشة الجهاز المتغيرة بين الحاسوب واللوحي والهاتف واستكشف البنية السحابية.',
    },
    journeyKicker: { en: '06. Roles & Organizations', ar: '06. الأدوار والمؤسسات' },
    journeyTitle: { en: 'Experience & Organizations', ar: 'الخبرات والمؤسسات' },
    journeySub: {
      en: 'Explore art direction, media, training, and remote roles across humanitarian and commercial organizations.',
      ar: 'استكشف الأدوار القيادية والإعلامية والتدريبية والعمل عن بُعد مع المؤسسات والمنظمات والشركات.',
    },
    logosKicker: { en: '07. Collaborations & Trust', ar: '07. الشركاء والمؤسسات' },
    logosTitle: { en: 'Organizations & Brands Crafted With', ar: 'مؤسسات وعلامات تشرفت بالعمل معها' },
    credentialsKicker: { en: '07. Vault & Recognition', ar: '07. خزنة الشهادات والجوائز' },
    credentialsTitle: { en: 'Certificates Vault & Awards Hall', ar: 'الشهادات المعتمدة وقاعة الجوائز' },
    portalsKicker: { en: '08. Storefront, Portfolio & Direct Line', ar: '08. المتجر التجاري والتواصل المباشر' },
    portalsTitle: { en: 'Acquire Assets, Inspect Work, or Start a Brief', ar: 'اقتنِ الأصول، تصفح الأعمال، أو ابدأ مشروعك' },
  },
} as const;

export function loadPortfolioData(): PortfolioData {
  if (typeof window === 'undefined') return DEFAULT_PORTFOLIO_DATA;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    const savedHeroUrl = parsed.profile?.heroImageUrl;
    const migratedHeroUrl =
      !savedHeroUrl || savedHeroUrl === PREVIOUS_DEFAULT_HERO_PORTRAIT
        ? DEFAULT_HERO_PORTRAIT
        : savedHeroUrl;

    const savedProfile: Partial<PortfolioData['profile']> = parsed.profile ?? {};
    const migratedHeadlineLine1 =
      savedProfile.headlineLine1?.ar === 'تصميم عوالم بصرية.'
        ? { ...savedProfile.headlineLine1, ar: DEFAULT_PORTFOLIO_DATA.profile.headlineLine1.ar }
        : savedProfile.headlineLine1 ?? DEFAULT_PORTFOLIO_DATA.profile.headlineLine1;
    const migratedHeadlineAccent =
      savedProfile.headlineAccent?.ar === 'واقعاً تفاعلياً'
        ? { ...savedProfile.headlineAccent, ar: DEFAULT_PORTFOLIO_DATA.profile.headlineAccent.ar }
        : savedProfile.headlineAccent ?? DEFAULT_PORTFOLIO_DATA.profile.headlineAccent;
    const migratedHeadlineLine2 =
      savedProfile.headlineLine2?.ar === 'وبناء تجارب رقمية.'
        ? { ...savedProfile.headlineLine2, ar: DEFAULT_PORTFOLIO_DATA.profile.headlineLine2.ar }
        : savedProfile.headlineLine2 ?? DEFAULT_PORTFOLIO_DATA.profile.headlineLine2;

    return {
      ...DEFAULT_PORTFOLIO_DATA,
      ...parsed,
      profile: {
        ...DEFAULT_PORTFOLIO_DATA.profile,
        ...savedProfile,
        heroImageUrl: migratedHeroUrl,
        headlineLine1: migratedHeadlineLine1,
        headlineAccent: migratedHeadlineAccent,
        headlineLine2: migratedHeadlineLine2,
        magnificStats: {
          ...DEFAULT_PORTFOLIO_DATA.profile.magnificStats,
          ...(parsed.profile?.magnificStats ?? {}),
        },
        behanceStats: {
          ...DEFAULT_PORTFOLIO_DATA.profile.behanceStats,
          ...(parsed.profile?.behanceStats ?? {}),
        },
      },
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export function savePortfolioData(data: PortfolioData): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
