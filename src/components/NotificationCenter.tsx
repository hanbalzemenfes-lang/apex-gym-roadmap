import React, { useState, useEffect, useRef } from "react";
import { Bell, Check, Trash2, Zap, Trophy, ShieldAlert, Sparkles, X, Swords } from "lucide-react";
import { Language } from "../translations";
import { UserProfile, Milestone } from "../types";

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: "milestone_near" | "leaderboard_defeat" | "milestone_ready";
  timestamp: string;
  read: boolean;
  pointsContext?: number;
}

interface NotificationCenterProps {
  profile: UserProfile;
  milestones: Milestone[];
  language: Language;
}

const LOCAL_STORAGE_KEY = "apex_fitness_notifications";
const NOTIFICATION_SEEN_NEAR_KEY = "apex_notifications_notified_near_milestones";

// Comprehensive Localized Strings for five languages
const NOTIF_TRANSLATIONS: Record<Language, {
  centerTitle: string;
  subSimLabel: string;
  markRead: string;
  clearAll: string;
  noAlerts: string;
  simulateOvertake: string;
  simulateNearM: string;
  nearMilestoneTitle: string;
  overtakeTitle: string;
  justNow: string;
  systemAlert: string;
  newAlertToast: string;
}> = {
  en: {
    centerTitle: "ACTIVE ALERTS CENTER",
    subSimLabel: "Simulate live training events below to test notification logic.",
    markRead: "Mark Read",
    clearAll: "Clear All",
    noAlerts: "No active alerts. Choose an event simulator below to trigger real-time notification dynamics!",
    simulateOvertake: "Simulate Leaderboard Overtake",
    simulateNearM: "Simulate Near-Milestone Completed",
    nearMilestoneTitle: "Milestone Nearing Completion",
    overtakeTitle: "Leaderboard Overtake Alert",
    justNow: "Just now",
    systemAlert: "SYSTEM ALERT",
    newAlertToast: "New live alert triggered!"
  },
  am: {
    centerTitle: "የቀጥታ ማሳወቂያ ማእከል",
    subSimLabel: "የማሳወቂያ ማሽንን ለመሞከር ከታች የቀጥታ ስፖርታዊ ኩነቶችን ይምረጡ።",
    markRead: "አንብቤዋለሁ",
    clearAll: "ሁሉንም አጥፋ",
    noAlerts: "ምንም ገቢር ማሳወቂያ የለም። የቀጥታ ማሳወቂያ ለመቀስቀስ ከታች ያሉትን የልምምድ ማስመሰያዎችን ይጠቀሙ!",
    simulateOvertake: "የደረጃ መበለጥን አስመስል",
    simulateNearM: "ሊጠናቀቅ የቀረበ ግብን አስመስል",
    nearMilestoneTitle: "ስልጠና ግብ ሊጠናቀቅ ነው",
    overtakeTitle: "የደረጃ ሰሌዳ ደረጃህ ተለውጧል",
    justNow: "አሁን",
    systemAlert: "የስርዓት ማስጠንቀቂያ",
    newAlertToast: "አዲስ የቀጥታ ጠቋሚ ገብቷል!"
  },
  ti: {
    centerTitle: "ናይ ቀጥታ መጠንቀቕታ ማእከል",
    subSimLabel: "ናይ መጠንቀቕታ ቴክኖሎጂ ንምፍታን ካብ ታሕቲ ዘለው ስፖርታዊ ኩነታት ይጠቐሙ።",
    markRead: "ኣንብበዮ",
    clearAll: "ኩሉ ኣጥፍእ",
    noAlerts: "ዝኾነ ህጹጽ መጠንቀቕታ የለን። መጠንቀቕታ ንምቕሳቓስ ካብ ታሕቲ ዘለው ምሁራት መሳርሒታትን ማስመሰያታትን ተጠቐሙ!",
    simulateOvertake: "ናይ ደረጃ ምቕዳም ፈትን",
    simulateNearM: "ክዛዘም ዝቐረበ ሸቶ ፈትን",
    nearMilestoneTitle: "ናይ ስልጠና ሸቶ ክዛዘም ቀሪቡ ኣሎ",
    overtakeTitle: "ደረጃኹም ተቐይሩ ኣሎ",
    justNow: "ሕጂ",
    systemAlert: "ስርዓት መጠንቀቕታ",
    newAlertToast: "ሓድሽ መጠንቀቕታ ተቐሲሱ ኣሎ!"
  },
  ar: {
    centerTitle: "مركز التنبيهات الحي",
    subSimLabel: "قم بمحاكاة الأحداث الحركية وتجاوز النقاط لتجربة محرك الإشعارات التفاعلي.",
    markRead: "قرأت التنبيه",
    clearAll: "حذف الكل",
    noAlerts: "لا توجد تنبيهات نشطة حاليًا. استخدم أزرار المحاكاة في الأسفل لتوليد تفتيت رقمي حي وتنبيهات تفاعلية!",
    simulateOvertake: "محاكاة خروج من الترتيب",
    simulateNearM: "محاكاة اقتراب تحقيق إنجاز",
    nearMilestoneTitle: "اقترب تحقيق التمرين المستهدف",
    overtakeTitle: "تنبيه تجاوز ترتيبك الرياضي",
    justNow: "الآن",
    systemAlert: "تنبيه النظام الرياضي",
    newAlertToast: "تم إطلاق تنبيه تفاعلي جديد!"
  },
  es: {
    centerTitle: "CENTRO DE ALERTAS ACTIVAS",
    subSimLabel: "Simula eventos de entrenamiento en vivo abajo para probar la lógica de notificaciones.",
    markRead: "Marcar Leído",
    clearAll: "Borrar Todo",
    noAlerts: "No hay alertas activas. ¡Usa los simuladores de eventos abajo para activar la dinámica de notificaciones en tiempo real!",
    simulateOvertake: "Simular Rebase de Tabla",
    simulateNearM: "Simular Meta Cercana Completarse",
    nearMilestoneTitle: "Meta de Entrenamiento Cercana",
    overtakeTitle: "Alerta de Rebase en Rangos",
    justNow: "Ahora mismo",
    systemAlert: "ALERTA DEL SISTEMA",
    newAlertToast: "¡Nueva alerta en vivo activada!"
  }
};

