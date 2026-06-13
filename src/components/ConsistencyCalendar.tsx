import React, { useState, useEffect } from "react";
import { Calendar, CheckCircle, Flame, Sparkles, Award, Shield, AlertCircle } from "lucide-react";
import { Language } from "../translations";

interface ConsistencyCalendarProps {
  language: Language;
  onAddPoints: (pts: number) => void;
}

const LOCAL_TRANSLATIONS = {
  en: {
    title: "CONSISTENCY CALENDAR",
    subtitle: "Map your training frequency and unlock elite compliance multipliers.",
    trainingDay: "Training",
    restDay: "Rest",
    recoveryDay: "Recovery",
    conqueredDay: "Conquered",
    statsTitle: "CONSISTENCY BIOMETRICS",
    workoutsLogged: "Sessions Logged",
    restDaysObservation: "Rest Days Logged",
    adherenceRate: "Adherence Rate",
    currentStreak: "Active Streak",
    toggleHint: "Tap any day to toggle your completed workouts",
    legendTraining: "Planned Training",
    legendRecovery: "Active Recovery",
    legendRest: "Planned Rest",
    legendConquered: "Conquered Workout",
    successToast: "Workout registered! +25 PTS credited to Apex Profile.",
    revokedToast: "Workout removed. 25 PTS deducted from stats."
  },
  am: {
    title: "የቀጣይነት ቀን መቁጠሪያ",
    subtitle: "የስልጠና ድግግሞሾትን በእይታ በመለየት ደረጃዎን ያሳድጉ።",
    trainingDay: "ስልጠና",
    restDay: "ዕረፍት",
    recoveryDay: "መልሶ ማገገሚያ",
    conqueredDay: "የተጠናቀቀ",
    statsTitle: "የቀጣይነት መለኪያዎች",
    workoutsLogged: "የተመዘገቡ ስፖርቶች",
    restDaysObservation: "የተደረጉ እረፍቶች",
    adherenceRate: "የተግባራዊነት መጠን",
    currentStreak: "የማቋረጥ ቅደም ተከተል",
    toggleHint: "ስልጠና ለማስቀመጥ በማንኛውም ቀን ላይ ይጫኑ",
    legendTraining: "የታቀደ ስልጠና",
    legendRecovery: "ንቁ መልሶ ማገገሚያ",
    legendRest: "የታቀደ እረፍት",
    legendConquered: "ያሸነፉት መልመጃ",
    successToast: "የሥልጠና ምዝገባ ተጠናቋል! +25 PTS ተጨምሯል።",
    revokedToast: "ስልጠና ተሰርዟል። 25 PTS ቀንሷል።"
  },
  ti: {
    title: "ናይ ወርሒ ቀጻልነት",
    subtitle: "ናይ ስልጠናኻ ድግግሞሽ ብምርኣይ ብቕዓትካ ኣረጋግጽ።",
    trainingDay: "ስልጠና",
    restDay: "ዕረፍቲ",
    recoveryDay: "ምሕዋይ",
    conqueredDay: "ዝተዛዘመ",
    statsTitle: "ናይ ቀጻልነት መለክዒታት",
    workoutsLogged: "ዝተመዝገቡ ምንቅስቓሳት",
    restDaysObservation: "ዝተገብሩ ዕረፍታት",
    adherenceRate: "ናይ ምትግባር መጠን",
    currentStreak: "ናይ ቀጻልነት ሰንሰለት",
    toggleHint: "ስልጠና ንምምዝጋብ ኣብ ዝደለኻዮ መዓልቲ ጠውቕ",
    legendTraining: "ዝተሓሰበ ስልጠና",
    legendRecovery: "ንጡፍ ምሕዋይ",
    legendRest: "ዝተሓሰበ ዕረፍቲ",
    legendConquered: "ዝሰዓርካዮ ምንቅስቓስ",
    successToast: "ስልጠና ብዓወት ተመዝጊቡ! +25 PTS ተወሲኹ።",
    revokedToast: "ስልጠና ተሰሪዙ። 25 PTS ተቐኒሱ።"
  },
  ar: {
    title: "مؤشر الالتزام الشهري",
    subtitle: "خطط فترات التدريب وتتبع الالتزام بالبروتوكولات لزيادة هيبتك القتالية.",
    trainingDay: "تمارين مكثفة",
    restDay: "يوم استراحة",
    recoveryDay: "استشفاء نشط",
    conqueredDay: "تـم الإنجاز",
    statsTitle: "مؤشرات الاتساق والجهد",
    workoutsLogged: "حصص مسجلة",
    restDaysObservation: "أيام استراحة منفذة",
    adherenceRate: "نسبة الالتزام",
    currentStreak: "سلسلة الالتزام",
    toggleHint: "انقر على أي يوم لتغيير حالة التمرين المنجز",
    legendTraining: "تدريب مجدول",
    legendRecovery: "استشفاء مجدول",
    legendRest: "استراحة مجدولة",
    legendConquered: "تمرين مكتمل",
    successToast: "تم تسجيل الحصة التدريبية بنجاح! تم إضافة +25 PTS.",
    revokedToast: "تم إلغاء تسجيل الحصة. خصم 25 PTS من الإحصائيات."
  },
  es: {
    title: "CALENDARIO DE CONSISTENCIA",
    subtitle: "Visualiza tu patrón mensual de entrenamiento y multiplica tu retención proteica.",
    trainingDay: "Entreno",
    restDay: "Descanso",
    recoveryDay: "Recuperación",
    conqueredDay: "Conquistado",
    statsTitle: "BIOMETRÍA DE CONSISTENCIA",
    workoutsLogged: "Sesiones Completadas",
    restDaysObservation: "Descansos Respetados",
    adherenceRate: "Tasa de Adherencia",
    currentStreak: "Racha Activa",
    toggleHint: "Presiona cualquier día para alternar tus entrenamientos",
    legendTraining: "Entreno Planeado",
    legendRecovery: "Recuperación Activa",
    legendRest: "Descanso Planeado",
    legendConquered: "Sesión Conquistada",
    successToast: "¡Sesión registrada con éxito! +25 PTS añadidos.",
    revokedToast: "Sesión eliminada. -25 PTS deducidos."
  }
};

