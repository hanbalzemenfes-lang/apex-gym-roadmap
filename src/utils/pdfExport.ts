import { jsPDF } from "jspdf";
import { TrainingPlan, MealPlan, UserProfile } from "../types";
import { Language } from "../translations";

interface ExportPDFParams {
  profile: UserProfile;
  trainingPlan: TrainingPlan;
  mealPlan: MealPlan;
  coachTips: string[];
  language: Language;
}

const EXPORT_TRANSLATIONS = {
  en: {
    docTitle: "APEX ATHLETIC PERFORMANCE PROTOCOL",
    generatedFor: "PREPARED FOR EXCLUSIVE ATHLETE:",
    biometrics: "BIOMETRIC MEASUREMENTS",
    goal: "Target Objective",
    level: "Experience Rank",
    weight: "Body Weight",
    height: "Stature Height",
    age: "Chronological Age",
    activity: "Metabolic Activity",
    trainingSplit: "TRAINING PROTOCOLS & WEEKLY SCHEDULE",
    exercise: "Exercise",
    sets: "Sets",
    reps: "Reps",
    notes: "Coaching Directives",
    nutrition: "ANABOLIC MEAL PROTOCOL & NUTRITION",
    caloricBudget: "Daily Caloric Target",
    protein: "Protein Portions",
    carbs: "Carbohydrates",
    fats: "Essential Fats",
    mealSchedule: "FEEDING SEQUENCE",
    eliteGuidelines: "APEX ELITE PERFORMANCE GUIDELINES",
    footerPage: "Page",
    footerSystem: "Generated via Apex AI Engine v3.1. Confidential Athletic Blueprint."
  },
  am: {
    docTitle: "የአፕክስ አትሌቲክስ አፈፃፀም ፕሮቶቶል (APEX ATHLETICS)",
    generatedFor: "ለአፕክስ አትሌት የተዘጋጀ:",
    biometrics: "የባዮሜትሪክ መለኪያዎች",
    goal: "ዋና ግብ",
    level: "የልምድ ደረጃ",
    weight: "ክብደት",
    height: "ቁመት",
    age: "ዕድሜ",
    activity: "የእንቅስቃሴ ደረጃ",
    trainingSplit: "የሳምንቱ የስልጠና መርሃ-ግብር",
    exercise: "የስፖርት አይነት",
    sets: "ዙር",
    reps: "ድግግሞሽ",
    notes: "አሰልጣኝ መመሪያዎች",
    nutrition: "የተመጣጠነ ምግብ እና ካሎሪ ዕቅድ",
    caloricBudget: "ዕለታዊ ካሎሪ ግብ",
    protein: "ፕሮቲን",
    carbs: "ካርቦሃይድሬት",
    fats: "ቅባት",
    mealSchedule: "የምግብ መርሃ-ግብር",
    eliteGuidelines: "የአፕክስ የላቁ መመሪያዎች",
    footerPage: "ገጽ",
    footerSystem: "በአፕክስ አርቴፊሻል ኢንተለጀንስ የተዘጋጀ ሚስጥራዊ ሰነድ።"
  },
  ti: {
    docTitle: "ናይ ኣፕክስ ስፖርታዊ ምንቅስቓስ ፕሮቶኮል (APEX ATHLETICS)",
    generatedFor: "ንኣፕክስ ኣትሌት ዝተዳለወ:",
    biometrics: "ናይ ባዮሜትሪክ መለክዒታት",
    goal: "ድልየት",
    level: "ናይ ዓቕሚ ደረጃ",
    weight: "ክብደት",
    height: "ቁመት",
    age: "ዕድሜ",
    activity: "ናይ ምንቅስቓስ ደረጃ",
    trainingSplit: "ናይ ምንቅስቓስ መደብ",
    exercise: "ምንቅስቓስ",
    sets: "ዙር",
    reps: "ድግግሞሽ",
    notes: "ናይ መደብ መምርሒታት",
    nutrition: "ናይ መግብን ካሎሪን መደብ",
    caloricBudget: "ዕለታዊ ካሎሪ ግብ",
    protein: "ፕሮቲን",
    carbs: "ካርቦሃይድሬት",
    fats: "ቅባት",
    mealSchedule: "ናይ መግቢ ሰዓታት",
    eliteGuidelines: "ናይ ኣፕክስ ጽኑዕ መምርሒታት",
    footerPage: "ገጽ",
    footerSystem: "ብኣፕክስ ኣይ ዝተዳለወ ምዱብ ሰነድ።"
  },
  ar: {
    docTitle: "بروتوكول الأداء الرياضي من أبيكس",
    generatedFor: "معد خصيصاً للبطل الرياضي:",
    biometrics: "القياسات والبيانات الحيوية",
    goal: "الهدف والغاية العضلية",
    level: "رتبة ومستوى الخبرة",
    weight: "وزن الجسم الحالي",
    height: "طول القامة الحركي",
    age: "العمر الزمني",
    activity: "معدل الحرق والنشاط",
    trainingSplit: "بروتوكول وجدول التمارين الأسبوعية",
    exercise: "التمرين البدني",
    sets: "الجولات",
    reps: "التكرار الحركي",
    notes: "تعليمات الكابتن والأداء المفصل",
    nutrition: "بروتوكول التغذية والسعرات الحرارية اليومية",
    caloricBudget: "السعرات المستهدفة يومياً",
    protein: "كمية البروتين المفضلة",
    carbs: "الكربوهيدرات الكلية",
    fats: "الدهون الصحية المفيدة",
    mealSchedule: "تسلسل الحصص والوجبات",
    eliteGuidelines: "توجيهات النخبة والصحة لبروتوكول أبيكس",
    footerPage: "صفحة",
    footerSystem: "صُنع بواسطة محرك الذكاء الاصطناعي لأبيكس. وثيقة سرية خاصة للرياضي."
  },
  es: {
    docTitle: "PROTOCOLO DE RENDIMIENTO APEX ATHLETICS",
    generatedFor: "PLAN COMPILADO PARA EL ATLETA EXCLUSIVO:",
    biometrics: "MÉTRICAS BIOMÉTRICAS",
    goal: "Objetivo Principal",
    level: "Rango de Experiencia",
    weight: "Peso Corporal",
    height: "Altura Estatura",
    age: "Edad Cronológica",
    activity: "Tasa Metabólica",
    trainingSplit: "CRONOGRAMA DE ENTRENAMIENTO SEMANAL",
    exercise: "Ejercicio",
    sets: "Series",
    reps: "Reps",
    notes: "Directivas de Postura",
    nutrition: "PROTOCOLO DE NUTRICIÓN ANABÓLICA",
    caloricBudget: "Presupuesto Calórico Diario",
    protein: "Proteínas",
    carbs: "Carbohidratos",
    fats: "Grasas Esenciales",
    mealSchedule: "SECUENCIA DE ALIMENTACIÓN",
    eliteGuidelines: "DIRECTRICES ELITE PERFORMANCE APEX",
    footerPage: "Página",
    footerSystem: "Generado vía motor Apex AI v3.1. Plan personalizado confidencial."
  }
};

