import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Globe, 
  Check, 
  X, 
  HelpCircle, 
  TrendingUp, 
  Award, 
  Zap, 
  Flame, 
  Scale, 
  ShieldAlert, 
  Sparkles, 
  Dumbbell, 
  Layers, 
  Lock, 
  VolumeX, 
  Volume2,
  RefreshCw 
} from "lucide-react";
import { Language } from "../translations";
import { UserProfile } from "../types";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";

interface AppComparisonProps {
  profile: UserProfile;
  onAddPoints: (points: number) => void;
  language: Language;
}

// Translations dictionary internal to this module
const MODULE_TRANSLATIONS: Record<Language, {
  tabTitle: string;
  tabSub: string;
  selectorTitle: string;
  comparisonTableTitle: string;
  featureLabel: string;
  apexLabel: string;
  worldAppLabel: string;
  competitorSelect: string;
  benchmarkTitle: string;
  benchmarkSub: string;
  targetProfileTitle: string;
  bodyWeightLabel: string;
  dailyCalories: string;
  macroRatio: string;
  matchScore: string;
  claimBonusBtn: string;
  bonusLabel: string;
  featureTelemetry: string;
  featureAICoach: string;
  featureMultilingual: string;
  featureEquipmentVision: string;
  featureProgressRoadmap: string;
  featureSubscription: string;
  whoopDesc: string;
  myfitnesspalDesc: string;
  stravaDesc: string;
  nikeDesc: string;
  athleanDesc: string;
  eliteStandardPowerlifter: string;
  eliteStandardEndurance: string;
  eliteStandardPhysique: string;
  eliteStandardCalisthenics: string;
  comparativeVerdict: string;
  verdictReady: string;
}> = {
  en: {
    tabTitle: "WORLD-CLASS APP BENCHMARK",
    tabSub: "Contrasting APEX architectural standards against elite fitness platforms and professional standards.",
    selectorTitle: "Select Top-Tier Fitness App to Contrast",
    comparisonTableTitle: "COMPETITIVE ARCHITECTURAL GAP ANALYSIS",
    featureLabel: "Structural Capability",
    apexLabel: "APEX SYSTEM",
    worldAppLabel: "COMPARATIVE APP",
    competitorSelect: "Selected Competitor App",
    benchmarkTitle: "ELITE HUMAN PHYSIQUE BENCHMARK",
    benchmarkSub: "Map your personal biometric metrics against legendary world-class athletic archetype parameters.",
    targetProfileTitle: "Elite Athletic Standard Architype",
    bodyWeightLabel: "Optimal Target Weight Range",
    dailyCalories: "Recommended Caloric Base",
    macroRatio: "Ideal Protein Benchmark",
    matchScore: "Biometric Synergy Compatibility",
    claimBonusBtn: "CLAIM ALIGNMENT XP (+120 PTS)",
    bonusLabel: "Bonus claimed! +120 PTS credited.",
    whoopDesc: "Whoop 4.0 focuses heavily on passive strain scoring, but charges $30/month subscription with zero customized training/nutrition roadmap constructors.",
    myfitnesspalDesc: "MyFitnessPal provides a large database for calorie entry but lacks integrated AI Tactical coaching and physical gym machinery vision scanner.",
    stravaDesc: "Strava dominates cardiovascular mapping for runners, but ignores progressive resistance guidelines and compound structural strength planning.",
    nikeDesc: "Nike Run Club provides linear guides but misses personalized real-time telemetry analytics and adaptive nutritional forecasting models.",
    athleanDesc: "Athlean-X delivers stellar science-based training advice, but locks premium routines behind a paywall and offers no real-time telemetry inputs.",
    featureTelemetry: "Real-Time Telemetry Tracking",
    featureAICoach: "AI Tactical Bio-Coach",
    featureMultilingual: "Localized Multi-Scripts (EN/AM/TI/AR/ES)",
    featureEquipmentVision: "Gym Hardware Scanner Visual Form",
    featureProgressRoadmap: "Deployable Progression Roadmaps",
    featureSubscription: "No Subscription / Always Open",
    eliteStandardPowerlifter: "Olympic Powerlifter (Lasha Talakhadze Standard)",
    eliteStandardEndurance: "Ultra-Endurance Runner (Eliud Kipchoge Standard)",
    eliteStandardPhysique: "Golden-Era Classic Physique (Arnold Standard)",
    eliteStandardCalisthenics: "Master Gymnast / Calisthenics Archer",
    comparativeVerdict: "APEX VERDICT:",
    verdictReady: "APEX delivers superior architectural flexibility with offline sandbox resilience, zero-fee dynamic scaling, and localized East-African and Arabic coaching logic."
  },
  am: {
    tabTitle: "የዓለም ደረጃ የመተግበሪያዎች ንጽጽር",
    tabSub: "የአፕክስን የቴክኖሎጂ ደረጃ ከዓለማችን ምርጥ የስፖርት መተግበሪያዎች እና ከታላላቅ አትሌቶች ጋር ያነጻጽሩ።",
    selectorTitle: "ሊያነጻጽሩት የሚፈልጉትን መተግበሪያ ይምረጡ",
    comparisonTableTitle: "የባህሪያት እና የቴክኖሎጂ Gap ትንተና",
    featureLabel: "የስርዓት ዝርዝር ባህሪ",
    apexLabel: "አፕክስ ሲስተም",
    worldAppLabel: "የንጽጽር መተግበሪያ",
    competitorSelect: "የተመረጠው መተግበሪያ",
    benchmarkTitle: "የላቀ የአትሌቶች ባዮሜትሪክ መለኪያ",
    benchmarkSub: "የራስዎን የሰውነት መለኪያ በዓለም ደረጃ ካሉ ታዋቂ የስፖርት ባልደረቦች ጋር ያዛምዱ።",
    targetProfileTitle: "የስፖርት ዝና ደረጃ ማዕቀፍ",
    bodyWeightLabel: "ተስማሚ የክብደት መጠን",
    dailyCalories: "የሚመከር የዕለት ካሎሪ",
    macroRatio: "ተስማሚ የፕሮቲን መጠን",
    matchScore: "የባዮሜትሪክ ተኳኋኝነት ውጤት",
    claimBonusBtn: "ተኳኋኝነት ጉርሻ ተቀበል (+120 ነጥቦች)",
    bonusLabel: "ጉርሻ ተቀብለዋል! +120 ነጥቦች ተጨምረዋል።",
    whoopDesc: "Whoop 4.0 በየዕለቱ የሰውነት ውጥረትን ይከታተላል፣ ነገር ግን በወር $30 ክፍያ የሚጠይቅ ሲሆን ምንም ዓይነት ብጁ የአመጋገብ እና ስልጠና ዕቅድ መስሪያ የለውም።",
    myfitnesspalDesc: "MyFitnessPal ካሎሪ ለመመዝገብ የሚረዳ ቢሆንም ብጁ የአይ ታክቲካል አሰልጣኝ እና የስፖርት ማሽኖች መቃኛ ቴክኖሎጂ የለውም።",
    stravaDesc: "Strava ለሩጫ እና ሳይክል እጅግ በጣም ጥሩ ቢሆንም የጥንካሬ እና የጡንቻ ማሳደጊያ ስልጠናዎችን ችላ ይላል።",
    nikeDesc: "Nike Run Club መሰረታዊ መመሪያዎችን ቢሰጥም የቀጥታ የሰውነት መለኪያዎችን እና ብጁ የአመጋገብ እቅዶችን አያካትትም።",
    athleanDesc: "Athlean-X ሳይንሳዊ ስፖርታዊ እቅዶችን ያካተተ ቢሆንም፣ የሚጠይቀው ክፍያ ከፍተኛ ነው፤ የቀጥታ የጤና መቆጣጠሪያም የለውም።",
    featureTelemetry: "የቀጥታ የባዮሜትሪክ መለኪያ",
    featureAICoach: "የአይ ታክቲካል ዋና አሰልጣኝ",
    featureMultilingual: "ከበርካታ ቋንቋዎች (አማርኛ/ትግርኛ/አረብኛ/እንግሊዘኛ) ጋር መጣጣሙ",
    featureEquipmentVision: "የመሳሪያዎች ባርኮድ መቃኛ ቪዲዮ",
    featureProgressRoadmap: "ሊፈጠሩ የሚችሉ ብጁ የልማት ግቦች",
    featureSubscription: "ምንም ክፍያ የሌለው / ሁልጊዜ ክፍት",
    eliteStandardPowerlifter: "የኦሎምፒክ ኃይለኛ ክብደት አንሺ (ላሻ ታላኻዚ)",
    eliteStandardEndurance: "የረጅም ርቀት ሯጭ (ኤሊውድ ኪፕቾጌ)",
    eliteStandardPhysique: "የወርቃማው ዘመን ጡንቻ አወቃቀር (አርኖልድ ስታንዳርድ)",
    eliteStandardCalisthenics: "የካሊስቴኒክስ እና ጂምናስቲክስ ባለሙያ",
    comparativeVerdict: "የአፕክስ ፍርድ፡",
    verdictReady: "አፕክስ ያለ ምንም ክፍያ ሙሉ በሙሉ በነጻ የሚሰራ፣ የአካባቢ ቋንቋዎችን ባማከለ መልኩ የሚሰራ እና የተሟላ ቴክኖሎጂን የያዘ ልዩ መተግበሪያ ነው።"
  },
  ti: {
    tabTitle: "ናይ ዓለም ደረጃ መተግበሪያታት ንጽጽር",
    tabSub: "ናይ ኣፕክስ ቴክኖሎጂ ካብ ዓለምና ካብ ዝበለጹ መተግበሪያታትን ካብ ፍሉጣት ሰብ ሞያን ብኸመይ ከምዝፈልይ ይገምግሙ።",
    selectorTitle: "ክተርእይዎ ዝደለኹም መተግበሪያ ይምረጡ",
    comparisonTableTitle: "ናይ ባህርያትን ቴክኖሎጅን ፍልልይ ትንተና",
    featureLabel: "ናይቲ ስርዓት ዝርዝር ባህሪ",
    apexLabel: "ኣፕክስ ስርዓት",
    worldAppLabel: "መወዳደሪ መተግበሪያ",
    competitorSelect: "ዝተመርጸ መተግበሪያ",
    benchmarkTitle: "ናይ ዝበለጹ ሰባት ባዮሜትሪክ መለክዒ",
    benchmarkSub: "ናይ ውልቂ መለክዒኹም ካብ ዓለምና ካብ ዝበለጹ ኣትሌታት ምስ መለክዒኦም ኣነጻጽሩ።",
    targetProfileTitle: "ናይ ስፖርት ደረጃታት ማዕቀፍ",
    bodyWeightLabel: "ዝበለጸ ታርጌት ክብደት",
    dailyCalories: "ዝምከር መዓልታዊ ካሎሪ",
    macroRatio: "ዝግባእ ናይ ፕሮቲን መዐቀኒ",
    matchScore: "ናይ ባዮሜትሪክ ተኳኋኝነት ውጽኢት",
    claimBonusBtn: "ናይ ተኳኋኝነት ቦነስ ውሰድ (+120 ነጥብታት)",
    bonusLabel: "ቦነስ ተቐቢልኩም! +120 ነጥብታት ተወሲኹ።",
    whoopDesc: "Whoop 4.0 ዕለታዊ ናይ ሰውነት ድካም ይከታተል፣ ግና በቢመዓልቱ $30 ክፍሊት ይሓትት፤ ዝተዳለወ ናይ ስልጠናን መግብን መደብ የብሉን።",
    myfitnesspalDesc: "MyFitnessPal ካሎሪ ንምምዝጋብ ይሕግዝ፣ ግና ናይ ኣይ ታክቲካል ኣሰልጣኝን ናይ ስፖርት መሳርሒታት መቃነዪ የብሉን።",
    stravaDesc: "Strava ንጎዮን ብሽክለታን ጽቡቕ እዩ፣ ግና ናይ ሓይሊ ስልጠናታትን ምዕባለ መገዲታትን ዕሽሽ ይብል ዜሮ ሓይሊ።",
    nikeDesc: "Nike Run Club መምርሒታት ይህብ ግና ናይ ቀጥታ መላኽዕን ባዮሜትሪክ ውጽኢታትን ኣየካትትን።",
    athleanDesc: "Athlean-X ሳይንሳዊ ፍልጠት ይህብ ግና ክፍሊቱ ብጣዕሚ ልዑል እዩ፣ ናይ ቀጥታ ባዮሜትሪክ መቆጻጸሪ ድማ የብሉን።",
    featureTelemetry: "ናይ ቀጥታ ባዮሜትሪክ መለክዒ",
    featureAICoach: "ናይ ኣይ ታክቲካል ኣሰልጣኒ",
    featureMultilingual: "ካብ ቋንቋታት (ትግርኛ/ኣማርኛ/ዓረብኛ/እንግሊዘኛ) ዝሰማማዕ",
    featureEquipmentVision: "ናይ መሳርሒ ባርኮድ መቃነዪ ብቪድዮ",
    featureProgressRoadmap: "ክፍጠሩ ዝኽእሉ ናይ ምዕባለ ሸቶታት",
    featureSubscription: "ናጻ ዝኾነ / ኩሉ ግዜ ክፉት",
    eliteStandardPowerlifter: "ናይ ኦሎምፒክ ሓይሊ ክብደት ኣልዓሊ (ላሻ ታላኻዚ)",
    eliteStandardEndurance: "ናይ ነዊሕ ርሕቀት ጉያ ኣትሌት (ኤሊውድ ኪፕቾጌ)",
    eliteStandardPhysique: "ወርቃማ ዘመን ጭዋዳ ምሕናጽ (ኣርኖልድ)",
    eliteStandardCalisthenics: "ናይ ካሊስቴኒክስን ጂምናስቲክስን ሰብ ሞያ",
    comparativeVerdict: "ናይ ኣፕክስ ውሳነ፡",
    verdictReady: "ኣፕክስ ብሕታዊ ዝኾነ ናይ ኣይ ኣሰልጣኒ ዘለዎ፣ ምስ ናይ ከባቢ ቋንቋታት ዝሰማማዕን ንኹሉ ብናጻ ዝህብን ፍሉይ መተግበሪያ እዩ።"
  },
  ar: {
    tabTitle: "مقارنة التطبيق بالمعايير العالمية",
    tabSub: "تحليل تباين البنية البرمجية والميزات الرياضية لأبيكس مقابل أشهر التطبيقات العالمية ونخبة الرياضيين.",
    selectorTitle: "اختر تطبيقاً عالمياً للمقارنة بنظامنا الرياضي",
    comparisonTableTitle: "التحليل الفني للفجوات والميزات الهيكلية",
    featureLabel: "الميزة والمواصفات",
    apexLabel: "نظام أبيكس الرياضي",
    worldAppLabel: "التطبيق العالمي المقابل",
    competitorSelect: "المنافس المختار",
    benchmarkTitle: "مقياس مقارنة البنية الجسدية مع النخبة",
    benchmarkSub: "أدخل وقارن معايير قياسات جسمك الشخصية مع أساطير الرياضة وأبطال العالم التاريخيين.",
    targetProfileTitle: "النموذج والأيقونة الرياضية المستهدفة",
    bodyWeightLabel: "الوزن المستهدف المثالي للتناسق",
    dailyCalories: "السعرات الحرارية اليومية الموصى بها",
    macroRatio: "مقياس عتبة البروتين اليومي",
    matchScore: "نسبة التوافق الهيكلية الحيوية",
    claimBonusBtn: "الحصول على مكافأة التوافق (+120 نقطة)",
    bonusLabel: "تم الحصول على المكافأة بنجاح! تم قيد +120 نقطة إضافية لعضويتك.",
    whoopDesc: "يركز ووب Whoop 4.0 كلياً على الضغط العصبي والنبض، باشتراك شهري صامت يبلغ 30 دولاراً لكنه يفتقر لأي مولد بروتوكولات تدريب أو وجبات.",
    myfitnesspalDesc: "يوفر ماي فيتنس بال MyFitnessPal قاعدة تدوين سعرات كبيرة وضخمة، لكنه يفتقر بالكامل إلى مدرب تكتيكي محلي مدمج أو ماسح للأدوات الرياضية.",
    stravaDesc: "يهيمن سترافا Strava على تتبع نبض الجري والدراجات الهوائية، ولكنه يتجاهل تماماً تخطيط المقاومة التقدمية أو بناء الكتلة العضلية والقوة في النادي.",
    nikeDesc: "يقدم نايكي ران كلوب Nike Run Club خريطة حركية جيدة للمبتدئين، لكنه يقصي التحليلات البيومترية المتقدمة الدقيقة ولا يعتني بالاستجابة الغذائية.",
    athleanDesc: "يوفر أثلين-إكس Athlean-X استشارات تشريحية ونظرية رائعة، ولكنه يغلق الجداول الممتازة خلف جدار دفع مكلف ومقيد ولا يربطها بالنبض في الوقت الحقيقي.",
    featureTelemetry: "تتبع المؤشرات البيومترية المباشرة بدقة",
    featureAICoach: "المدرب التكتيكي المعزز بـ Gemini الذكي",
    featureMultilingual: "التحليل باللغات الحية (العربية/الأمهرية/التغرينية/الإنجليزية)",
    featureEquipmentVision: "كاميرا فحص الأجهزة ومحاكاة الفيديو",
    featureProgressRoadmap: "توليد وبناء خرائط طريق مخصصة ونشطة",
    featureSubscription: "مجاني ومفتوح دائمًا وخالٍ من الاشتراكات",
    eliteStandardPowerlifter: "ربّاع أولمبي حائز على الذهب (لاشا تالاخادزه)",
    eliteStandardEndurance: "عداء الماراثون الأسطوري (إيليود كيبشوجي)",
    eliteStandardPhysique: "بطل العصر الذهبي لكمال الأجسام كلاسيك (أرنولد شوارزنيجر)",
    eliteStandardCalisthenics: "أستاذ حركات الجمباز والوزن الحر (كاليسثينيكس أرشر)",
    comparativeVerdict: "قرار ونظرة أبيكس للتطوير:",
    verdictReady: "يقدم أبيكس بنية برمجية فائقة تتيح دمج المؤشرات البيومترية وتوليد خطط تغذية باللغات المحلية دون اشتراكات مالية مقيدة."
  },
  es: {
    tabTitle: "BENCHMARK DE CLASE MUNDIAL",
    tabSub: "Contrasta los estándares arquitectónicos de APEX frente a las plataformas de fitness de élite y los atletas de clase mundial.",
    selectorTitle: "Selecciona una Aplicación de Élite para Contrastar",
    comparisonTableTitle: "ANÁLISIS DE BRECHAS CAPACITIVAS COMPETITIVAS",
    featureLabel: "Capacidad Estructural",
    apexLabel: "SISTEMA APEX",
    worldAppLabel: "APLICACIÓN MUNDIAL",
    competitorSelect: "Competidor Seleccionado",
    benchmarkTitle: "BENCHMARK DE FISIOLOGÍA DE ÉLITE",
    benchmarkSub: "Compara tu biometría actual frente a los parámetros de leyendas y arquetipos deportivos de nivel olímpico.",
    targetProfileTitle: "Arquetipo Deportivo de Élite de Referencia",
    bodyWeightLabel: "Rango de Peso Óptimo de Enfoque",
    dailyCalories: "Base Calórica Diaria Sugerida",
    macroRatio: "Umbral Proteico de Referencia",
    matchScore: "Compatibilidad de Sinergia Biométrica",
    claimBonusBtn: "RECLAMAR XP DE ALINEACIÓN (+120 PTS)",
    bonusLabel: "¡Puntos reclamados! Se han acreditado +120 PTS.",
    whoopDesc: "Whoop 4.0 sobresale en rastrear la fatiga y esfuerzo, pero cobra una suscripción mensual de $30 USD sin ofrecer planificación de fuerza progresiva.",
    myfitnesspalDesc: "MyFitnessPal cuenta con una extensa base de datos nutricional, pero carece de un coach táctico de IA integrado y escáner de visión de maquinaria.",
    stravaDesc: "Strava domina en mapas de resistencia y ciclismo, pero ignora completamente las directrices de hipertrofia y planificación de fuerza compuesta.",
    nikeDesc: "Nike Run Club provee guías atractivas de carrera, pero pasa por alto los datos biométricos integrados y el pronóstico de macros ajustados.",
    athleanDesc: "Athlean-X entrega excelente teoría kinesiología, pero mantiene sus mejores bloques bloqueados bajo un muro de pago duro y caro.",
    featureTelemetry: "Monitoreo Biométrico en Tiempo Real",
    featureAICoach: "Coach Táctico de IA Inteligente",
    featureMultilingual: "Idioma Localizado Multiescritura (EN/AM/TI/AR/ES)",
    featureEquipmentVision: "Escaneo Visual de Máquinas de Gimnasio",
    featureProgressRoadmap: "Hitos de Progreso Dinámicos Desplegables",
    featureSubscription: "Completamente Gratis y Sin Suscripciones",
    eliteStandardPowerlifter: "Powerlifter Olímpico de Élite (Lasha Talakhadze)",
    eliteStandardEndurance: "Corredor Olímpico de Maratón (Eliud Kipchoge)",
    eliteStandardPhysique: "Físico Clásico de la Era Dorada (Arnold)",
    eliteStandardCalisthenics: "Maestro de Calistenia & Fuerza Relativa",
    comparativeVerdict: "DICTAMEN APEX:",
    verdictReady: "APEX ofrece adaptabilidad estructural en múltiples idiomas y capacidades sin costo de suscripción, integrando IA, biometría y visión analítica en tiempo real."
  }
};

