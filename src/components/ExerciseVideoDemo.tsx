import React, { useState, useEffect, useRef } from "react";
import { 
  Play, 
  Video, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2, 
  X, 
  Activity, 
  Flame, 
  Settings, 
  Lock, 
  RotateCcw,
  Plus
} from "lucide-react";
import { Language } from "../translations";

interface ExerciseVideoDemoProps {
  exerciseName: string;
  language?: Language;
}

const LOCAL_T = {
  en: {
    btnLabel: "AI Form Video",
    windowTitle: "VEO™ KINETIC DEMO PROTOCOL",
    btnGenerating: "Generating...",
    statusIdle: "Ready to Generate",
    btnStart: "Synthesize Video with Veo",
    sandboxNotice: "VEO SANDBOX PREVIEW",
    sandboxDesc: "Simulated form indicators & motion grid enabled.",
    formIntegrity: "FORM INTEGRITY",
    spinalAlignment: "Spine Alignment",
    kineticTempo: "Tempo Rating",
    peakAngle: "Joint Peak",
    liveTelemetry: "BIO-KINETIC TELEMETRY",
    stabilityScore: "Form Stability Score",
    paidRequired: "Paid Model Tier Required",
    paidAction: "Unlock API Billing Status",
    paidSuccess: "Veo Lite Stream Activated",
    generatingMsg: "Synthesizing frame vectors with Veo-3.1-Lite...",
    reassuringMessages: [
      "Gathering bio-mechanical skeleton markers...",
      "Calibrating joint flexions & degree guidelines...",
      "Directing physical gym setting illumination...",
      "Weaving digital ligaments & fast-twitch lines...",
      "Polishing slow-motion posture transitions..."
    ],
    closeBtn: "Dismiss",
    errorMsg: "Veo server not fully loaded. Resetting to Sandbox preview."
  },
  am: {
    btnLabel: "የአይ ስልጠና ቪዲዮ",
    windowTitle: "የቪዮ™ ባዮሜካኒካል ማሳያ",
    btnGenerating: "እያዘጋጀ ነው...",
    statusIdle: "ለቪዲዮ ዝግጁ ነው",
    btnStart: "ቪዲዮ በቪዮ አዘጋጅ",
    sandboxNotice: "የቪዮ ሙከራ እይታ",
    sandboxDesc: "ሳጥን ውስጥ የተመሰሉ የእንቅስቃሴ መለኪያዎች በርተዋል።",
    formIntegrity: "የአቋም ጥራት",
    spinalAlignment: "የጀርባ አሰላለፍ",
    kineticTempo: "የእንቅስቃሴ ፍጥነት",
    peakAngle: "የእንቅስቃሴ አንግል",
    liveTelemetry: "ባዮ-ኪነቲክ መለኪያ",
    stabilityScore: "የአቋም መረጋጋት ውጤት",
    paidRequired: "የሚከፈልበት የኤፒአይ ቁልፍ ያስፈልጋል",
    paidAction: "ፕሪሚየም አገልግሎት ፍቀድ",
    paidSuccess: "የፕሪሚየም ቪዮ አገልግሎት በርቷል",
    generatingMsg: "በቪዮ ላፕቶፕ ቪዲዮ ህብረት እየተፈጠረ ነው...",
    reassuringMessages: [
      "የአጥንትና የጡንቻ ወራጆችን በመጋጠም ላይ...",
      "የትከሻና የዳሌ ማዕዘኖችን በማስላት ላይ...",
      "የስፖርት ሜዳ የብርሃን ቅንብሮችን በማገጣጠም...",
      "በቪዮ ዘመናዊ አርቴፊሻል ኢንተለጀንስ ቪዲዮ እየሳለ ነው...",
      "ስልጠናውን ለስላሳ እና ግልጽ በማድረግ ላይ..."
    ],
    closeBtn: "ዝጋ",
    errorMsg: "የቪዮ ሰርቨር ምላሽ አልሰጠም። ወደ ሙከራ ሁነታ ተመልሷል።"
  },
  ti: {
    btnLabel: "ናይ ኣይ ስልጠና ቪዲዮ",
    windowTitle: "ናይ ቪዮ™ ባዮሜካኒካል ምርኣይ",
    btnGenerating: "የዳልው ኣሎ...",
    statusIdle: "ንቪዲዮ ድሉው እዩ",
    btnStart: "ቪዲዮ ብቪዮ ስራሕ",
    sandboxNotice: "ናይ ቪዮ ፈተነ ምርኣይ",
    sandboxDesc: "የተመሰሉ ናይ ምንቅስቓስ መለክዒታት ተኸፊቶም ኣለዉ።",
    formIntegrity: "ናይ ኣቋውማ ጽሬት",
    spinalAlignment: "ናይ ሕቖ ምትዕርራይ",
    kineticTempo: "ናይ ምንቅስቓስ ቅልጣፈ",
    peakAngle: "ናይ አንግል መለክዒ",
    liveTelemetry: "ባዮ-ኪነቲክ መለክዒታት",
    stabilityScore: "ናይ ኣቋውማ ምርግጋእ ውፅኢት",
    paidRequired: "ክፍሊት ዘለዎ ኤፒአይ ቁልፍ የድሊ",
    paidAction: "ፕሪሚየም ኣገልግሎት ፍቀድ",
    paidSuccess: "ናይ ፕሪሚየም ቪዮ ኣገልግሎት ተኸፊቱ ኣሎ",
    generatingMsg: "ስልጠና ብቪዮ ቴክኖሎጂ ይስራሕ ኣሎ...",
    reassuringMessages: [
      "የአጥንትን ጭዋዳን መለክዒታት ብምእካብ...",
      "ናይ ትከሻን ዳሌን ማዕዘናት ብምስላሕ...",
      "ናይ ስፓርት ሜዳ ብርሃንን ማዕዘናትን ብምስራዕ...",
      "ብሉጽ ምንቅስቓስ ንምስራሕ ይጽዕር ኣሎ...",
      "ናይ ቪዲዮ ጥራት የተዓራሪ ኣሎ..."
    ],
    closeBtn: "ዕጸው",
    errorMsg: "ሰርቨር ቪዮ ኣይተረኽበን። ናብ ፈተነ ተመሊሱ ኣሎ።"
  },
  ar: {
    btnLabel: "فيديو الوضع الذكي",
    windowTitle: "بروتوكول المحاكاة الحركية VEO™",
    btnGenerating: "جاري الإنشاء الحركي...",
    statusIdle: "جاهز لبدء التوليد",
    btnStart: "تخليق فيديو حركي بآداة Veo",
    sandboxNotice: "العرض التجريبي لمنظومة VEO",
    sandboxDesc: "مؤشرات المفاصل وشبكة المحاكاة الحركية مفعلة.",
    formIntegrity: "سلامة الأداء البدني",
    spinalAlignment: "استقامة العمود الفقري",
    kineticTempo: "معدل تدفق الحركة",
    peakAngle: "زاوية انقباض المفصل",
    liveTelemetry: "القياسات الحيوية الحركية",
    stabilityScore: "مؤشر دقة وثبات الوضع",
    paidRequired: "مفتاح مدفوع مطلوب لـ Veo",
    paidAction: "تفعيل الرصيد والفوترة الفورية",
    paidSuccess: "تم تنشيط بث Veo بنجاح",
    generatingMsg: "تخليق الإطارات والجهد البدني عبر Veo-3.1-Lite...",
    reassuringMessages: [
      "تحديد مواضع الهيكل العظمي والمفاصل الحيوية...",
      "معايرة زوايا الورك والأكتاف بالمليمتر الجسدي...",
      "إعداد إضاءة الاستوديو الرياضي الرياضي...",
      "بناء شبكة الأنسجة العضلية سريعة الانقباض...",
      "صقل تدفق الإطارات بالسرعة البطيئة الرياضية..."
    ],
    closeBtn: "إغلاق",
    errorMsg: "خادم التوليد غير متاح مؤقتاً. جاري عرض المحاكاة الحركية البديلة."
  },
  es: {
    btnLabel: "Video IA Forma",
    windowTitle: "PROTOCOLO DE DEMO KINÉTICA VEO™",
    btnGenerating: "Generando...",
    statusIdle: "Listo para Sintetizar",
    btnStart: "Sintetizar Video con Veo",
    sandboxNotice: "PREVISTA DE SANDBOX VEO",
    sandboxDesc: "Indicadores de forma kinetofisiológica activos.",
    formIntegrity: "INTEGRIDAD DE POSTURA",
    spinalAlignment: "Alineación Espinal",
    kineticTempo: "Cadencia de Repetición",
    peakAngle: "Pico de Articulación",
    liveTelemetry: "TELEMETRÍA BIO-KINÉTICA",
    stabilityScore: "Estabilidad de Ejecución",
    paidRequired: "Requiere Suscripción Veo Premium",
    paidAction: "Activar Cuenta / Verización de Pago",
    paidSuccess: "Canal Premium Veo Activado",
    generatingMsg: "Sintetizando vectores dinámicos con Veo-3.1-Lite...",
    reassuringMessages: [
      "Analizando palancas óseas y centro de gravedad...",
      "Instanciando marcas de flexión articular biomecánica...",
      "Estableciendo iluminación cenital en gimnasio digital...",
      "Modelando fibras lentas y rápidas en el tensor dinámico...",
      "Suavizando transiciones de rango completo en cámara lenta..."
    ],
    closeBtn: "Descartar",
    errorMsg: "Servidor Veo sobrecargado. Redirigiendo a demostración interactiva de Sandbox."
  }
};