export function exportPlanToPDF({ profile, trainingPlan, mealPlan, coachTips, language }: ExportPDFParams) {
  const t = EXPORT_TRANSLATIONS[language] || EXPORT_TRANSLATIONS.en;
  
  // Standard A4 dimensions: 210 x 297 mm
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4"
  });

  let pageNumber = 1;

  // Colors Palette
  const PRIMARY_COLOR = [18, 18, 18]; // Deep coal dark #121212
  const ACCENT_COLOR = [110, 231, 183]; // Aesthetic lime/emerald #6ee7b7
  const TEXT_SECONDARY = [100, 116, 139]; // Slate #64748b
  const LIGHT_BG = [248, 250, 252]; // Slate-50 #f8fafc

  const addHeader = (title: string) => {
    // Top Brand Charcoal banner
    doc.setFillColor(15, 23, 42); // slate 900
    doc.rect(0, 0, 210, 42, "F");

    // Accent line below it
    doc.setFillColor(163, 230, 53); // #a3e635 Lime-400
    doc.rect(0, 42, 210, 2, "F");

    // Title text
    doc.setFont("helvetica", "bold");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.text("A P E X   A T H L E T I C S", 15, 18);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(163, 230, 53); // lime color
    doc.text(title.toUpperCase(), 15, 26);

    // Dynamic watermark / date
    doc.setFont("courier", "bold");
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text("SYSTEM STATUS: OPTIMIZED", 155, 18);
    doc.text("JUNE 2026 PROTOCOL", 155, 26);
  };

  const addFooter = () => {
    // Bottom thin line
    doc.setDrawColor(226, 232, 240);
    doc.line(10, 282, 200, 282);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.text(t.footerSystem, 15, 288);
    doc.text(`${t.footerPage} ${pageNumber}`, 185, 288);
  };

  // PAGE 1: BIOMETRICS & GENERAL GOAL OVERVIEW
  addHeader(t.docTitle);

  let y = 55;

  // Prepared for sub-header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  doc.text(t.generatedFor, 15, y);
  
  y += 6;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(16, 185, 129); // emerald/lime signature
  doc.text(`${profile.name || "APEX ELITE ATHLETE"} (Lvl ${profile.level || 1} Elite Athlete)`, 15, y);

  y += 12;

  // Biometrics Grid Header
  doc.setFillColor(241, 245, 249);
  doc.rect(15, y, 180, 8, "F");
  
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(`   ${t.biometrics.toUpperCase()}`, 15, y + 5.5);

  y += 14;

  const bCols = [
    { label: t.goal, val: profile.goal || "Lean Muscle Definition" },
    { label: t.level, val: profile.difficulty || "Intermediate" },
    { label: t.weight, val: `${profile.weight || 75} KG` },
    { label: t.height, val: `${profile.height || 178} CM` },
    { label: t.age, val: `${profile.age || 26} Yrs` },
    { label: t.activity, val: profile.activityLevel || "Moderately Active" }
  ];

  // Draw 2 column key-value cards for biometric readings
  bCols.forEach((col, i) => {
    const isEven = i % 2 === 0;
    const itemX = isEven ? 18 : 110;
    const itemY = y + Math.floor(i / 2) * 14;

    doc.setDrawColor(241, 245, 249);
    doc.setFillColor(250, 250, 250);
    doc.rect(itemX, itemY, 84, 11, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(col.label.toUpperCase(), itemX + 3, itemY + 4.5);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    
    // safe substring check
    const valText = String(col.val).length > 40 ? String(col.val).substring(0, 37) + "..." : String(col.val);
    doc.text(valText, itemX + 3, itemY + 9.5);
  });

  y += 48;

  // Daily Nutritional Targets Summary Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(163, 230, 53); // Limeborder accent
  doc.rect(15, y, 180, 38, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text(`   ${t.nutrition.toUpperCase()}`, 16, y + 6.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(`${t.caloricBudget}:`, 20, y + 16);
  
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.setTextColor(16, 185, 129); // emerald green
  doc.text(`${mealPlan.calories} kcal / day`, 20, y + 23);

  // Macros column alignment inside box
  const macrosData = [
    { label: t.protein, val: mealPlan.macros?.protein || "180g" },
    { label: t.carbs, val: mealPlan.macros?.carbs || "220g" },
    { label: t.fats, val: mealPlan.macros?.fats || "65g" }
  ];

  macrosData.forEach((mc, idx) => {
    const macroX = 100 + idx * 30;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(mc.label.toUpperCase(), macroX, y + 15);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text(mc.val, macroX, y + 22);
  });

  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text("Optimized energy parameters compiled via biochemical lean body mass estimates.", 20, y + 33);

  y += 48;

  // Meal Feeding sequence overview list on Page 1
  doc.setFillColor(241, 245, 249);
  doc.rect(15, y, 180, 8, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(`   ${t.mealSchedule.toUpperCase()}`, 15, y + 5.5);

  y += 13;

  const mealItems = mealPlan.meals || [];
  mealItems.forEach((meal) => {
    // Safe card height calculation
    doc.setFillColor(250, 250, 250);
    doc.rect(15, y, 180, 12, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(16, 185, 129);
    doc.text(`[${meal.time || "feeding"}]`, 18, y + 7.5);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(meal.name || "Anabolic Meal", 42, y + 7.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    const ingr = meal.ingredients?.join(", ") || "";
    // truncate if too long
    const shortIngr = ingr.length > 55 ? ingr.substring(0, 52) + "..." : ingr;
    doc.text(shortIngr, 92, y + 7.5);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(15, 23, 42);
    doc.text(meal.protein || "---", 175, y + 7.5);

    y += 14;
  });

  addFooter();


  // PAGE 2: TRAINING PLANS & EXERCISES BREAKDOWN
  doc.addPage();
  pageNumber = 2;
  addHeader(t.docTitle);

  y = 52;

  // Section header: Weekly workout schedules
  doc.setFillColor(241, 245, 249);
  doc.rect(15, y, 180, 8, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(`   ${t.trainingSplit.toUpperCase()}`, 15, y + 5.5);

  y += 14;

  const schedules = trainingPlan.weeklySchedule || [];
  schedules.forEach((sched) => {
    // Check if we are close to the bottom of the page, add page break if y > 240
    if (y > 230) {
      addFooter();
      doc.addPage();
      pageNumber++;
      addHeader(t.docTitle);
      y = 52;
    }

    // Daily Schedule Header sub-box
    doc.setFillColor(15, 23, 42); // slate 900
    doc.rect(15, y, 180, 9, "F");

    doc.setDrawColor(163, 230, 53); // #a3e635 Lime line on the left side of day row
    doc.rect(15, y, 3, 9, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(255, 255, 255);
    doc.text(`${sched.day.toUpperCase()} : ${sched.focus.toUpperCase()}`, 22, y + 6);

    y += 12;

    const exercises = sched.exercises || [];
    if (exercises.length === 0) {
      // Rest day indicator
      doc.setFont("helvetica", "italic");
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      doc.text("Planned Rest and Muscle Reset Period. Prioritize active mobilization.", 20, y);
      y += 10;
    } else {
      exercises.forEach((ex, idx) => {
        // Inner check for overflow before rendering workout detail cards
        if (y > 250) {
          addFooter();
          doc.addPage();
          pageNumber++;
          addHeader(t.docTitle);
          y = 52;
          
          // Re-draw day header representation if split across pages
          doc.setFillColor(15, 23, 42);
          doc.rect(15, y, 180, 9, "F");
          doc.setFillColor(163, 230, 53);
          doc.rect(15, y, 3, 9, "F");
          doc.setFont("helvetica", "bold");
          doc.setFontSize(9.5);
          doc.setTextColor(255, 255, 255);
          doc.text(`${sched.day.toUpperCase()} : ${sched.focus.toUpperCase()} (CONTINUED)`, 22, y + 6);
          y += 12;
        }

        doc.setFillColor(250, 250, 250);
        doc.rect(15, y, 180, 14, "F");

        // Exercise Number circle indicator
        doc.setFillColor(226, 232, 240);
        doc.rect(18, y + 2, 7, 7, "F");
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(71, 85, 105);
        doc.text(`0${idx + 1}`, 19.5, y + 7);

        // Exercise Name text
        doc.setFont("helvetica", "bold");
        doc.setFontSize(9);
        doc.setTextColor(15, 23, 42);
        doc.text(ex.name || "Exercise", 28, y + 6);

        // Sets / reps in mono block
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8.5);
        doc.setTextColor(16, 185, 129);
        doc.text(`${t.sets}: ${ex.sets} | ${t.reps}: ${ex.reps}`, 145, y + 6);

        // Underline coaching directives
        doc.setFont("helvetica", "italic");
        doc.setFontSize(8);
        doc.setTextColor(115, 115, 115);
        const notesStr = `${t.notes}: ${ex.notes || ""}`;
        const finalNotes = notesStr.length > 95 ? notesStr.substring(0, 92) + "..." : notesStr;
        doc.text(finalNotes, 28, y + 11.5);

        y += 17;
      });
    }

    y += 3; // buffer space between days
  });


  // PAGE 3: ELITE GUIDELINES AND COACH TIPS
  if (coachTips && coachTips.length > 0) {
    // If we are close or have already overflowed, let's make sure it's on page 3 or new page.
    if (y > 180) {
      addFooter();
      doc.addPage();
      pageNumber++;
      addHeader(t.docTitle);
      y = 52;
    } else {
      y += 8;
    }

    // Elite Tips panel container
    doc.setFillColor(241, 245, 249);
    doc.rect(15, y, 180, 8, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(`   ${t.eliteGuidelines.toUpperCase()}`, 15, y + 5.5);

    y += 14;

    doc.setDrawColor(226, 232, 240);
    doc.setFillColor(252, 252, 252);
    doc.rect(15, y, 180, coachTips.length * 15 + 10, "F");

    coachTips.forEach((tip, idx) => {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(16, 185, 129);
      doc.text(`0${idx + 1}.`, 20, y + 8);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(15, 23, 42);
      
      const cleanTip = tip.length > 98 ? tip.substring(0, 95) + "..." : tip;
      doc.text(cleanTip, 28, y + 8);

      y += 15;
    });
  }

  addFooter();

  // Trigger browser download action safely
  const safeName = profile.name ? profile.name.replace(/\s+/g, "_") : "Apex_Athlete";
  doc.save(`${safeName}_workout_and_nutrition_plan.pdf`);
}