const SHIELD_BENCHMARKS = [
  {
    id: "powerlifter",
    nameKey: "eliteStandardPowerlifter",
    optimalWeight: "130kg - 165kg",
    optimalCals: 5800,
    optimalProtein: "260g",
    features: { power: 100, stamina: 35, execution: 98, diet: 95 }
  },
  {
    id: "marathon",
    nameKey: "eliteStandardEndurance",
    optimalWeight: "54kg - 62kg",
    optimalCals: 3400,
    optimalProtein: "125g",
    features: { power: 30, stamina: 100, execution: 99, diet: 92 }
  },
  {
    id: "gold_physique",
    nameKey: "eliteStandardPhysique",
    optimalWeight: "88kg - 105kg",
    optimalCals: 4200,
    optimalProtein: "220g",
    features: { power: 85, stamina: 60, execution: 95, diet: 98 }
  },
  {
    id: "calisthenics_archer",
    nameKey: "eliteStandardCalisthenics",
    optimalWeight: "68kg - 76kg",
    optimalCals: 2800,
    optimalProtein: "160g",
    features: { power: 78, stamina: 82, execution: 97, diet: 88 }
  }
];

export default function AppComparison({ profile, onAddPoints, language }: AppComparisonProps) {
  const t = MODULE_TRANSLATIONS[language] || MODULE_TRANSLATIONS.en;

  const [selectedCompetitor, setSelectedCompetitor] = useState<"whoop" | "myfitnesspal" | "strava" | "nike" | "athlean">("whoop");
  const [selectedBenchmarkId, setSelectedBenchmarkId] = useState<string>("gold_physique");
  const [userCustomWeight, setUserCustomWeight] = useState<number>(profile.weight || 75);
  const [userCustomCals, setUserCustomCals] = useState<number>(2500);
  const [xpClaimed, setXpClaimed] = useState<boolean>(false);

  // Sync user profile stats on mount/change
  useEffect(() => {
    if (profile.weight) {
      setUserCustomWeight(profile.weight);
    }
  }, [profile]);

  // Determine standard checklist comparison
  const getCompetitorScoreCard = () => {
    const card = {
      telemetry: false,
      aiCoach: false,
      multilingual: false,
      equipmentVision: false,
      progressRoadmap: false,
      noSubscription: false,
      description: ""
    };

    switch (selectedCompetitor) {
      case "whoop":
        card.telemetry = true;
        card.description = t.whoopDesc;
        break;
      case "myfitnesspal":
        card.description = t.myfitnesspalDesc;
        break;
      case "strava":
        card.telemetry = true;
        card.description = t.stravaDesc;
        break;
      case "nike":
        card.description = t.nikeDesc;
        break;
      case "athlean":
        card.description = t.athleanDesc;
        break;
    }
    return card;
  };

  const compCard = getCompetitorScoreCard();

  // Active benchmark calculations
  const activeBenchmark = SHIELD_BENCHMARKS.find(b => b.id === selectedBenchmarkId) || SHIELD_BENCHMARKS[2];
  
  // Calculate a mock fidelity match rate based on biometric parameters
  const calculateFidelityMatch = () => {
    let baseScore = 100;
    
    // Parse target weight boundaries
    const targetW = activeBenchmark.id === "powerlifter" ? 140 
                  : activeBenchmark.id === "marathon" ? 58 
                  : activeBenchmark.id === "gold_physique" ? 95 
                  : 72; // default
    
    const weightDiff = Math.abs(userCustomWeight - targetW);
    const weightPenalty = Math.min(45, weightDiff * 1.5);
    
    const calDiff = Math.abs(userCustomCals - activeBenchmark.optimalCals);
    const calPenalty = Math.min(35, calDiff * 0.015);
    
    const finalScore = Math.max(25, Math.round(baseScore - weightPenalty - calPenalty));
    return finalScore;
  };

  const fidelityMatch = calculateFidelityMatch();

  // Dynamic status category levels for active radar chart visual
  const chartData = [
    { subject: "Raw Power", A: 100, B: activeBenchmark.features.power, fullMark: 100 },
    { subject: "Stamina Limit", A: 90, B: activeBenchmark.features.stamina, fullMark: 100 },
    { subject: "Form Mechanics", A: 95, B: activeBenchmark.features.execution, fullMark: 100 },
    { subject: "Dietary Strictness", A: 96, B: activeBenchmark.features.diet, fullMark: 100 }
  ];

  const handleClaimXp = () => {
    if (xpClaimed) return;
    onAddPoints(120);
    setXpClaimed(true);
    localStorage.setItem("apex_benchmark_claimed", "true");
  };

  useEffect(() => {
    const isClaimed = localStorage.getItem("apex_benchmark_claimed") === "true";
    if (isClaimed) {
      setXpClaimed(true);
    }
  }, []);

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Visual Header Grid */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6.5 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-lime-400/5 rounded-full blur-[110px] pointer-events-none" />
        
        <span className="bg-zinc-950 text-lime-400 text-[10px] uppercase font-black tracking-widest px-3 py-1.5 rounded-full border border-zinc-850 inline-block mb-3">
          {language === "es" ? "Análisis de Benchmarking" : language === "am" ? "የመመዘኛ ትንተና" : language === "ti" ? "ናይ ንጽጽር ምንቅስቓስ" : language === "ar" ? "أبحاث معايير الأداء" : "Competitive Benchmarking Engine"}
        </span>

        <h2 className="text-3xl md:text-4xl font-extrabold italic uppercase text-white tracking-tight leading-tight">
          {t.tabTitle}
        </h2>
        <p className="text-xs text-zinc-400 mt-2 max-w-2xl leading-relaxed">
          {t.tabSub}
        </p>

        {/* Competitor Selector row */}
        <div className="mt-8 border-t border-zinc-850 pt-6 space-y-4">
          <h4 className="text-xs uppercase font-black text-zinc-300 tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-lime-400 shrink-0" />
            {t.selectorTitle}
          </h4>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {[
              { id: "whoop", name: "Whoop 4.0", color: "hover:border-zinc-500" },
              { id: "myfitnesspal", name: "MyFitnessPal", color: "hover:border-blue-500" },
              { id: "strava", name: "Strava Premium", color: "hover:border-orange-500" },
              { id: "nike", name: "Nike Run Club", color: "hover:border-zinc-400" },
              { id: "athlean", name: "Athlean-X RX", color: "hover:border-red-500" }
            ].map((app) => (
              <button
                key={app.id}
                onClick={() => setSelectedCompetitor(app.id as any)}
                type="button"
                className={`py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition text-center cursor-pointer border ${
                  selectedCompetitor === app.id
                    ? "bg-lime-400 text-black border-lime-400 font-extrabold"
                    : "bg-zinc-950 text-zinc-400 border-zinc-850 hover:bg-zinc-900 " + app.color
                }`}
              >
                {app.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid: gap analysis vs Elite parameters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Architectural Gap Table (span 7) */}
        <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-3xl p-6.5 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-white text-base font-black uppercase tracking-wider">
              {t.comparisonTableTitle}
            </h3>
            <span className="text-[10px] bg-zinc-950 text-zinc-400 px-2.5 py-1.5 rounded-lg border border-zinc-850 font-mono">
              {t.competitorSelect}: <strong className="text-lime-400 font-bold ml-1">{selectedCompetitor.toUpperCase()}</strong>
            </span>
          </div>

          <p className="text-xs text-zinc-400 italic bg-zinc-950 p-4 rounded-2xl border border-zinc-850/80 leading-relaxed">
            {compCard.description}
          </p>

          <div className="space-y-2">
            
            {/* Table Row Header */}
            <div className="grid grid-cols-12 text-[10px] font-black uppercase tracking-widest text-zinc-500 border-b border-zinc-850 pb-2 bg-zinc-950/20 px-2 rounded-lg">
              <span className="col-span-6">{t.featureLabel}</span>
              <span className="col-span-3 text-center text-lime-400">{t.apexLabel}</span>
              <span className="col-span-3 text-center text-zinc-400">{selectedCompetitor.toUpperCase()}</span>
            </div>

            {/* Feature 1 */}
            <div className="grid grid-cols-12 items-center text-xs border-b border-zinc-850/50 py-3.5 px-2 bg-zinc-900/40 hover:bg-zinc-950/20 transition rounded-xl">
              <span className="col-span-6 font-semibold text-zinc-200">{t.featureTelemetry}</span>
              <span className="col-span-3 flex justify-center">
                <Check className="w-5 h-5 text-emerald-400 bg-emerald-500/10 p-1 rounded-full border border-emerald-500/20 shrink-0" />
              </span>
              <span className="col-span-3 flex justify-center">
                {compCard.telemetry ? (
                  <Check className="w-5 h-5 text-emerald-400 bg-emerald-500/10 p-1 rounded-full border border-emerald-500/20 shrink-0" />
                ) : (
                  <X className="w-5 h-5 text-red-500 bg-red-500/10 p-1 rounded-full border border-red-500/20 shrink-0" />
                )}
              </span>
            </div>

            {/* Feature 2 */}
            <div className="grid grid-cols-12 items-center text-xs border-b border-zinc-850/50 py-3.5 px-2 bg-zinc-900/40 hover:bg-zinc-950/20 transition rounded-xl">
              <span className="col-span-6 font-semibold text-zinc-200">{t.featureAICoach}</span>
              <span className="col-span-3 flex justify-center">
                <Check className="w-5 h-5 text-emerald-400 bg-emerald-500/10 p-1 rounded-full border border-emerald-500/20 shrink-0" />
              </span>
              <span className="col-span-3 flex justify-center">
                <X className="w-5 h-5 text-red-500 bg-red-500/10 p-1 rounded-full border border-red-500/20 shrink-0" />
              </span>
            </div>

            {/* Feature 3 */}
            <div className="grid grid-cols-12 items-center text-xs border-b border-zinc-850/50 py-3.5 px-2 bg-zinc-900/40 hover:bg-zinc-950/20 transition rounded-xl">
              <span className="col-span-6 font-semibold text-zinc-200">{t.featureMultilingual}</span>
              <span className="col-span-3 flex justify-center">
                <Check className="w-5 h-5 text-emerald-400 bg-emerald-500/10 p-1 rounded-full border border-emerald-500/20 shrink-0" />
              </span>
              <span className="col-span-3 flex justify-center">
                <X className="w-5 h-5 text-red-500 bg-red-500/10 p-1 rounded-full border border-red-500/20 shrink-0" />
              </span>
            </div>

            {/* Feature 4 */}
            <div className="grid grid-cols-12 items-center text-xs border-b border-zinc-850/50 py-3.5 px-2 bg-zinc-900/40 hover:bg-zinc-950/20 transition rounded-xl">
              <span className="col-span-6 font-semibold text-zinc-200">{t.featureEquipmentVision}</span>
              <span className="col-span-3 flex justify-center">
                <Check className="w-5 h-5 text-emerald-400 bg-emerald-500/10 p-1 rounded-full border border-emerald-500/20 shrink-0" />
              </span>
              <span className="col-span-3 flex justify-center">
                <X className="w-5 h-5 text-red-500 bg-red-500/10 p-1 rounded-full border border-red-500/20 shrink-0" />
              </span>
            </div>

            {/* Feature 5 */}
            <div className="grid grid-cols-12 items-center text-xs border-b border-zinc-850/50 py-3.5 px-2 bg-zinc-900/40 hover:bg-zinc-950/20 transition rounded-xl">
              <span className="col-span-6 font-semibold text-zinc-200">{t.featureProgressRoadmap}</span>
              <span className="col-span-3 flex justify-center">
                <Check className="w-5 h-5 text-emerald-400 bg-emerald-500/10 p-1 rounded-full border border-emerald-500/20 shrink-0" />
              </span>
              <span className="col-span-3 flex justify-center">
                <X className="w-5 h-5 text-red-500 bg-red-500/10 p-1 rounded-full border border-red-500/20 shrink-0" />
              </span>
            </div>

            {/* Feature 6 */}
            <div className="grid grid-cols-12 items-center text-xs py-3.5 px-2 bg-zinc-900/40 hover:bg-zinc-950/20 transition rounded-xl">
              <span className="col-span-6 font-semibold text-zinc-200">{t.featureSubscription}</span>
              <span className="col-span-3 flex justify-center">
                <Check className="w-5 h-5 text-emerald-400 bg-emerald-500/10 p-1 rounded-full border border-emerald-500/20 shrink-0" />
              </span>
              <span className="col-span-3 flex justify-center">
                <X className="w-5 h-5 text-red-500 bg-red-500/10 p-1 rounded-full border border-red-500/20 shrink-0" />
              </span>
            </div>

          </div>

          <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-4.5 space-y-2 mt-4">
            <h4 className="text-[10px] font-black uppercase text-lime-400 tracking-wider flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              {t.comparativeVerdict}
            </h4>
            <p className="text-[11px] text-zinc-300 leading-normal font-sans">
              {t.verdictReady}
            </p>
          </div>
        </div>

        {/* Right Column: Physical Human Archetype Target (span 5) */}
        <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-3xl p-6.5 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[9px] uppercase font-black text-lime-400 tracking-widest font-mono">
                {language === "es" ? "Competencias Olímpicas" : language === "am" ? "የልሂቅነት ደረጃ ፍተሻ" : language === "ti" ? "ናይ ሞያ ደረጃ ፍተሻ" : language === "ar" ? "الفحوص والتحليلات الأساسية" : "Biometric Blueprint"}
              </span>
              <h3 className="text-white text-base font-black uppercase tracking-wider">{t.benchmarkTitle}</h3>
              <p className="text-[10px] text-zinc-400">{t.benchmarkSub}</p>
            </div>

            {/* Target select drop custom */}
            <div className="bg-zinc-950 p-2.5 rounded-2xl border border-zinc-850">
              <label className="block text-[8px] uppercase font-black text-zinc-500 tracking-widest mb-1">{t.targetProfileTitle}</label>
              <select
                value={selectedBenchmarkId}
                onChange={(e) => setSelectedBenchmarkId(e.target.value)}
                className="w-full bg-zinc-900 text-xs font-black uppercase text-zinc-100 rounded-xl px-3 py-2 border border-zinc-800 focus:outline-none focus:border-lime-400 cursor-pointer"
              >
                {SHIELD_BENCHMARKS.map((bench) => (
                  <option key={bench.id} value={bench.id}>
                    {(t as any)[bench.nameKey] || bench.id.replace("_", " ").toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            {/* Radar matrix from Recharts */}
            <div className="h-[180px] w-full flex items-center justify-center my-1 bg-zinc-950/20 rounded-2xl border border-zinc-850/50 relative">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                  <PolarGrid stroke="#27272a" />
                  <PolarAngleAxis dataKey="subject" stroke="#a1a1aa" fontSize={8} fontWeight="bold" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#3f3f46" fontSize={6} />
                  <Radar name="Benchmark" dataKey="B" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.25} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#09090b", borderColor: "#27272a", borderRadius: "10px", fontSize: "10px" }}
                    itemStyle={{ color: "#fff" }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Interactive sliders for comparatives */}
            <div className="space-y-3.5 bg-zinc-950/60 border border-zinc-850 p-4.5 rounded-2xl">
              {/* slider 1: Custom Weight */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] uppercase font-black text-zinc-400">
                  <span>{t.bodyWeightLabel}</span>
                  <span className="text-lime-400 font-mono font-bold text-xs">{userCustomWeight} kg</span>
                </div>
                <input
                  type="range"
                  min="45"
                  max="170"
                  step="1"
                  value={userCustomWeight}
                  onChange={(e) => setUserCustomWeight(parseInt(e.target.value, 10))}
                  className="w-full accent-lime-400 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                />
                <span className="block text-[8px] text-zinc-500 text-right">{language === "es" ? "Objetivo de Élite:" : language === "am" ? "የአትሌቱ ክብደት፡" : "Elite Target:"} {activeBenchmark.optimalWeight}</span>
              </div>

              {/* slider 2: Target Calories */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] uppercase font-black text-zinc-400">
                  <span>{t.dailyCalories}</span>
                  <span className="text-amber-400 font-mono font-bold text-xs">{userCustomCals} Kcal</span>
                </div>
                <input
                  type="range"
                  min="1200"
                  max="6000"
                  step="50"
                  value={userCustomCals}
                  onChange={(e) => setUserCustomCals(parseInt(e.target.value, 10))}
                  className="w-full accent-amber-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                />
                <span className="block text-[8px] text-zinc-500 text-right">{language === "es" ? "Objetivo de Élite:" : language === "am" ? "ያልተገደበ የዕለት ካሎሪ፡" : "Elite Target:"} {activeBenchmark.optimalCals} Kcal</span>
              </div>
            </div>
          </div>

          {/* Claim compatibility reward */}
          <div className="pt-6 border-t border-zinc-850 mt-6 space-y-4">
            <div className="flex justify-between items-center bg-zinc-950 px-4.5 py-4 rounded-2xl border border-zinc-850">
              <span className="text-xs font-black uppercase text-zinc-400">{t.matchScore}</span>
              <span className={`text-2xl font-black font-mono tracking-tighter ${fidelityMatch > 75 ? "text-lime-400" : fidelityMatch > 50 ? "text-amber-400" : "text-red-400"}`}>
                {fidelityMatch}%
              </span>
            </div>

            {xpClaimed ? (
              <div className="text-center py-3.5 bg-emerald-950/20 border border-emerald-500/20 text-emerald-400 text-[10px] uppercase font-black tracking-widest rounded-xl transition">
                {t.bonusLabel}
              </div>
            ) : (
              <button
                onClick={handleClaimXp}
                type="button"
                className="w-full py-3.5 text-center bg-lime-400 hover:bg-lime-300 text-black text-[10px] uppercase font-black tracking-wider rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5 shadow-lg active:scale-[0.98]"
              >
                <Award className="w-4 h-4" />
                {t.claimBonusBtn}
              </button>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
