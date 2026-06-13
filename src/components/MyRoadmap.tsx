import React, { useState } from "react";
import { Milestone, UserProfile } from "../types";
import { Trophy, Shield, Award, Zap, Lock, CheckCircle, Target, Plus, Flame, Sliders, Sparkles, AlertCircle } from "lucide-react";
import { Language, TRANSLATIONS } from "../translations";
import ConsistencyCalendar from "./ConsistencyCalendar";

interface MyRoadmapProps {
  profile: UserProfile;
  milestones: Milestone[];
  onAddPoints: (pts: number) => void;
  onAddMilestone: (newMilestone: Milestone) => void;
  onUnlockMilestone: (id: string) => void;
  language?: Language;
}

const PRESET_ROADMAPS = [
  { title: "Pull-Up progression", target: "Execute 12 consecutive tactical dead-hang pull ups", category: "strength", points: 200, badge: " Bar-Hanger" },
  { title: "Pistol Squat Define", target: "Perform 5 clean single-leg pistols per side", category: "strength", points: 300, badge: " Depth Master" },
  { title: "Zone 5 Sprint Peaks", target: "Achieve 180+ peak BPM for anaerobic sprint bounds", category: "stamina", points: 250, badge: " Sonic Dash" },
  { title: "Fasted Morning Run", target: "Complete a brisk 5K before first feeding protocol", category: "stamina", points: 150, badge: " Sun Chaser" },
  { title: "Micronutrient Shield", target: "Consume 5 different dark fibrous greens in a day", category: "nutrition", points: 100, badge: " Green Guard" },
  { title: "Protein Ceiling Master", target: "Reach 2.2g of protein intake per kg of body weigh", category: "nutrition", points: 350, badge: " Albumen Pro" },
  { title: "Perfect Training Week", target: "Log active physical sessions on 5 separate scans", category: "consistency", points: 500, badge: " Iron Will" },
];