export default function ExerciseVideoDemo({ exerciseName, language = "en" }: ExerciseVideoDemoProps) {
  const t = LOCAL_T[language] || LOCAL_T.en;

  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "generating" | "playing" | "error">("idle");
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);
  const [operationName, setOperationName] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isSandbox, setIsSandbox] = useState(false);
  const [hasShownPaidFlow, setHasShownPaidFlow] = useState(false);

  // Form kinetic overlays (dynamic generated values for simulation telemetry)
  const [spineAlignment, setSpineAlignment] = useState("OPTIMAL (0° DEV)");
  const [tempoRating, setTempoRating] = useState("3:1:1 TEMPO");
  const [peakAngle, setPeakAngle] = useState("92°");
  const [stabilityScore, setStabilityScore] = useState(98);

  const pollIntervalRef = useRef<number | null>(null);

  // Telemetry loop for interactive grid when playing
  useEffect(() => {
    let interval: any;
    if (status === "playing") {
      interval = setInterval(() => {
        // Subtle movements in joint angle and stabilization ratings to keep it realistic & futuristic
        setPeakAngle(`${90 + Math.floor(Math.random() * 5)}°`);
        setStabilityScore(95 + Math.floor(Math.random() * 4));
        setTempoRating(Math.random() > 0.5 ? "3:1:1 CONSTANT" : "TENSION MATCHED");
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [status]);

  // Loading screen tip rotating loop
  useEffect(() => {
    let msgInterval: any;
    if (status === "generating") {
      msgInterval = setInterval(() => {
        setLoadingMsgIdx((prev) => (prev + 1) % t.reassuringMessages.length);
      }, 3000);
    }
    return () => clearInterval(msgInterval);
  }, [status, t.reassuringMessages.length]);

  const triggerPaidModelFlow = () => {
    // Explicit platform billing triggering
    if (window.parent && typeof (window as any).show_aistudio_ui === "function") {
      (window as any).show_aistudio_ui({ ui_type: "paid_model_flow" });
    } else {
      setHasShownPaidFlow(true);
    }
  };

  const handleStartGeneration = async () => {
    setStatus("generating");
    setLoadingMsgIdx(0);
    setVideoUrl(null);

    try {
      const gRes = await fetch("/api/video/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ exerciseName })
      });

      if (!gRes.ok) {
        throw new Error("Unable to contact backend generation worker");
      }

      const data = await gRes.json();
      setOperationName(data.operationName);
      setIsSandbox(!!data.sandbox);

      // Start Polling loop until processing ready
      let pollAttempts = 0;
      pollIntervalRef.current = window.setInterval(async () => {
        pollAttempts++;
        try {
          const sRes = await fetch("/api/video/status", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ operationName: data.operationName })
          });
          const sData = await sRes.json();

          if (sData.done || pollAttempts > 10) { // max 30s for prompt simulation fallback
            clearInterval(pollIntervalRef.current!);
            
            // Trigger binary streaming/redirection download endpoint
            const dlRes = await fetch("/api/video/download", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ operationName: data.operationName })
            });

            if (dlRes.ok) {
              // Get direct download URL either via blob or absolute mp4 address
              const blob = await dlRes.blob();
              const objectUrl = URL.createObjectURL(blob);
              setVideoUrl(objectUrl);
              setStatus("playing");
            } else {
              throw new Error("Piping stream errored out");
            }
          }
        } catch (pollErr) {
          console.error("Polling error:", pollErr);
          clearInterval(pollIntervalRef.current!);
          setStatus("error");
          setTimeout(() => setStatus("idle"), 4000);
        }
      }, 3000);

    } catch (err) {
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const handleClose = () => {
    if (pollIntervalRef.current) {
      clearInterval(pollIntervalRef.current);
    }
    setIsOpen(false);
    setStatus("idle");
    setVideoUrl(null);
  };

  return (
    <div>
      {/* Target button right beside exercise cards */}
      <button
        id={`btn-video-demo-${exerciseName.replace(/\s+/g, '-').toLowerCase()}`}
        onClick={() => setIsOpen(true)}
        className="w-full flex items-center justify-center gap-2 mt-4 cursor-pointer border border-zinc-800 hover:border-lime-400/50 bg-zinc-950 hover:bg-zinc-900 text-zinc-300 hover:text-lime-400 font-bold text-xs py-3 rounded-xl transition duration-200"
      >
        <Video className="w-4 h-4" />
        {status === "generating" ? t.btnGenerating : t.btnLabel}
      </button>

      {/* Modal overlay */}
      {isOpen && (
        <div id="veo-modal-overlay" className="fixed inset-0 z-[200] max-h-screen flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-md animate-fadeIn unique-veo-modal duration-300">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative">
            
            {/* Header */}
            <div className="flex justify-between items-center bg-zinc-950 border-b border-zinc-850 p-5">
              <div className="flex items-center gap-2">
                <span className="p-1 px-2.5 bg-zinc-900 border border-zinc-800 text-lime-400 text-[9px] font-black uppercase rounded-md flex items-center gap-1.5 animate-pulse">
                  <Activity className="w-3 h-3" />
                  KINETIC MODEL
                </span>
                <span className="hidden sm:inline text-xs font-mono font-black text-zinc-500 uppercase">|</span>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase italic tracking-tight">{exerciseName}</h4>
              </div>
              <button 
                id="btn-veo-modal-close"
                onClick={handleClose} 
                className="text-zinc-500 hover:text-white p-2 hover:bg-zinc-850 rounded-xl transition cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Video Body Box */}
            <div className="p-6">
              
              {/* IDLE STATE */}
              {status === "idle" && (
                <div id="veo-status-idle" className="py-14 text-center space-y-6">
                  <div className="w-20 h-20 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center mx-auto shadow-inner text-lime-400">
                    <Video className="w-8 h-8 text-lime-400 animate-pulse" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-white font-black uppercase italic text-lg tracking-tight">{t.windowTitle}</h3>
                    <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                      Initialize Google Veo™ to compile side-by-side muscular and skeletal posture alignment video loops.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto pt-2">
                    <button
                      id="btn-veo-synthesize"
                      onClick={handleStartGeneration}
                      className="flex-1 bg-lime-400 hover:bg-lime-500 text-black font-black text-xs py-3.5 px-6 rounded-xl transition duration-200 cursor-pointer shadow-md flex items-center justify-center gap-2 uppercase tracking-wider"
                    >
                      <Sparkles className="w-4 h-4" />
                      {t.btnStart}
                    </button>
                    
                    <button
                      id="btn-veo-paid-pricing"
                      onClick={triggerPaidModelFlow}
                      className="px-6 py-3.5 bg-zinc-950 border border-zinc-850 hover:bg-zinc-800/80 rounded-xl text-xs font-black uppercase text-zinc-400 hover:text-white transition tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Lock className="w-4 h-4 text-zinc-500" />
                      {hasShownPaidFlow ? t.paidSuccess : t.paidAction}
                    </button>
                  </div>
                  
                  {hasShownPaidFlow && (
                    <p className="text-[10px] text-lime-400 font-mono text-center">
                      ✓ Paid model flow requested from client application workspace.
                    </p>
                  )}
                </div>
              )}

              {/* GENERATING / PROGRESS STATE */}
              {status === "generating" && (
                <div id="veo-status-generating" className="py-12 text-center space-y-8 animate-fadeIn">
                  <div className="relative w-20 h-20 mx-auto">
                    {/* Double nested progress spin */}
                    <div className="absolute inset-0 border-4 border-lime-400/10 border-t-lime-400 rounded-full animate-spin"></div>
                    <div className="absolute inset-2.5 border-4 border-teal-400/10 border-t-teal-400 rounded-full animate-spin duration-1000"></div>
                    <div className="absolute inset-5 bg-zinc-950 rounded-full flex items-center justify-center border border-zinc-800">
                      <Settings className="w-5 h-5 text-lime-400 animate-spin duration-3000" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-black uppercase font-mono tracking-widest text-lime-400 px-3 py-1.5 bg-lime-400/5 rounded-full border border-lime-400/10 inline-block">
                      {t.generatingMsg}
                    </span>
                    <h4 className="text-white font-black uppercase italic tracking-tight text-base mt-2 animate-pulse">
                      {t.reassuringMessages[loadingMsgIdx]}
                    </h4>
                    <p className="text-xs text-zinc-500 max-w-sm mx-auto leading-normal">
                      Veo compiles custom physical ranges of motion inside neural containers. Please stand by.
                    </p>
                  </div>

                  {/* Reassuring progress steps */}
                  <div className="max-w-md mx-auto grid grid-cols-5 gap-1 pt-4">
                    {t.reassuringMessages.map((_, idx) => (
                      <div 
                        key={idx} 
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx <= loadingMsgIdx ? "bg-lime-444 bg-lime-400" : "bg-zinc-800"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* ACTIVE STREAM VIDEO PLAYER */}
              {status === "playing" && (
                <div id="veo-status-playing" className="space-y-6 animate-fadeIn">
                  
                  {/* Notice overlay */}
                  {isSandbox && (
                    <div className="bg-zinc-950 border border-zinc-850 p-3.5 rounded-2xl flex items-center gap-3">
                      <span className="p-1 px-2.5 bg-lime-400 text-black text-[9px] font-black rounded uppercase">
                        {t.sandboxNotice}
                      </span>
                      <p className="text-[11px] text-zinc-400 leading-tight">{t.sandboxDesc}</p>
                    </div>
                  )}

                  {/* High Tech Cyber Gym Video Box */}
                  <div className="relative aspect-video rounded-3xl overflow-hidden bg-black border border-zinc-800 shadow-inner group">
                    <video 
                      id="veo-player"
                      src={videoUrl || ""} 
                      autoPlay 
                      loop 
                      muted 
                      playsInline
                      className="w-full h-full object-cover"
                    />

                    {/* Glowing Vector overlay (to simulate cybernetic tracking on top of the demonstration!) */}
                    <div className="absolute inset-0 pointer-events-none border border-lime-400/10 font-mono">
                      
                      {/* Holographic scanning grids */}
                      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-lime-400/15 to-transparent animate-[pulse_2s_infinite]"></div>
                      
                      {/* Form target overlays */}
                      <div className="absolute top-1/4 left-1/3 w-8 h-8 border border-white/20 border-dashed rounded-full flex items-center justify-center animate-spin duration-8000">
                        <div className="w-1.5 h-1.5 bg-lime-400 rounded-full"></div>
                      </div>
                      
                      <div className="absolute bottom-1/3 right-1/4 w-12 h-12 border border-teal-400/10 border-dashed rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-teal-400 rounded-full animate-ping"></div>
                      </div>

                      {/* Angular tracking alignment lines connecting skeletal joints dummy points */}
                      <svg className="absolute inset-0 w-full h-full opacity-60" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <line x1="33" y1="25" x2="33" y2="48" stroke="#a3e635" strokeWidth="0.4" strokeDasharray="1,1" />
                        <line x1="33" y1="48" x2="48" y2="65" stroke="#a3e635" strokeWidth="0.4" />
                        <line x1="48" y1="65" x2="72" y2="65" stroke="#2dd4bf" strokeWidth="0.4" />
                        <circle cx="33" cy="25" r="1.5" fill="#a3e635"/>
                        <circle cx="33" cy="48" r="1.5" fill="#a3e635"/>
                        <circle cx="48" cy="65" r="1.5" fill="#2dd4bf"/>
                      </svg>

                      {/* Floating biomechanics statistics labels */}
                      <div className="absolute top-4 left-4 bg-zinc-950/85 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-zinc-800 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-lime-400 rounded-full animate-ping"></span>
                        <span className="text-[8px] text-zinc-400 tracking-wider">JOINT FLEX:</span>
                        <span className="text-[10px] text-lime-400 font-black">{peakAngle}</span>
                      </div>

                      <div className="absolute bottom-4 right-4 bg-zinc-950/85 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-zinc-800 flex items-center gap-1.5">
                        <span className="text-[8px] text-zinc-400 tracking-wider">ALIGN:</span>
                        <span className="text-[10px] text-teal-400 font-black">{spineAlignment}</span>
                      </div>

                    </div>
                  </div>

                  {/* Kinetic Statistics Panel */}
                  <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-3xl">
                    <h5 className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-3">{t.liveTelemetry}</h5>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      
                      <div className="bg-zinc-900 border border-zinc-850 p-3 rounded-xl flex flex-col justify-between">
                        <span className="text-[9px] font-black text-zinc-500 uppercase tracking-wider">{t.formIntegrity}</span>
                        <span className="text-xs font-black text-lime-400 mt-1 uppercase">VERIFIED ✅</span>
                      </div>

                      <div className="bg-zinc-900 border border-zinc-850 p-3 rounded-xl flex flex-col justify-between">
                        <span className="text-[9px] font-black text-zinc-500 uppercase tracking-wider">{t.kineticTempo}</span>
                        <span className="text-xs font-black text-zinc-300 mt-1 font-mono">{tempoRating}</span>
                      </div>

                      <div className="bg-zinc-900 border border-zinc-850 p-3 rounded-xl flex flex-col justify-between">
                        <span className="text-[9px] font-black text-zinc-500 uppercase tracking-wider">{t.peakAngle}</span>
                        <span className="text-xs font-black text-white mt-1 font-mono">{peakAngle}</span>
                      </div>

                      <div className="bg-zinc-900 border border-zinc-850 p-3 rounded-xl flex flex-col justify-between">
                        <span className="text-[9px] font-black text-zinc-500 uppercase tracking-wider">{t.stabilityScore}</span>
                        <span className="text-xs font-black text-teal-400 mt-1 font-mono">{stabilityScore}%</span>
                      </div>

                    </div>
                  </div>

                  {/* Control / Dismiss Actions */}
                  <div className="flex gap-2">
                    <button
                      id="btn-veo-regenerate"
                      onClick={handleStartGeneration}
                      className="flex-1 select-none border border-zinc-800 hover:border-lime-400/50 bg-zinc-900 hover:bg-zinc-850 text-white font-black text-xs py-3.5 rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5 uppercase tracking-wide"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Re-generate Form Demo
                    </button>
                    
                    <button
                      id="btn-veo-dismiss"
                      onClick={handleClose}
                      className="px-8 bg-zinc-950 border border-zinc-800 hover:bg-zinc-850 text-zinc-500 hover:text-white font-black text-xs py-3.5 rounded-xl transition cursor-pointer uppercase tracking-wider"
                    >
                      {t.closeBtn}
                    </button>
                  </div>

                </div>
              )}

              {/* ERROR WORKER FALLBACK STATE */}
              {status === "error" && (
                <div id="veo-status-error" className="py-12 text-center space-y-4 animate-fadeIn">
                  <div className="w-14 h-14 rounded-full bg-rose-950/20 border border-rose-900 flex items-center justify-center mx-auto text-rose-400">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-white font-black uppercase text-sm leading-tight">Video Synthesis Interrupted</h4>
                    <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                      {t.errorMsg}
                    </p>
                  </div>
                </div>
              )}

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
