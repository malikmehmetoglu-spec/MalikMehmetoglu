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
  previewType: 'car-gps' | 'isometric-farm' | 'tayarat-archive' | 'spatial-gis';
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

export const STORAGE_KEY = 'liquid_amber_portfolio_cms_v1';

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    fullName: {
      en: 'Malik Mehmetoglu',
      ar: 'مالك مهمت أوغلو',
    },
    monogram: 'MM',
    heroImageUrl: DEFAULT_HERO_PORTRAIT,
    availability: {
      en: 'Available for Select Projects',
      ar: 'متاح لمشاريع مختارة',
    },
    location: {
      en: 'Istanbul · Remote Worldwide',
      ar: 'إسطنبول · عمل عن بُعد عالمياً',
    },
    headlineLine1: {
      en: 'Designing Worlds.',
      ar: 'نصمّم عوالم بصرية.',
    },
    headlineAccent: {
      en: 'Interactive',
      ar: 'ونبني',
    },
    headlineLine2: {
      en: 'Building Realities.',
      ar: 'تجارب تفاعلية.',
    },
    roles: [
      { en: 'Art Director', ar: 'مدير فني' },
      { en: 'Brand Designer', ar: 'مصمم هويات بصرية' },
      { en: 'Creative Technologist', ar: 'خبير تكنولوجيا إبداعية' },
      { en: 'Editorial Publisher', ar: 'ناشر ومصمم تحريري' },
      { en: 'AI-Assisted Web Builder', ar: 'مطور ويب وتطبيقات بالذكاء الاصطناعي' },
    ],
    bio: {
      en: 'Multidisciplinary art director, brand designer, and creative technologist bridging tactile print heritage, spatial 3D/GIS cartography, and modern full-stack web experiences.',
      ar: 'مدير فني ومصمم هويات بصرية وخبير تكنولوجيا إبداعية يجمع بين جماليات النشر المطبوع، ونظم المعلومات الجغرافية والنمذجة ثلاثية الأبعاد، وبناء تطبيقات الويب التفاعلية.',
    },
    email: 'mehmetoglumalik@gmail.com',
    whatsappNumber: '905551234567',
    magnificUrl: 'https://magnific.com/',
    behanceUrl: 'https://www.behance.net/',
    magnificStats: {
      assets: '240+',
      downloads: '18.4K',
      categories: [
        { en: 'Vectors', ar: 'فيكتور' },
        { en: 'Illustrations', ar: 'رسوم توضيحية' },
        { en: 'PSD Mockups', ar: 'نماذج PSD' },
        { en: 'Editorial Templates', ar: 'قوالب تحريرية' },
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
      id: 'issues',
      value: 106,
      suffix: '+',
      label: { en: 'Published Issues', ar: 'عدد منشور' },
    },
    {
      id: 'years',
      value: 11,
      suffix: '+',
      label: { en: 'Years Crafting', ar: 'سنوات خبرة' },
    },
    {
      id: 'disciplines',
      value: 4,
      suffix: '×',
      label: { en: 'Design × Code × GIS', ar: 'تصميم × برمجة × خرائط' },
    },
  ],

  heroToolChips: ['Blender', 'QGIS', 'React + Vercel', 'Supabase', 'Brand Identity', 'InDesign'],

  languages: [
    {
      id: 'ar',
      name: { en: 'Arabic', ar: 'العربية' },
      nativeName: 'العربية',
      scriptEmblem: 'ض',
      cefr: 'Native',
      levelLabel: { en: 'Native Editorial Mastery', ar: 'اللغة الأم · إتقان تحريري' },
      scores: { reading: 100, writing: 100, speaking: 100, listening: 100 },
      greeting: 'نُصمّم التفاصيل لتبقى في الذاكرة وتنبض بالحياة.',
      phonetic: 'Nuṣammim al-tafāṣīl li-tabqā fī al-dhākirah wa-tanbiḍ bi-l-ḥayāh.',
      meaning: {
        en: 'We craft details built to linger in memory and pulse with life.',
        ar: 'نصمّم التفاصيل لتبقى في الذاكرة وتنبض بالحياة.',
      },
    },
    {
      id: 'en',
      name: { en: 'English', ar: 'الإنجليزية' },
      nativeName: 'English',
      scriptEmblem: 'Aa',
      cefr: 'C2',
      levelLabel: { en: 'Bilingual Professional', ar: 'طلاقة مهنية متقدمة' },
      scores: { reading: 98, writing: 95, speaking: 94, listening: 98 },
      greeting: 'Where tactile editorial heritage meets responsive spatial code.',
      phonetic: '/wɛər ˈtæk.taɪl ˌɛd.ɪˈtɔː.ri.əl ˈhɛr.ɪ.tɪdʒ miːts kəʊd/',
      meaning: {
        en: 'Fluent technical documentation, art direction, and global client leadership.',
        ar: 'طلاقة كاملة في القيادة الفنية والوثائق التقنية والتواصل مع العملاء عالمياً.',
      },
    },
    {
      id: 'tr',
      name: { en: 'Turkish', ar: 'التركية' },
      nativeName: 'Türkçe',
      scriptEmblem: 'Ğğ',
      cefr: 'B2',
      levelLabel: { en: 'Working Fluency', ar: 'طلاقة عملية ومهنية' },
      scores: { reading: 86, writing: 80, speaking: 84, listening: 88 },
      greeting: 'Tasarım ve teknolojiyi tek bir görsel dilde buluşturuyoruz.',
      phonetic: 'Ta-sa-rım ve tek-no-lo-ji-yi tek bir gör-sel dil-de bu-luş-tu-ru-yo-ruz.',
      meaning: {
        en: 'Uniting design craft and technology into one coherent visual language.',
        ar: 'نجمع بين حرفة التصميم والتكنولوجيا في لغة بصرية واحدة متماسكة.',
      },
    },
  ],

  software: [
    {
      id: 'photoshop',
      name: 'Adobe Photoshop',
      monogram: 'Ps',
      category: 'design',
      proficiency: 97,
      years: 11,
      workflowTag: { en: 'Retouching & Screen-Print Textures', ar: 'معالجة الصور وخامات الطباعة' },
      accentHex: '#31A8FF',
      deliverables: [
        { en: 'Luxury Packaging Photoreal Mockups', ar: 'نماذج تغليف فاخرة واقعية' },
        { en: 'Handcrafted Risograph & Halftone Covers', ar: 'أغلفة مطبوعة بخامات السكرين برنت' },
      ],
      linkedSection: 'design',
      linkedFilter: 'Print',
    },
    {
      id: 'illustrator',
      name: 'Adobe Illustrator',
      monogram: 'Ai',
      category: 'design',
      proficiency: 98,
      years: 11,
      workflowTag: { en: 'Geometric Marks & Isometric Vectors', ar: 'الشعارات الهندسية والرسوم الأيزومترية' },
      accentHex: '#FF9A00',
      deliverables: [
        { en: 'Home Optical H+O Monogram Grid', ar: 'شبكة شعار Home Optical الهندسية' },
        { en: 'Zakzouk Mascot & Vector Asset Packs', ar: 'شخصية زقزوق وحزم الفيكتور التجارية' },
      ],
      linkedSection: 'design',
      linkedFilter: 'Branding',
    },
    {
      id: 'indesign',
      name: 'Adobe InDesign',
      monogram: 'Id',
      category: 'design',
      proficiency: 95,
      years: 10,
      workflowTag: { en: 'A4 Magazines & Arabic Editorial Grids', ar: 'المجلات والشبكات التحريرية العربية' },
      accentHex: '#FF3366',
      deliverables: [
        { en: 'Tayarat Waraq 106+ Issue Print Pipeline', ar: 'نظام إنتاج 106 أعداد من مجلة طيارات ورق' },
        { en: 'Bilingual Brand Guidelines Monographs', ar: 'كتيبات الهوية البصرية ثنائية اللغة' },
      ],
      linkedSection: 'design',
      linkedFilter: 'Editorial',
    },
    {
      id: 'figma',
      name: 'Figma',
      monogram: 'Fg',
      category: 'design',
      proficiency: 94,
      years: 6,
      workflowTag: { en: 'Design Systems & Spatial UI Prototyping', ar: 'أنظمة التصميم والواجهات التفاعلية' },
      accentHex: '#A259FF',
      deliverables: [
        { en: 'Car GPS Companion HUD Design System', ar: 'نظام واجهات تطبيق تتبع المركبات GPS' },
        { en: 'Component Tokens & Motion Specs', ar: 'مكونات تصميم ومواصفات الحركة' },
      ],
      linkedSection: 'lab',
      linkedFilter: 'car-gps',
    },
    {
      id: 'blender',
      name: 'Blender',
      monogram: 'Bl',
      category: '3d-gis',
      proficiency: 89,
      years: 5,
      workflowTag: { en: '3D Packaging Lighting & Isometric Worlds', ar: 'إضاءة التغليف ثلاثي الأبعاد والعوالم الأيزومترية' },
      accentHex: '#EA7600',
      deliverables: [
        { en: 'Isometric Casual Farm 3D Asset Pipeline', ar: 'خط إنتاج أصول لعبة المزرعة الأيزومترية' },
        { en: 'Studio-Lit Rigid Box Renders', ar: 'تصيير علب التغليف بإضاءة استوديو' },
      ],
      linkedSection: 'lab',
      linkedFilter: 'isometric-farm',
    },
    {
      id: 'qgis',
      name: 'QGIS',
      monogram: 'Qg',
      category: '3d-gis',
      proficiency: 91,
      years: 6,
      workflowTag: { en: 'Spatial Cartography & Elevation Data', ar: 'الخرائط الجغرافية والبيانات الطبوغرافية' },
      accentHex: '#589632',
      deliverables: [
        { en: 'Al-Bosphorus High-Res Elevation Print Maps', ar: 'خرائط طبوغرافية عالية الدقة للبوسفور' },
        { en: 'GeoJSON Vector Tiles for Web Telemetry', ar: 'طبقات خرائط GeoJSON لتطبيقات التتبع' },
      ],
      linkedSection: 'design',
      linkedFilter: 'Print',
    },
    {
      id: 'github',
      name: 'GitHub',
      monogram: 'Gh',
      category: 'web-cloud',
      proficiency: 90,
      years: 5,
      workflowTag: { en: 'Version Control & CI/CD Workflows', ar: 'إدارة الإصدارات والنشر المستمر' },
      accentHex: '#E6EDF3',
      deliverables: [
        { en: 'Automated Vercel Preview Pipelines', ar: 'مسارات معاينة ونشر تلقائية عبر Vercel' },
        { en: 'Modular TypeScript Monorepos', ar: 'مستودعات TypeScript منظمة وقابلة للتوسع' },
      ],
      linkedSection: 'lab',
      linkedFilter: 'car-gps',
    },
    {
      id: 'vercel',
      name: 'Vercel',
      monogram: 'Vc',
      category: 'web-cloud',
      proficiency: 92,
      years: 4,
      workflowTag: { en: 'Edge Hosting & Serverless Web Apps', ar: 'الاستضافة السحابية وتطبيقات الويب' },
      accentHex: '#FDF6EC',
      deliverables: [
        { en: 'Sub-100ms Global Edge Deployments', ar: 'نشر فائق السرعة عبر الحوسبة الطرفية' },
        { en: 'Car GPS Companion Production Host', ar: 'استضافة تطبيق رفيق القيادة والتتبع' },
      ],
      linkedSection: 'lab',
      linkedFilter: 'car-gps',
    },
    {
      id: 'supabase',
      name: 'Supabase',
      monogram: 'Sb',
      category: 'web-cloud',
      proficiency: 88,
      years: 4,
      workflowTag: { en: 'PostgreSQL, Realtime & Row-Level Auth', ar: 'قواعد البيانات اللحظية والمصادقة' },
      accentHex: '#3ECF8E',
      deliverables: [
        { en: 'Live GPS Telemetry Ingestion & PostGIS', ar: 'تخزين وبث إحداثيات التتبع عبر PostGIS' },
        { en: 'Digital Magazine Issue Metadata Store', ar: 'قاعدة بيانات أرشيف أعداد المجلة' },
      ],
      linkedSection: 'lab',
      linkedFilter: 'car-gps',
    },
    {
      id: 'google-ai-studio',
      name: 'Google AI Studio',
      monogram: 'AiS',
      category: 'ai-stack',
      proficiency: 95,
      years: 3,
      workflowTag: { en: 'Rapid Prototyping & Multimodal Systems', ar: 'النماذج السريعة والأنظمة متعددة الوسائط' },
      accentHex: '#F59E0B',
      deliverables: [
        { en: 'Interactive Web Apps & Creative Tools', ar: 'تطبيقات ويب تفاعلية وأدوات إبداعية' },
        { en: 'Editorial Concepting & Puzzle Synthesis', ar: 'توليد أفكار تحريرية وألغاز ذكية' },
      ],
      linkedSection: 'lab',
      linkedFilter: 'tayarat-archive',
    },
    {
      id: 'google-antigravity',
      name: 'Google Antigravity',
      monogram: 'Ag',
      category: 'ai-stack',
      proficiency: 91,
      years: 2,
      workflowTag: { en: 'Agentic Code Architecture & Iteration', ar: 'هندسة البرمجيات الوكيلة والتطوير السريع' },
      accentHex: '#FFD166',
      deliverables: [
        { en: 'End-to-End Full-Stack App Scaffolding', ar: 'بناء معماريات تطبيقات متكاملة بسرعة عالية' },
        { en: 'Game Canvas & Interactive Telemetry Builds', ar: 'بناء لوحات الألعاب والواجهات الحية' },
      ],
      linkedSection: 'lab',
      linkedFilter: 'isometric-farm',
    },
    {
      id: 'magnific-ai',
      name: 'Magnific AI',
      monogram: 'Mg',
      category: 'ai-stack',
      proficiency: 94,
      years: 3,
      workflowTag: { en: 'Print-Grade Upscaling & Commercial Assets', ar: 'رفع الدقة للطباعة والأصول التجارية' },
      accentHex: '#FF9100',
      deliverables: [
        { en: '300 DPI Magazine Cover Texture Refinement', ar: 'تحسين خامات الأغلفة بدقة طباعة 300 DPI' },
        { en: 'Commercial Stock Packs for Licensing', ar: 'حزم أصول تصميم جاهزة للترخيص التجاري' },
      ],
      linkedSection: 'design',
      linkedFilter: 'Illustration',
    },
  ],

  skillAxes: [
    {
      id: 'brand-identity',
      label: { en: 'Brand Identity', ar: 'الهوية البصرية' },
      creativeScore: 98,
      technicalScore: 80,
      balancedScore: 95,
      philosophy: {
        en: 'Distilling complex brand stories into timeless geometric marks that command space from a 16px favicon to an embossed luxury box.',
        ar: 'تكثيف قصص العلامات التجارية في رموز هندسية خالدة تفرض حضورها من أصغر أيقونة رقمية حتى أفخم علبة تغليف.',
      },
      deliverables: [
        { en: 'Geometric Monograms & Optical Grids', ar: 'شعارات هندسية وشبكات بصرية دقيقة' },
        { en: 'Luxury Packaging & Tactile Unboxing', ar: 'تصميم التغليف الفاخر وتجربة الفتح' },
      ],
      tools: ['Illustrator', 'Photoshop', 'Blender'],
      proofProjectId: 'home-optical',
      proofLabel: { en: 'Home Optical Identity', ar: 'هوية Home Optical' },
    },
    {
      id: 'editorial-publishing',
      label: { en: 'Editorial Publishing', ar: 'النشر التحريري' },
      creativeScore: 96,
      technicalScore: 84,
      balancedScore: 94,
      philosophy: {
        en: 'Balancing typographic rhythm, cultural warmth, and print precision across bilingual magazines, puzzle books, and collector editions.',
        ar: 'الموازنة بين الإيقاع الطباعي والدفء الثقافي ودقة الطباعة في المجلات ثنائية اللغة وإصدارات المقتنين.',
      },
      deliverables: [
        { en: 'A4 Print Magazines & Mascot Systems', ar: 'مجلات مطبوعة A4 وأنظمة شخصيات' },
        { en: 'Pre-Press Color Separation & Grids', ar: 'تجهيز ما قبل الطباعة والشبكات التحريرية' },
      ],
      tools: ['InDesign', 'Photoshop', 'Illustrator'],
      proofProjectId: 'tayarat-waraq',
      proofLabel: { en: 'Tayarat Waraq Issue 106', ar: 'مجلة طيارات ورق — العدد 106' },
    },
    {
      id: 'ui-ux-motion',
      label: { en: 'UI/UX & Motion', ar: 'واجهات وحركة' },
      creativeScore: 92,
      technicalScore: 90,
      balancedScore: 92,
      philosophy: {
        en: 'Choreographing interfaces where light, glass refraction, and spring physics guide attention without adding visual noise.',
        ar: 'تصميم واجهات يقود فيها الضوء وفيزياء الحركة انتباه المستخدم بسلاسة دون أي ضجيج بصري.',
      },
      deliverables: [
        { en: 'Spatial HUDs & Telemetry Dashboards', ar: 'لوحات قيادة وواجهات قياس عن بُعد' },
        { en: 'Interactive Motion Prototypes', ar: 'نماذج تفاعلية بحركة فيزيائية دقيقة' },
      ],
      tools: ['Figma', 'React', 'Framer Motion'],
      proofProjectId: 'kinetix-editorial',
      proofLabel: { en: 'Kinetix Motion Identity', ar: 'هوية Kinetix الحركية' },
    },
    {
      id: '3d-visualization',
      label: { en: '3D Visualization', ar: 'التصوير ثلاثي الأبعاد' },
      creativeScore: 88,
      technicalScore: 86,
      balancedScore: 88,
      philosophy: {
        en: 'Using physically accurate lighting and stylized shaders to prototype packaging, spatial dioramas, and playable isometric worlds.',
        ar: 'استخدام الإضاءة الفيزيائية والخامات الفنية لتصيير التغليف والعوالم الأيزومترية القابلة للعب.',
      },
      deliverables: [
        { en: 'Isometric Game Buildings & Props', ar: 'مبانٍ وأصول ألعاب أيزومترية' },
        { en: 'Photorealistic Packaging Renders', ar: 'تصيير منتجات وعلب بإضاءة استوديو' },
      ],
      tools: ['Blender', 'Photoshop', 'Magnific AI'],
      proofProjectId: 'anatolia-isometric',
      proofLabel: { en: 'Isometric Farm Pipeline', ar: 'أصول لعبة المزرعة الأيزومترية' },
    },
    {
      id: 'gis-spatial',
      label: { en: 'GIS & Mapping', ar: 'نظم الخرائط GIS' },
      creativeScore: 82,
      technicalScore: 93,
      balancedScore: 89,
      philosophy: {
        en: 'Turning raw DEM elevation models and OpenStreetMap vectors into museum-worthy cartographic art and real-time GPS layers.',
        ar: 'تحويل نماذج الارتفاع الرقمية وبيانات الخرائط إلى لوحات كارتوغرافية فنية وطبقات تتبع لحظية.',
      },
      deliverables: [
        { en: 'Print Cartography & Shaded Relief Maps', ar: 'خرائط طباعة فنية وتظليل طبوغرافي' },
        { en: 'PostGIS Spatial Routing & Layers', ar: 'مسارات وطبقات مكانية عبر PostGIS' },
      ],
      tools: ['QGIS', 'Supabase', 'Illustrator'],
      proofProjectId: 'bosphorus-atlas',
      proofLabel: { en: 'Al-Bosphorus Elevation Atlas', ar: 'أطلس طبوغرافية البوسفور' },
    },
    {
      id: 'web-app-building',
      label: { en: 'Web & App Dev', ar: 'تطوير الويب' },
      creativeScore: 80,
      technicalScore: 95,
      balancedScore: 90,
      philosophy: {
        en: 'Shipping resilient, fast React + TypeScript + Supabase applications where design craft is preserved down to the final production pixel.',
        ar: 'بناء تطبيقات React و TypeScript و Supabase سريعة ومستقرة تحافظ على دقة التصميم حتى آخر بكسل في الإنتاج.',
      },
      deliverables: [
        { en: 'Full-Stack Web Apps on Vercel + Supabase', ar: 'تطبيقات متكاملة على Vercel و Supabase' },
        { en: 'Interactive HTML5 Canvas Experiences', ar: 'تجارب Canvas تفاعلية عالية الأداء' },
      ],
      tools: ['React', 'Vercel', 'Supabase', 'GitHub'],
      proofProjectId: 'home-optical',
      proofLabel: { en: 'Digital Product Lab', ar: 'مختبر المنتجات الرقمية' },
    },
    {
      id: 'ai-workflows',
      label: { en: 'AI Workflows', ar: 'سير عمل الذكاء الاصطناعي' },
      creativeScore: 94,
      technicalScore: 94,
      balancedScore: 95,
      philosophy: {
        en: 'Treating generative AI as a precision darkroom amplifier—always art-directed, upscaled, and hand-finished to human editorial standards.',
        ar: 'توظيف الذكاء الاصطناعي التوليدي كمضخّم إبداعي دقيق يخضع دائماً للتوجيه الفني واللمسة اليدوية التحريرية.',
      },
      deliverables: [
        { en: 'Hybrid AI + Screen-Print Editorial Pipelines', ar: 'مسارات إنتاج هجينة للطباعة والتحرير' },
        { en: 'Rapid Concept-to-Code Prototypes', ar: 'تحويل المفاهيم إلى تطبيقات حية بسرعة قياسية' },
      ],
      tools: ['Google AI Studio', 'Google Antigravity', 'Magnific AI'],
      proofProjectId: 'tayarat-waraq',
      proofLabel: { en: 'Tayarat Waraq Relaunch', ar: 'إعادة إطلاق طيارات ورق' },
    },
    {
      id: 'commercial-assets',
      label: { en: 'Commercial Assets', ar: 'الأصول التجارية' },
      creativeScore: 91,
      technicalScore: 85,
      balancedScore: 90,
      philosophy: {
        en: 'Engineering clean, layered, globally licensable vector packs, PSD mockups, and templates built for working agencies and publishers.',
        ar: 'إنتاج حزم فيكتور وقوالب ونماذج PSD منظمة وجاهزة للترخيص التجاري للوكالات والمصممين حول العالم.',
      },
      deliverables: [
        { en: 'Scalable Vector Packs & Icon Systems', ar: 'حزم فيكتور وأنظمة أيقونات قابلة للتوسع' },
        { en: 'Smart-Object PSD Mockup Suites', ar: 'مجموعات نماذج PSD ذكية وعالية الدقة' },
      ],
      tools: ['Illustrator', 'Photoshop', 'Magnific AI'],
      proofProjectId: 'noor-roast',
      proofLabel: { en: 'Magnific Commercial Packs', ar: 'حزم متجر Magnific' },
    },
  ],

  designProjects: [
    {
      id: 'tayarat-waraq',
      title: {
        en: 'Tayarat Waraq Magazine',
        ar: 'مجلة طيارات ورق',
      },
      subtitle: {
        en: 'Issue 106 Relaunch · Cultural & Puzzle A4 Monograph',
        ar: 'إعادة إطلاق العدد 106 · مجلة ثقافية وألغاز بمقاس A4',
      },
      discipline: 'Editorial',
      year: '2026',
      client: { en: 'Tayarat Waraq Publishing', ar: 'دار طيارات ورق للنشر' },
      clientLogoId: 'tayarat',
      role: { en: 'Founder, Art Director & Editorial Designer', ar: 'المؤسس والمدير الفني ومصمم التحرير' },
      format: { en: 'A4 Print (64 Pages) + Digital Collector Edition', ar: 'طباعة A4 (64 صفحة) + نسخة رقمية للمقتنين' },
      deliverables: [
        { en: '106-Issue Heritage Continuity System', ar: 'نظام استمرارية إرث 106 أعداد' },
        { en: 'Zakzouk Recurring Puzzle Mascot Refresh', ar: 'تطوير شخصية الألغاز المحبوبة "زقزوق"' },
        { en: 'Hybrid AI + Handcrafted Screen-Print Aesthetics', ar: 'دمج سير عمل الذكاء الاصطناعي بخامة السكرين برنت' },
      ],
      software: ['Adobe InDesign', 'Adobe Photoshop', 'Adobe Illustrator', 'Magnific AI'],
      visualTheme: 'tayarat-waraq',
      beforeLabel: { en: 'Raw Grid & Sketch Wireframe', ar: 'الشبكة التحريرية والاسكتش الأولي' },
      afterLabel: { en: 'Issue 106 Screen-Print Cover', ar: 'غلاف العدد 106 بطابع السكرين برنت' },
      challenge: {
        en: 'After 105 beloved heritage print issues originally produced in 2014, relaunching Issue 106 demanded honoring nostalgic ink warmth while speaking to a visually fluent 2026 audience.',
        ar: 'بعد 105 أعداد مطبوعة محبوبة أُنتجت عام 2014، تطلّب إطلاق العدد 106 الحفاظ على دفء الحبر والحنين مع مخاطبة ذائقة بصرية معاصرة لعام 2026.',
      },
      concept: {
        en: 'We fused a handcrafted 3-color screen-print editorial aesthetic with modern AI-assisted illustration refinement, anchoring every puzzle spread around the iconic mascot "Zakzouk".',
        ar: 'دمجنا جمالية طباعة الشاشة الحريرية اليدوية مع تحسين الرسوم بالذكاء الاصطناعي، مع جعل شخصية "زقزوق" المحور البصري لصفحات الألغاز.',
      },
      execution: {
        en: 'Rebuilt the modular A4 Arabic/Latin InDesign grid, developed custom risograph halftone grain actions in Photoshop, and elevated cover illustrations to crisp 300 DPI print readiness via Magnific AI.',
        ar: 'أعدنا بناء شبكة InDesign لمقاس A4، وطوّرنا خامات حبر طباعية مخصصة في Photoshop، ورفعنا دقة رسوم الأغلفة لجاهزية الطباعة الفاخرة عبر Magnific AI.',
      },
      outcome: {
        en: 'Revived a decade-spanning cultural publication with a signature collector aesthetic, cutting cover-to-press production time by 45% while elevating tactile print richness.',
        ar: 'إحياء مطبوعة ثقافية عريقة بهوية فنية لا تُنسى، مع اختصار وقت الإنتاج للطباعة بنسبة 45% ورفع جودة الإخراج البصري.',
      },
      featuredSpan: 'wide',
    },
    {
      id: 'home-optical',
      title: {
        en: 'Home Optical',
        ar: 'هوم أوبتيكال — Home Optical',
      },
      subtitle: {
        en: 'Minimalist Geometric H+O Monogram & Luxury White Packaging',
        ar: 'شعار هندسي مسطح H+O وتصميم تغليف أبيض فاخر',
      },
      discipline: 'Branding',
      year: '2025',
      client: { en: 'Home Optical Eyewear', ar: 'هوم أوبتيكال للبصريات' },
      clientLogoId: 'home-optical',
      role: { en: 'Lead Brand & Packaging Designer', ar: 'مصمم الهوية والتغليف الرئيسي' },
      format: { en: 'Brand System · Rigid Box · Luxury Paper Bag', ar: 'نظام هوية · علبة صلبة · حقيبة ورقية فاخرة' },
      deliverables: [
        { en: 'Flat Geometric H+O Optical Monogram', ar: 'شعار هندسي مسطح يدمج حرفي H و O' },
        { en: 'Matte Pure White Rigid Eyewear Box', ar: 'علبة نظارات صلبة باللون الأبيض المطفي الفاخر' },
        { en: 'Embossed Paper Bag & Microfiber Cloth Suite', ar: 'حقيبة ورقية بارزة ومناديل عدسات متناسقة' },
      ],
      software: ['Adobe Illustrator', 'Adobe Photoshop', 'Blender'],
      visualTheme: 'home-optical',
      beforeLabel: { en: 'Flat Geometric H+O Monogram Grid', ar: 'الشبكة الهندسية المسطحة للشعار' },
      afterLabel: { en: 'Luxury White Box & Paper Bag Suite', ar: 'التغليف الأبيض الفاخر والحقيبة الورقية' },
      challenge: {
        en: 'Eyewear retail is crowded with ornate serif emblems. Home Optical needed an architectural, effortless identity that communicates precision optics and quiet domestic luxury.',
        ar: 'سوق البصريات مزدحم بالشعارات المزخرفة. احتاجت Home Optical إلى هوية معمارية هادئة تعبّر عن دقة العدسات والفخامة البسيطة.',
      },
      concept: {
        en: 'Interlocked a razor-clean geometric "H" bridge directly into an optical circular "O" lens silhouette, engineered on a strict 1:8 stroke ratio for effortless debossing.',
        ar: 'دمجنا جسر حرف H الهندسي مباشرة داخل دائرة حرف O المستوحاة من عدسة النظارة، وفق نسبة سماكة دقيقة مثالية للطباعة الغائرة.',
      },
      execution: {
        en: 'Translated the flat monogram onto uncoated cotton-white rigid boxes and bespoke matte paper bags with subtle blind deboss, obsidian foil accents, and custom Blender studio lighting renders.',
        ar: 'طبّقنا الشعار على علب قطنية بيضاء فاخرة وحقائب ورقية مطفية مع طباعة غائرة ولمسات سوداء داكنة وتصيير استوديو في Blender.',
      },
      outcome: {
        en: 'Delivered a cohesive boutique unboxing system that increased retail shelf recall and positioned Home Optical alongside European architectural eyewear labels.',
        ar: 'تجربة فتح علبة فاخرة ومتماسكة عزّزت حضور العلامة التجارية ووضعتها في مصاف دور البصريات المعمارية الأوروبية.',
      },
      featuredSpan: 'wide',
    },
    {
      id: 'bosphorus-atlas',
      title: {
        en: 'Al-Bosphorus Elevation Atlas',
        ar: 'أطلس طبوغرافية البوسفور',
      },
      subtitle: {
        en: 'QGIS Shaded-Relief Cartographic Collector Prints',
        ar: 'لوحات خرائط طبوغرافية مطبوعة باستخدام QGIS',
      },
      discipline: 'Print',
      year: '2025',
      client: { en: 'Atlas GeoLab Edition', ar: 'إصدار أطلس جيولاب' },
      clientLogoId: 'atlas-geo',
      role: { en: 'Cartographic Art Director & GIS Designer', ar: 'مصمم خرائط ومخرج فني' },
      format: { en: '50×70cm Archival Giclée Print Series', ar: 'سلسلة طباعة فنية مقاس 50×70 سم' },
      deliverables: [
        { en: 'Multi-Directional Hillshade Elevation Models', ar: 'نماذج تظليل طبوغرافي متعددة الاتجاهات' },
        { en: 'Gold Foil Contour Bathymetry Overlay', ar: 'خطوط كونتور وأعماق بحرية بطباعة ذهبية' },
      ],
      software: ['QGIS', 'Blender', 'Adobe Illustrator', 'Adobe Photoshop'],
      visualTheme: 'bosphorus-atlas',
      beforeLabel: { en: 'Raw QGIS Vector & DEM Contours', ar: 'بيانات QGIS الخام وخطوط الارتفاع' },
      afterLabel: { en: 'Obsidian & Molten Gold Print Poster', ar: 'الملصق الفني بالأسود والذهب المصهور' },
      challenge: {
        en: 'Most GIS maps look strictly utilitarian. This series sought to turn real satellite elevation datasets of the Bosphorus Strait into museum-grade framed wall art.',
        ar: 'تبدو معظم خرائط GIS تقنية وجافة. هدفت هذه السلسلة إلى تحويل بيانات الارتفاع الفضائية لمضيق البوسفور إلى أعمال فنية للمقتنين.',
      },
      concept: {
        en: 'Rendered 10-meter terrain elevation with dramatic low-angle amber sun azimuth in Blender over obsidian bathymetric water contours.',
        ar: 'تصيير التضاريس بدقة 10 أمتار تحت زاوية شمس كهرمانية منخفضة في Blender فوق أعماق مائية داكنة.',
      },
      execution: {
        en: 'Processed SRTM elevation rasters and coastline shapefiles in QGIS, sculpted micro-relief lighting in Blender, and set JetBrains Mono coordinate legends in Illustrator.',
        ar: 'معالجة ملفات الارتفاع والسواحل في QGIS، ونحت إضاءة التضاريس في Blender، وتنسيق الإحداثيات الطباعية في Illustrator.',
      },
      outcome: {
        en: 'Sold out its inaugural limited print run of 150 numbered editions and sparked custom cartographic commissions.',
        ar: 'نفاد الإصدار المحدود الأول البالغ 150 نسخة مرقمة وفتح باب طلبات الخرائط الفنية المخصصة.',
      },
      featuredSpan: 'standard',
    },
    {
      id: 'noor-roast',
      title: {
        en: 'Noor Specialty Roast',
        ar: 'محمصة نور المختصة',
      },
      subtitle: {
        en: 'Tactile Espresso Tin Packaging & Origin Typographic System',
        ar: 'تغليف علب القهوة المختصة ونظام طباعة المناشئ',
      },
      discipline: 'Packaging',
      year: '2024',
      client: { en: 'Noor Coffee Roasters', ar: 'محمصة نور للقهوة' },
      clientLogoId: 'noor-roast',
      role: { en: 'Packaging & Visual Identity Designer', ar: 'مصمم الهوية والتغليف' },
      format: { en: '250g Matte Tin · Drip Box · Tasting Cards', ar: 'علبة 250 جم · صندوق تقطير · بطاقات تذوق' },
      deliverables: [
        { en: 'Modular Origin & Altitude Label System', ar: 'نظام ملصقات معياري للمنشأ والارتفاع' },
        { en: 'Warm Terracotta & Espresso Foil Palette', ar: 'لوحة ألوان القهوة المحمصة والرقائق النحاسية' },
      ],
      software: ['Adobe Illustrator', 'Adobe Photoshop', 'Blender'],
      visualTheme: 'noor-roast',
      beforeLabel: { en: 'Flat Die-Line & Typography Blueprint', ar: 'مخطط القص الطباعي وتوزيع الخطوط' },
      afterLabel: { en: 'Matte Embossed Coffee Tin & Sleeve', ar: 'علبة القهوة المطفية مع الطباعة البارزة' },
      challenge: {
        en: 'Create a scalable packaging architecture for 12 rotating single-origin micro-lots without incurring prohibitive custom print runs per harvest.',
        ar: 'ابتكار نظام تغليف مرن لـ 12 محصول قهوة موسمي دون تكاليف طباعة باهظة لكل دفعة جديدة.',
      },
      concept: {
        en: 'Designed one iconic matte obsidian canister paired with interchangeable copper-stamped belly bands carrying roast telemetry and altitude curves.',
        ar: 'تصميم علبة داكنة موحدة وأيقونية مع أشرطة قابلة للتبديل مطبوعة بالنحاس تحمل بيانات التحميص ومنحنى الارتفاع.',
      },
      execution: {
        en: 'Built exact packaging die-lines in Illustrator and produced commercial studio mockups and shelf renders in Blender and Photoshop.',
        ar: 'بناء مخططات القص الدقيقة في Illustrator وإنتاج تصييرات واقعية للتسويق في Blender و Photoshop.',
      },
      outcome: {
        en: 'Reduced per-origin packaging cost by 38% while giving the brand an unmistakable presence across 24 specialty cafés.',
        ar: 'خفض تكلفة تغليف كل محصول بنسبة 38% مع منح العلامة حضوراً لافتاً في 24 مقهى مختصاً.',
      },
      featuredSpan: 'standard',
    },
    {
      id: 'anatolia-isometric',
      title: {
        en: 'Golden Harvest Isometric Pack',
        ar: 'حزمة الحصاد الذهبي الأيزومترية',
      },
      subtitle: {
        en: 'Stylized Casual Farm Game Worlds & Modular Vector Props',
        ar: 'عوالم ألعاب المزرعة الأيزومترية وأصول الفيكتور المعيارية',
      },
      discipline: 'Illustration',
      year: '2026',
      client: { en: 'Anatolia Play Studio', ar: 'استوديو أناضول للألعاب' },
      clientLogoId: 'anatolia-play',
      role: { en: 'Game Art Director & Asset Pipeline Lead', ar: 'مدير فن الألعاب ومصمم خط الأصول' },
      format: { en: '120+ Modular Isometric Tiles · SVG & 4K PNG', ar: 'أكثر من 120 بلاطة أيزومترية بدقة 4K و SVG' },
      deliverables: [
        { en: 'True 30° Isometric Grid Architecture', ar: 'معمارية شبكة أيزومترية دقيقة بزاوية 30 درجة' },
        { en: 'Day-to-Golden-Hour Lighting Sprite States', ar: 'حالات إضاءة متعددة من النهار حتى الساعة الذهبية' },
      ],
      software: ['Blender', 'Adobe Illustrator', 'Adobe Photoshop', 'Magnific AI'],
      visualTheme: 'anatolia-isometric',
      beforeLabel: { en: '30° Isometric Wireframe Blockout', ar: 'المخطط الشبكي الأيزومتري الأولي' },
      afterLabel: { en: 'Final Lit Golden-Hour Diorama Tile', ar: 'البلاطة النهائية بإضاءة الساعة الذهبية' },
      challenge: {
        en: 'Casual farm simulation games require hundreds of interlocking structures and crops that read clearly at tiny mobile sizes while staying warm and handcrafted.',
        ar: 'تتطلب ألعاب المزرعة مئات المباني والمحاصيل المترابطة التي تبدو واضحة على شاشات الهواتف مع الحفاظ على طابع فني دافئ.',
      },
      concept: {
        en: 'Combined clean Blender orthographic 3D blockouts with hand-painted warm sunlit textures and razor-crisp Illustrator vector trim passes.',
        ar: 'دمجنا نماذج Blender ثلاثية الأبعاد مع خامات دافئة مرسومة بعناية ولمسات فيكتور حادة في Illustrator.',
      },
      execution: {
        en: 'Standardized camera angles, shadow bake angles, and color LUTs so every barn, windmill, wheat plot, and stone path snaps seamlessly onto the game grid.',
        ar: 'توحيد زوايا الكاميرا والظلال ولوحة الألوان بحيث تتطابق كل حظيرة وطاحونة وحقل قمح بسلاسة تامة على شبكة اللعبة.',
      },
      outcome: {
        en: 'Accelerated game level art production 3× and spawned a top-performing commercial asset collection.',
        ar: 'تسريع إنتاج فن مراحل اللعبة بمقدار 3 أضعاف وإطلاق مجموعة أصول تجارية ناجحة.',
      },
      featuredSpan: 'standard',
    },
    {
      id: 'kinetix-editorial',
      title: {
        en: 'Kinetix Biennial Monograph',
        ar: 'كتالوج بينالي كينيتكس الفني',
      },
      subtitle: {
        en: 'Swiss-Inspired Bilingual Exhibition Identity & Wayfinding',
        ar: 'هوية معرض فني ثنائية اللغة وتصميم الإرشادات المكانية',
      },
      discipline: 'Editorial',
      year: '2024',
      client: { en: 'Kinetix Cultural Press', ar: 'مطبعة كينيتكس الثقافية' },
      clientLogoId: 'kinetix-press',
      role: { en: 'Editorial & Exhibition Art Director', ar: 'مدير فني للمعرض والمطبوعات' },
      format: { en: '240-Page Exhibition Catalog & Poster System', ar: 'كتالوج 240 صفحة ونظام ملصقات' },
      deliverables: [
        { en: 'Dual-Script Arabic/English Typographic Grid', ar: 'شبكة طباعة متوازنة للعربية والإنجليزية' },
        { en: 'Kinetic Poster Series & Gallery Signage', ar: 'سلسلة ملصقات حركية ولوحات إرشادية' },
      ],
      software: ['Adobe InDesign', 'Figma', 'Adobe Illustrator'],
      visualTheme: 'kinetix-editorial',
      beforeLabel: { en: 'Baseline Typographic Column Grid', ar: 'الشبكة العمودية وخطوط الأساس' },
      afterLabel: { en: 'Final Exhibition Spread & Foil Cover', ar: 'الصفحات النهائية والغلاف المطبوع' },
      challenge: {
        en: 'Unify right-to-left Arabic essays and left-to-right English curatorial notes inside a single mirrored Swiss grid without visual imbalance.',
        ar: 'توحيد المقالات العربية من اليمين لليسار مع النصوص الإنجليزية داخل شبكة سويسرية متناظرة دون أي خلل بصري.',
      },
      concept: {
        en: 'Engineered a central spine axis where Arabic and English essays mirror each other across rhythmic amber rule lines and generous darkroom margins.',
        ar: 'هندسة محور مركزي تتناظر حوله النصوص العربية والإنجليزية مع خطوط كهرمانية دقيقة وهوامش واسعة مريحة للعين.',
      },
      execution: {
        en: 'Set paired IBM Plex Sans Arabic and Syne display hierarchies in InDesign with automated optical margin alignment and dual pagination.',
        ar: 'تأسيس تسلسل طباعي متناغم بين IBM Plex Sans Arabic و Syne في InDesign مع ترقيم مزدوج متقن.',
      },
      outcome: {
        en: 'Featured in regional editorial design annuals and adopted as the biennial’s permanent visual architecture.',
        ar: 'اختير الكتالوج ضمن أبرز إصدارات التصميم التحريري الإقليمية واعتُمد كهوية دائمة للبينالي.',
      },
      featuredSpan: 'standard',
    },
  ],

  digitalApps: [
    {
      id: 'car-gps',
      index: '01',
      title: {
        en: 'Car GPS Companion & Telemetry HUD',
        ar: 'تطبيق رفيق السيارة وتتبع GPS الذكي',
      },
      tagline: {
        en: 'Real-time vehicle route telemetry, geofence alerts, and trip analytics on Vercel + Supabase.',
        ar: 'تتبع لحظي لمسارات المركبة، تنبيهات النطاق الجغرافي، وتحليلات الرحلات عبر Vercel و Supabase.',
      },
      status: 'LIVE',
      urlDisplay: 'telemetry.car-companion.app',
      liveUrl: 'https://vercel.com/',
      githubUrl: 'https://github.com/',
      previewType: 'car-gps',
      techStack: ['React', 'TypeScript', 'Supabase PostGIS', 'Vercel Edge', 'QGIS Layers'],
      highlights: [
        {
          en: 'Live PostGIS coordinate streaming with sub-second geofence state transitions',
          ar: 'بث إحداثيات PostGIS لحظياً مع تنبيهات نطاق جغرافي فورية',
        },
        {
          en: 'Dark-cockpit night-vision amber HUD engineered for zero windshield glare',
          ar: 'واجهة ليلية كهرمانية مصممة لتقليل إجهاد العين أثناء القيادة',
        },
        {
          en: 'Exportable GPX/GeoJSON trip logs compatible directly with QGIS analysis',
          ar: 'تصدير سجلات الرحلات بصيغ GPX و GeoJSON المتوافقة مع QGIS',
        },
      ],
      architecture: [
        {
          id: 'fe',
          stage: { en: 'Frontend HUD', ar: 'واجهة المستخدم' },
          tech: 'React + Framer Motion',
          detail: {
            en: 'Responsive cockpit telemetry interface with vector route replay and interactive waypoints.',
            ar: 'واجهة قيادة متجاوبة مع إعادة عرض المسار ونقاط التوقف التفاعلية.',
          },
        },
        {
          id: 'auth',
          stage: { en: 'Auth & API', ar: 'المصادقة والربط' },
          tech: 'Supabase Auth + RLS',
          detail: {
            en: 'Row-level security isolating each driver’s telemetry history and geofence rules.',
            ar: 'حماية على مستوى الصفوف تضمن خصوصية بيانات كل سائق ومساراته.',
          },
        },
        {
          id: 'db',
          stage: { en: 'Spatial DB', ar: 'قاعدة البيانات' },
          tech: 'PostgreSQL + PostGIS',
          detail: {
            en: 'Indexed geospatial trip tables with realtime WebSocket subscriptions.',
            ar: 'جداول جغرافية مفهرسة مع اشتراكات لحظية عبر WebSocket.',
          },
        },
        {
          id: 'edge',
          stage: { en: 'Edge Hosting', ar: 'الاستضافة الطرفية' },
          tech: 'Vercel Global Edge',
          detail: {
            en: 'Instant CI/CD deployments from GitHub with zero-downtime rollbacks.',
            ar: 'نشر فوري ومستمر من GitHub بأعلى سرعة استجابة عالمياً.',
          },
        },
      ],
      clientLogoId: 'horizon-auto',
    },
    {
      id: 'isometric-farm',
      index: '02',
      title: {
        en: 'Golden Harvest — Isometric Farm Lab',
        ar: 'الحصاد الذهبي — مختبر المزرعة الأيزومترية',
      },
      tagline: {
        en: 'Interactive isometric tile placement canvas and Blender-to-Web game asset pipeline.',
        ar: 'لوحة بناء أيزومترية تفاعلية وخط إنتاج أصول ألعاب من Blender إلى الويب.',
      },
      status: 'PROTOTYPE',
      urlDisplay: 'play.golden-harvest.lab',
      liveUrl: 'https://vercel.com/',
      githubUrl: 'https://github.com/',
      previewType: 'isometric-farm',
      techStack: ['HTML5 Canvas', 'React', 'Blender Pipeline', 'TypeScript', 'Tailwind'],
      highlights: [
        {
          en: 'Click any tile on the live isometric diamond grid to inspect, plant, or upgrade structures',
          ar: 'انقر على أي بلاطة أيزومترية لمعاينة المحاصيل أو تطوير المباني مباشرة',
        },
        {
          en: 'Automated sprite-sheet metadata pipeline uniting Blender renders with web hit-testing',
          ar: 'نظام أتمتة يربط تصيير Blender بدقة التفاعل على شبكة الويب',
        },
        {
          en: '60fps GPU-composited tile elevation and resource yield economy simulator',
          ar: 'محاكي اقتصاد موارد وحركة سلسة بسرعة 60 إطاراً في الثانية',
        },
      ],
      architecture: [
        {
          id: 'fe',
          stage: { en: 'Isometric Engine', ar: 'محرك الشبكة' },
          tech: 'React + Isometric Grid',
          detail: {
            en: 'Mathematical screen-to-tile diamond projection with instant hover elevation.',
            ar: 'إسقاط رياضي دقيق للشبكة الماسية مع استجابة فورية للتحويم والنقر.',
          },
        },
        {
          id: 'art',
          stage: { en: '3D Asset Bake', ar: 'تجهيز الأصول' },
          tech: 'Blender + Magnific AI',
          detail: {
            en: 'Consistent 30° orthographic lighting passes exported to crisp transparent sprites.',
            ar: 'تصيير متسق بزاوية 30 درجة وإضاءة دافئة موحدة لجميع المباني.',
          },
        },
        {
          id: 'state',
          stage: { en: 'Economy State', ar: 'منطق الموارد' },
          tech: 'TypeScript Store',
          detail: {
            en: 'Deterministic harvest timers, gold yields, and tile adjacency bonuses.',
            ar: 'حسابات دقيقة لأوقات الحصاد والمكافآت والذهب المكتسب.',
          },
        },
        {
          id: 'edge',
          stage: { en: 'Web Delivery', ar: 'النشر السحابي' },
          tech: 'Vercel + Static CDN',
          detail: {
            en: 'Zero-install browser playability optimized for desktop and touch tablets.',
            ar: 'تجربة لعب فورية عبر المتصفح دون تثبيت على الحاسوب والأجهزة اللوحية.',
          },
        },
      ],
      clientLogoId: 'anatolia-play',
    },
    {
      id: 'tayarat-archive',
      index: '03',
      title: {
        en: 'Tayarat Waraq Digital Archive',
        ar: 'الأرشيف الرقمي لمجلة طيارات ورق',
      },
      tagline: {
        en: 'Interactive 106-issue magazine vault with Zakzouk puzzle previewer and search index.',
        ar: 'خزنة رقمية تفاعلية لـ 106 أعداد مع مستعرض ألغاز زقزوق وفهرس بحث فوري.',
      },
      status: 'LIVE',
      urlDisplay: 'archive.tayaratwaraq.com',
      liveUrl: 'https://vercel.com/',
      githubUrl: 'https://github.com/',
      previewType: 'tayarat-archive',
      techStack: ['React', 'Supabase Storage', 'Tailwind CSS', 'Google AI Studio'],
      highlights: [
        {
          en: 'Catalogs all 105 heritage 2014 issues alongside the newly relaunched Issue 106',
          ar: 'أرشفة كاملة لـ 105 أعداد من عام 2014 إلى جانب العدد 106 الجديد',
        },
        {
          en: 'Built-in interactive mini puzzle mode featuring Zakzouk’s signature word challenges',
          ar: 'وضع ألغاز تفاعلي مدمج يضم تحديات شخصية زقزوق المحبوبة',
        },
        {
          en: 'Bilingual RTL/LTR typography reader engineered for print-like comfort on screens',
          ar: 'قارئ مريح ثنائي اللغة يحاكي دفء الورق المطبوع على الشاشات',
        },
      ],
      architecture: [
        {
          id: 'fe',
          stage: { en: 'Editorial Reader', ar: 'قارئ المجلة' },
          tech: 'React + RTL Typography',
          detail: {
            en: 'Smooth spread inspector with issue filtering and Zakzouk puzzle drawer.',
            ar: 'مستعرض صفحات سلس مع تصفية الأعداد ودرج ألغاز تفاعلي.',
          },
        },
        {
          id: 'auth',
          stage: { en: 'Subscriber Gate', ar: 'إدارة القراء' },
          tech: 'Supabase Auth',
          detail: {
            en: 'Collector pass access for Issue 106 high-res PDF and bonus puzzles.',
            ar: 'صلاحيات للمقتنين لتحميل النسخ عالية الدقة والألغاز الإضافية.',
          },
        },
        {
          id: 'db',
          stage: { en: 'Issue Catalog', ar: 'فهرس الأعداد' },
          tech: 'PostgreSQL Full-Text',
          detail: {
            en: 'Instant Arabic & English search across titles, puzzle types, and release years.',
            ar: 'بحث فوري بالعربية والإنجليزية عبر العناوين والسنوات.',
          },
        },
        {
          id: 'edge',
          stage: { en: 'Asset CDN', ar: 'توزيع الصفحات' },
          tech: 'Vercel + Edge Cache',
          detail: {
            en: 'Cached cover thumbnails and progressive spread loading.',
            ar: 'تخزين مؤقت سريع للأغلفة وتحميل تدريجي للصفحات.',
          },
        },
      ],
      clientLogoId: 'tayarat',
    },
    {
      id: 'spatial-gis',
      index: '04',
      title: {
        en: 'Spatial Cartography & Layer Inspector',
        ar: 'مختبر الخرائط المكانية وطبقات الارتفاع',
      },
      tagline: {
        en: 'Browser-based QGIS layer composer for toggling elevation contours, hydrography, and print crops.',
        ar: 'أداة متصفح لمعاينة طبقات QGIS وتبديل خطوط الكونتور والمسطحات المائية وإطارات الطباعة.',
      },
      status: 'CONCEPT',
      urlDisplay: 'gis.atlas-studio.dev',
      liveUrl: 'https://vercel.com/',
      githubUrl: 'https://github.com/',
      previewType: 'spatial-gis',
      techStack: ['QGIS', 'GeoJSON', 'React', 'SVG Cartography', 'Google Antigravity'],
      highlights: [
        {
          en: 'Toggle real-time topography, bathymetry, and transit vector overlays inside the preview',
          ar: 'تبديل فوري لطبقات التضاريس والأعماق البحرية والشبكات الحضرية',
        },
        {
          en: 'Calculates live print DPI scale bars and A1/A2/50×70cm crop margins',
          ar: 'حساب مباشر لمقياس الرسم ودقة الطباعة لمقاسات الملصقات الفنية',
        },
        {
          en: 'Bridges desktop QGIS workflows with client-friendly browser proofing',
          ar: 'جسر عملي بين QGIS المكتبي ومراجعة العملاء الفورية عبر المتصفح',
        },
      ],
      architecture: [
        {
          id: 'fe',
          stage: { en: 'Vector Canvas', ar: 'لوحة الخرائط' },
          tech: 'React + SVG Layers',
          detail: {
            en: 'Razor-sharp vector layer blending with instant toggle controls.',
            ar: 'دمج طبقات فيكتور فائقة الوضوح مع أزرار تبديل فورية.',
          },
        },
        {
          id: 'gis',
          stage: { en: 'GIS Prep', ar: 'معالجة البيانات' },
          tech: 'QGIS + GDAL',
          detail: {
            en: 'Simplifies raw DEM contours and coastline shapefiles for crisp web rendering.',
            ar: 'تبسيط بيانات الارتفاع والسواحل لضمان سرعة العرض على الويب.',
          },
        },
        {
          id: 'db',
          stage: { en: 'Preset Store', ar: 'حفظ الإعدادات' },
          tech: 'Supabase JSONB',
          detail: {
            en: 'Stores custom client color themes, bounding boxes, and print annotations.',
            ar: 'حفظ ألوان العملاء وإحداثيات القص والملاحظات الفنية.',
          },
        },
        {
          id: 'edge',
          stage: { en: 'Client Proofing', ar: 'مراجعة العميل' },
          tech: 'Vercel Preview Links',
          detail: {
            en: 'Shareable proof URLs before committing to fine-art giclée printing.',
            ar: 'روابط مراجعة تفاعلية قبل اعتماد الطباعة الفنية النهائية.',
          },
        },
      ],
      clientLogoId: 'atlas-geo',
    },
  ],

  experiences: [
    {
      id: 'exp-1',
      role: {
        en: 'Principal Creative Technologist & Independent Art Director',
        ar: 'خبير تكنولوجيا إبداعية ومدير فني مستقل',
      },
      organization: {
        en: 'Independent Studio · Malik Mehmetoglu',
        ar: 'استوديو مستقل · مالك مهمت أوغلو',
      },
      clientLogoId: 'home-optical',
      employmentType: { en: 'Founder · Global Remote', ar: 'مؤسس · عمل عن بُعد عالمياً' },
      category: 'web-tech',
      period: '2023 — Present',
      location: { en: 'Istanbul, Türkiye', ar: 'إسطنبول، تركيا' },
      summary: {
        en: 'Directing luxury brand identities, commercial stock asset ecosystems, and AI-accelerated web applications for founders and publishers.',
        ar: 'قيادة مشاريع الهويات البصرية الفاخرة وأصول التصميم التجارية وتطوير تطبيقات الويب المعززة بالذكاء الاصطناعي للمؤسسين والناشرين.',
      },
      achievements: [
        { en: 'Launched Home Optical identity & packaging suite', ar: 'إطلاق هوية وتغليف Home Optical الفاخر' },
        { en: 'Architected Car GPS Companion on Vercel + Supabase', ar: 'تصميم وبناء تطبيق تتبع GPS على Vercel و Supabase' },
        { en: 'Published 240+ commercial assets on Magnific', ar: 'نشر أكثر من 240 أصل تصميم تجاري على Magnific' },
      ],
      tools: ['React', 'Supabase', 'Vercel', 'Blender', 'Illustrator', 'Google AI Studio'],
      story: {
        en: 'Built a tightly integrated solo studio workflow combining traditional print craft with modern cloud stacks (GitHub, Vercel, Supabase) and generative art direction—allowing a single creative lead to take concepts from logo sketch to live deployed product.',
        ar: 'تأسيس منهجية عمل متكاملة تجمع بين حرفة الطباعة والتصميم الكلاسيكي وتقنيات السحابة الحديثة، مما يتيح تحويل الفكرة من اسكتش مبدئي إلى منتج رقمي حي ومتكامل.',
      },
    },
    {
      id: 'exp-2',
      role: {
        en: 'Founder & Editorial Art Director',
        ar: 'المؤسس والمدير الفني للتحرير',
      },
      organization: {
        en: 'Tayarat Waraq Magazine',
        ar: 'مجلة طيارات ورق الثقافية',
      },
      clientLogoId: 'tayarat',
      employmentType: { en: 'Publisher · Print & Digital', ar: 'ناشر · مطبوع ورقمي' },
      category: 'publishing',
      period: '2014 — 2016 · Relaunched 2026',
      location: { en: 'Regional Print Distribution', ar: 'توزيع مطبوع إقليمي' },
      summary: {
        en: 'Created, art-directed, and published 105 print issues of an A4 cultural & puzzle magazine, recently revived with Issue 106’s handcrafted screen-print & AI workflow.',
        ar: 'تأسيس وإخراج ونشر 105 أعداد مطبوعة من مجلة ثقافية وألغاز بمقاس A4، مع إعادة إحيائها في العدد 106 بجمالية السكرين برنت والذكاء الاصطناعي.',
      },
      achievements: [
        { en: '106+ A4 print & collector issues published', ar: 'أكثر من 106 أعداد مطبوعة ومنشورة' },
        { en: 'Created recurring cultural mascot "Zakzouk"', ar: 'ابتكار شخصية الألغاز المحبوبة "زقزوق"' },
        { en: '45% faster editorial production in 2026 relaunch', ar: 'تسريع دورة الإنتاج بنسبة 45% في إعادة الإطلاق' },
      ],
      tools: ['InDesign', 'Photoshop', 'Illustrator', 'Magnific AI'],
      story: {
        en: 'Tayarat Waraq taught me the discipline of relentless publishing deadlines, tactile typography, and building beloved characters. Returning for Issue 106 united a decade of design maturity with contemporary creative technology.',
        ar: 'علّمتني تجربة طيارات ورق انضباط النشر المستمر وحساسية الطباعة وبناء الشخصيات القريبة من القراء، وجاء العدد 106 ليجمع خبرة عقد كامل مع أحدث التقنيات الإبداعية.',
      },
    },
    {
      id: 'exp-3',
      role: {
        en: 'Senior Brand & Spatial Cartography Designer',
        ar: 'مصمم هويات بصرية وخرائط مكانية أول',
      },
      organization: {
        en: 'Atlas GeoLab & Visual Collective',
        ar: 'أطلس جيولاب للتصميم والخرائط',
      },
      clientLogoId: 'atlas-geo',
      employmentType: { en: 'Lead Consultant · Hybrid', ar: 'مستشار رئيسي · هجين' },
      category: 'creative',
      period: '2020 — 2023',
      location: { en: 'Istanbul · Europe Clients', ar: 'إسطنبول · عملاء أوروبا' },
      summary: {
        en: 'Combined QGIS geospatial datasets, Blender 3D lighting, and editorial typography to deliver cartographic publications, wayfinding systems, and brand identities.',
        ar: 'دمج بيانات QGIS المكانية وإضاءة Blender والطباعة التحريرية لإنتاج أطالس فنية وأنظمة إرشاد وهويات بصرية.',
      },
      achievements: [
        { en: 'Produced 18+ high-resolution elevation print editions', ar: 'إنتاج أكثر من 18 إصدار خرائط طبوغرافية فنية' },
        { en: 'Standardized QGIS-to-Blender relief shader pipeline', ar: 'توحيد خط إنتاج التضاريس بين QGIS و Blender' },
        { en: 'Led bilingual identity systems for 9 cultural institutions', ar: 'قيادة هويات ثنائية اللغة لـ 9 مؤسسات ثقافية' },
      ],
      tools: ['QGIS', 'Blender', 'Illustrator', 'InDesign'],
      story: {
        en: 'Bridged cartographers and visual designers by turning raw satellite shapefiles into evocative visual narratives—serving architectural studios, museums, and mobility startups.',
        ar: 'مدّ جسر إبداعي بين مهندسي الخرائط والمصممين بتحويل البيانات الفضائية الجافة إلى قصص بصرية غنية للمتاحف وشركات التنقل.',
      },
    },
    {
      id: 'exp-4',
      role: {
        en: 'Visual Designer & Commercial Packaging Lead',
        ar: 'مصمم بصري وقائد تصميم التغليف التجاري',
      },
      organization: {
        en: 'Levant Craft & Brand House',
        ar: 'دار ليفانت للهوية والتغليف',
      },
      clientLogoId: 'levant-print',
      employmentType: { en: 'Full-Time · On-site', ar: 'دوام كامل · حضوري' },
      category: 'creative',
      period: '2017 — 2020',
      location: { en: 'Amman & Regional Studios', ar: 'عمّان واستوديوهات إقليمية' },
      summary: {
        en: 'Led packaging architecture, pre-press color supervision, and retail identity rollouts for specialty food, eyewear, and cultural retail brands.',
        ar: 'قيادة تصميم التغليف والإشراف على ألوان ما قبل الطباعة وإطلاق هويات التجزئة للعلامات المختصة.',
      },
      achievements: [
        { en: 'Delivered 30+ retail packaging lines to press', ar: 'تسليم أكثر من 30 خط تغليف تجاري للطباعة' },
        { en: 'Cut print revision cycles by 32% with 3D mockups', ar: 'خفض تعديلات الطباعة 32% باستخدام النماذج ثلاثية الأبعاد' },
      ],
      tools: ['Illustrator', 'Photoshop', 'InDesign', 'Figma'],
      story: {
        en: 'Spent years on press floors checking Pantone drawdowns, paper gsm weights, and embossing dies—experience that still informs every tactile surface I design digitally today.',
        ar: 'سنوات من العمل المباشر داخل المطابع لفحص درجات Pantone وأوزان الورق وقوالب التكسير، وهي خبرة لا تزال تصنع الفارق في كل تصميم رقمي أبتكره اليوم.',
      },
    },
    {
      id: 'exp-5',
      role: {
        en: 'Game Asset & Creative Stock Contributor',
        ar: 'مصمم أصول ألعاب ومساهم محتوى تجاري',
      },
      organization: {
        en: 'Magnific Storefront & Indie Game Commissions',
        ar: 'متجر Magnific ومشاريع الألعاب المستقلة',
      },
      clientLogoId: 'anatolia-play',
      employmentType: { en: 'Commercial Licensing · Freelance', ar: 'ترخيص تجاري · عمل حر' },
      category: 'freelance',
      period: '2021 — Present',
      location: { en: 'Global Digital Marketplaces', ar: 'الأسواق الرقمية العالمية' },
      summary: {
        en: 'Designing licensable isometric game props, editorial illustration packs, and luxury PSD mockups downloaded by thousands of global creatives.',
        ar: 'تصميم أصول ألعاب أيزومترية وحزم رسوم توضيحية ونماذج PSD فاخرة مرخصة لآلاف المصممين حول العالم.',
      },
      achievements: [
        { en: '18,400+ commercial asset downloads worldwide', ar: 'أكثر من 18,400 تحميل تجاري للأصول عالمياً' },
        { en: '120+ modular isometric tiles for casual farm sims', ar: 'أكثر من 120 بلاطة أيزومترية لألعاب المزرعة' },
      ],
      tools: ['Blender', 'Illustrator', 'Photoshop', 'Magnific AI'],
      story: {
        en: 'Building commercial libraries demands obsessive layer hygiene, scalable vector paths, and art direction that remains distinctive even when customized by other studios.',
        ar: 'بناء المكتبات التجارية يتطلب تنظيماً فائقاً للطبقات ومسارات فيكتور نظيفة وتوجيهاً فنياً يحتفظ بتميزه عند استخدامه من استوديوهات أخرى.',
      },
    },
  ],

  clientLogos: [
    {
      id: 'tayarat',
      name: 'Tayarat Waraq',
      year: '2014–2026',
      category: { en: 'Editorial Publishing', ar: 'النشر التحريري' },
      emblemType: 'tayarat',
      targetSection: 'design',
      filterKey: 'Editorial',
    },
    {
      id: 'home-optical',
      name: 'Home Optical',
      year: '2025',
      category: { en: 'Brand & Packaging', ar: 'الهوية والتغليف' },
      emblemType: 'home-optical',
      targetSection: 'design',
      filterKey: 'Branding',
    },
    {
      id: 'atlas-geo',
      name: 'Atlas GeoLab',
      year: '2023–2025',
      category: { en: 'GIS & Cartography', ar: 'الخرائط ونظم GIS' },
      emblemType: 'atlas-geo',
      targetSection: 'design',
      filterKey: 'Print',
    },
    {
      id: 'horizon-auto',
      name: 'Horizon Mobility',
      year: '2026',
      category: { en: 'GPS Web Telemetry', ar: 'تطبيقات تتبع GPS' },
      emblemType: 'horizon-auto',
      targetSection: 'lab',
      filterKey: 'car-gps',
    },
    {
      id: 'noor-roast',
      name: 'Noor Roast Co.',
      year: '2024',
      category: { en: 'Specialty Packaging', ar: 'تغليف القهوة' },
      emblemType: 'noor-roast',
      targetSection: 'design',
      filterKey: 'Packaging',
    },
    {
      id: 'anatolia-play',
      name: 'Anatolia Play',
      year: '2025–2026',
      category: { en: 'Isometric Game Art', ar: 'فن الألعاب الأيزومتري' },
      emblemType: 'anatolia-play',
      targetSection: 'lab',
      filterKey: 'isometric-farm',
    },
    {
      id: 'kinetix-press',
      name: 'Kinetix Press',
      year: '2024',
      category: { en: 'Exhibition Monograph', ar: 'مطبوعات المعارض' },
      emblemType: 'kinetix-press',
      targetSection: 'design',
      filterKey: 'Editorial',
    },
    {
      id: 'levant-print',
      name: 'Levant Craft',
      year: '2018–2020',
      category: { en: 'Retail Print Systems', ar: 'أنظمة طباعة التجزئة' },
      emblemType: 'levant-print',
      targetSection: 'experience',
    },
    {
      id: 'nomad-cloud',
      name: 'Nomad Cloud',
      year: '2025',
      category: { en: 'Full-Stack Web', ar: 'تطبيقات سحابية' },
      emblemType: 'nomad-cloud',
      targetSection: 'lab',
      filterKey: 'spatial-gis',
    },
    {
      id: 'med-visuals',
      name: 'MedVisuals Lab',
      year: '2023',
      category: { en: '3D Visualization', ar: 'التصيير ثلاثي الأبعاد' },
      emblemType: 'med-visuals',
      targetSection: 'design',
      filterKey: 'Illustration',
    },
  ],

  certificates: [
    {
      id: 'cert-gis',
      title: {
        en: 'Applied Geospatial Cartography & QGIS Architecture',
        ar: 'الكارتوغرافيا المكانية التطبيقية وهندسة QGIS',
      },
      issuer: { en: 'OpenGeo Spatial Institute', ar: 'معهد OpenGeo للنظم المكانية' },
      date: '2025',
      credentialId: 'OGS-2025-8841-MM',
      category: { en: 'GIS & Spatial', ar: 'خرائط و GIS' },
      verifyUrl: 'https://qgis.org/',
      summary: {
        en: 'Advanced vector styling, DEM hillshading, PostGIS spatial queries, and print-ready cartographic layout pipelines.',
        ar: 'تغطية متقدمة لتصميم الطبقات وتظليل الارتفاعات واستعلامات PostGIS وتجهيز الخرائط للطباعة الفنية.',
      },
    },
    {
      id: 'cert-ai-web',
      title: {
        en: 'Full-Stack AI-Assisted Product Engineering',
        ar: 'هندسة المنتجات الرقمية بالذكاء الاصطناعي',
      },
      issuer: { en: 'Cloud Builders Academy', ar: 'أكاديمية مطوري السحابة' },
      date: '2026',
      credentialId: 'CBA-2026-4190-FS',
      category: { en: 'Web & Cloud', ar: 'ويب وسحابة' },
      verifyUrl: 'https://vercel.com/',
      summary: {
        en: 'End-to-end architecture using React, TypeScript, Supabase PostgreSQL Row-Level Security, and Vercel Edge deployment.',
        ar: 'تصميم معماري متكامل باستخدام React و TypeScript وحماية Supabase والنشر السحابي عبر Vercel.',
      },
    },
    {
      id: 'cert-brand',
      title: {
        en: 'Swiss Editorial Systems & Bilingual Type Direction',
        ar: 'الأنظمة التحريرية السويسرية وإخراج الخطوط ثنائية اللغة',
      },
      issuer: { en: 'International Typography Guild', ar: 'رابطة الطباعة والتايبوغرافي الدولية' },
      date: '2024',
      credentialId: 'ITG-2024-7723-ED',
      category: { en: 'Editorial & Brand', ar: 'تحرير وهوية' },
      verifyUrl: 'https://www.behance.net/',
      summary: {
        en: 'Mastery of optical Arabic-Latin script pairing, baseline grids, pre-press ink trapping, and luxury monograph construction.',
        ar: 'إتقان التناغم البصري بين الخط العربي واللاتيني وشبكات الأساس وتقنيات الطباعة الفاخرة.',
      },
    },
    {
      id: 'cert-3d',
      title: {
        en: 'Stylized 3D Look-Dev & Blender Isometric Worlds',
        ar: 'التوجيه البصري ثلاثي الأبعاد والعوالم الأيزومترية في Blender',
      },
      issuer: { en: 'CgCraft Studio Certification', ar: 'شهادة استوديو CgCraft' },
      date: '2025',
      credentialId: 'CGC-2025-3092-3D',
      category: { en: '3D & Game Art', ar: 'ثلاثي الأبعاد وألعاب' },
      verifyUrl: 'https://www.blender.org/',
      summary: {
        en: 'Studio shader crafting, isometric camera calibration, photorealistic packaging lighting, and lightweight web asset baking.',
        ar: 'بناء الخامات وإضاءة الاستوديو ومعايرة الكاميرا الأيزومترية وتجهيز الأصول للألعاب والويب.',
      },
    },
  ],

  awards: [
    {
      id: 'aw-editorial',
      title: {
        en: 'Distinction in Independent Editorial Revival',
        ar: 'جائزة التميز في إحياء النشر التحريري المستقل',
      },
      body: { en: 'MENA Print & Monograph Council', ar: 'مجلس الطباعة والمطبوعات الفنية بالشرق الأوسط' },
      year: '2026',
      category: { en: 'Editorial Design', ar: 'التصميم التحريري' },
      winningProjectId: 'tayarat-waraq',
      winningProjectTitle: { en: 'Tayarat Waraq Magazine — Issue 106', ar: 'مجلة طيارات ورق — العدد 106' },
      winningProjectSection: 'design',
    },
    {
      id: 'aw-packaging',
      title: {
        en: 'Gold Merit · Minimalist Luxury Packaging',
        ar: 'الميدالية الذهبية · التغليف الفاخر البسيط',
      },
      body: { en: 'Eurasia Brand & Identity Awards', ar: 'جوائز أوراسيا للهوية والعلامات التجارية' },
      year: '2025',
      category: { en: 'Brand & Packaging', ar: 'الهوية والتغليف' },
      winningProjectId: 'home-optical',
      winningProjectTitle: { en: 'Home Optical H+O Identity', ar: 'هوية وتغليف Home Optical' },
      winningProjectSection: 'design',
    },
    {
      id: 'aw-spatial',
      title: {
        en: 'Featured Spatial Cartography Craft',
        ar: 'تكريم الإبداع في الكارتوغرافيا المكانية',
      },
      body: { en: 'GeoDesign Annual Showcase', ar: 'معرض GeoDesign السنوي للخرائط' },
      year: '2025',
      category: { en: 'GIS & Print Art', ar: 'خرائط وطباعة فنية' },
      winningProjectId: 'bosphorus-atlas',
      winningProjectTitle: { en: 'Al-Bosphorus Elevation Atlas', ar: 'أطلس طبوغرافية البوسفور' },
      winningProjectSection: 'design',
    },
    {
      id: 'aw-interactive',
      title: {
        en: 'Creative Technologist Spotlight · Interactive HUD',
        ar: 'اختيار التميز للتكنولوجيا الإبداعية · واجهات القيادة',
      },
      body: { en: 'Digital Craft & Web Guild', ar: 'رابطة الحرفة الرقمية وتطبيقات الويب' },
      year: '2026',
      category: { en: 'Web & Product Lab', ar: 'تطبيقات ومنتجات رقمية' },
      winningProjectId: 'car-gps',
      winningProjectTitle: { en: 'Car GPS Companion Architecture', ar: 'تطبيق رفيق السيارة GPS' },
      winningProjectSection: 'lab',
    },
  ],

  socials: [
    {
      id: 'behance',
      platform: 'Behance',
      handle: '@malikmehmetoglu',
      url: 'https://www.behance.net/',
      description: { en: 'Full visual case studies & editorial spreads', ar: 'دراسات الحالة الكاملة والصفحات التحريرية' },
    },
    {
      id: 'magnific',
      platform: 'Magnific',
      handle: 'Contributor Store',
      url: 'https://magnific.com/',
      description: { en: 'Commercial vectors, mockups & templates', ar: 'فيكتور ونماذج PSD وقوالب للترخيص التجاري' },
    },
    {
      id: 'github',
      platform: 'GitHub',
      handle: '@malik-studio',
      url: 'https://github.com/',
      description: { en: 'Web apps, GIS scripts & interactive builds', ar: 'تطبيقات الويب وأكواد الخرائط والتجارب التفاعلية' },
    },
    {
      id: 'linkedin',
      platform: 'LinkedIn',
      handle: 'in/malikmehmetoglu',
      url: 'https://www.linkedin.com/',
      description: { en: 'Executive network & creative leadership', ar: 'الشبكة المهنية والقيادة الإبداعية' },
    },
    {
      id: 'instagram',
      platform: 'Instagram',
      handle: '@malik.visuals',
      url: 'https://www.instagram.com/',
      description: { en: 'Work-in-progress prints, 3D & Zakzouk sketches', ar: 'كواليس الطباعة والنمذجة ثلاثية الأبعاد ورسوم زقزوق' },
    },
    {
      id: 'x',
      platform: 'X',
      handle: '@malik_builds',
      url: 'https://x.com/',
      description: { en: 'Notes on AI design systems & shipping apps', ar: 'أفكار حول التصميم بالذكاء الاصطناعي وبناء التطبيقات' },
    },
    {
      id: 'youtube',
      platform: 'YouTube',
      handle: 'Malik Creative Lab',
      url: 'https://www.youtube.com/',
      description: { en: 'Breakdown reels of Blender, QGIS & web builds', ar: 'شروحات ومقاطع لـ Blender و QGIS وتطبيقات الويب' },
    },
  ],
};

