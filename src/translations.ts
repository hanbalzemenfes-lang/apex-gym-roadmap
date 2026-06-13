export type Language = "en" | "am" | "ti" | "ar" | "es";

export interface TranslationDictionary {
  appName: string;
  roadmapTitle: string;
  planTitle: string;
  metricsTitle: string;
  scannerTitle: string;
  communityTitle: string;
  coachTitle: string;
  
  // Header / Common
  totalProgress: string;
  levelLabel: string;
  systemSynced: string;
  simulatedDataLabel: string;

  // Tabs
  tabRoadmap: string;
  tabPlanGenerator: string;
  tabRealTime: string;
  tabScanner: string;
  tabCommunity: string;
  tabCoach: string;
  tabBenchmark: string;

  // Roadmap Section
  roadmapHeader: string;
  roadmapSubheader: string;
  pointsLabel: string;
  activeTargetLabel: string;
  achievedLabel: string;
  lockedLabel: string;
  declareCompletedLabel: string;
  deployTargetBtn: string;
  roadmapConstructor: string;
  roadmapConstructorSub: string;
  presetLabel: string;
  targetTitle: string;
  challengeDesc: string;
  categoryLabel: string;
  milestoneGoalXp: string;
  customBadgeLabel: string;
  strengthCategory: string;
  staminaCategory: string;
  nutritionCategory: string;
  consistencyCategory: string;
  successPresetApplied: string;
  successDeployTarget: string;
  noActiveMetrics: string;

  // Plan Generator Section
  hypertrophyEngineTitle: string;
  hypertrophyEngineSub: string;
  targetObjectiveLabel: string;
  experienceBaselineLabel: string;
  weightLabel: string;
  heightLabel: string;
  ageLabel: string;
  activityLevelLabel: string;
  compileProtocolBtn: string;
  calculatingPlan: string;
  sandboxProtocolActive: string;
  sandboxActiveSub: string;
  weeklySplitScheduler: string;
  todaysFocus: string;
  coachingFormNotes: string;
  nutritionDirectives: string;
  caloricFrame: string;
  proteinBaseline: string;
  carbohydrates: string;
  essentialFats: string;
  feedingSequence: string;
  apexEliteGuidelines: string;

  // AI Coach Chat Section
  eliteCoachChatTitle: string;
  biometricsAwareAdvisor: string;
  resetStream: string;
  askPlaceholder: string;
  quickInquiries: string;
  planningParams: string;
  coachWelcome: string;
  coachOfflineFallback: string;
  privacyPolicyLink: string;
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    appName: "APEX.ROADMAP",
    roadmapTitle: "MY ROADMAP",
    planTitle: "AI PLAN GENERATOR",
    metricsTitle: "REAL-TIME METRICS",
    scannerTitle: "EQUIPMENT SCAN",
    communityTitle: "ACHIEVEMENTS FEED",
    coachTitle: "AI ELITE COACH",
    
    totalProgress: "Total Progress",
    levelLabel: "Level",
    systemSynced: "SYSTEM STATUS: OPTIMIZED",
    simulatedDataLabel: "Biometric rates are simulated for athletic education purposes. SYNCED",

    tabRoadmap: "Road Map",
    tabPlanGenerator: "AI Plan Generator",
    tabRealTime: "Real-Time Metrics",
    tabScanner: "Equipment Scan",
    tabCommunity: "Achievements Feed",
    tabCoach: "AI Coach",
    tabBenchmark: "World Benchmark",

