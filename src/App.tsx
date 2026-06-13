import React, { useState } from "react";
import { UserProfile, Milestone } from "./types";
import { DEFAULT_MILESTONES } from "./data";
import MyRoadmap from "./components/MyRoadmap";
import TrainingMealPlan from "./components/TrainingMealPlan";
import RealTimeHealth from "./components/RealTimeHealth";
import BarcodeLogs from "./components/BarcodeLogs";
import SocialLeaderboard from "./components/SocialLeaderboard";
import AICoachChat from "./components/AICoachChat";
import AppComparison from "./components/AppComparison";
import MobileMobilizer from "./components/MobileMobilizer";
import NotificationCenter from "./components/NotificationCenter";
import MotivationalQuote from "./components/MotivationalQuote";
import PrivacyPolicy from "./components/PrivacyPolicy";
import { Language, TRANSLATIONS } from "./translations";

import { 
  Trophy, 
  Dumbbell, 
  Activity, 
  QrCode, 
  Users, 
  Bot, 
  Heart, 
  Flame, 
  ChevronRight,
  Info,
  Globe
} from "lucide-react";

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const t = TRANSLATIONS[language];

  const [profile, setProfile] = useState<UserProfile>({
    name: "Hanbal Zemenfes",
    age: 26,
    weight: 78,
    height: 180,
    goal: "Lean Muscle Build & Core Definition",
    difficulty: "Intermediate",
    activityLevel: "Moderately Active (3-4 times a week)",
    points: 120, // starting progress points
    level: 1
  });

  const [milestones, setMilestones] = useState<Milestone[]>(DEFAULT_MILESTONES);
  const [currentTab, setCurrentTab] = useState<"roadmap" | "trainer" | "telemetry" | "scanner" | "community" | "coach" | "benchmark">("roadmap");

  // Custom UI overlay alerts
  const [showLevelUpToast, setShowLevelUpToast] = useState(false);
  const [unlockedLevelVal, setUnlockedLevelVal] = useState(1);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  // Handlers
  const handleAddPoints = (count: number) => {
    setProfile((prev) => {
      const nextPoints = prev.points + count;
      const nextLevel = Math.floor(nextPoints / 500) + 1;
      
      if (nextLevel > prev.level) {
        setUnlockedLevelVal(nextLevel);
        setShowLevelUpToast(true);
        setTimeout(() => setShowLevelUpToast(false), 5000);
      }
      
      return {
        ...prev,
        points: nextPoints,
        level: nextLevel
      };
    });
  };

  const handleUnlockMilestone = (id: string) => {
    setMilestones((prev) =>
      prev.map((m) => {
        if (m.id === id && m.status !== "achieved") {
          // award bonus XP points
          handleAddPoints(150);
          return { ...m, status: "achieved" as const };
        }
        return m;
      })
    );
  };

  const handleUpdateProfile = (updates: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans antialiased selection:bg-lime-400 selection:text-black">
      
      {/* Top Professional Header Navigation */}
      <header className="bg-zinc-900 border-b border-zinc-800 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Branding */}
            <div className="flex items-baseline gap-2.5">
              <h1 className="text-3xl md:text-4xl font-black italic tracking-tighter text-lime-400 uppercase">
                {t.appName}
              </h1>
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 hidden sm:inline-block">
                ROADMAP V.2.0
              </span>
            </div>

            {/* Language dropdown switcher & profile level tag */}
            <div className="flex items-center gap-2.5 sm:gap-4">
              
              <NotificationCenter 
                profile={profile} 
                milestones={milestones}
                language={language}
              />

              {/* Dynamic Selective Translation engine */}
              <div className="flex items-center bg-zinc-950 border border-zinc-800 focus-within:border-lime-400 rounded-xl px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[10px] sm:text-xs font-black text-lime-400 gap-1.5 transition">
                <Globe className="w-3.5 h-3.5 text-lime-404 text-lime-400 animate-spin" style={{ animationDuration: '6s' }} />
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="bg-transparent text-zinc-100 font-sans focus:outline-none cursor-pointer pr-1"
                >
                  <option value="en" className="bg-zinc-900 text-zinc-100">🇺🇸 EN</option>
                  <option value="am" className="bg-zinc-900 text-zinc-100">🇪🇹 AMA - አማርኛ</option>
                  <option value="ti" className="bg-zinc-900 text-zinc-100">🇪🇹 TIG - ትግርኛ</option>
                  <option value="ar" className="bg-zinc-900 text-zinc-100">🇸🇦 AR - العربية</option>
                  <option value="es" className="bg-zinc-900 text-zinc-100">🇪🇸 ES - Español</option>
                </select>
              </div>

              <div className="hidden sm:block text-right">
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{t.totalProgress}</p>
                <p className="text-xs text-lime-450 font-mono font-bold">{profile.points} {t.pointsLabel}</p>
              </div>
              <div className="bg-zinc-950 rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 flex items-center gap-1.5 sm:gap-2 border border-zinc-805">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-lime-400 rounded-full animate-ping"></span>
                <span className="text-[10px] sm:text-xs text-zinc-100 font-mono font-bold uppercase tracking-wider">
                  {t.levelLabel} {profile.level}
                </span>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Ribbon Bar tabs selector */}
      <div className="bg-zinc-900 border-b border-zinc-800 sticky top-20 z-40 shadow-sm overflow-x-auto scrollbar-hide">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-2 py-3 justify-start md:justify-center">
            
            <button
              onClick={() => setCurrentTab("roadmap")}
              className={`flex items-center gap-2 py-2 px-4 text-xs font-black uppercase tracking-wider rounded-lg cursor-pointer transition duration-150 shrink-0 ${
                currentTab === "roadmap"
                  ? "bg-lime-400 text-black"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
              }`}
            >
              <Trophy className="w-4 h-4" />
              {t.tabRoadmap}
            </button>

            <button
              onClick={() => setCurrentTab("trainer")}
              className={`flex items-center gap-2 py-2 px-4 text-xs font-black uppercase tracking-wider rounded-lg cursor-pointer transition duration-150 shrink-0 ${
                currentTab === "trainer"
                  ? "bg-lime-400 text-black"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
              }`}
            >
              <Dumbbell className="w-4 h-4" />
              {t.tabPlanGenerator}
            </button>

            <button
              onClick={() => setCurrentTab("telemetry")}
              className={`flex items-center gap-2 py-2 px-4 text-xs font-black uppercase tracking-wider rounded-lg cursor-pointer transition duration-150 shrink-0 ${
                currentTab === "telemetry"
                  ? "bg-lime-400 text-black"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
              }`}
            >
              <Activity className="w-4 h-4" />
              {t.tabRealTime}
            </button>

            <button
              onClick={() => setCurrentTab("scanner")}
              className={`flex items-center gap-2 py-2 px-4 text-xs font-black uppercase tracking-wider rounded-lg cursor-pointer transition duration-150 shrink-0 ${
                currentTab === "scanner"
                  ? "bg-lime-400 text-black"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
              }`}
            >
              <QrCode className="w-4 h-4" />
              {t.tabScanner}
            </button>

            <button
              onClick={() => setCurrentTab("community")}
              className={`flex items-center gap-2 py-2 px-4 text-xs font-black uppercase tracking-wider rounded-lg cursor-pointer transition duration-150 shrink-0 ${
                currentTab === "community"
                  ? "bg-lime-400 text-black"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
              }`}
            >
              <Users className="w-4 h-4" />
              {t.tabCommunity}
            </button>

            <button
              onClick={() => setCurrentTab("coach")}
              className={`flex items-center gap-2 py-2 px-4 text-xs font-black uppercase tracking-wider rounded-lg cursor-pointer transition duration-150 shrink-0 ${
                currentTab === "coach"
                  ? "bg-lime-400 text-black"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
              }`}
            >
              <Bot className="w-4 h-4" />
              {t.tabCoach}
            </button>

            <button
              onClick={() => setCurrentTab("benchmark")}
              className={`flex items-center gap-2 py-2 px-4 text-xs font-black uppercase tracking-wider rounded-lg cursor-pointer transition duration-150 shrink-0 ${
                currentTab === "benchmark"
                  ? "bg-lime-400 text-black"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
              }`}
            >
              <Globe className="w-4 h-4" />
              {t.tabBenchmark}
            </button>

          </nav>
        </div>
      </div>

      {/* Main interactive content space */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 animate-fadeIn">
          <MotivationalQuote currentTab={currentTab} language={language} />
        </div>
        {currentTab === "roadmap" && (
          <MyRoadmap 
            profile={profile} 
            milestones={milestones}
            onAddPoints={handleAddPoints}
            onAddMilestone={(newM) => setMilestones((prev) => [...prev, newM])}
            onUnlockMilestone={handleUnlockMilestone}
            language={language}
          />
        )}

        {currentTab === "trainer" && (
          <TrainingMealPlan 
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onAddPoints={handleAddPoints}
            onUnlockMilestone={handleUnlockMilestone}
            language={language}
          />
        )}

        {currentTab === "telemetry" && (
          <RealTimeHealth
            onAddPoints={handleAddPoints}
            onUnlockMilestone={handleUnlockMilestone}
            language={language}
          />
        )}

        {currentTab === "scanner" && (
          <BarcodeLogs 
            onAddPoints={handleAddPoints}
            onUnlockMilestone={handleUnlockMilestone}
            language={language}
          />
        )}

        {currentTab === "community" && (
          <SocialLeaderboard 
            profile={profile}
            milestones={milestones}
            language={language}
            onAddPoints={handleAddPoints}
          />
        )}

        {currentTab === "coach" && (
          <AICoachChat profile={profile} language={language} />
        )}

        {currentTab === "benchmark" && (
          <div className="space-y-8">
            <AppComparison 
              profile={profile} 
              onAddPoints={handleAddPoints} 
              language={language} 
            />
            <MobileMobilizer language={language} />
          </div>
        )}
      </main>

      {/* Toast Level Up notifications */}
      {showLevelUpToast && (
        <div className="fixed bottom-6 right-6 bg-zinc-900 border-2 border-lime-400 text-zinc-100 p-5 rounded-2xl shadow-2xl z-50 max-w-sm flex items-start gap-3.5 animate-slideUp">
          <div className="w-12 h-12 rounded-xl bg-lime-400 flex items-center justify-center font-black font-mono text-black flex-shrink-0">
            Lv{unlockedLevelVal}
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-black uppercase text-lime-400">{t.levelCompletedTitle}</h4>
            <p className="text-xs text-zinc-300">{t.levelCompletedDesc} {unlockedLevelVal}!</p>
          </div>
        </div>
      )}

      {/* Informative Footer */}
      <footer className="bg-zinc-900 text-zinc-500 py-8 border-t border-zinc-800 text-center text-xs">
        <div className="max-w-7xl mx-auto px-4 space-y-3 uppercase tracking-[0.2em] font-black">
          <p>© 2026 {t.appName}. {t.footerStatus}</p>
          
          <div className="flex justify-center items-center">
            <button
              id="btn-footer-privacy-policy"
              type="button"
              onClick={() => setShowPrivacyModal(true)}
              className="cursor-pointer tracking-[0.1em] text-zinc-400 hover:text-lime-400 border-b border-dashed border-zinc-600 hover:border-lime-400 text-[10px] py-1 px-2.5 transition duration-150"
            >
              {t.privacyPolicyLink}
            </button>
          </div>

          <p className="text-[10px] text-zinc-600">{t.footerSimulated}</p>
        </div>
      </footer>

      <PrivacyPolicy 
        language={language}
        isOpen={showPrivacyModal}
        onClose={() => setShowPrivacyModal(false)}
      />

    </div>
  );
}