export default function MyRoadmap({ profile, milestones, onAddPoints, onAddMilestone, onUnlockMilestone, language = "en" }: MyRoadmapProps) {
  const t = TRANSLATIONS[language];
  const [activeFilter, setActiveFilter] = useState<"all" | "strength" | "stamina" | "nutrition" | "consistency">("all");
  
  // Custom Roadmap constructor form state
  const [creationTitle, setCreationTitle] = useState("");
  const [creationTarget, setCreationTarget] = useState("");
  const [creationCategory, setCreationCategory] = useState<"strength" | "stamina" | "nutrition" | "consistency">("strength");
  const [creationPoints, setCreationPoints] = useState(200);
  const [creationBadge, setCreationBadge] = useState(" Custom Badge");
  const [successMsg, setSuccessMsg] = useState("");

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "strength":
        return <Award className="w-5 h-5 text-lime-400" />;
      case "stamina":
        return <Zap className="w-5 h-5 text-lime-400" />;
      case "nutrition":
        return <Flame className="w-5 h-5 text-lime-400" />;
      default:
        return <Target className="w-5 h-5 text-lime-400" />;
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "achieved":
        return "bg-lime-400/10 border-lime-400/40 text-zinc-100 shadow-[0_0_15px_rgba(163,230,53,0.05)]";
      case "unlocked":
        return "bg-zinc-900 border-zinc-750 text-zinc-100";
      default:
        return "bg-zinc-950 border-zinc-805 text-zinc-500 opacity-60";
    }
  };

  const handleApplyPreset = (preset: typeof PRESET_ROADMAPS[number]) => {
    setCreationTitle(preset.title);
    setCreationTarget(preset.target);
    setCreationCategory(preset.category as any);
    setCreationPoints(preset.points);
    setCreationBadge(preset.badge);
    setSuccessMsg(t.successPresetApplied);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleCreateCustomMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!creationTitle || !creationTarget) return;

    const uniqueId = `custom-${Date.now()}`;
    const newM: Milestone = {
      id: uniqueId,
      title: creationTitle,
      target: creationTarget,
      status: "unlocked", // instantly active to pursue!
      pointsRequired: creationPoints,
      category: creationCategory,
      rewardBadge: creationBadge
    };

    onAddMilestone(newM);
    
    // reset form
    setCreationTitle("");
    setCreationTarget("");
    setCreationPoints(200);
    setCreationBadge(" Custom Badge");
    setSuccessMsg(t.successDeployTarget);
    setTimeout(() => setSuccessMsg(""), 5000);

    // Give a bonus 20 points for planning effort
    onAddPoints(20);
  };

  const levelProgress = (profile.points % 500) / 5; // 500 points per level

  return (
    <div id="roadmap-sect" className="space-y-8">
      {/* Dynamic Profile & Level Progress */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 transform translate-x-12 -translate-y-12 opacity-5">
          <Trophy className="w-64 h-64 text-lime-400" />
        </div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-lime-400 flex items-center justify-center text-black font-black text-4xl italic shadow-lg shadow-lime-400/20">
              {profile.level}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-black tracking-tight text-white italic uppercase">{profile.name}</h2>
                <span className="bg-zinc-800 text-lime-400 text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-wider border border-zinc-700">
                  {profile.difficulty}
                </span>
              </div>
              <p className="text-sm text-zinc-400 mt-1">
                {t.targetObjectiveLabel}: <span className="text-lime-400 font-extrabold uppercase tracking-tight">{profile.goal}</span>
              </p>
            </div>
          </div>

          <div className="flex-1 max-w-md bg-zinc-950/70 p-5 rounded-2xl border border-zinc-800">
            <div className="flex justify-between items-end text-xs mb-2">
              <span className="text-zinc-400 font-black uppercase tracking-widest">{language === 'am' ? 'የወር እድገት' : language === 'ti' ? 'ናይ ወርሒ ምዕባለ' : language === 'ar' ? 'التقدم الشهري المنظم' : language === 'es' ? 'Progreso Mensual' : 'Monthly Progress'}</span>
              <span className="text-2xl font-black text-lime-400 italic">{(Math.min(levelProgress, 100)).toFixed(0)}%</span>
            </div>
            <div className="w-full bg-zinc-800 h-3 rounded-full overflow-hidden">
              <div 
                className="bg-lime-400 h-full rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(163,230,53,0.8)]"
                style={{ width: `${Math.min(levelProgress, 100)}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mt-2 text-right">
              {language === 'am' ? `ደረጃ ለመጨመር ${500 - (profile.points % 500)} ተጨማሪ ነጥቦች ያግኙ` : language === 'ti' ? `ደረጃ ንምውሳኽ ${500 - (profile.points % 500)} ተወሳኺ ነጥብታት የድልዩ` : language === 'ar' ? `احصل على ${500 - (profile.points % 500)} نقطة إضافية للارتقاء` : language === 'es' ? `Gana ${500 - (profile.points % 500)} PTS más para subir de nivel` : `Earn ${500 - (profile.points % 500)} more PTS to level up`}
            </p>
          </div>

          <button 
            id="earn-points-demo"
            onClick={() => onAddPoints(50)}
            className="flex items-center justify-center gap-2.5 bg-lime-400 hover:bg-lime-500 hover:scale-105 active:scale-95 text-black font-black text-xs uppercase tracking-widest py-4 px-6 rounded-2xl transition duration-200 cursor-pointer shadow-lg"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            {language === 'am' ? 'ቆልፍ መልመጃ ፍጽም (+50 ነጥብ)' : language === 'ti' ? 'ንጡፍ ምንቅስቓስ መዝግብ (+50 ነጥብ)' : language === 'ar' ? 'سجل تمرين يدوي (+50 نقطة)' : language === 'es' ? 'REGISTRAR ENTRENO (+50 PTS)' : 'Log Custom Workout (+50 PTS)'}
          </button>
        </div>
      </div>

      {/* Calendar Visualization Section */}
      <div className="animate-fadeIn shadow-xl">
        <ConsistencyCalendar language={language} onAddPoints={onAddPoints} />
      </div>

      {/* Grid Layout for Stats Panel & Milestones */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column Tools */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Aesthetic Stats */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-4">
              {language === 'am' ? 'የስኬት ማሳያዎች' : language === 'ti' ? 'ናይ ዓወት መለክዒታት' : language === 'ar' ? 'الإنجازات المفتوحة' : language === 'es' ? 'LOGROS DESBLOQUEADOS' : 'Aesthetic Achievements'}
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-zinc-950 rounded-2xl border border-zinc-800">
                <Trophy className="w-10 h-10 text-lime-400 flex-shrink-0" />
                <div>
                  <h4 className="text-xs font-black text-zinc-300 uppercase tracking-wider">Elite Badge Status</h4>
                  <p className="text-lg font-black text-lime-400 italic">
                    {milestones.filter(m => m.status === "achieved").length} / {milestones.length}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-2xl text-center">
                  <span className="text-3xl font-black italic text-zinc-100">
                    {milestones.filter(m => m.status === "achieved").length * 10}
                  </span>
                  <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mt-2">{language === 'am' ? 'አበል ማባዣ' : language === 'ti' ? 'ኣበል ማባዘሒ' : language === 'ar' ? 'مضاعف الدعم' : language === 'es' ? 'Bono Multiplicador' : 'Multiplier Boost'}</p>
                </div>
                <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-2xl text-center">
                  <span className="text-3xl font-black italic text-lime-400">
                    {profile.level * 2}
                  </span>
                  <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mt-2">{language === 'am' ? 'የተከፈቱ መልመጃዎች' : language === 'ti' ? 'ዝተኸፈቱ ምንቅስቓሳት' : language === 'ar' ? 'تدريبات مفعلة' : language === 'es' ? 'Ejercicios Libres' : 'Unlocked Drills'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Custom Roadmap Constructor Deck */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-zinc-950 text-lime-400 rounded-xl border border-zinc-850">
                <Sliders className="w-4 h-4 text-lime-400" />
              </span>
              <div>
                <h4 className="text-xs font-black text-white uppercase tracking-wider">{t.roadmapConstructor}</h4>
                <p className="text-[10px] text-zinc-400">{t.roadmapConstructorSub}</p>
              </div>
            </div>

            {/* Quick preset formulas */}
            <div className="space-y-1.5">
              <span className="text-[9px] font-black uppercase text-zinc-500 tracking-widest block">{t.presetLabel}</span>
              <div className="flex gap-1.5 overflow-x-auto pb-1.5 scrollbar-hide">
                {PRESET_ROADMAPS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleApplyPreset(preset)}
                    className="text-[10px] font-sans text-zinc-300 hover:text-white bg-zinc-950 hover:bg-zinc-800 border border-zinc-805 rounded-full py-1 px-2.5 whitespace-nowrap transition cursor-pointer flex-shrink-0"
                  >
                    {preset.title}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleCreateCustomMilestone} className="space-y-3">
              <div>
                <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1">{t.targetTitle}</label>
                <input
                  type="text"
                  placeholder="e.g. Weighted Dips Max"
                  value={creationTitle}
                  onChange={(e) => setCreationTitle(e.target.value)}
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-lime-404/45 focus:outline-none rounded-xl px-3 py-2 text-xs text-lime-450 transition"
                />
              </div>

              <div>
                <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1">{t.challengeDesc}</label>
                <textarea
                  placeholder="e.g. Execute 5 reps of +20kg dips with perfect form"
                  value={creationTarget}
                  onChange={(e) => setCreationTarget(e.target.value)}
                  required
                  rows={2}
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-lime-404/45 focus:outline-none rounded-xl p-3 text-xs text-zinc-300 transition resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1">{t.categoryLabel}</label>
                  <select
                    value={creationCategory}
                    onChange={(e) => setCreationCategory(e.target.value as any)}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-lime-404/45 focus:outline-none rounded-xl px-2.5 py-2 text-xs text-zinc-300 transition"
                  >
                    <option value="strength">{t.strengthCategory}</option>
                    <option value="stamina">{t.staminaCategory}</option>
                    <option value="nutrition">{t.nutritionCategory}</option>
                    <option value="consistency">{t.consistencyCategory}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1">{t.milestoneGoalXp}</label>
                  <input
                    type="number"
                    min={50}
                    max={2000}
                    value={creationPoints}
                    onChange={(e) => setCreationPoints(Number(e.target.value))}
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-lime-404/45 focus:outline-none rounded-xl px-2.5 py-2 text-xs text-lime-400 font-mono text-center font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1">{t.customBadgeLabel}</label>
                <input
                  type="text"
                  placeholder="e.g. 🥇 Dip Overlord"
                  value={creationBadge}
                  onChange={(e) => setCreationBadge(e.target.value)}
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-lime-404/45 focus:outline-none rounded-xl px-3 py-2 text-xs text-zinc-300 transition"
                />
              </div>

              {successMsg && (
                <div id="constructor-success" className="p-2.5 bg-lime-400/10 border border-lime-400/20 text-lime-400 rounded-xl flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider">
                  <AlertCircle className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>{successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-lime-400 hover:bg-lime-500 text-black font-black text-[10px] py-3.5 px-4 rounded-xl transition duration-200 cursor-pointer shadow-md flex items-center justify-center gap-1.5 uppercase tracking-widest"
              >
                <Plus className="w-3.5 h-3.5 stroke-[3]" /> {t.deployTargetBtn}
              </button>
            </form>
          </div>

          <div className="bg-lime-400 text-black rounded-3xl p-8 relative overflow-hidden shadow-xl">
            <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-15">
              <Trophy className="w-48 h-48 text-black" />
            </div>
            <span className="bg-black text-lime-400 font-black text-[10px] px-3 py-1.5 rounded-full uppercase tracking-widest">
              Live Season Arena
            </span>
            <h3 className="text-3xl font-black italic tracking-tighter mt-4 leading-none uppercase">{language === 'am' ? 'እቅዶችን ያሸንፉ' : language === 'ti' ? 'ሸቶታት ስዓሩ' : language === 'ar' ? 'اكتساح الإنجازات' : language === 'es' ? 'CONQUISTAR METAS' : 'CONQUER MILESTONES'}</h3>
            <p className="text-xs font-medium text-black/80 mt-3 leading-relaxed">
              {language === 'am' ? 'ብጁ የሥልጠና እና የአመጋገብ ዕቅዶችን በመከተል የምግብ ውህድ እና የሰውነት ባዮሜትሪክ መለኪያ ካርታዎችን ያጠናክሩ።' : language === 'ti' ? 'ናይ ውልቂ ስልጠናታትን መግቢታትን ብምስዓብ ናይ ባዮሜትሪክ መለክዒታት ደረጃኹም ኣዛይዱ።' : language === 'ar' ? 'امسح الآلات والمعدات المختلفة، وصمم خطط تدريبك، وسجل قراءات مؤشرات نبضك الحيوية لرفع هيبة مستواك اليومي.' : language === 'es' ? 'Escanea maquinaria, genera dinámicamente planes de nutrición y registra biometrías para evolucionar tu nivel.' : 'Scan machinery, generate nutritional fuel programs, and log physical vital telemetry to boost level standings dynamically.'}
            </p>
            <div className="mt-8 border-t border-black/10 pt-4 flex justify-between text-[11px] font-black uppercase tracking-wider">
              <span>{language === 'am' ? 'የሚቀጥለው ዳግም መነሻ' : language === 'ti' ? 'ቀጻሊ ዳግም ምጅማር' : language === 'ar' ? 'التحديث القادم' : language === 'es' ? 'Siguiente reinicio' : 'Next Reset'}</span>
              <span className="font-mono text-black font-black">18 DAYS, 09 HRS</span>
            </div>
          </div>
        </div>

        {/* Right Milestones List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h3 className="text-2xl font-black italic tracking-tighter text-white uppercase">{t.roadmapHeader}</h3>
            <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">
              {t.roadmapSubheader}
            </span>
          </div>

          {/* Dynamic category filter menu */}
          <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-hide">
            {(["all", "strength", "stamina", "nutrition", "consistency"] as const).map((cat) => {
              let displayCategory = "";
              if (cat === "all") displayCategory = "⚡ " + (language === 'am' ? 'ሁሉም ምርጫ' : language === 'ti' ? 'ኩሉ ሸቶ' : language === 'ar' ? 'الكل' : language === 'es' ? 'TODO' : 'ALL');
              else if (cat === "strength") displayCategory = t.strengthCategory;
              else if (cat === "stamina") displayCategory = t.staminaCategory;
              else if (cat === "nutrition") displayCategory = t.nutritionCategory;
              else displayCategory = t.consistencyCategory;

              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3.5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition border cursor-pointer whitespace-nowrap ${
                    activeFilter === cat
                      ? "bg-lime-400 text-black border-lime-400"
                      : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:bg-zinc-800 hover:text-white"
                  }`}
                >
                  {displayCategory.toUpperCase()}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {milestones
              .filter((m) => activeFilter === "all" || m.category === activeFilter)
              .map((m) => {
                const satisfiesPoints = profile.points >= m.pointsRequired;
                const showCompleteBtn = m.status !== "achieved";

                return (
                  <div 
                    key={m.id}
                    id={`milestone-${m.id}`}
                    className={`border p-5 rounded-2xl flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${
                      m.status === "achieved" 
                        ? getStatusStyle("achieved") 
                        : satisfiesPoints 
                          ? "bg-zinc-900 border-lime-400/30 text-zinc-100 shadow-[0_0_15px_rgba(163,230,53,0.03)]" 
                          : getStatusStyle(m.status)
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <span className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800">
                          {getCategoryIcon(m.category)}
                        </span>
                        {m.status === "achieved" ? (
                          <span className="flex items-center gap-1 text-[10px] font-black text-lime-400 bg-lime-400/10 py-1 px-2.5 rounded-full uppercase tracking-wider border border-lime-400/20">
                            <CheckCircle className="w-3 h-3" /> {t.achievedLabel}
                          </span>
                        ) : satisfiesPoints ? (
                          <span className="text-[10px] font-black text-lime-400 bg-zinc-950 py-1 px-2.5 rounded-full uppercase tracking-wider border border-lime-400/30 animate-pulse">
                            {t.activeTargetLabel}
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-[10px] font-black text-zinc-500 bg-zinc-950 py-1 px-2.5 rounded-full uppercase tracking-wider border border-zinc-800">
                            <Lock className="w-3 h-3" /> {t.lockedLabel} ({m.pointsRequired})
                          </span>
                        )}
                      </div>

                      <h4 className="text-base font-black text-white uppercase tracking-tight mt-4">{m.title}</h4>
                      <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{m.target}</p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-dashed border-zinc-800 flex flex-col gap-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-zinc-500 font-bold uppercase text-[10px] tracking-wider">{language === 'am' ? 'የባጅ ሽልማት፡' : language === 'ti' ? 'ናይ ባጅ ሽልማት፡' : language === 'ar' ? 'وسام المكافأة:' : language === 'es' ? 'Emblema:' : 'Badge Award:'}</span>
                        <span className="font-black text-lime-400 font-mono text-xs uppercase italic">{m.rewardBadge}</span>
                      </div>

                      {showCompleteBtn && (
                        <button
                          onClick={() => {
                            onUnlockMilestone(m.id);
                          }}
                          className={`w-full py-2 px-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
                            satisfiesPoints 
                              ? "bg-lime-400 text-black hover:bg-lime-500" 
                              : "bg-zinc-950 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-805"
                          }`}
                        >
                          <Sparkles className="w-3 h-3" /> {t.declareCompletedLabel}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>
          {milestones.filter((m) => activeFilter === "all" || m.category === activeFilter).length === 0 && (
            <div className="bg-zinc-900/30 border border-zinc-805 rounded-2xl p-8 text-center">
              <Sparkles className="w-8 h-8 text-zinc-600 mx-auto mb-2 animate-pulse" />
              <p className="text-xs text-zinc-500 uppercase font-black tracking-wider">{t.noActiveMetrics}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