    roadmapHeader: "ROADMAP MILESTONES",
    roadmapSubheader: "Requires continuous progressive parameters",
    pointsLabel: "ROAD PTS",
    activeTargetLabel: "🔥 TARGET READY",
    achievedLabel: "ACHIEVED",
    lockedLabel: "LOCKED",
    declareCompletedLabel: "DECLARE COMPLETED (+150 PTS)",
    deployTargetBtn: "DEPLOY TARGET (+20 PTS)",
    roadmapConstructor: "ROADMAP CONSTRUCTOR",
    roadmapConstructorSub: "Design your own personal progression splits",
    presetLabel: "Quick Presets:",
    targetTitle: "Target Title",
    challengeDesc: "Challenge / Goal Description",
    categoryLabel: "Category",
    milestoneGoalXp: "Milestone Goal (XP)",
    customBadgeLabel: "Custom Reward Badge",
    strengthCategory: "💪 Strength",
    staminaCategory: "⚡ Stamina",
    nutritionCategory: "🍎 Nutrition",
    consistencyCategory: "📅 Consistency",
    successPresetApplied: "Formula preset applied!",
    successDeployTarget: "🎉 Dynamic workout roadmap deployed successfully!",
    noActiveMetrics: "No active metrics found. Use the constructor on the left to deploy custom roadmaps under this category!",

    hypertrophyEngineTitle: "HYPER-TROPHY ENGINE",
    hypertrophyEngineSub: "Enter custom anthropometric parameters to generate tailor-made resistance & feeding schedules.",
    targetObjectiveLabel: "Target Objective",
    experienceBaselineLabel: "Experience Baseline",
    weightLabel: "Weight (kg)",
    heightLabel: "Height (cm)",
    ageLabel: "Age (yr)",
    activityLevelLabel: "Weekly Activity Multiplier",
    compileProtocolBtn: "COMPILE CHIEF SCHEMA",
    calculatingPlan: "CALCULATING PROTOCOL...",
    sandboxProtocolActive: "Sandbox Protocol Active",
    sandboxActiveSub: "Currently operating on local sample templates. Configure GEMINI_API_KEY in the Secrets panel to activate live Gemini.",
    weeklySplitScheduler: "⚡ WEEKLY SPLIT SCHEDULER",
    todaysFocus: "Today's Focus",
    coachingFormNotes: "🔑 Form Notes",
    nutritionDirectives: "🍎 PERFORMANCE NUTRITION DIRECTIVES",
    caloricFrame: "Dynamic Caloric Frame",
    proteinBaseline: "Protein Baseline",
    carbohydrates: "Carbohydrates",
    essentialFats: "Essential Fats",
    feedingSequence: "Feeding Sequence Logs",
    apexEliteGuidelines: "Apex Elite Guidelines",

