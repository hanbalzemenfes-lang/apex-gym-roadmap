import React, { useState, useEffect, useRef } from "react";
import { Mic, MicOff, Volume2, HelpCircle, Trash2, Check, Sparkles, Activity, Plus, Minus, Info } from "lucide-react";
import { Language } from "../translations";

interface VoiceCommandWorkoutLoggerProps {
  language: Language;
  onAddPoints: (pts: number) => void;
}

export interface VoiceLogEntry {
  id: string;
  timestamp: string;
  exercise: string;
  sets: number;
  reps: number;
  weight: number;
}

const VOICE_TRANSLATIONS: Record<Language, {
  sectionTitle: string;
  sectionSub: string;
  micListening: string;
  micIdle: string;
  micUnsupported: string;
  transcriptionLabel: string;
  placeholderText: string;
  parseBtn: string;
  logSuccess: string;
  exerciseLabel: string;
  setsLabel: string;
  repsLabel: string;
  weightLabel: string;
  sessionHistoryTitle: string;
  noLoggedSets: string;
  clearLogs: string;
  helpHeader: string;
  helpExamples: string[];
  addSetManual: string;
  candidateTitle: string;
  candidateTips: string;
  logBtnShort: string;
}> = {
  en: {
    sectionTitle: "Voice-Command Weight Logger",
    sectionSub: "Speak or script physical iron reps, sets, and weights to log your logs over-the-air.",
    micListening: "Listening live... State exercise, reps, sets, and weights loud and clear.",
    micIdle: "Activate Active Speech-recognition",
    micUnsupported: "Microphone blocked or voice recognition unsupported. Type in normal script below!",
    transcriptionLabel: "Voice Stream Script Transcript",
    placeholderText: "e.g. 'Bench press 4 sets 10 reps with 85 kg'",
    parseBtn: "Process Voice Command",
    logSuccess: "Iron set locked and recorded in database. +25 XP credited!",
    exerciseLabel: "Exercise Focus",
    setsLabel: "Sets",
    repsLabel: "Reps",
    weightLabel: "Weight",
    sessionHistoryTitle: "Real-time Voice-Recorded Sets",
    noLoggedSets: "No voice logs keyed in for this session. Speak or write above!",
    clearLogs: "Flush Session",
    helpHeader: "Supported Phrasing Examples",
    helpExamples: [
      "Incline dumbbell press 4 sets 12 reps at 30kg",
      "Deadlift 3 sets of 5 reps with 140 kg",
      "Squat 4 sets 15 reps with 100 kilograms"
    ],
    addSetManual: "Commit Set Log",
    candidateTitle: "Parsed Candidate Validation",
    candidateTips: "Review details caught by the voice parser. Adjust parameters if needed before saving.",
    logBtnShort: "Log Set"
  },
  am: {
    sectionTitle: "የድምጽ ትዕዛዝ የክብደት መዝገብ",
    sectionSub: "በድምጽዎ ወይም በቀላል የጽሑፍ ትዕዛዝ የክብደት ልምምድዎን መዝግቡ።",
    micListening: "ስርዓቱ እያዳመጠ ነው... የስፖርት አይነት፣ ዙር፣ ድግግሞሽ እና ክብደት ይናገሩ።",
    micIdle: "ማይክሮፎኑን ለማንቃት ይጫኑ",
    micUnsupported: "ማይክሮፎን አልተገኘም። እባክዎ ከታች ባለው መስጫ ሳጥን ውስጥ ትዕዛዝዎን ይጻፉ!",
    transcriptionLabel: "የድምጽ ግልባጭ / የትእዛዝ ሳጥን",
    placeholderText: "ለምሳሌ፦ 'ቤንች ፕሬስ 4 ዙር 10 ድግግሞሽ በ85 ኪሎ'",
    parseBtn: "ትዕዛዙን አረጋግጥ",
    logSuccess: "የስፖርት ግብዎ ተመዝግቧል። +25 XP ተጨምሯል!",
    exerciseLabel: "የስፖርት አይነት",
    setsLabel: "ዙር",
    repsLabel: "ድግግሞሽ",
    weightLabel: "ክብደት (ኪሎ)",
    sessionHistoryTitle: "በድምጽ የተመዘገቡ ስፖርቶች",
    noLoggedSets: "እስካሁን ምንም የተመዘገበ ነገር የለም። አሁን ይናገሩ ወይም ይጻፉ!",
    clearLogs: "መዝገቡን አጽዳ",
    helpHeader: "የሚደገፉ የቃላት አጠቃቀሞች",
    helpExamples: [
      "ቤንች ፕሬስ 4 ዙር 12 ድግግሞሽ 80 ኪሎ",
      "ስኳት 3 ዙር 10 ድግግሞሽ 110 ኪሎ"
    ],
    addSetManual: "መዝግብ",
    candidateTitle: "የተገኘ መዝገብ ማረጋገጫ",
    candidateTips: "በድምጽ የተገኘውን መረጃ ያረጋግጡ። ስህተት ካለ ማስተካከል ይችላሉ።",
    logBtnShort: "መዝግብ"
  },
  ti: {
    sectionTitle: "ናይ ድምጺ ትእዛዝ መመዝገቢ",
    sectionSub: "ብድምጽኹም ወይ ብቀሊል ጽሑፍ ናይ ክብደት ምልዓል ስልጠናታትኩም መዝግቡ።",
    micListening: "ስርዓት የጽንዕ ኣሎ... ስም ምንቅስቓስ፣ ዙር፣ ድግግሞሽን ክብደትን ተዛረቡ።",
    micIdle: "ማይክ ንምኽፋት ጠውቑ",
    micUnsupported: "ናይ ድምጺ መመዝገቢ ኣይሰርሕን እዩ። በጃኹም ኣብዚ ጽሓፉ!",
    transcriptionLabel: "ናይ ጽሑፍ ግልባጭ / ናይ ትእዛዝ ሳጹን",
    placeholderText: "ንኣብነት፦ 'ቤንች ፕሬስ 4 ዙር 10 ድግግሞሽ ብ85 ኪሎ'",
    parseBtn: "ትእዛዝ መዝግብ",
    logSuccess: "ስልጠናኹም ተመዝጊቡ ኣሎ። +25 XP ተወሲኹ!",
    exerciseLabel: "ምንቅስቓስ",
    setsLabel: "ዙር",
    repsLabel: "ድግግሞሽ",
    weightLabel: "ክብደት (ኪሎ)",
    sessionHistoryTitle: "ናይ ድምጺ ስልጠና መዝገብ",
    noLoggedSets: "ክሳብ ሕጂ ዝተመዝገበ የለን። ሕጂ ትእዛዝ ሃቡ ወይ ጽሓፉ!",
    clearLogs: "ባዶ ግበር",
    helpHeader: "ዝድገፉ ትእዛዛት",
    helpExamples: [
      "ቤንች ፕሬስ 4 ዙር 10 ድግግሞሽ 80 ኪሎ",
      "ዲድሊፍት 3 ዙር 8 ድግግሞሽ 140 ኪሎ"
    ],
    addSetManual: "መዝግብ",
    candidateTitle: "ምምስሳል መዝገብ",
    candidateTips: "ቅድሚ ምዝገባኹም ንዘለዉ ቁጽርታት ኣረጋግጽዎም።",
    logBtnShort: "መዝግብ"
  },
  ar: {
    sectionTitle: "مسجل التمارين بالأوامر الصوتية",
    sectionSub: "سجل تكرارات وجولات وأوزان الحصص الرياضية بالصوت وسياق الكلام الطبيعي.",
    micListening: "الميكروفون يلتقط الآن... اذكر اسم التمرين والجولات والتكرارات والوزن بوضوح...",
    micIdle: "تشغيل التعرف الصوتي المباشر",
    micUnsupported: "الميكروفون الحالي محجوب أو غير مدعوم. اكتب طريقتك يدوياً أدناه!",
    transcriptionLabel: "الشريط واللقطة الصوتية / كتابة يدوية دقيقة",
    placeholderText: "مثال: 'دفع صدر ٣ جولات ١٠ تكرارات بوزن ٨٠ كجم'",
    parseBtn: "تحليل وتفكيك اللفظة",
    logSuccess: "تم تأكيد الجولة وتصديرها للأرشيف المباشر وحساب ٢٥ نقطة خبرة للجسم!",
    exerciseLabel: "الحركة ومحور التمرين",
    setsLabel: "جولات",
    repsLabel: "تكرارات",
    weightLabel: "الوزن (كيلو)",
    sessionHistoryTitle: "أرشيف السجل الصوتي المباشر للحديد",
    noLoggedSets: "لا يوجد جولات مدونة بالصوت لهذه الجلسة بعد. ابدأ بالتحدث أو الكتابة!",
    clearLogs: "تخفيف ونفض الأرشيف",
    helpHeader: "صيغ التلفظ الرياضية المثلى للبروتوكول",
    helpExamples: [
      "بنش برس ٤ جولات ١٢ تكرار بوزن ٨٠ كيلو",
      "سكوات ٣ جولات ١٠ تكرارات بوزن ١٠٠ كجم"
    ],
    addSetManual: "تثبيت البيانات وغلق الجولة",
    candidateTitle: "مراجعة الجولة المدونة قبل الخزن",
    candidateTips: "راجع الحقول المستخرجة عن طريق الصوت والذكاء الاصطناعي لتصحيح النقص.",
    logBtnShort: "خزن الجولة"
  },
  es: {
    sectionTitle: "Registrador de Hierro por Voz",
    sectionSub: "Registra tus series, repeticiones y pesos únicamente con tu voz o lenguaje natural.",
    micListening: "Escuchando... Di el ejercicio, series, reps y peso con tu voz clara.",
    micIdle: "Activar Micrófono Interactivo",
    micUnsupported: "El control por voz nativo no está disponible. ¡Escribe el comando debajo!",
    transcriptionLabel: "Transcripción de Voz / Entrada en Lenguaje Natural",
    placeholderText: "ej. 'Bench press 4 series 10 reps con 85 kg'",
    parseBtn: "Procesar Comando",
    logSuccess: "¡Set de hierro grabado en el historial! +25 XP acreditado.",
    exerciseLabel: "Foco del Ejercicio",
    setsLabel: "Series",
    repsLabel: "Reps",
    weightLabel: "Kilaje",
    sessionHistoryTitle: "Historial de Entrenamiento por Voz",
    noLoggedSets: "Aún no se han grabado sets con voz en esta sesión. ¡Habla o escribe!",
    clearLogs: "Limpiar Historial",
    helpHeader: "Fórmulas de Comando Admitidas",
    helpExamples: [
      "Bench press 3 series 10 repeticiones 80kg",
      "Sentadillas 4 series de 8 reps con 100 kg"
    ],
    addSetManual: "Guardar Entrenamiento",
    candidateTitle: "Validación de Datos Capturados",
    candidateTips: "Comprueba los parámetros captados. Puedes ajustarlos antes de confirmar.",
    logBtnShort: "Guardar"
  }
};