export const UI_STRINGS = {
  nav: {
    work: { en: 'Work', ar: 'الأعمال' },
    lab: { en: 'Digital Lab', ar: 'المختبر الرقمي' },
    arsenal: { en: 'Arsenal', ar: 'الأدوات' },
    journey: { en: 'Journey', ar: 'المسيرة' },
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
    journeyKicker: { en: '06. The Living Scroll Thread', ar: '06. خط المسيرة المهنية الحي' },
    journeyTitle: { en: 'Work History & Organizations', ar: 'الخبرات المهنية والمؤسسات' },
    journeySub: {
      en: 'Scroll downward to trace the illuminated career spine across publishing, branding, GIS, and web engineering.',
      ar: 'مرّر للأسفل لتتبع مسار الخبرة المضيء بين النشر والهوية والخرائط وهندسة الويب.',
    },
    logosKicker: { en: '07. Collaborations & Trust', ar: '07. الشركاء والمؤسسات' },
    logosTitle: { en: 'Organizations & Brands Crafted With', ar: 'مؤسسات وعلامات تشرفت بالعمل معها' },
    credentialsKicker: { en: '08. Vault & Recognition', ar: '08. خزنة الشهادات والجوائز' },
    credentialsTitle: { en: 'Certificates Vault & Awards Hall', ar: 'الشهادات المعتمدة وقاعة الجوائز' },
    portalsKicker: { en: '09. Storefront, Portfolio & Direct Line', ar: '09. المتجر التجاري والتواصل المباشر' },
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