    eliteCoachChatTitle: "Elite Tactical Coach",
    biometricsAwareAdvisor: "Biometrics-Aware Intelligent Expert",
    resetStream: "Reset chat stream",
    askPlaceholder: "Ask about active fatigue guidelines, hydration, or macros...",
    quickInquiries: "Quick Inquiries:",
    planningParams: "Apex planning parameters...",
    coachWelcome: "Hello! I am Apex, your AI Strength Coach & Nutritionist. Have any compound squats, macro targets, or cardio fatigue issues today? Tell me what you're working on and we will build a solid plan!",
    coachOfflineFallback: "Apex coach is momentarily out of range. Check system credentials.",
    privacyPolicyLink: "PRIVACY POLICY"
  },
  am: {
    appName: "አፕክስ.ሮድማፕ",
    roadmapTitle: "የእኔ የሂደት ካርታ",
    planTitle: "የአይ ዕቅድ አውጪ",
    metricsTitle: "የቀጥታ ጠቋሚዎች",
    scannerTitle: "የመሳሪያዎች ፍተሻ",
    communityTitle: "የማህበረሰብ መጋቢ",
    coachTitle: "የአይ ዋና አሰልጣኝ",
    
    totalProgress: "ጠቅላላ እድገት",
    levelLabel: "ደረጃ",
    systemSynced: "የስርዓት ሁኔታ፡ እጅግ በጣም የተመቻቸ",
    simulatedDataLabel: "የባዮሜትሪክ መለኪያዎች ለስፖርት ትምህርት ዓላማዎች የተቀመጡ ናቸው። ተመሳስሏል",

    tabRoadmap: "የሂደት ካርታ",
    tabPlanGenerator: "የአይ ፕላን አውጭ",
    tabRealTime: "የቀጥታ ጠቋሚዎች",
    tabScanner: "የመሳሪያዎች ፍተሻ",
    tabCommunity: "የስኬቶች መጋቢ",
    tabCoach: "የአይ አሰልጣኝ",
    tabBenchmark: "የዓለም ደረጃ ንጽጽር",

    roadmapHeader: "የመንገድ ካርታ ግቦች",
    roadmapSubheader: "ቀጣይነት ያለው ተራማጅ መለኪያዎችን ይፈልጋል",
    pointsLabel: "የእድገት ነጥቦች",
    activeTargetLabel: "🔥 ግቡ ዝግጁ ነው",
    achievedLabel: "ተሳክቷል",
    lockedLabel: "የተቆለፈ",
    declareCompletedLabel: "ይህንን ግብ ፈጽሜያለሁ (+150 ነጥቦች)",
    deployTargetBtn: "አዲስ ግብ ፍጠር (+20 ነጥቦች)",
    roadmapConstructor: "የመንገድ ካርታ ገንቢ",
    roadmapConstructorSub: "የራስዎን የግል የሥልጠና እቅድ ይንደፉ",
    presetLabel: "ፈጣን ምርጫዎች፡",
    targetTitle: "የግብ ስም",
    challengeDesc: "የግብ ወይም የችግሩ ዝርዝር መግለጫ",
    categoryLabel: "ምድብ",
    milestoneGoalXp: "የግብ ነጥብ (XP)",
    customBadgeLabel: "ብጁ የሽልማት ባጅ",
    strengthCategory: "💪 ጥንካሬ",
    staminaCategory: "⚡ ጽናት",
    nutritionCategory: "🍎 የተመጣጠነ ምግብ",
    consistencyCategory: "📅 ቀጣይነት",
    successPresetApplied: "የግብ ቅንብር ተተግብሯል!",
    successDeployTarget: "🎉 ብጁ የሥልጠና ግብዎ በተሳካ ሁኔታ ተፈጥሯል!",
    noActiveMetrics: "ምንም ንቁ መለኪያ አልተገኘም። ብጁ ግቦችን ለመፍጠር በስተግራ በኩል ያለውን ገንቢ ይጠቀሙ!",

    hypertrophyEngineTitle: "የጡንቻ ግንባታ ኢንጂን",
    hypertrophyEngineSub: "ለእርስዎ ተስማሚ የሆነ የሥልጠና እና የአመጋገብ እቅድ ለማመንጨት እባክዎ የእርስዎን ባዮሜትሪክ መለኪያዎች ያስገቡ።",
    targetObjectiveLabel: "ዋናው ዓላማ",
    experienceBaselineLabel: "የልምድ ደረጃ",
    weightLabel: "ክብደት (ኪሎግራም)",
    heightLabel: "ቁመት (ሴንቲሜትር)",
    ageLabel: "ዕድሜ (ዓመት)",
    activityLevelLabel: "ሳምንታዊ የእንቅስቃሴ ደረጃ",
    compileProtocolBtn: "ዕቅድ አውጣ",
    calculatingPlan: "ፕሮቶኮል እያሰላ ነው...",
    sandboxProtocolActive: "የሙከራ ፕሮቶኮል በርቷል",
    sandboxActiveSub: "በአሁኑ ጊዜ በአካባቢያዊ የናሙና አብነቶች ላይ እየሰራ ነው። ሙሉውን የአይ ዕቅድ ለማስጀመር እባክዎ GEMINI_API_KEY በቅንብሮች ውስጥ ያክሉ።",
    weeklySplitScheduler: "⚡ ሳምንታዊ የሥልጠና የጊዜ ሰሌዳ",
    todaysFocus: "የዛሬው ትኩረት",
    coachingFormNotes: "🔑 የክህሎት ማሳሰቢያዎች",
    nutritionDirectives: "🍎 የአፈፃፀም አመጋገብ መመሪያዎች",
    caloricFrame: "የዕለት ካሎሪ ግብ",
    proteinBaseline: "የፕሮቲን መጠን",
    carbohydrates: "ካርቦሃይድሬትስ",
    essentialFats: "ጤናማ ቅባቶች",
    feedingSequence: "የምግብ መርሃግብር ምዝግብ ማስታወሻዎች",
    apexEliteGuidelines: "የአፕክስ ልሂቃን መመሪያዎች",

    eliteCoachChatTitle: "ልሂቅ ታክቲካል አሰልጣኝ",
    biometricsAwareAdvisor: "ባዮሜትሪክስን የሚያውቅ ብልህ ረዳት",
    resetStream: "ውይይቱን ከጅምሩ ጀምር",
    askPlaceholder: "ስለ ንቁ ስልጠና፣ አመጋገብ ወይም ካሎሪዎች እዚህ ይጠይቁ...",
    quickInquiries: "ፈጣን ጥያቄዎች፡",
    planningParams: "አፕክስ መለኪያዎችን እያዘጋጀ ነው...",
    coachWelcome: "ሰላም! እኔ አፕክስ ነኝ፣ የእርስዎ የአይ ጥንካሬ እና የአመጋገብ አሰልጣኝ። ዛሬ ስለ ስልጠናዎች፣ ካሎሪዎች ወይም ስለ ድካም መፍትሄዎች ጥያቄ አለዎት? ምን መስራት እንደሚፈልጉ ይንገሩኝ እና ጠንካራ እቅድ እንገነባለን!",
    coachOfflineFallback: "አፕክስ አሰልጣኙ ለጊዜው ከመስመር ውጭ ነው። እባክዎ የስርዓት መረጃዎችን ያረጋግጡ።",
    privacyPolicyLink: "የግላዊነት ፖሊሲ"
  },
  ti: {
    appName: "ኣፕክስ.ሮድማፕ",
    roadmapTitle: "ናይ ምዕባለይ መገዲ",
    planTitle: "ናይ ኣይ ፕላን መፍጠሪ",
    metricsTitle: "ናይ ቀጥታ ጠቋሚታት",
    scannerTitle: "ናይ መሳርሒታት ፈተሻ",
    communityTitle: "ናይ ማሕበረሰብ መድረኽ",
    coachTitle: "ናይ ኣይ ኣሰልጣኒ",
    
    totalProgress: "ጠቕላላ ምዕባለ",
    levelLabel: "ደረጃ",
    systemSynced: "ኩነታት ስርዓት: ዝተመቻቸወ",
    simulatedDataLabel: "ናይ ባዮሜትሪክ መለክዒታት ንናይ ስፖርት ትምህርቲ ተባሂሎም ዝተመሰሉ እዮም። ተመሳሲሉ",

    tabRoadmap: "ናይ ምዕባለ መገዲ",
    tabPlanGenerator: "ናይ ኣይ ፕላን መፍጠሪ",
    tabRealTime: "ናይ ቀጥታ ጠቋሚታት",
    tabScanner: "ናይ መሳርሒ ፈተሻ",
    tabCommunity: "ናይ ዓወታት መጋቢ",
    tabCoach: "ናይ ኣይ ኣሰልጣኒ",
    tabBenchmark: "ናይ ዓለም ንጽጽር",

    roadmapHeader: "ናይ ሮድማፕ መድረኻት",
    roadmapSubheader: "ቀጻሊ ተራማጂ መለክዒታት የድልዮ",
    pointsLabel: "ናይ ምዕባለ ነጥብታት",
    activeTargetLabel: "🔥 ሸቶ ድሉው እዩ",
    achievedLabel: "ተዓዊቱ",
    lockedLabel: "ተቆሊፉ",
    declareCompletedLabel: "ነዚ ሸቶ ፈጺመዮ እየ (+150 ነጥብታት)",
    deployTargetBtn: "ሓድሽ ሸቶ ፍጠር (+20 ነጥብታት)",
    roadmapConstructor: "ናይ መገዲ ካርታ ሃነጽቲ",
    roadmapConstructorSub: "ናይ ውልቂ ስልጠና መደብኩም ንደፉ",
    presetLabel: "ቅልጡፋት ምርጫታት:",
    targetTitle: "ናይቲ ሸቶ ስም",
    challengeDesc: "ናይቲ ሸቶ ወይ ብድሆ መግለጺ",
    categoryLabel: "ዓይነት",
    milestoneGoalXp: "ናይ ሸቶ ነጥቢ (XP)",
    customBadgeLabel: "ናይ ውልቂ ናይ ሽልማት ባጅ",
    strengthCategory: "💪 ሓይሊ",
    staminaCategory: "⚡ ተጻዋርነት",
    nutritionCategory: "🍎 መግቢ",
    consistencyCategory: "📅 ቀጻልነት",
    successPresetApplied: "ናይ ሸቶ ቅንብር ተተግቢሩ!",
    successDeployTarget: "🎉 ናይ ውልቂ ናይ ስልጠና ሸቶኹም ብዓወት ተፈጢሩ ኣሎ!",
    noActiveMetrics: "ዝኾነ ንጡፍ መለክዒ ኣይተረኽበን። ብሕታዊ ግቦችን ንምፍጣር ብጸጋም ዘሎ መሳርሒ ተጠቐሙ!",

    hypertrophyEngineTitle: "ናይ ጭዋዳ ምሕናጽ ሞተር",
    hypertrophyEngineSub: "ንዓኹም ዝሰማማዕ ናይ ስልጠናን መግብን መደብ ንምፍጣር በጃኹም ናይ ባዮሜትሪክ መለክዒታትኩም የእትው።",
    targetObjectiveLabel: "ቀንዲ ዕላማ",
    experienceBaselineLabel: "ናይ ተመክሮ ደረጃ",
    weightLabel: "ክብደት (ኪሎ)",
    heightLabel: "ቁመት (ሴንቲሜተር)",
    ageLabel: "ዕድመ (ዓመት)",
    activityLevelLabel: "ናይ ሰሙን ምንቅስቓስ ደረጃ",
    compileProtocolBtn: "መደብ ኣውጽእ",
    calculatingPlan: "ፕሮቶኮል ይሰላሕ ኣሎ...",
    sandboxProtocolActive: "ናይ ፈተና ፕሮቶኮል ይዓይይ ኣሎ",
    sandboxActiveSub: "ሕጂ ኣብ ናይ ከባቢ ናሙናታት እዩ ዝሰርሕ ዘሎ። ሙሉእ ናይ ኣይ ፕላን ንምጅማር በጃኹም GEMINI_API_KEY ኣብ ቅንብራት ግደፉ።",
    weeklySplitScheduler: "⚡ ናይ ሰሙን ስልጠና መደብ",
    todaysFocus: "ናይ ሎሚ ትኹረት",
    coachingFormNotes: "🔑 ናይ ብልሓት መተሓሳሰቢታት",
    nutritionDirectives: "🍎 ናይ ብቕዓት መግቢ መምርሕታት",
    caloricFrame: "ናይ መዓልቲ ካሎሪ ሸቶ",
    proteinBaseline: "ናይ ፕሮቲን መዐቀኒ",
    carbohydrates: "ካርቦሃይድሬት",
    essentialFats: "ጥዑይ ቅባat",
    feedingSequence: "ናይ መግቢ ሰሌዳ ምዝገባታት",
    apexEliteGuidelines: "ናይ ኣፕክስ ልሂቃን መምርሕታት",

    eliteCoachChatTitle: "ልሂቅ ታክቲካል ኣሰልጣኒ",
    biometricsAwareAdvisor: "ባዮሜትሪክስ ዝፈልጥ ብልህ ሓጋዚ",
    resetStream: "ዕላል ካብ መጀመርታ ጀምር",
    askPlaceholder: "ብዛዕባ ንጡፍ ስልጠና፣ መግቢ ወይ ካሎሪታት ኣብዚ ሕተቱ...",
    quickInquiries: "ቅልጡፋት ሕቶታት:",
    planningParams: "ኣፕክስ መለክዒታት የዳልው ኣሎ...",
    coachWelcome: "ሰላም! ኣነ ኣፕክስ እየ፣ ናይ ሓይልን መግብን ኣይ ኣሰልጣኒኹም ካባይ። ሎሚ ብዛዕባ ስልጠና፣ ካሎሪ ወይ ናይ ድካም መፍትሒታት ሰፊሕ ሕቶ ኣለኩም? እንታይ ክትሰርሑ ከምእትደልዩ ንገሩኒ እሞ ጽቡቕ መደብ ክንሰርሕ ኢና!",
    coachOfflineFallback: "ኣፕክስ ኣሰልጣኒ ንግዚኡ ካብ መስመር ወጻኢ እዩ። በጃኹም ናይ ስርዓት ሓበሬታታት ፈትሹ።",
    privacyPolicyLink: "ናይ ግላዊነት ፖሊሲ"
  },
  ar: {
    appName: "أبيكس.خريطة_طريق",
    roadmapTitle: "خريطة طريقي",
    planTitle: "مولد الخطط بالذكاء الاصطناعي",
    metricsTitle: "المؤشرات المباشرة",
    scannerTitle: "فحص وتتبع الأجهزة",
    communityTitle: "موجز الإنجازات",
    coachTitle: "مدرب الذكاء الاصطناعي النخبة",
    
    totalProgress: "التقدم الإجمالي",
    levelLabel: "المستوى",
    systemSynced: "حالة النظام: مثالي ونشط",
    simulatedDataLabel: "يتم محاكاة المؤشرات الحيوية لأغراض التعليم الرياضي. متزامن",

    tabRoadmap: "خريطة الطريق",
    tabPlanGenerator: "مولد خطط التمرين",
    tabRealTime: "المؤشرات المباشرة",
    tabScanner: "ماسح الأجهزة",
    tabCommunity: "موجز الإنجازات",
    tabCoach: "المدرب الشخصي",
    tabBenchmark: "المقارنات العالمية",

    roadmapHeader: "إنجازات خريطة الطريق",
    roadmapSubheader: "يتطلب استمرار تقدم مؤشرات اللياقة البدنية والجهد",
    pointsLabel: "نقاط التقدم",
    activeTargetLabel: "🔥 الهدف جاهز للتحقيق",
    achievedLabel: "تم التحقيق",
    lockedLabel: "مغلق",
    declareCompletedLabel: "الإعلان عن إكمال الهدف (+150 نقطة)",
    deployTargetBtn: "نشر هدف مخصص (+20 نقطة)",
    roadmapConstructor: "منشئ خريطة الطريق الشخصية",
    roadmapConstructorSub: "صمم مسارات تقدمك البدني بنفسك",
    presetLabel: "نماذج سريعة:",
    targetTitle: "عنوان الهدف والتحدي",
    challengeDesc: "وصف التحدي والهدف بدقة",
    categoryLabel: "التصنيف",
    milestoneGoalXp: "النقاط المطلوبة (XP)",
    customBadgeLabel: "شعار المكافأة المخصص",
    strengthCategory: "💪 القوة البدنية",
    staminaCategory: "⚡ قوة التحمل",
    nutritionCategory: "🍎 التغذية والصحة",
    consistencyCategory: "📅 الاستمرارية والالتزام",
    successPresetApplied: "تم تطبيق النموذج المسبق بنجاح!",
    successDeployTarget: "🎉 تم نشر تمرين خريطة الطريق ووضعه قيد التنفيذ!",
    noActiveMetrics: "لم يتم العثور على أهداف نشطة. استخدم المنشئ على اليمين لنشر خريطة طريق مخصصة لهذا القسم!",

    hypertrophyEngineTitle: "محرك الضخامة العضلية",
    hypertrophyEngineSub: "أدخل قياسات جسمك وبياناتك الخاصة لتوليد تمرين ووجبات غذائية معدة خصيصاً لك.",
    targetObjectiveLabel: "الهدف الرئيسي للتمرين",
    experienceBaselineLabel: "مستوى الخبرة الحالية",
    weightLabel: "الوزن (كجم)",
    heightLabel: "الطول (سم)",
    ageLabel: "العمر (سنوات)",
    activityLevelLabel: "معدل النشاط والحركة الأسبوعي",
    compileProtocolBtn: "توليد خطة التمرين والتغذية",
    calculatingPlan: "جاري حساب البروتوكول الرياضي...",
    sandboxProtocolActive: "بروتوكول التجربة نشط حالياً",
    sandboxActiveSub: "يعمل التطبيق حالياً بالنماذج والمحاكاة الافتراضية المحلية. لتفعيل ذكاء Gemini الكامل المباشر، يرجى ملء مفتاح السري GEMINI_API_KEY في الإعدادات.",
    weeklySplitScheduler: "⚡ جدول التمارين الأسبوعي الموزع",
    todaysFocus: "تركيز تمرين اليوم مخصص لـ",
    coachingFormNotes: "🔑 ملاحظات وتوجيهات الأداء الصحيح",
    nutritionDirectives: "🍎 المخطط الغذائي للأداء الأقصى",
    caloricFrame: "السعرات الحرارية اليومية المستهدفة",
    proteinBaseline: "معدل البروتين اليومي",
    carbohydrates: "الكربوهيدرات",
    essentialFats: "الدهون الصحية المفيدة",
    feedingSequence: "سجل تتابع الوجبات وتوقيت غدية العضلات",
    apexEliteGuidelines: "توجيهات أبيكس لإنماء الأداء الرياضي",

    eliteCoachChatTitle: "مدرب تكتيكي نخبة",
    biometricsAwareAdvisor: "خبير معتمد وملم بالمؤشرات الحيوية المباشرة",
    resetStream: "إعادة تعيين المحادثة والبدء من جديد",
    askPlaceholder: "اسأل عن الوجبات والمقويات والمفاصل وكيفية أداء التمارين هنا...",
    quickInquiries: "استفسارات سريعة المطلب:",
    planningParams: "جارِ إعداد المعايير الرياضية مع أبيكس...",
    coachWelcome: "مرحباً بك! أنا أبيكس، مدربك الخاص المعزز بالذكاء الاصطناعي للقوة والتغذية. هل لديك أي استفسار بخصوص تمارين القرفصاء المركبة، مستويات الطاقة، أو المغذيات الكبرى اليوم؟ أخبرني عما ركزت عليه وسأصنع لك خطة صلبة ومثالية!",
    coachOfflineFallback: "المدرب أبيكس غير متاح حالياً. يرجى مراجعة إعدادات الاتصال والمكونات المتاحة.",
    privacyPolicyLink: "سياسة الخصوصية"
  },
  es: {
    appName: "APEX.ROADMAP",
    roadmapTitle: "MI MAPA DE RUTA",
    planTitle: "GENERADOR DE PLAN IA",
    metricsTitle: "MÉTRICAS EN TIEMPO REAL",
    scannerTitle: "ESCANEO DE EQUIPO",
    communityTitle: "MURO DE LOGROS",
    coachTitle: "ENTRENADOR TÁCTICO IA",
    
    totalProgress: "Progreso Total",
    levelLabel: "Nivel",
    systemSynced: "ESTADO DEL SISTEMA: OPTIMIZADO",
    simulatedDataLabel: "Las métricas biométricas se simulan con fines educativos deportivos. SINCRO",

    tabRoadmap: "Mapa de Ruta",
    tabPlanGenerator: "Planificador IA",
    tabRealTime: "Métricas en Vivo",
    tabScanner: "Escaneo de Equipo",
    tabCommunity: "Canal de Logros",
    tabCoach: "Entrenador IA",
    tabBenchmark: "Comparador Élite",

    roadmapHeader: "LOGROS DEL MAPA DE RUTA",
    roadmapSubheader: "Requiere parámetros de sobrecarga progresiva continua",
    pointsLabel: "ROAD PTS",
    activeTargetLabel: "🔥 OBJETIVO LISTO",
    achievedLabel: "LOGRADO",
    lockedLabel: "BLOQUEADO",
    declareCompletedLabel: "DECLARAR COMPLETADO (+150 PTS)",
    deployTargetBtn: "DESPLEGAR OBJETIVO (+20 PTS)",
    roadmapConstructor: "CONSTRUCTOR DE MAPA DE RUTA",
    roadmapConstructorSub: "Diseña tus propios splits de progresión personal",
    presetLabel: "Fórmulas Rápidas:",
    targetTitle: "Título del Objetivo",
    challengeDesc: "Descripción del Desafío / Meta",
    categoryLabel: "Categoría",
    milestoneGoalXp: "Requisito de Puntos (XP)",
    customBadgeLabel: "Emblema de Recompensa Personalizado",
    strengthCategory: "💪 Fuerza",
    staminaCategory: "⚡ Resistencia",
    nutritionCategory: "🍎 Nutrición",
    consistencyCategory: "📅 Consistencia",
    successPresetApplied: "¡Fórmula de carga aplicada!",
    successDeployTarget: "🎉 ¡Objetivo de entrenamiento dinámico desplegado!",
    noActiveMetrics: "No se encontraron metas de progreso. ¡Usa el constructor a la izquierda para desplegar objetivos personalizados!",

    hypertrophyEngineTitle: "MOTOR DE HIPERTROFIA",
    hypertrophyEngineSub: "Ingresa parámetros antropométricos personalizados para generar rutinas de resistencia y alimentación a medida.",
    targetObjectiveLabel: "Objetivo de Destino",
    experienceBaselineLabel: "Nivel de Experiencia",
    weightLabel: "Peso (kg)",
    heightLabel: "Altura (cm)",
    ageLabel: "Edad (años)",
    activityLevelLabel: "Multiplicador de Actividad semanal",
    compileProtocolBtn: "COMPILAR ESQUEMA DE ENTRENAMIENTO",
    calculatingPlan: "CALCULANDO PROTOCOLO CIENTÍFICO...",
    sandboxProtocolActive: "Protocolo Sandbox Activo",
    sandboxActiveSub: "Operando actualmente con plantillas locales de prueba. Configura tu GEMINI_API_KEY en el panel de secretos para activar Gemini en vivo.",
    weeklySplitScheduler: "⚡ CRONOGRAMA DE ENTRENAMIENTO SEMANAL",
    todaysFocus: "Enfoque de Hoy",
    coachingFormNotes: "🔑 Notas de Ejecución Técnica",
    nutritionDirectives: "🍎 DIRECTRICES DE NUTRICIÓN DE ALTO RENDIMIENTO",
    caloricFrame: "Cuadro de Calorías Diarias",
    proteinBaseline: "Objetivo Proteico",
    carbohydrates: "Carbohidratos",
    essentialFats: "Grasas Esenciales",
    feedingSequence: "Registro Secuencial de Alimentación",
    apexEliteGuidelines: "Directrices de Rendimiento Apex",

    eliteCoachChatTitle: "Entrenador Táctico de Élite",
    biometricsAwareAdvisor: "Asesor Inteligente basado en Biometría en Vivo",
    resetStream: "Reiniciar canal de chat",
    askPlaceholder: "Pregunta sobre fatiga activa, hidratación, macros o ejercicios...",
    quickInquiries: "Consultas Rápidas:",
    planningParams: "Apex está planificando los parámetros...",
    coachWelcome: "¡Hola! Soy Apex, tu entrenador personal y nutricionista deportivo de IA. ¿Tienes dudas sobre sentadillas, macros o fatiga hoy? ¡Dime en qué estás trabajando y diseñaremos un plan letal!",
    coachOfflineFallback: "El entrenador de Apex está temporalmente fuera de línea. Revisa las credenciales del sistema.",
    privacyPolicyLink: "POLÍTICA DE PRIVACIDAD"
  }
};