export default function VoiceCommandWorkoutLogger({ language = "en", onAddPoints }: VoiceCommandWorkoutLoggerProps) {
  const v = VOICE_TRANSLATIONS[language] || VOICE_TRANSLATIONS.en;

  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [transcription, setTranscription] = useState("");
  const [notification, setNotification] = useState<string | null>(null);
  const [showHelp, setShowHelp] = useState(false);

  // Parsed candidate values that user can fine-tune before saving
  const [candidate, setCandidate] = useState<{
    exercise: string;
    sets: number;
    reps: number;
    weight: number;
  } | null>(null);

  // Logged sets history list
  const [logs, setLogs] = useState<VoiceLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem("apex_voice_workout_logs_v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognitionClass) {
      setSpeechSupported(false);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("apex_voice_workout_logs_v1", JSON.stringify(logs));
    } catch (e) {
      console.error(e);
    }
  }, [logs]);

  const toggleListening = () => {
    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognitionClass) {
      setSpeechSupported(false);
      return;
    }

    if (listening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setListening(false);
    } else {
      try {
        const rec = new SpeechRecognitionClass();
        rec.continuous = false;
        rec.interimResults = false;
        rec.lang = language === 'es' ? 'es-ES' : language === 'ar' ? 'ar-SA' : language === 'am' ? 'am-ET' : 'en-US';

        rec.onstart = () => {
          setListening(true);
          setTranscription("");
        };

        rec.onresult = (event: any) => {
          if (event.results && event.results[0] && event.results[0][0]) {
            const resultText = event.results[0][0].transcript;
            setTranscription(resultText);
            parseAndSetCandidate(resultText);
          }
        };

        rec.onerror = (event: any) => {
          console.error("Speech Recognition Error", event);
          setListening(false);
        };

        rec.onend = () => {
          setListening(false);
        };

        recognitionRef.current = rec;
        rec.start();
      } catch (e) {
        console.error(e);
        setListening(false);
      }
    }
  };

  const parseAndSetCandidate = (text: string) => {
    if (!text.trim()) return;
    const t = text.toLowerCase();
    
    // 1. Extract weight (matches numbers next to units)
    let weight = 0;
    const weightMatches = t.match(/(\d+(?:\.\d+)?)\s*(?:kg|kilograms|lbs|pounds|lb|ኪሎ|ኬጂ|كيلو|كيلوغرام|كيلوغرامات)/i);
    if (weightMatches) {
      weight = parseFloat(weightMatches[1]);
    } else {
      // Look for any freestanding numbers near the end or accompanied by with/at
      const fallbackWeight = t.match(/(?:at|with|peso|weight|ክብደት|بوزن)\s*(\d+(?:\.\d+)?)/i);
      if (fallbackWeight) {
        weight = parseFloat(fallbackWeight[1]);
      } else {
        // Find if there is a 2 or 3 digit number near the end (probably weight)
        const allNums = t.match(/\b\d+\b/g);
        if (allNums && allNums.length >= 3) {
          // If we have sets, reps, and a third number, the third is usually the weight
          weight = parseFloat(allNums[2]);
        } else if (allNums && allNums.length === 1) {
          // Just one number, check if high
          const num = parseFloat(allNums[0]);
          if (num > 20) weight = num;
        }
      }
    }

    // 2. Extract Sets
    let sets = 3;
    const setsMatches = t.match(/(\d+)\s*(?:sets|set|series|serie|ዙር|ግዜ|جولة|جولات)/i);
    if (setsMatches) {
      sets = parseInt(setsMatches[1], 10);
    } else {
      const allNums = t.match(/\b\d+\b/g);
      if (allNums && allNums.length >= 1) {
        sets = parseInt(allNums[0], 10);
      }
    }

    // 3. Extract Reps
    let reps = 12;
    const repsMatches = t.match(/(\d+)\s*(?:reps|rep|repetition|repetitions|ድግግሞሽ|ድግግሞሾች|ትከረር|تكرار|تكرارات)/i);
    if (repsMatches) {
      reps = parseInt(repsMatches[1], 10);
    } else {
      const allNums = t.match(/\b\d+\b/g);
      if (allNums && allNums.length >= 2) {
        reps = parseInt(allNums[1], 10);
      }
    }

    // 4. Extract Exercise Name
    let exercise = text;
    // Strip elements
    exercise = exercise
      .replace(/\b\d+(?:\.\d+)?\s*(?:kg|kilograms|lbs|pounds|lb|sets|set|series|serie|ዙር|ግዜ|جولة|جولات|reps|rep|repetition|repetitions|ድግግሞሽ|ትከረር|تكرار|تكرارات|at|of|with|with a|on|for|at weight|بوزن|በ)\b/gi, "")
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "")
      .trim();

    // Secondary fallback for name if empty
    if (!exercise || exercise.length < 3) {
      const firstNumIndex = text.search(/\d/);
      if (firstNumIndex > 1) {
        exercise = text.substring(0, firstNumIndex).trim();
      }
    }

    if (exercise) {
      exercise = exercise.charAt(0).toUpperCase() + exercise.slice(1);
    } else {
      exercise = "Custom Exercise";
    }

    setCandidate({
      exercise: exercise.substring(0, 50).trim(),
      sets: isNaN(sets) || sets <= 0 ? 3 : sets,
      reps: isNaN(reps) || reps <= 0 ? 10 : reps,
      weight: isNaN(weight) || weight < 0 ? 0 : weight
    });
  };

  const handleCommitCandidate = () => {
    if (!candidate) return;
    
    const newEntry: VoiceLogEntry = {
      id: "v-log-" + Date.now(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      exercise: candidate.exercise,
      sets: candidate.sets,
      reps: candidate.reps,
      weight: candidate.weight
    };

    setLogs(prev => [newEntry, ...prev]);
    setCandidate(null);
    setTranscription("");
    
    // Trigger notification banner
    setNotification(v.logSuccess);
    setTimeout(() => {
      setNotification(null);
    }, 4000);

    // Call callback to award points to user Profile context!
    onAddPoints(25);
  };

  const handleClearLogs = () => {
    setLogs([]);
    localStorage.removeItem("apex_voice_workout_logs_v1");
  };

  return (
    <div id="voice-command-tracker-widget" className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6.5 shadow-xl space-y-5">
      
      {/* Widget Header banner */}
      <div className="flex justify-between items-start gap-4">
        <div>
          <span className="bg-zinc-950 text-cyan-400 text-[10px] uppercase font-black tracking-widest px-3 py-1.5 rounded-full border border-zinc-850">
            🎙️ Voice AI System
          </span>
          <h3 className="text-xl font-black text-white mt-3 uppercase italic tracking-tight">{v.sectionTitle}</h3>
          <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{v.sectionSub}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowHelp(!showHelp)}
          className="p-2 border border-zinc-800 hover:border-zinc-700 hover:text-white rounded-xl bg-zinc-950 transition text-zinc-400 cursor-pointer"
          title="Voice trigger help documentation"
        >
          <HelpCircle className="w-4 h-4 text-cyan-400" />
        </button>
      </div>

      {/* Help collapse section */}
      {showHelp && (
        <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-4 space-y-2 animate-fadeIn">
          <h4 className="text-[10px] font-black uppercase text-cyan-400 tracking-wider flex items-center gap-1">
            <Info className="w-3.5 h-3.5" />
            {v.helpHeader}
          </h4>
          <ul className="space-y-1.5 pt-1">
            {v.helpExamples.map((ex, idx) => (
              <li key={idx} className="text-xs text-zinc-450 italic font-mono flex items-center gap-2">
                <span className="text-cyan-500 font-bold">»</span> "{ex}"
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Mic activation area */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Mic toggle visual button - span 4 */}
        <div className="md:col-span-4 flex flex-col items-center justify-center bg-zinc-950 rounded-2xl p-4.5 border border-zinc-850 space-y-3.5">
          <button
            type="button"
            onClick={toggleListening}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 relative cursor-pointer ${
              listening 
                ? "bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.4)] scale-110" 
                : "bg-zinc-900 border border-cyan-500/20 hover:border-cyan-500/50 text-cyan-400 hover:bg-zinc-850"
            }`}
          >
            {listening ? (
              <>
                <MicOff className="w-6 h-6 animate-pulse" />
                <span className="absolute -inset-1 rounded-full border border-red-500 opacity-75 animate-ping" />
              </>
            ) : (
              <Mic className="w-6 h-6" />
            )}
          </button>
          
          <span className="text-[10px] font-extrabold uppercase tracking-wide text-center">
            {listening ? (
              <span className="text-red-450 text-red-400 animate-pulse font-mono">{v.micListening.split("...")[0]}...</span>
            ) : (
              <span className="text-zinc-400">{v.micIdle}</span>
            )}
          </span>
        </div>

        {/* NLP quick key input script - span 8 */}
        <div className="md:col-span-8 space-y-2">
          <label className="text-[10px] uppercase font-black text-zinc-500 tracking-wider block">
            {v.transcriptionLabel}
          </label>
          <div className="relative">
            <input
              type="text"
              value={transcription}
              onChange={(e) => {
                setTranscription(e.target.value);
                parseAndSetCandidate(e.target.value);
              }}
              placeholder={v.placeholderText}
              className="w-full bg-zinc-950 border border-zinc-850 focus:border-cyan-455/50 focus:outline-none rounded-xl px-4 py-3.5 text-xs text-zinc-200 outline-none pr-10 transition font-mono"
            />
            {transcription && (
              <button
                type="button"
                onClick={() => {
                  setTranscription("");
                  setCandidate(null);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition text-xs"
              >
                ✕
              </button>
            )}
          </div>
          
          {!speechSupported && (
            <p className="text-[8.5px] text-amber-500/90 font-bold uppercase tracking-tight flex items-center gap-1.5">
              ⚠️ {v.micUnsupported}
            </p>
          )}
        </div>
      </div>

      {/* Candidate Validation Block */}
      {candidate && (
        <div className="bg-zinc-950 border border-cyan-500/25 rounded-2xl p-4.5 space-y-4 animate-fadeIn">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="text-xs font-black uppercase text-zinc-100 flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-cyan-400" />
                {v.candidateTitle}
              </h4>
              <p className="text-[9px] text-zinc-500 mt-0.5">{v.candidateTips}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
            {/* Exercise Title input */}
            <div className="sm:col-span-6 space-y-1">
              <span className="block text-[8.5px] uppercase font-black text-zinc-500">{v.exerciseLabel}</span>
              <input
                type="text"
                value={candidate.exercise}
                onChange={(e) => setCandidate({ ...candidate, exercise: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-800 text-xs font-black uppercase text-white rounded-xl px-3 py-2 focus:border-cyan-500/40 focus:outline-none"
              />
            </div>

            {/* Set counters with Plus/Minus dials */}
            <div className="sm:col-span-2 space-y-1">
              <span className="block text-[8.5px] uppercase font-black text-zinc-500 text-center">{v.setsLabel}</span>
              <div className="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-xl p-1">
                <button
                  type="button"
                  onClick={() => setCandidate({ ...candidate, sets: Math.max(1, candidate.sets - 1) })}
                  className="p-1 text-zinc-455 hover:text-white transition"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="text-xs font-mono font-black text-cyan-400">{candidate.sets}</span>
                <button
                  type="button"
                  onClick={() => setCandidate({ ...candidate, sets: candidate.sets + 1 })}
                  className="p-1 text-zinc-455 hover:text-white transition"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Rep counters */}
            <div className="sm:col-span-2 space-y-1">
              <span className="block text-[8.5px] uppercase font-black text-zinc-500 text-center">{v.repsLabel}</span>
              <div className="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-xl p-1">
                <button
                  type="button"
                  onClick={() => setCandidate({ ...candidate, reps: Math.max(1, candidate.reps - 1) })}
                  className="p-1 text-zinc-455 hover:text-white transition"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="text-xs font-mono font-black text-cyan-400">{candidate.reps}</span>
                <button
                  type="button"
                  onClick={() => setCandidate({ ...candidate, reps: candidate.reps + 1 })}
                  className="p-1 text-zinc-455 hover:text-white transition"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Weight inputs */}
            <div className="sm:col-span-2 space-y-1">
              <span className="block text-[8.5px] uppercase font-black text-zinc-500 text-center">{v.weightLabel}</span>
              <div className="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-xl p-1">
                <button
                  type="button"
                  onClick={() => setCandidate({ ...candidate, weight: Math.max(0, candidate.weight - 2.5) })}
                  className="p-1 text-zinc-455 hover:text-white transition"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="text-xs font-mono font-black text-cyan-400">{candidate.weight}</span>
                <button
                  type="button"
                  onClick={() => setCandidate({ ...candidate, weight: candidate.weight + 2.5 })}
                  className="p-1 text-zinc-455 hover:text-white transition"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Settle save btn */}
          <div className="pt-1 flex justify-end">
            <button
              onClick={handleCommitCandidate}
              type="button"
              className="py-2.5 px-6 bg-cyan-500 hover:bg-cyan-600 font-black text-zinc-950 text-[10.5px] tracking-widest uppercase rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5 shadow"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              {v.addSetManual}
            </button>
          </div>
        </div>
      )}

      {/* Succinct Status feed notification */}
      {notification && (
        <div className="bg-cyan-950/20 border border-cyan-500/20 text-cyan-400 text-xs font-black uppercase p-3 rounded-2xl tracking-wide text-center leading-normal animate-fadeIn flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-450 animate-pulse shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      {/* Recorded Iron entries List */}
      <div className="space-y-3.5 pt-1.5 border-t border-zinc-850">
        <div className="flex justify-between items-center text-xs leading-none">
          <h4 className="font-black text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-cyan-400" />
            {v.sessionHistoryTitle}
          </h4>
          
          {logs.length > 0 && (
            <button
              type="button"
              onClick={handleClearLogs}
              className="text-[9.5px] font-bold text-zinc-500 hover:text-red-400 transition cursor-pointer flex items-center gap-1 uppercase"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {v.clearLogs}
            </button>
          )}
        </div>

        {logs.length === 0 ? (
          <div className="p-7 bg-zinc-950 border border-zinc-850/60 rounded-2xl text-center text-[10.5px] text-zinc-500 uppercase tracking-widest leading-relaxed">
            {v.noLoggedSets}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[300px] overflow-y-auto pr-1">
            {logs.map((log) => (
              <div key={log.id} className="p-3.5 bg-zinc-950 border border-zinc-850/80 rounded-2xl flex justify-between items-center hover:border-zinc-800 transition">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[8px] font-black text-cyan-400 font-mono bg-cyan-950/20 px-2 py-0.5 rounded border border-cyan-900/30">
                      {log.timestamp}
                    </span>
                  </div>
                  <h5 className="text-[11.5px] font-black uppercase text-zinc-100 tracking-tight">{log.exercise}</h5>
                </div>

                <div className="text-right flex items-center gap-3">
                  <div className="space-y-0.5 font-mono">
                    <span className="text-[10px] font-bold text-zinc-400 block tracking-tight">
                      {log.sets} <strong className="text-zinc-250">S</strong> × {log.reps} <strong className="text-zinc-250">R</strong>
                    </span>
                    <span className="text-[11px] font-black text-cyan-400 block">{log.weight} kg</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