export default function NotificationCenter({ profile, milestones, language }: NotificationCenterProps) {
  const t = NOTIF_TRANSLATIONS[language] || NOTIF_TRANSLATIONS.en;
  
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeToast, setActiveToast] = useState<AppNotification | null>(null);
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Load initial notifications OR from LocalStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        setNotifications(JSON.parse(stored));
      } else {
        // Build initial starter notifications matching user state (120 XP start)
        const starterNotifs: AppNotification[] = [
          {
            id: "notif-1",
            title: t.nearMilestoneTitle,
            message: language === "es" 
              ? "¡Century Presser está muy cerca! Estás a solo 30 PTS de desbloquear Bronze Plate (🛡️ Bronze Plate)."
              : language === "am"
              ? "የቀረበ ግብ ግስጋሴ፡ የ'Century Presser' ግብ ለመድረስ 30 ነጥቦች ብቻ ይቀሩዎታል!"
              : language === "ti"
              ? "ናይ 'Century Presser' ሸቶ ንምብጻሕ 30 ነጥብታት ጥራሕ ተሪፎምኹም!"
              : language === "ar"
              ? "اقتربت من استكمال Century Presser! تفصلك ٣٠ نقطة فقط عن فتح الوسام."
              : "Century Presser is nearing completion! You are only 30 ROAD PTS away from unlocking Bronze Plate (🛡️ Bronze Plate). Log a dynamic repetition log!",
            type: "milestone_near",
            timestamp: new Date(Date.now() - 3600000).toISOString(), // 1 hr ago
            read: false,
            pointsContext: 120
          },
          {
            id: "notif-2",
            title: t.overtakeTitle,
            message: language === "es"
              ? "Nate Coldburn completó un set compuesto de alta intensidad y te superó en la clasificación con 940 PTS."
              : language === "am"
              ? "Nate Coldburn በቅጽበት ከባድ ክብደት በማንሳት የደረጃ ሰሌዳው ላይ በ 940 ነጥቦች ቀድሞዎታል።"
              : language === "ti"
              ? "Nate Coldburn ኣብ ናይ ደረጃ መድረኽ ብ 940 ነጥብታት ቀዲሙኹም ኣሎ።"
              : language === "ar"
              ? "قام Nate Coldburn بنشر تكرارات تمرين مركبة وتخطى نقاطك التنافسية بمجموع ٩٤٠ نقطة."
              : "Nate Coldburn finished a high-intensity compound cable row set and overtook you with 940 ROAD PTS.",
            type: "leaderboard_defeat",
            timestamp: new Date(Date.now() - 7200000).toISOString(), // 2 hrs ago
            read: false
          }
        ];
        setNotifications(starterNotifs);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(starterNotifs));
      }
    } catch (e) {
      console.error("Error setting up notifications state:", e);
    }
  }, [language]);

  // Save to local storage whenever notifications array changes
  const saveNotifications = (newNotifs: AppNotification[]) => {
    setNotifications(newNotifs);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newNotifs));
    } catch (e) {
      console.error("Error writing to LocalStorage:", e);
    }
  };

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // AUTOMATIC MILESTONE NEARING DETECTION ROUTINE
  // Runs whenever profile.points change to verify if any locked milestone is "nearing completion"
  useEffect(() => {
    const userPoints = profile.points;
    if (userPoints === 0 || milestones.length === 0) return;

    // Load already notified milestone ids to prevent spamming duplicate nearing alerts
    let notifiedIds: string[] = [];
    try {
      const saved = localStorage.getItem(NOTIFICATION_SEEN_NEAR_KEY);
      if (saved) {
        notifiedIds = JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }

    const lockedMilestones = milestones.filter(
      (m) => m.status !== "achieved" && userPoints < m.pointsRequired
    );

    lockedMilestones.forEach((m) => {
      const difference = m.pointsRequired - userPoints;
      // Nearing completion threshold definable as within 150 points
      if (difference > 0 && difference <= 150 && !notifiedIds.includes(m.id)) {
        // Trigger auto alert!
        const alertId = `auto-near-${m.id}-${Date.now()}`;
        const newAlertItem: AppNotification = {
          id: alertId,
          title: t.nearMilestoneTitle,
          message: language === "es"
            ? `¡Tu meta "${m.title}" está cerca de completarse! Solo te faltan ${difference} PTS para reclamar ${m.rewardBadge}.`
            : language === "am"
            ? `የስልጠና ግብዎ "${m.title}" ሊጠናቀቅ ቀርቧል! ${m.rewardBadge} ባጅ ለመውሰድ ${difference} ነጥቦች ብቻ ይቀራሉ።`
            : language === "ti"
            ? `ናይ ስልጠና ሸቶኹም "${m.title}" ክዛዘም ቀሪቡ ኣሎ! ${m.rewardBadge} ክትወስዱ ${difference} ነጥብታት ጥራሕ ይተርፈኩም።`
            : language === "ar"
            ? `اقترب تحقيق هدفك "${m.title}"! تتبقى لك ${difference} نقطة للحصول على وسام ${m.rewardBadge}.`
            : `Your Workout Milestone "${m.title}" is nearing completion! You are only ${difference} ROAD PTS away from gaining the ${m.rewardBadge} badge. keep it up!`,
          type: "milestone_near",
          timestamp: new Date().toISOString(),
          read: false,
          pointsContext: userPoints
        };

        // Add to list and notify with a gorgeous toast
        const updated = [newAlertItem, ...notifications];
        saveNotifications(updated);
        triggerToast(newAlertItem);

        // Record so we don't alert for this exact milestone rating until it resets
        notifiedIds.push(m.id);
        localStorage.setItem(NOTIFICATION_SEEN_NEAR_KEY, JSON.stringify(notifiedIds));
      }
    });
  }, [profile.points, milestones]);

  // Helper trigger action for toast banners
  const triggerToast = (item: AppNotification) => {
    setActiveToast(item);
    // Auto clear toast after 4.5 seconds
    const timer = setTimeout(() => {
      setActiveToast((curr) => (curr?.id === item.id ? null : curr));
    }, 4500);
    return () => clearTimeout(timer);
  };

  // HANDLER: Mark single notification as read
  const handleMarkRead = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    saveNotifications(updated);
  };

  // HANDLER: Clear all notifications
  const handleClearAll = () => {
    saveNotifications([]);
  };

  // SIMULATOR: Overtake event trigger
  const triggerOvertakeSimulation = () => {
    const randFriends = [
      { name: "Marcus 'Beastmaster' Ruhl", badge: "💎 Titanium Bar", scoreMultiplier: 1.15 },
      { name: "John 'The Lift' Doe", badge: "🛡️ Bronze Plate", scoreMultiplier: 1.05 },
      { name: "Sophia 'Sprint' Lin", badge: "🔰 Rookie Grip", scoreMultiplier: 1.01 }
    ];
    const pickedFriend = randFriends[Math.floor(Math.random() * randFriends.length)];
    const surpassingScore = Math.max(profile.points + 25, Math.round(profile.points * pickedFriend.scoreMultiplier));
    
    const simId = `sim-overtake-${Date.now()}`;
    const newAlert: AppNotification = {
      id: simId,
      title: t.overtakeTitle,
      message: language === "es"
        ? `¡${pickedFriend.name} (${pickedFriend.badge}) acaba de completar una rutina extrema y te superó en la clasificación con ${surpassingScore} PTS!`
        : language === "am"
        ? `${pickedFriend.name} (${pickedFriend.badge}) አዲስ ፈጣን መልመጃ በመመዝገብ በ ${surpassingScore} ነጥቦች ከደረጃው ላይ በልጦዎታል።`
        : language === "ti"
        ? `${pickedFriend.name} (${pickedFriend.badge}) ሓድሽ ስልጠና ብምዝጋብ ብ ${surpassingScore} ነጥብታት ቀዲሙኹም ኣሎ።`
        : language === "ar"
        ? `قام ${pickedFriend.name} (${pickedFriend.badge}) بتسجيل جولات بجهد إضافي وتخطى نقاطك التنافسية بمجموع يعادل ${surpassingScore} نقطة.`
        : `${pickedFriend.name} (${pickedFriend.badge}) has just completed a grueling extreme core session and surpassed your score on the standings with ${surpassingScore} ROAD PTS!`,
      type: "leaderboard_defeat",
      timestamp: new Date().toISOString(),
      read: false
    };

    const updated = [newAlert, ...notifications];
    saveNotifications(updated);
    triggerToast(newAlert);
  };

  // SIMULATOR: Milestone near trigger demo
  const triggerMilestoneNearSimulation = () => {
    // Find first locked milestone
    const targetLocked = milestones.find((m) => m.status !== "achieved" && profile.points < m.pointsRequired);
    const lockedTitle = targetLocked ? targetLocked.title : "HyperPulse Champion";
    const lockedPoints = targetLocked ? targetLocked.pointsRequired : 750;
    const lockedBadge = targetLocked ? targetLocked.rewardBadge : "⚡ HyperPulse";
    const distanceSim = 20; // simulate being just 20 pts away

    const simId = `sim-near-${Date.now()}`;
    const newAlert: AppNotification = {
      id: simId,
      title: t.nearMilestoneTitle,
      message: language === "es"
        ? `¡Estás muy cerca! Solo te faltan ${distanceSim} PTS para completar "${lockedTitle}" y reclamar el emblema ${lockedBadge}.`
        : language === "am"
        ? `እድገቱ ቀርቧል! "${lockedTitle}" ለመፈጸም እና የ ${lockedBadge} ባጅ ለመውሰድ ${distanceSim} ነጥቦች ብቻ ይቀሩዎታል።`
        : language === "ti"
        ? `ምዕባለ መገዲ ቀሪቡ! "${lockedTitle}" ንምዝዛምን ናይ ${lockedBadge} ባጅ ንምውሳድን ${distanceSim} ነጥብታት ጥራሕ ተሪፎምኹም።`
        : language === "ar"
        ? `تنبيه التحدي! تتبقى لك ${distanceSim} نقطة فقط لاستكمال هدف "${lockedTitle}" وتنزيل شعار المكافأة المخصص ${lockedBadge}.`
        : `Training Landmark Nearing Completion: You are only ${distanceSim} ROAD PTS away from completing "${lockedTitle}" and claiming your ${lockedBadge} badge. Heavy sets are waiting!`,
      type: "milestone_near",
      timestamp: new Date().toISOString(),
      read: false,
      pointsContext: lockedPoints - distanceSim
    };

    const updated = [newAlert, ...notifications];
    saveNotifications(updated);
    triggerToast(newAlert);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      {/* Bell Trigger Icon with Red Count Badge */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`relative p-2.5 rounded-xl border transition cursor-pointer flex items-center justify-center ${
          isOpen 
            ? "bg-lime-400 border-lime-400 text-black shadow-lg shadow-lime-400/20" 
            : "bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-lime-400/40 hover:text-white"
        }`}
        title="In-App Notifications"
      >
        <Bell className={`w-4 h-4 ${unreadCount > 0 ? "animate-swing" : ""}`} style={{ transformOrigin: "top center" }} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[9px] font-black text-white flex items-center justify-center border border-zinc-900 animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Slide-In Top Toast Overlay for real-time alerts */}
      {activeToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-zinc-950 border-2 border-lime-400 text-zinc-100 p-4.5 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.8)] z-50 max-w-sm sm:max-w-md w-[calc(100vw-2rem)] flex gap-3.5 animate-slideDown">
          <div className="w-10 h-10 rounded-xl bg-lime-400 text-black flex items-center justify-center shrink-0">
            {activeToast.type === "leaderboard_defeat" ? (
              <Swords className="w-5 h-5" />
            ) : (
              <Trophy className="w-5 h-5" />
            )}
          </div>
          <div className="space-y-1 flex-1">
            <span className="text-[8px] uppercase font-black text-lime-400 tracking-widest font-mono block">
              💡 {t.systemAlert}
            </span>
            <h4 className="text-xs font-black uppercase text-white tracking-tight">{activeToast.title}</h4>
            <p className="text-[11px] text-zinc-300 leading-normal">{activeToast.message}</p>
          </div>
          <button 
            type="button"
            onClick={() => setActiveToast(null)}
            className="text-zinc-500 hover:text-white self-start transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Notification Center Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-3.5 w-[320px] sm:w-[380px] bg-zinc-900 border border-zinc-800 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.7)] z-50 overflow-hidden transform duration-200 animate-fadeIn origin-top-right">
          
          {/* Header row */}
          <div className="bg-zinc-950 px-5 py-4 border-b border-zinc-850 flex items-center justify-between">
            <div>
              <h3 className="text-[11px] font-black uppercase tracking-widest text-lime-400 font-mono flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-lime-500 animate-ping" />
                {t.centerTitle}
              </h3>
              <p className="text-[9px] text-zinc-500 mt-0.5">{unreadCount} active unread</p>
            </div>
            {notifications.length > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="text-[9px] uppercase font-black text-zinc-400 hover:text-red-400 transition cursor-pointer flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {t.clearAll}
              </button>
            )}
          </div>

          {/* Notifications scrolling list content */}
          <div className="max-h-[290px] overflow-y-auto divide-y divide-zinc-850/60 bg-zinc-900/50">
            {notifications.length === 0 ? (
              <div className="px-5 py-8 text-center text-xs text-zinc-500 leading-relaxed font-sans">
                <Bell className="w-8 h-8 text-zinc-700 mx-auto mb-2.5 animate-pulse" />
                {t.noAlerts}
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-4 transition flex gap-3 ${
                    notif.read ? "bg-transparent opacity-75" : "bg-lime-400/[2%] border-l-2 border-lime-400"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {notif.type === "leaderboard_defeat" ? (
                      <div className="w-7 h-7 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center">
                        <Swords className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="w-7 h-7 rounded-lg bg-lime-500/10 border border-lime-400/20 text-lime-400 flex items-center justify-center">
                        <Trophy className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-1 flex-1">
                    <div className="flex justify-between items-baseline">
                      <h4 className="text-[11px] font-black uppercase text-zinc-200 tracking-tight">{notif.title}</h4>
                      <span className="text-[8px] font-mono text-zinc-500">{t.justNow}</span>
                    </div>
                    <p className="text-[11px] text-zinc-400 leading-normal leading-relaxed">{notif.message}</p>
                    
                    {!notif.read && (
                      <button
                        type="button"
                        onClick={(e) => handleMarkRead(notif.id, e)}
                        className="text-[9px] uppercase font-black text-lime-400 hover:text-white transition mt-1.5 flex items-center gap-1 cursor-pointer"
                      >
                        <Check className="w-3 h-3 stroke-[2.5]" />
                        {t.markRead}
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Quick Active Trigger Simulators bottom bar */}
          <div className="bg-zinc-950 border-t border-zinc-850 p-4 space-y-2">
            <span className="block text-[8px] uppercase font-black text-zinc-500 tracking-wider">
              {language === "es" ? "PRUEBA EN VIVO:" : language === "am" ? "የቀጥታ ሙከራ ማስመሰል" : "ACTIVE ALERTS SIMULATOR:"}
            </span>
            <p className="text-[9px] text-zinc-400 leading-relaxed leading-normal">{t.subSimLabel}</p>
            
            <div className="grid grid-cols-2 gap-2 pt-1.5">
              <button
                type="button"
                onClick={triggerOvertakeSimulation}
                className="py-2.5 px-2 bg-gradient-to-r from-red-950/20 to-zinc-900 hover:from-red-950/50 hover:to-zinc-850 text-red-400 hover:text-white border border-red-900/30 rounded-xl text-[9px] font-black uppercase tracking-wider transition text-center cursor-pointer flex items-center justify-center gap-1 text-xs"
              >
                <Swords className="w-3 h-3 text-red-500 shrink-0" />
                {t.simulateOvertake}
              </button>
              <button
                type="button"
                onClick={triggerMilestoneNearSimulation}
                className="py-2.5 px-2 bg-gradient-to-r from-lime-950/20 to-zinc-900 hover:from-lime-950/50 hover:to-zinc-850 text-lime-400 hover:text-white border border-lime-900/30 rounded-xl text-[9px] font-black uppercase tracking-wider transition text-center cursor-pointer flex items-center justify-center gap-1 text-xs"
              >
                <Sparkles className="w-3 h-3 text-lime-400 shrink-0" />
                {t.simulateNearM}
              </button>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
