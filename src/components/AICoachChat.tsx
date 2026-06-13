import React, { useState, useRef, useEffect } from "react";
import { UserProfile } from "../types";
import { Send, Sparkles, MessageCircle, User, Bot, RefreshCw, Dumbbell } from "lucide-react";
import { Language, TRANSLATIONS } from "../translations";

interface AICoachChatProps {
  profile: UserProfile;
  language?: Language;
}

export default function AICoachChat({ profile, language = "en" }: AICoachChatProps) {
  const t = TRANSLATIONS[language];
  const [messages, setMessages] = useState<{ role: "user" | "coach"; text: string }[]>([]);

  const [inputMsg, setInputMsg] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const [activeSchedule, setActiveSchedule] = useState<{ day: string; focus: string; exercises?: any[] } | null>(null);

  useEffect(() => {
    try {
      const planStr = localStorage.getItem("apex_training_plan");
      const idxStr = localStorage.getItem("apex_active_day_index");
      if (planStr) {
        const plan = JSON.parse(planStr);
        const activeIdx = idxStr ? parseInt(idxStr, 10) : 0;
        const schedule = plan.weeklySchedule || [];
        if (schedule && schedule.length > 0) {
          setActiveSchedule(schedule[activeIdx % schedule.length]);
        }
      }
    } catch (e) {
      console.error("Error reading training schedule:", e);
    }
  }, []);

  const handleGetWarmup = () => {
    if (!activeSchedule) return;
    const muscleGroup = activeSchedule.focus || "today's workout";
    const exercisesList = (activeSchedule.exercises || []).map((ex: any) => ex.name).join(", ");
    
    let promptMsg = "";
    if (language === "es") {
      promptMsg = `Recomienda una rutina de calentamiento dinámico específica para mi entrenamiento de hoy orientado a: ${muscleGroup}. Mis ejercicios programados son: ${exercisesList || 'los de hoy'}.`;
    } else if (language === "am") {
      promptMsg = `ለዛሬው የምሰራው ${muscleGroup} ስልጠና እና ለታቀዱት እንቅስቃሴዎች (${exercisesList || 'የዛሬዎቹ'}) የሚሆን ተስማሚ የማሟሟቂያ እቅድ ጠቁመኝ።`;
    } else if (language === "ti") {
      promptMsg = `ንዛሬ ዝሰርሖ ${muscleGroup} ምንቅስቓስን ንዝተዳለዉ ስልጠናታትን (${exercisesList || 'ናይ ዛሬ'}) ዝኸውን ምውቓዕ ጠቁመኒ።`;
    } else if (language === "ar") {
      promptMsg = `اقترح لي جدول إحماء حركي مخصص لتمريني اليوم بتركيز عضلات "${muscleGroup}" والتمارين المجدولة: ${exercisesList || 'تمارين اليوم'}.`;
    } else {
      promptMsg = `Recommend a detailed, dynamic warm-up and mobility routine tailored for today's focus: ${muscleGroup}. My scheduled exercises are: ${exercisesList || 'today\'s exercises'}.`;
    }
    
    handleSendMessage(promptMsg);
  };

  useEffect(() => {
    // If empty or has only the initial welcoming message, refresh it with selected language welcome message
    if (messages.length === 0 || (messages.length === 1 && messages[0].role === "coach")) {
      setMessages([
        {
          role: "coach",
          text: t.coachWelcome
        }
      ]);
    }
  }, [language]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, typing]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user bubble
    const userBubble = { role: "user" as const, text: textToSend };
    setMessages(prev => [...prev, userBubble]);
    setInputMsg("");
    setTyping(true);

    try {
      const response = await fetch("/api/coach/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: messages.map(m => ({ role: m.role === "user" ? "user" : "model", text: m.text })),
          userProfile: profile,
          language,
          activeDaySchedule: activeSchedule
        })
      });

      if (!response.ok) {
        throw new Error("Coach proxy failed to respond.");
      }

      const data = await response.json();
      setMessages(prev => [...prev, { role: "coach", text: data.reply || "No reply from elite base." }]);
    } catch (e: any) {
      console.error(e);
      setMessages(prev => [...prev, { role: "coach", text: t.coachOfflineFallback }]);
    } finally {
      setTyping(false);
    }
  };

  const executeShortcut = (shortcut: string) => {
    handleSendMessage(shortcut);
  };

  const shortcuts = language === "es" ? [
    "Recomienda una secuencia de calentamiento dinámico para isquiotibiales.",
    "Explica el espacio de agarre de la barra cargada para evitar tensión en las muñecas.",
    "¿Qué distribución de calorías y proteínas es ideal para 150g al día?"
  ] : language === "am" ? [
    "ለጀርባ እና ለታችኛው የሰውነት ክፍል ፈጣን ማሟሟቂያዎችን ጠቁም ።",
    "የእጅ አንጓ ጉዳትን ለመከላከል ስኳት እንዴት መስራት እንዳለብኝ አብራራ ።",
    "ለ 150 ግራም ፕሮቲን የተሻለውን የካሎሪ ድልድል ጠቁም ።"
  ] : language === "ti" ? [
    "ንታሕተዋይ ክፋል ሰብነት ቅልጡፍ ምውቓዕ ስልጠና ጠቁም።",
    "ናይ የእጅ ጉዳትን ንምክልኻል ስኳት ከመይ ከምዝስራሕ ኣብርህ ።",
    "ን 150 ግራም ፕሮቲን ዝበለጸ ናይ ካሎሪ ምዕዳል ጠቁም ።"
  ] : language === "ar" ? [
    "اقترح تمارين إحماء ديناميكية سريعة قبل السكوات الثقيل.",
    "اشرح المسافة المثالية لقبضة اليد على رف البار الصدري.",
    "ما هو أفضل تقسيم للبروتينات لـ 150 جرام مغذيات يومياً؟"
  ] : [
    "Recommend a rapid dynamic warmup sequence for hamstring isolation.",
    "Explain proper squat barbell grip spacing to avoid wrist compression.",
    "What is the target caloric protein split is ideal for 150g macro days?"
  ];

  return (
    <div id="ai-coach-sect" className="bg-zinc-900 border border-zinc-800 rounded-3xl shadow-xl flex flex-col h-[580px] overflow-hidden">
      
      {/* Banner custom header */}
      <div className="bg-zinc-950 text-white px-6 py-4.5 flex items-center justify-between border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <span className="p-2.5 bg-lime-400 text-black font-black font-mono text-xs rounded-xl shrink-0 uppercase tracking-widest">
            {language === 'am' ? 'አፕክስ' : language === 'ti' ? 'ኣፕክስ' : 'APEX'}
          </span>
          <div>
            <h3 className="text-sm font-black text-white flex items-center gap-1.5 uppercase tracking-wide">
              {t.eliteCoachChatTitle} <Sparkles className="w-3.5 h-3.5 text-lime-404 text-lime-400" />
            </h3>
            <p className="text-[10px] text-zinc-500 font-mono">{t.biometricsAwareAdvisor}</p>
          </div>
        </div>

        <button 
          onClick={() => setMessages([
            {
              role: "coach",
              text: t.coachWelcome
            }
          ])}
          className="p-2.5 bg-zinc-900 hover:bg-zinc-850 rounded-xl text-zinc-400 hover:text-white transition cursor-pointer border border-zinc-800"
          title={t.resetStream}
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Message space */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 bg-zinc-900/40">
        {activeSchedule && (
          <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-4.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-md mb-2">
            <div className="space-y-1">
              <span className="text-[9px] uppercase font-black text-lime-400 tracking-widest font-mono flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-lime-400 rounded-full animate-ping shrink-0" />
                {language === "es" ? "Entrenamiento de hoy" : language === "am" ? "የዛሬው ስልጠና" : language === "ti" ? "ናይ ዛሬ ስልጠና" : language === "ar" ? "تمرين اليوم المجدول" : "Today's Active Focus"}
              </span>
              <h4 className="text-sm font-black uppercase text-white tracking-tight italic flex items-center gap-1.5 mt-0.5">
                <Dumbbell className="w-4 h-4 text-lime-400 shrink-0" />
                {activeSchedule.day}: {activeSchedule.focus}
              </h4>
              <p className="text-[10px] text-zinc-400 leading-normal font-sans">
                {language === "es" ? "Ejercicios:" : language === "am" ? "እንቅስቃሴዎች:" : language === "ti" ? "ምንቅስቓሳት:" : language === "ar" ? "التمارين المحددة:" : "Exercises:"} <span className="font-mono text-zinc-300">{(activeSchedule.exercises || []).map((ex: any) => ex.name).join(", ")}</span>
              </p>
            </div>
            <button
              onClick={handleGetWarmup}
              type="button"
              className="px-4 py-2.5 bg-zinc-900 hover:bg-lime-400/10 hover:border-lime-400 border border-zinc-800 hover:text-lime-400 text-zinc-200 text-[10px] font-black uppercase tracking-wider rounded-xl transition cursor-pointer self-start sm:self-center shrink-0 flex items-center gap-2 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-lime-400" />
              {language === "es" ? "Sugerir Calentamiento" : language === "am" ? "ማሟሟቂያ ጠይቅ" : language === "ti" ? "ምውቓዕ ሕተት" : language === "ar" ? "توليد الإحماء الحركي" : "Suggest Warm-Up"}
            </button>
          </div>
        )}

        {messages.map((m, idx) => (
          <div 
            key={idx} 
            className={`flex gap-3 max-w-[85%] ${m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs shrink-0 ${
              m.role === "user" ? "bg-lime-400 text-black font-black" : "bg-zinc-950 text-lime-400 border border-zinc-800"
            }`}>
              {m.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className={`p-3.5 rounded-2xl text-xs leading-normal font-sans shadow-inner border font-bold ${
              m.role === "user" 
                ? "bg-zinc-950 text-zinc-150 border-zinc-800 rounded-tr-none text-zinc-200" 
                : "bg-zinc-950 text-zinc-250 border-zinc-850 rounded-tl-none whitespace-pre-wrap text-zinc-300"
            }`}>
              {m.text}
            </div>
          </div>
        ))}

        {typing && (
          <div className="flex gap-3 max-w-[85%] mr-auto items-center">
            <div className="w-8 h-8 rounded-full bg-zinc-950 text-lime-400 border border-zinc-800 flex items-center justify-center font-bold text-xs shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-zinc-950 text-zinc-400 border border-zinc-850 rounded-2xl rounded-tl-none p-4 text-xs italic flex items-center gap-2">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-lime-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-lime-400 rounded-full animate-bounce delay-75"></span>
                <span className="w-1.5 h-1.5 bg-lime-400 rounded-full animate-bounce delay-150"></span>
              </div>
              <span className="font-mono text-[10px] text-zinc-500 uppercase font-black tracking-wide">{t.planningParams}</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Shortcuts chips */}
      <div className="px-6 py-3 border-t border-zinc-800 space-y-1.5 bg-zinc-950">
        <span className="text-[9px] uppercase font-black text-zinc-500 tracking-widest font-mono">{t.quickInquiries}</span>
        <div className="flex gap-1.5 overflow-x-auto pb-1.5 scrollbar-hide">
          {shortcuts.map((sc, idx) => (
            <button
              key={idx}
              onClick={() => executeShortcut(sc)}
              className="text-[10px] font-sans text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full py-1.5 px-3.5 whitespace-nowrap transition cursor-pointer flex-shrink-0 font-bold"
            >
              {sc}
            </button>
          ))}
        </div>
      </div>

      {/* Message input */}
      <div className="p-4 border-t border-zinc-800 bg-zinc-905 flex gap-2">
        <input
          type="text"
          placeholder={t.askPlaceholder}
          value={inputMsg}
          onChange={(e) => setInputMsg(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSendMessage(inputMsg);
          }}
          className="flex-1 bg-zinc-950 border border-zinc-800 focus:border-lime-400/50 rounded-xl px-4 py-3 text-xs text-zinc-200 outline-none transition"
        />
        <button
          onClick={() => handleSendMessage(inputMsg)}
          className="p-3 bg-lime-400 hover:bg-lime-500 hover:scale-105 active:scale-95 text-black font-bold rounded-xl flex items-center justify-center cursor-pointer transition shadow-md"
        >
          <Send className="w-4 h-4 text-black" />
        </button>
      </div>

    </div>
  );
}

