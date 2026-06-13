import React, { useState } from "react";
import { TrainingPlan, MealPlan, UserProfile } from "../types";
import { Sparkles, Scale, Heart, Compass, ClipboardList, Flame, Apple, Dumbbell, PlayCircle, ShieldAlert, Download, Plus, Minus, Check } from "lucide-react";
import { Language, TRANSLATIONS } from "../translations";
import ExerciseVideoDemo from "./ExerciseVideoDemo";
import VoiceCommandWorkoutLogger from "./VoiceCommandWorkoutLogger";
import { exportPlanToPDF } from "../utils/pdfExport";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

interface TrainingMealPlanProps {
  profile: UserProfile;
  onUpdateProfile: (p: Partial<UserProfile>) => void;
  onAddPoints: (pts: number) => void;
  onUnlockMilestone: (id: string) => void;
  language?: Language;
}

export default function TrainingMealPlan({ profile, onUpdateProfile, onAddPoints, onUnlockMilestone, language = "en" }: TrainingMealPlanProps) {
  const t = TRANSLATIONS[language];
  
  // Local planner parameters initialized from user profile
  const [goal, setGoal] = useState(profile.goal || "Lean Muscle Build & Core Definition");
  const [difficulty, setDifficulty] = useState<"Beginner" | "Intermediate" | "Advanced">(profile.difficulty || "Intermediate");
  const [weight, setWeight] = useState(profile.weight || 75);
  const [height, setHeight] = useState(profile.height || 178);
  const [age, setAge] = useState(profile.age || 26);
  const [activity, setActivity] = useState(profile.activityLevel || "Moderately Active (3-4 times a week)");

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Active training/meal plans inside profile or generated state
  const [trainingPlan, setTrainingPlan] = useState<TrainingPlan | null>(() => {
    try {
      const saved = localStorage.getItem("apex_training_plan");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [mealPlan, setMealPlan] = useState<MealPlan | null>(() => {
    try {
      const saved = localStorage.getItem("apex_meal_plan");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [coachTips, setCoachTips] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("apex_coach_tips");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isSandbox, setIsSandbox] = useState(() => {
    try {
      return localStorage.getItem("apex_is_sandbox") === "true";
    } catch {
      return false;
    }
  });

  // active calendar selected day
  const [activeDayIndex, setActiveDayIndex] = useState<number>(() => {
    try {
      const saved = localStorage.getItem("apex_active_day_index");
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  React.useEffect(() => {
    if (trainingPlan) {
      localStorage.setItem("apex_training_plan", JSON.stringify(trainingPlan));
    } else {
      localStorage.removeItem("apex_training_plan");
    }
  }, [trainingPlan]);

  React.useEffect(() => {
    if (mealPlan) {
      localStorage.setItem("apex_meal_plan", JSON.stringify(mealPlan));
    } else {
      localStorage.removeItem("apex_meal_plan");
    }
  }, [mealPlan]);

  React.useEffect(() => {
    if (coachTips && coachTips.length > 0) {
      localStorage.setItem("apex_coach_tips", JSON.stringify(coachTips));
    } else {
      localStorage.removeItem("apex_coach_tips");
    }
  }, [coachTips]);

  React.useEffect(() => {
    localStorage.setItem("apex_is_sandbox", String(isSandbox));
  }, [isSandbox]);

  React.useEffect(() => {
    localStorage.setItem("apex_active_day_index", String(activeDayIndex));
  }, [activeDayIndex]);

  // Daily macro tracker state
  const [loggedMacros, setLoggedMacros] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0
  });
  const [loggedMeals, setLoggedMeals] = useState<Record<number, boolean>>({});

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setLoadingStep(language === 'am' ? 'አሰልጣኝ አፕክስ ባዮሜትሪክ መለኪያዎችን እያጠና ነው...' : language === 'ti' ? 'ኣሰልጣኒ ኣፕክስ ባዮሜትሪክ መለክዒታት የጽንዕ ኣሎ...' : language === 'ar' ? 'يجري المدرب أبيكس مراجعة للمؤشرات والتاريخ الرياضي للبدن...' : language === 'es' ? 'El entrenador Apex está analizando las variables biométricas...' : "Apex Coach is analyzing baseline biometric variables...");

    // Update main user profile with current values
    onUpdateProfile({ goal, difficulty, weight, height, age, activityLevel: activity });

    try {
      setTimeout(() => {
        setLoadingStep(language === 'am' ? 'የካሎሪ ፍላጎት እና የምግብ ውህደት እቅድ እያሰላ ነው...' : language === 'ti' ? 'ናይ ካሎሪ ድሌትን መግብን ይሰላሕ ኣሎ...' : language === 'ar' ? 'يحسب السعرات الحرارية اليومية ونسب المغذيات بدقة...' : language === 'es' ? 'Calculando requerimientos calóricos diarios y macronutrientes...' : "Calculating daily caloric requirements and ideal macronutrient multipliers...");
      }, 1000);
      setTimeout(() => {
        setLoadingStep(language === 'am' ? 'የሳምንታዊ ስፖርት እንቅስቃሴ እቅድ እየነደፈ ነው...' : language === 'ti' ? 'ናይ ስፖርት ምንቅስቓስ መደብ ይነድፍ ኣሎ...' : language === 'ar' ? 'يصمم التمارين الأسبوعية المناسبة لقدرتك البدنية...' : language === 'es' ? 'Compilando esquemas semanales de resistencia progresiva...' : "Compiling custom daily workout schedules using progressive resistance modeling...");
      }, 2500);

      const response = await fetch("/api/coach/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal, difficulty, weight, height, age, activityLevel: activity, language }),
      });

      if (!response.ok) {
        throw new Error("Failed to compile plan via coach proxy.");
      }

      const data = await response.json();
      
      setTrainingPlan(data.trainingPlan);
      setMealPlan(data.mealPlan);
      setCoachTips(data.coachTips || []);
      setIsSandbox(!!data.sandbox);

      setLoggedMacros({
        calories: 0,
        protein: 0,
        carbs: 0,
        fats: 0
      });
      setLoggedMeals({});
      
      // Award progression path points
      onAddPoints(100);
      onUnlockMilestone("m3"); // Unlock custom AI plan milestone
    } catch (err: any) {
      console.error(err);
      setError(language === 'am' ? 'ከአሰልጣኝ ስርዓት ጋር መገናኘት አልተቻለም። እባክዎ ኢንተርኔት ያረጋግጡ።' : language === 'ti' ? 'ምስ ኣሰልጣኒ ክንራኸብ ኣይከኣልናን። በጃኹም ኢንተርኔት ፈትሹ።' : language === 'ar' ? 'تعذر الاتصال بخادم التدريب الرياضي. يرجى التحقق من الاتصال بالفيرባيز غيتዌي.' : language === 'es' ? 'No se pudo contactar al sistema de entrenamiento Apex.' : "Unable to contact backend training system. Please check your credentials.");
    } finally {
      setLoading(false);
      setLoadingStep("");
    }
  };

  const getDayList = () => {
    if (!trainingPlan) return [];
    return trainingPlan.weeklySchedule || [];
  };

  // Localized texts for macro tracking
  const mt = {
    en: {
      trackerTitle: "Daily Macro-Nutrient Tracker",
      trackerSub: "Log meals and trace real-time biological energy distribution",
      currentCalories: "Consumed",
      remainingLabel: "Kcal Remaining",
      macroProtein: "Protein",
      macroCarbs: "Carbs",
      macroFats: "Fats",
      targetGoalText: "Target",
      loggedText: "Logged",
      quickAdjustTitle: "Tuning Controls",
      autoLogBtnLabel: "Log Eat",
      autoLoggedBtnLabel: "Logged ✓",
      overachievingMsg: "Caloric Target Exceeded! Apex Overload Active.",
      emptyMessage: "Awaiting first fuel payload. Toggle checked meals to instantly sync!"
    },
    am: {
      trackerTitle: "ዕለታዊ የተመጣጠነ ምግብ መቆጣጠሪያ",
      trackerSub: "የወሰዱትን ምግብ ይመዝግቡ እና የሰውነትዎን ኃይል በቀጥታ ይቆጣጠሩ",
      currentCalories: "የተወሰደ ካሎሪ",
      remainingLabel: "የሚቀረው ካሎሪ",
      macroProtein: "ፕሮቲን",
      macroCarbs: "ካርቦሃይድሬት",
      macroFats: "ቅባት",
      targetGoalText: "ግብ",
      loggedText: "የተመዘገበ",
      quickAdjustTitle: "ማስተካከያ",
      autoLogBtnLabel: "መዝግብ",
      autoLoggedBtnLabel: "ተመዝግቧል ✓",
      overachievingMsg: "የካሎሪ ግብዎን አልፈዋል!",
      emptyMessage: "ለመመዝገብ ከታች ያሉትን ምግቦች ምልክት ይጫኑ!"
    },
    ti: {
      trackerTitle: "ዕለታዊ መግብን ማክሮን መቆጣጠሪ",
      trackerSub: "ዝተመገብኩምዎ መግቢ ብምምዝጋብ ሓይሊ ሰብነትኩም ተኸታተሉ",
      currentCalories: "ዝተወሰደ ካሎሪ",
      remainingLabel: "ዝተርፍ ካሎሪ",
      macroProtein: "ፕሮቲን",
      macroCarbs: "ካርቦሃይድሬት",
      macroFats: "ቅባት",
      targetGoalText: "ግብ",
      loggedText: "ዝተመዝገበ",
      quickAdjustTitle: "ምዕራይ",
      autoLogBtnLabel: "መዝግብ",
      autoLoggedBtnLabel: "ተመዝጊቡ ✓",
      overachievingMsg: "ናይ ካሎሪ ግብኹም ሓሊፍኩም!",
      emptyMessage: "ምግቢ ንምምዝጋብ ምልክት ተጠቀሙ!"
    },
    ar: {
      trackerTitle: "متابع المغذيات اليومي",
      trackerSub: "سجل وجباتك وتابع توزيع الطاقة البيولوجية في الوقت الحي",
      currentCalories: "المستهلكة",
      remainingLabel: "المتبقية",
      macroProtein: "البروتين",
      macroCarbs: "الكربوهيدرات",
      macroFats: "الدهون",
      targetGoalText: "الهدف والغاية",
      loggedText: "المسجل",
      quickAdjustTitle: "التحكم الدقيق",
      autoLogBtnLabel: "تسجيل الوجبة",
      autoLoggedBtnLabel: "تم التسجيل ✓",
      overachievingMsg: "لقد تجاوزت السعرات المستهدفة اليوم!",
      emptyMessage: "في انتظار تسجيل وجبتك الأولى. حدد الوجبات أدناه للمزامنة التلقائية!"
    },
    es: {
      trackerTitle: "Tracker de Macros Diario",
      trackerSub: "Registra comidas y monitorea la distribución de tus macronutrientes",
      currentCalories: "Consumidas",
      remainingLabel: "Kcal Restantes",
      macroProtein: "Proteínas",
      macroCarbs: "Carbohidratos",
      macroFats: "Grasas",
      targetGoalText: "Objetivo",
      loggedText: "Registrado",
      quickAdjustTitle: "Sintonización",
      autoLogBtnLabel: "Registrar comida",
      autoLoggedBtnLabel: "Registrado ✓",
      overachievingMsg: "¡Presupuesto calórico superado!",
      emptyMessage: "Esperando primer registro. ¡Marca las comidas de abajo para sincronizar!"
    }
  };

  const mtText = mt[language] || mt.en;

  const parseMacroGrams = (macroStr?: string): number => {
    if (!macroStr) return 0;
    const parsed = parseInt(macroStr.replace(/[^0-9]/g, ""));
    return isNaN(parsed) ? 0 : parsed;
  };

  const getMacroPercent = (logged: number, targetStr?: string) => {
    const target = parseMacroGrams(targetStr);
    if (target <= 0) return 0;
    return Math.min(100, Math.round((logged / target) * 100));
  };

  const adjustMacro = (macro: "protein" | "carbs" | "fats", amount: number) => {
    setLoggedMacros(prev => {
      const updated = { ...prev };
      updated[macro] = Math.max(0, prev[macro] + amount);
      updated.calories = (updated.protein * 4) + (updated.carbs * 4) + (updated.fats * 9);
      return updated;
    });
  };

  const toggleMealLog = (idx: number, meal: any) => {
    if (!mealPlan) return;
    const isLogged = !!loggedMeals[idx];
    
    const targetProtein = parseMacroGrams(mealPlan.macros?.protein) || 150;
    const targetCarbs = parseMacroGrams(mealPlan.macros?.carbs) || 200;
    const targetFats = parseMacroGrams(mealPlan.macros?.fats) || 60;

    const mealProtein = parseInt(String(meal.protein).replace(/[^0-9]/g, "")) || Math.round(targetProtein / 4);
    const mealCarbs = Math.round(targetCarbs / (mealPlan.meals?.length || 4));
    const mealFats = Math.round(targetFats / (mealPlan.meals?.length || 4));

    const sign = isLogged ? -1 : 1;

    setLoggedMacros(prev => {
      const newProt = Math.max(0, prev.protein + (mealProtein * sign));
      const newCarbs = Math.max(0, prev.carbs + (mealCarbs * sign));
      const newFats = Math.max(0, prev.fats + (mealFats * sign));
      const newCals = (newProt * 4) + (newCarbs * 4) + (newFats * 9);

      return {
        protein: newProt,
        carbs: newCarbs,
        fats: newFats,
        calories: newCals
      };
    });

    setLoggedMeals(prev => ({
      ...prev,
      [idx]: !isLogged
    }));

    if (!isLogged) {
      onAddPoints(15);
    }
  };

  const activeDaySchedule = getDayList()[activeDayIndex];

  return (
    <div id="training-meal-sect" className="space-y-8">
      
      {/* Configuration biometrics form */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <span className="p-2.5 bg-zinc-950 text-lime-400 rounded-2xl border border-zinc-800">
            <Sparkles className="w-5 h-5 text-lime-400 animate-pulse" />
          </span>
          <div>
            <h2 className="text-lg font-black text-white uppercase tracking-tight">{t.hypertrophyEngineTitle}</h2>
            <p className="text-xs text-zinc-400">{t.hypertrophyEngineSub}</p>
          </div>
        </div>

        <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">{t.targetObjectiveLabel}</label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 hover:border-zinc-700 font-bold focus:border-lime-404/40 focus:outline-none rounded-xl px-4 py-3 text-xs text-lime-400 outline-none transition"
              >
                <option value="Lean Muscle Build & Core Definition">Lean Muscle Build & Core Definition</option>
                <option value="Maximum Strength Progression (Powerlifting)">Maximum Strength Progression (Powerlifting)</option>
                <option value="Clean Fat Loss & Metabolic Recovery">Clean Fat Loss & Metabolic Recovery</option>
                <option value="Aerobic Stamina & Athletic Conditioning">Aerobic Stamina & Athletic Conditioning</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">{t.experienceBaselineLabel}</label>
              <div className="flex gap-2">
                {(["Beginner", "Intermediate", "Advanced"] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setDifficulty(level)}
                    className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition border cursor-pointer ${
                      difficulty === level
                        ? "bg-lime-400 text-black border-lime-400"
                        : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:bg-zinc-800"
                    }`}
                  >
                    {level === "Beginner" ? (language === 'am' ? 'ጀማሪ' : language === 'ti' ? 'ጀማሪ' : language === 'ar' ? 'مبتدئ' : language === 'es' ? 'Principiante' : 'Beginner') :
                     level === "Intermediate" ? (language === 'am' ? 'መካከለኛ' : language === 'ti' ? 'ማእከላይ' : language === 'ar' ? 'متوسط' : language === 'es' ? 'Intermedio' : 'Intermediate') :
                     (language === 'am' ? 'ከፍተኛ' : language === 'ti' ? 'ላዕለዋይ' : language === 'ar' ? 'متقدم' : language === 'es' ? 'Avanzado' : 'Advanced')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">{t.weightLabel}</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(parseInt(e.target.value) || 0)}
                className="w-full bg-zinc-950 border border-zinc-800 focus:border-lime-404/40 focus:outline-none rounded-xl px-3 py-3 text-sm text-lime-400 text-center font-mono font-black"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">{t.heightLabel}</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(parseInt(e.target.value) || 0)}
                className="w-full bg-zinc-950 border border-zinc-800 focus:border-lime-404/40 focus:outline-none rounded-xl px-3 py-3 text-sm text-lime-400 text-center font-mono font-black"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">{t.ageLabel}</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                className="w-full bg-zinc-950 border border-zinc-800 focus:border-lime-404/40 focus:outline-none rounded-xl px-3 py-3 text-sm text-lime-400 text-center font-mono font-black"
              />
            </div>
          </div>

          <div className="space-y-4 flex flex-col justify-between">
            <div>
              <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">{t.activityLevelLabel}</label>
              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 hover:border-zinc-700 font-bold focus:border-lime-404/40 focus:outline-none rounded-xl px-3 py-3.5 text-xs text-lime-400 transition"
              >
                <option value="Sedentary (desk job, no training)">Sedentary (desk job, no training)</option>
                <option value="Moderately Active (3-4 times a week)">Moderately Active (3-4 times a week)</option>
                <option value="Highly Active Athlete (Daily training)">Highly Active Athlete (Daily training)</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-lime-400 hover:bg-lime-500 disabled:bg-zinc-805 text-black font-black text-xs py-4 px-4 rounded-xl transition duration-200 cursor-pointer shadow-md flex items-center justify-center gap-2 uppercase tracking-widest"
            >
              <Sparkles className="w-4 h-4 text-black" />
              {loading ? t.calculatingPlan : t.compileProtocolBtn}
            </button>
          </div>
        </form>

        {error && (
          <div className="mt-4 p-3.5 bg-rose-950/20 border border-rose-900/40 text-rose-300 rounded-xl flex items-center gap-2 text-xs font-bold uppercase">
            <ShieldAlert className="w-4 h-4 text-rose-455 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Loading state visual feedback */}
      {loading && (
        <div id="plan-generation-loading" className="bg-zinc-900 border border-zinc-805 text-white rounded-3xl p-8 text-center space-y-4 shadow-2xl">
          <div className="w-12 h-12 border-4 border-lime-400 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <h3 className="text-base font-black text-lime-400 tracking-wider animate-pulse uppercase">{loadingStep}</h3>
          <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
            {language === 'am' ? 'የሰውነት መለኪያዎችን መሰረት አድርጎ የተመጣጠነ የስፖርት እና የምግብ መመሪያ እቅድ እያሰናዳን ነው...' : language === 'ti' ? 'ናይ ባዮሜትሪክ መለክዒታት መሰረት ብምግባር ናይ ስፖርትን መግብን መደብ የዳልው ኣሎ...' : language === 'ar' ? 'يحسب النظام كميات المغذيات والتمارين مع مضاعفة الجهد البدني التدريجي.' : language === 'es' ? 'Apex construye splits estrictos utilizando algoritmos de tensión mecánica y distribución proteica.' : 'Apex builds strict structured muscle splits using mechanical tension algorithms and anabolic protein distributions.'}
          </p>
        </div>
      )}

      {/* Displaying generated plan results */}
      {trainingPlan && mealPlan && !loading && (
        <div id="planner-results" className="space-y-8 animate-fadeIn">
          {isSandbox && (
            <div className="bg-zinc-950 border border-zinc-800 text-zinc-300 rounded-2xl p-4.5 text-xs leading-relaxed flex items-center gap-3">
              <span className="p-2 bg-zinc-900 rounded-xl text-lg shrink-0">💡</span>
              <div>
                <p className="font-extrabold text-lime-400 uppercase tracking-wide">{t.sandboxProtocolActive}</p>
                <p className="text-[11px] text-zinc-400 mt-1">{t.sandboxActiveSub}</p>
              </div>
            </div>
          )}

          {/* Training Plan Section */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6.5 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-805 pb-5 gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-zinc-950 text-lime-400 text-[9px] uppercase font-black tracking-widest px-3 py-1.5 rounded-full border border-zinc-850">
                    {t.weeklySplitScheduler}
                  </span>
                  <button
                    id="btn-export-pdf-summary"
                    type="button"
                    onClick={() => exportPlanToPDF({
                      profile,
                      trainingPlan,
                      mealPlan,
                      coachTips,
                      language
                    })}
                    className="flex items-center gap-1.5 bg-zinc-950 hover:bg-zinc-850 border border-zinc-850 hover:border-lime-400/40 text-xs font-black uppercase text-zinc-350 hover:text-lime-400 px-3.5 py-1.5 rounded-full transition duration-150 cursor-pointer text-[10px] tracking-wider shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    {language === 'am' ? 'ገበታውን ፒዲኤፍ አውርድ' : language === 'ti' ? 'ፒዲኤፍ ባዮሜትሪክ ኣውርድ' : language === 'ar' ? 'تصدير الملخص (PDF)' : language === 'es' ? 'Exportar PDF' : 'Download PDF Plan'}
                  </button>
                </div>
                <h3 className="text-2xl font-black text-white mt-3 uppercase italic tracking-tight">{trainingPlan.title}</h3>
                <p className="text-xs text-zinc-400 mt-1">{trainingPlan.description}</p>
              </div>

              {/* Day selection pills */}
              <div className="flex gap-1.5 overflow-x-auto py-1">
                {getDayList().map((schedule, idx) => (
                  <button
                    key={schedule.day}
                    onClick={() => setActiveDayIndex(idx)}
                    type="button"
                    className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer shrink-0 ${
                      activeDayIndex === idx
                        ? "bg-lime-400 text-black border border-lime-400"
                        : "bg-zinc-950 text-zinc-400 border border-zinc-800 hover:bg-zinc-800"
                    }`}
                  >
                    {schedule.day}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected day exercise panel */}
            {activeDaySchedule ? (
              <div className="mt-6 space-y-6">
                <div className="bg-zinc-950 rounded-2xl p-5 flex items-center justify-between border border-zinc-850">
                  <div>
                    <h4 className="text-[10px] uppercase font-black text-zinc-500 tracking-widest">{t.todaysFocus}</h4>
                    <span className="text-lg font-black uppercase italic tracking-tight text-white mt-1 block">{activeDaySchedule.focus}</span>
                  </div>
                  <span className="p-3 bg-zinc-900 text-lime-400 rounded-xl border border-zinc-800">
                    <Dumbbell className="w-5 h-5 text-lime-400" />
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeDaySchedule.exercises?.map((ex, idx) => (
                    <div key={idx} className="border border-zinc-800 hover:border-zinc-700 rounded-2xl p-5 transition bg-zinc-950 space-y-3 shadow-inner">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-mono font-black text-lime-400 uppercase bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded">
                          0{idx + 1}
                        </span>
                        <div className="text-right">
                          <span className="text-sm font-black text-white uppercase tracking-tight">{ex.sets} {language === 'am' ? 'ዙር' : language === 'ti' ? 'ዙር' : language === 'ar' ? 'جولات' : language === 'es' ? 'Series' : 'Sets'}</span>
                          <span className="text-xs text-zinc-405 block font-mono font-bold">{ex.reps} {language === 'am' ? 'ድግግሞሽ' : language === 'ti' ? 'ድግግሞሽ' : language === 'ar' ? 'تكرار' : language === 'es' ? 'Reps' : 'Reps'}</span>
                        </div>
                      </div>
                      <h5 className="text-base font-black uppercase tracking-tight text-white">{ex.name}</h5>
                      <div className="text-xs text-zinc-400 italic bg-zinc-900/60 p-3 rounded-xl border border-zinc-850">
                        {t.coachingFormNotes}: {ex.notes}
                      </div>
                      <ExerciseVideoDemo exerciseName={ex.name} language={language} />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-xs text-zinc-400 mt-6 text-center uppercase font-black tracking-wider">
                {language === 'am' ? 'የእረፍት ቀን ታቅዷል። ሰውነት ራሱን ለመጠገን እረፍት ወሳኝ ነው።' : language === 'ti' ? 'ናይ ዕረፍቲ መዓልቲ ተሰሪዑ ኣሎ። ዕረፍቲ ኣገዳሲ እዩ።' : language === 'ar' ? 'يوم استراحة مجدول اليوم. الاستشفاء ضروري جداً لتخليق البروتين في العضلታ.' : language === 'es' ? 'Día de descanso programado. La recuperación es crucial para la síntesis de proteínas.' : 'Rest day scheduled. Recovery is crucial for protein synthesis.'}
              </p>
            )}
          </div>

          {/* Dynamic Voice Command Active Live Tracker widget */}
          <VoiceCommandWorkoutLogger language={language} onAddPoints={onAddPoints} />

          {/* Nutrition Section */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6.5 shadow-xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-850 pb-4 gap-3">
              <div>
                <span className="bg-zinc-950 text-lime-400 text-[10px] uppercase font-black tracking-widest px-3 py-1.5 rounded-full border border-zinc-850">
                  {t.nutritionDirectives}
                </span>
                <h3 className="text-2xl font-black text-white mt-3 uppercase italic tracking-tight">{mtText.trackerTitle}</h3>
                <p className="text-xs text-zinc-400 mt-1">{mtText.trackerSub}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Visual Doughnut Chart and Targets & Logged Stats (span 5) */}
              <div className="lg:col-span-5 bg-zinc-950 border border-zinc-800 rounded-3xl p-5 flex flex-col justify-between space-y-5">
                
                {/* Recharts Doughnut Chart container */}
                {(() => {
                  const targetCals = mealPlan.calories || 2000;
                  const targetP = parseMacroGrams(mealPlan.macros?.protein) || 150;
                  const targetC = parseMacroGrams(mealPlan.macros?.carbs) || 200;
                  const targetF = parseMacroGrams(mealPlan.macros?.fats) || 60;

                  const proteinKcal = loggedMacros.protein * 4;
                  const carbsKcal = loggedMacros.carbs * 4;
                  const fatsKcal = loggedMacros.fats * 4;
                  const currentCalsTotal = proteinKcal + carbsKcal + fatsKcal;
                  const remainingKcal = Math.max(0, targetCals - currentCalsTotal);

                  const pieData = [
                    { name: mtText.macroProtein, value: proteinKcal || 0.001, color: "#10b981" },
                    { name: mtText.macroCarbs, value: carbsKcal || 0.001, color: "#0ea5e9" },
                    { name: mtText.macroFats, value: fatsKcal || 0.001, color: "#f59e0b" },
                  ];

                  if (remainingKcal > 0 || currentCalsTotal === 0) {
                    pieData.push({
                      name: mtText.remainingLabel,
                      value: currentCalsTotal === 0 ? targetCals : remainingKcal,
                      color: "#27272a" // zinc-800
                    });
                  }

                  return (
                    <div className="space-y-4">
                      <div className="h-[210px] w-full relative flex items-center justify-center">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none z-10 w-4/5">
                          <span className="text-3xl font-black text-white font-mono block leading-none">
                            {currentCalsTotal}
                          </span>
                          <span className="text-[9px] text-zinc-500 font-black uppercase tracking-widest leading-none block mt-2">
                            / {targetCals} KCAL
                          </span>
                          {currentCalsTotal > targetCals && (
                            <span className="text-[8px] text-lime-400 font-extrabold uppercase tracking-tight block mt-1 px-1.5 py-0.5 bg-lime-950/20 rounded border border-lime-900/30 w-fit mx-auto animate-pulse">
                              {mtText.overachievingMsg.split("!")[0]}
                            </span>
                          )}
                        </div>
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={pieData}
                              cx="50%"
                              cy="50%"
                              innerRadius={65}
                              outerRadius={85}
                              paddingAngle={3}
                              dataKey="value"
                              isAnimationActive={true}
                              startAngle={90}
                              endAngle={-270}
                            >
                              {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} stroke="#09090b" strokeWidth={2.5} />
                              ))}
                            </Pie>
                            <Tooltip
                              contentStyle={{
                                backgroundColor: "#09090b",
                                borderColor: "#27272a",
                                borderRadius: "12px",
                                color: "#fff"
                              }}
                              itemStyle={{ color: "#fff", fontSize: "11px", fontWeight: "bold" }}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>

                      {/* Nutrient Progress Bars */}
                      <div className="space-y-3.5 pt-2">
                        {/* Protein Progress Bar */}
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-[11px] font-extrabold uppercase tracking-tight">
                            <span className="text-zinc-400 flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                              {mtText.macroProtein}
                            </span>
                            <span className="text-zinc-100 font-mono">
                              {loggedMacros.protein}g <span className="text-zinc-650 font-bold">/ {targetP}g</span>
                            </span>
                          </div>
                          <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden border border-zinc-850">
                            <div 
                              className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                              style={{ width: `${getMacroPercent(loggedMacros.protein, mealPlan.macros?.protein)}%` }}
                            ></div>
                          </div>
                        </div>

                        {/* Carbs Progress Bar */}
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-[11px] font-extrabold uppercase tracking-tight">
                            <span className="text-zinc-400 flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                              {mtText.macroCarbs}
                            </span>
                            <span className="text-zinc-100 font-mono">
                              {loggedMacros.carbs}g <span className="text-zinc-650 font-bold">/ {targetC}g</span>
                            </span>
                          </div>
                          <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden border border-zinc-850">
                            <div 
                              className="bg-sky-500 h-full rounded-full transition-all duration-300"
                              style={{ width: `${getMacroPercent(loggedMacros.carbs, mealPlan.macros?.carbs)}%` }}
                            ></div>
                          </div>
                        </div>

                        {/* Fats Progress Bar */}
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-[11px] font-extrabold uppercase tracking-tight">
                            <span className="text-zinc-400 flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                              {mtText.macroFats}
                            </span>
                            <span className="text-zinc-100 font-mono">
                              {loggedMacros.fats}g <span className="text-zinc-655 font-bold">/ {targetF}g</span>
                            </span>
                          </div>
                          <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden border border-zinc-850">
                            <div 
                              className="bg-amber-500 h-full rounded-full transition-all duration-300"
                              style={{ width: `${getMacroPercent(loggedMacros.fats, mealPlan.macros?.fats)}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>

                      {/* Manual fine-tuning controllers */}
                      <div className="bg-zinc-900/65 border border-zinc-850/80 p-4 rounded-2xl space-y-3 mt-2 font-sans">
                        <h5 className="text-[10px] font-black uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
                          <Scale className="w-3.5 h-3.5 text-lime-400 shrink-0" />
                          {mtText.quickAdjustTitle}
                        </h5>
                        <div className="grid grid-cols-3 gap-2.5 text-center">
                          <div className="space-y-1.5">
                            <span className="block text-[9px] font-black uppercase text-emerald-400 tracking-wider">PROT</span>
                            <div className="flex justify-between items-center bg-zinc-950 p-1 rounded-xl border border-zinc-800">
                              <button
                                type="button"
                                onClick={() => adjustMacro("protein", -5)}
                                className="p-1 px-1.5 text-zinc-500 hover:text-white hover:bg-zinc-850 rounded-lg transition"
                                title="-5g"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-[10px] font-black font-mono text-zinc-200 select-none">5g</span>
                              <button
                                type="button"
                                onClick={() => adjustMacro("protein", 5)}
                                className="p-1 px-1.5 text-zinc-500 hover:text-white hover:bg-zinc-850 rounded-lg transition"
                                title="+5g"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <span className="block text-[9px] font-black uppercase text-sky-400 tracking-wider">CARB</span>
                            <div className="flex justify-between items-center bg-zinc-950 p-1 rounded-xl border border-zinc-800">
                              <button
                                type="button"
                                onClick={() => adjustMacro("carbs", -10)}
                                className="p-1 px-1.5 text-zinc-500 hover:text-white hover:bg-zinc-850 rounded-lg transition"
                                title="-10g"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-[10px] font-black font-mono text-zinc-200 select-none">10g</span>
                              <button
                                type="button"
                                onClick={() => adjustMacro("carbs", 10)}
                                className="p-1 px-1.5 text-zinc-500 hover:text-white hover:bg-zinc-850 rounded-lg transition"
                                title="+10g"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <span className="block text-[9px] font-black uppercase text-amber-400 tracking-wider">FAT</span>
                            <div className="flex justify-between items-center bg-zinc-950 p-1 rounded-xl border border-zinc-800">
                              <button
                                type="button"
                                onClick={() => adjustMacro("fats", -5)}
                                className="p-1 px-1.5 text-zinc-500 hover:text-white hover:bg-zinc-850 rounded-lg transition"
                                title="-5g"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-[10px] font-black font-mono text-zinc-200 select-none">5g</span>
                              <button
                                type="button"
                                onClick={() => adjustMacro("fats", 5)}
                                className="p-1 px-1.5 text-zinc-500 hover:text-white hover:bg-zinc-850 rounded-lg transition"
                                title="+5g"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}

              </div>

              {/* Right Column: Meal Schedule & Checking (span 7) */}
              <div className="lg:col-span-12 xl:col-span-7 lg:col-start-6 space-y-4">
                <h4 className="text-xs uppercase font-black text-zinc-400 tracking-widest">{t.feedingSequence}</h4>
                <div className="space-y-3 max-h-[580px] overflow-y-auto pr-1">
                  {mealPlan.meals?.map((meal, idx) => {
                    const isMealChecked = !!loggedMeals[idx];
                    return (
                      <div 
                        key={idx} 
                        onClick={() => toggleMealLog(idx, meal)}
                        style={{ cursor: "pointer" }}
                        className={`border rounded-2xl p-4.5 bg-zinc-950 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition duration-200 select-none ${
                          isMealChecked 
                            ? "border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.06)] bg-zinc-950/70" 
                            : "border-zinc-850 hover:border-zinc-700 hover:bg-zinc-900/10"
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[9px] font-mono font-black text-lime-400 bg-zinc-900 border border-zinc-850 px-2.5 py-1 rounded tracking-widest uppercase">
                              {meal.time}
                            </span>
                            {isMealChecked && (
                              <span className="inline-flex items-center gap-1 text-[9px] font-black text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded uppercase">
                                <Check className="w-2.5 h-2.5" />
                                {mtText.autoLoggedBtnLabel}
                              </span>
                            )}
                          </div>
                          <h5 className="font-black text-zinc-100 uppercase tracking-tight text-base mt-2">{meal.name}</h5>
                          <p className="text-xs text-zinc-450 mt-1 line-clamp-2 leading-relaxed">
                            Ingredients: {meal.ingredients?.join(", ")}
                          </p>
                        </div>
                        
                        <div className="flex md:flex-col items-center md:items-end justify-between w-full md:w-auto gap-2.5 pt-3 md:pt-0 border-t md:border-t-0 border-zinc-900 shrink-0">
                          <span className="bg-zinc-900 text-lime-400 font-mono text-[10px] font-black py-2 px-3.5 rounded-xl border border-zinc-800 uppercase tracking-widest leading-none">
                            {meal.protein} Protein
                          </span>
                          
                          <button
                            id={`btn-meal-check-${idx}`}
                            type="button"
                            className={`w-full md:w-auto text-[10px] font-black uppercase rounded-xl px-4 py-2 transition tracking-wider ${
                              isMealChecked 
                                ? "bg-emerald-500 text-black shadow-inner" 
                                : "bg-zinc-900 text-zinc-400 border border-zinc-850 hover:text-white"
                            }`}
                          >
                            {isMealChecked ? mtText.autoLoggedBtnLabel : mtText.autoLogBtnLabel}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Coach's Mindset Tips */}
          {coachTips.length > 0 && (
            <div className="bg-zinc-950 text-zinc-105 rounded-3xl p-6.5 shadow-2xl border border-zinc-850 unique-coach-tips">
              <h4 className="text-xs uppercase font-black tracking-widest text-lime-400 mb-5 flex items-center gap-2">
                <PlayCircle className="w-5 h-5 text-lime-400" /> {t.apexEliteGuidelines}
              </h4>
              <ul className="space-y-3.5 text-xs text-zinc-300 font-bold leading-relaxed">
                {coachTips.map((tip, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start">
                    <span className="text-lime-400 font-bold font-mono">0{idx + 1}.</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