const WEEKDAYS = {
  en: ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
  am: ["ሰኞ", "ማክ", "ረቡዕ", "ሐሙስ", "አርብ", "ቅዳሜ", "እሁድ"],
  ti: ["ሰኑይ", "ሰሉስ", "ረቡዕ", "ሓሙስ", "ዓርቢ", "ቀዳም", "ሰንበት"],
  ar: ["اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت", "أحد"],
  es: ["LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB", "DOM"]
};

export default function ConsistencyCalendar({ language, onAddPoints }: ConsistencyCalendarProps) {
  const t = LOCAL_TRANSLATIONS[language] || LOCAL_TRANSLATIONS.en;
  const weekdaysList = WEEKDAYS[language] || WEEKDAYS.en;

  // Since today is June 12, 2026, let's pre-populate some workout completions for June 1st to June 11th.
  // 1 (Training), 3 (Training), 5 (Training), 8 (Training), 10 (Training)
  const [completedDays, setCompletedDays] = useState<number[]>(() => {
    const saved = localStorage.getItem("apex_completed_days");
    return saved ? JSON.parse(saved) : [1, 3, 5, 8, 10];
  });

  const [toastMsg, setToastMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(true);

  useEffect(() => {
    localStorage.setItem("apex_completed_days", JSON.stringify(completedDays));
  }, [completedDays]);

  const daysInMonth = 30; // June has 30 days

  // Get day category (Mon, Wed, Fri = training; Tue, Thu, Sat = recovery; Sun = rest)
  const getDayType = (day: number): "training" | "recovery" | "rest" => {
    const weekday = (day - 1) % 7; // 0 = Mon, 1 = Tue, 2 = Wed, ... 6 = Sun
    if (weekday === 0 || weekday === 2 || weekday === 4) return "training";
    if (weekday === 1 || weekday === 3 || weekday === 5) return "recovery";
    return "rest";
  };

  const handleToggleDay = (day: number) => {
    const isCompleted = completedDays.includes(day);
    if (isCompleted) {
      setCompletedDays(prev => prev.filter(d => d !== day));
      onAddPoints(-25);
      setToastMsg(t.revokedToast);
      setIsSuccess(false);
    } else {
      setCompletedDays(prev => [...prev, day].sort((a, b) => a - b));
      onAddPoints(25);
      setToastMsg(t.successToast);
      setIsSuccess(true);
    }
    setTimeout(() => setToastMsg(""), 4000);
  };

  // Calculate stats
  const totalPlannedTraining = Array.from({ length: daysInMonth }, (_, i) => i + 1)
    .filter(d => getDayType(d) === "training" || getDayType(d) === "recovery").length;

  const totalCompleted = completedDays.length;
  const adherenceRate = totalPlannedTraining > 0 
    ? Math.round((totalCompleted / totalPlannedTraining) * 100) 
    : 0;

  // Rest days kept/observed
  const totalRestDays = Array.from({ length: daysInMonth }, (_, i) => i + 1)
    .filter(d => getDayType(d) === "rest").length;

  // Streak calculator
  // Calculated as consecutive days of completed exercises before or up to June 30, based on logged workouts
  const calculateStreak = () => {
    if (completedDays.length === 0) return 0;
    let maxStreak = 0;
    let currentStreak = 0;
    for (let day = 1; day <= daysInMonth; day++) {
      if (completedDays.includes(day)) {
        currentStreak++;
        if (currentStreak > maxStreak) {
          maxStreak = currentStreak;
        }
      } else {
        // If it's a rest day, it doesn't break the streak if previous day was active
        const dayType = getDayType(day);
        if (dayType !== "rest") {
          currentStreak = 0;
        }
      }
    }
    return maxStreak;
  };

  const currentStreak = calculateStreak();

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-6 transform translate-x-4 -translate-y-4 opacity-5 pointer-events-none">
        <Calendar className="w-32 h-32 text-lime-400" />
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-805 pb-5 gap-4">
        <div>
          <span className="bg-zinc-950 text-lime-400 text-[9px] uppercase font-black tracking-widest px-3 py-1.5 rounded-full border border-zinc-850">
            📅 MONTHLY MATRIX
          </span>
          <h3 className="text-xl font-black text-white mt-3 uppercase italic tracking-tight">{t.title}</h3>
          <p className="text-xs text-zinc-400 mt-1">{t.subtitle}</p>
        </div>
        <div className="flex items-center gap-2 bg-zinc-950 px-4 py-2 rounded-2xl border border-zinc-850 self-start md:self-auto text-xs font-mono font-bold text-lime-400">
          <span className="w-2 h-2 bg-lime-400 rounded-full animate-ping"></span>
          JUNE 2026
        </div>
      </div>

      {/* Grid of days */}
      <div className="mt-6">
        <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] font-black text-zinc-500 uppercase tracking-wider mb-2">
          {weekdaysList.map((wd, i) => (
            <div key={i}>{wd}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const type = getDayType(day);
            const isCompleted = completedDays.includes(day);

            let borderStyle = "";
            let bgStyle = "";
            let textColor = "text-zinc-400";
            let typeLabel = "";

            if (isCompleted) {
              bgStyle = "bg-lime-400 text-black font-black shadow-[0_0_12px_rgba(163,230,53,0.35)] hover:bg-lime-350";
              borderStyle = "border-lime-400";
              textColor = "text-black";
              typeLabel = t.conqueredDay;
            } else if (type === "training") {
              bgStyle = "bg-zinc-950/60 hover:bg-zinc-800/80";
              borderStyle = "border-zinc-800 border-dashed hover:border-lime-400/50";
              textColor = "text-lime-400";
              typeLabel = t.trainingDay;
            } else if (type === "recovery") {
              bgStyle = "bg-zinc-950/60 hover:bg-zinc-800/80";
              borderStyle = "border-zinc-800 hover:border-lime-400/50";
              textColor = "text-teal-400";
              typeLabel = t.recoveryDay;
            } else {
              bgStyle = "bg-zinc-950/20 hover:bg-zinc-800/40";
              borderStyle = "border-zinc-850 hover:border-zinc-700";
              textColor = "text-zinc-600";
              typeLabel = t.restDay;
            }

            return (
              <button
                key={day}
                onClick={() => handleToggleDay(day)}
                title={`${day} June 2026 - ${typeLabel}`}
                className={`relative aspect-square rounded-xl border flex flex-col justify-between p-1.5 transition duration-200 cursor-pointer ${borderStyle} ${bgStyle}`}
              >
                <div className="flex justify-between items-start w-full">
                  <span className={`text-[11px] font-mono font-extrabold ${textColor}`}>
                    {day}
                  </span>
                  {isCompleted && (
                    <CheckCircle className="w-2.5 h-2.5 text-black stroke-[3]" />
                  )}
                </div>

                <span className={`text-[7px] font-black uppercase tracking-tight self-start ${isCompleted ? 'text-black' : 'text-zinc-500'}`}>
                  {isCompleted ? t.conqueredDay : (type === "training" ? t.trainingDay : type === "recovery" ? t.recoveryDay : t.restDay)}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-[10px] text-zinc-500 text-center font-bold tracking-wide mt-3 uppercase italic">
          💡 {t.toggleHint}
        </p>
      </div>

      {/* Consistency Stats Metrics block */}
      <div className="mt-8 border-t border-zinc-850 pt-6">
        <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-1.5">
          <Award className="w-4 h-4 text-lime-400" />
          {t.statsTitle}
        </h4>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-2xl text-center flex flex-col justify-between">
            <span className="text-2xl font-black italic text-lime-404 text-lime-400">
              {totalCompleted}
            </span>
            <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mt-2">{t.workoutsLogged}</p>
          </div>

          <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-2xl text-center flex flex-col justify-between">
            <span className="text-2xl font-black italic text-teal-400">
              {totalRestDays}
            </span>
            <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mt-2">{t.restDaysObservation}</p>
          </div>

          <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-2xl text-center flex flex-col justify-between">
            <span className="text-2xl font-black italic text-white">
              {adherenceRate}%
            </span>
            <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden mt-1 max-w-[50px] mx-auto">
              <div className="bg-lime-400 h-full" style={{ width: `${adherenceRate}%` }}></div>
            </div>
            <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mt-2">{t.adherenceRate}</p>
          </div>

          <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-2xl text-center flex flex-col justify-between">
            <span className="text-2xl font-black italic text-lime-400 flex items-center justify-center gap-1">
              <Flame className="w-5 h-5 text-lime-400 fill-lime-400 animate-pulse" /> {currentStreak}
            </span>
            <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mt-2">{t.currentStreak}</p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-5 pt-3.5 border-t border-dashed border-zinc-850 flex flex-wrap gap-x-4 gap-y-1.5 text-[9px] font-black text-zinc-500 uppercase tracking-widest">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-md bg-zinc-950 border border-dashed border-lime-400/40 inline-block"></span>
          <span>{t.legendTraining}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-md bg-zinc-950 border border-zinc-800 inline-block"></span>
          <span>{t.legendRecovery}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-md bg-zinc-950/20 border border-zinc-850 inline-block"></span>
          <span>{t.legendRest}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-md bg-lime-400 inline-block"></span>
          <span>{t.legendConquered}</span>
        </div>
      </div>

      {/* Point Logging Toast */}
      {toastMsg && (
        <div className="absolute bottom-4 left-4 right-4 bg-zinc-950 border border-zinc-800 p-3 rounded-xl flex items-center justify-between gap-3 shadow-2xl animate-fadeIn animate-duration-200 z-50">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase">
            <Sparkles className="w-4 h-4 text-lime-400" />
            <span className={isSuccess ? "text-lime-400" : "text-rose-400"}>{toastMsg}</span>
          </div>
          <span className={`text-[10px] font-mono font-black ${isSuccess ? "text-lime-400 bg-lime-400/10" : "text-rose-400 bg-rose-400/10"} px-2.5 py-1 rounded-full uppercase tracking-wider`}>
            {isSuccess ? "+25 PTS" : "-25 PTS"}
          </span>
        </div>
      )}
    </div>
  );
}
