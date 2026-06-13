import React, { useState, useEffect } from "react";
import { Download, ShieldCheck, Smartphone, Sparkles, Code, Cpu, Info, CheckCircle2, Apple, ChevronRight, Share, Box } from "lucide-react";
import { Language } from "../translations";

const pwaIcon = "/src/assets/images/launcher_icon_1781310408939.jpg";

interface MobileMobilizerProps {
  language: Language;
}

const MOBILIZER_TRANSLATIONS: Record<Language, {
  widgetTitle: string;
  widgetSub: string;
  tabPWA: string;
  tabNative: string;
  pwaTitle: string;
  pwaDesc: string;
  iosHeading: string;
  iosSteps: string[];
  samsungHeading: string;
  samsungSteps: string[];
  nativeTitle: string;
  nativeDesc: string;
  capCommandsTitle: string;
  simulationTitle: string;
  simStatus: string;
}> = {
  en: {
    widgetTitle: "App Store & Mobile Mobilizer",
    widgetSub: "Your Apex Fitness tracker is pre-packaged with PWA and native-wrapper configs for iOS and Android deployment.",
    tabPWA: "📱 PWA Mobile Install",
    tabNative: "🛠️ Apple & Samsung Native Build",
    pwaTitle: "Progressive Web Application (Install Directly)",
    pwaDesc: "PWAs are natively supported on both iPhone and Samsung devices. You don't need Xcode or Android Studio to run this as an offline app directly on your physical device!",
    iosHeading: "Apple iPhone Install (Safari)",
    iosSteps: [
      "Open this app URL in Safari on your iPhone.",
      "Tap the 'Share' icon (square with arrow up) in the bottom navigation bar.",
      "Scroll down and select 'Add to Home Screen'.",
      "Launch 'Apex Gym' from your phone home screen – compiles/runs full-screen and offline."
    ],
    samsungHeading: "Android & Samsung Install (Chrome/Samsung Internet)",
    samsungSteps: [
      "Open this app URL on your Samsung device.",
      "Look for an install banner, or tap the three-dot menu icon.",
      "Select 'Install App' or 'Add to Home Screen'.",
      "Enjoy full offline integration and customized device-frame viewport spacing."
    ],
    nativeTitle: "Capacitor Native Engine (App Store & Galaxy Store)",
    nativeDesc: "To deploy directly as a regular .IPA (for Apple App Store) or .APK/.AAB (for Samsung Galaxy Store), use the pre-configured Capacitor runtime files we've established in the workspace root.",
    capCommandsTitle: "Build & Open Native Projects",
    simulationTitle: "Install Mockup Simulation",
    simStatus: "Ready for Store Packaging"
  },
  am: {
    widgetTitle: "የአፕል እና ሳምሰንግ አፕ ስቶር ማሰናጃ",
    widgetSub: "የእርስዎ የአካል ብቃት መተግበሪያ በስልክዎ ላይ በቀላሉ እንዲጫን በPWA እና በCapacitor ቴክኖሎጂ ተዘጋጅቷል።",
    tabPWA: "📱 ቀጥታ በስልክ ለመጫን",
    tabNative: "🛠️ ለሳምሰንግ እና አፕል አፕ ስቶር",
    pwaTitle: "የፒ.ደብሊው.ኤ (PWA) ቀጥተኛ ጭነት",
    pwaDesc: "በእርስዎ አይፎን ወይም ሳምሰንግ ስልክ ላይ ያለ ምንም ተጨማሪ ሶፍትዌር መተግበሪያውን በቀጥታ መጫን እና ከመስመር ውጭ መጠቀም ይችላሉ።",
    iosHeading: "ለአይፎን ስልክ (Safari)",
    iosSteps: [
      "ይህን የመተግበሪያ ዩአርኤል (URL) በSafari አሳሽ ይክፈቱ።",
      "ከታች ያለውን 'የሼር' (ክብ ወይም ሳጥን ከቀስት ጋር) ምልክት ይጫኑ።",
      "ወደ ታች ይውረዱና 'Add to Home Screen' የሚለውን ይምረጡ።",
      "የእርስዎን 'Apex Gym' ከአይፎንዎ መነሻ ገጽ ላይ ከፍተው ይጠቀሙ።"
    ],
    samsungHeading: "ለሳምሰንግ ስልኮች (Chrome / Samsung Internet)",
    samsungSteps: [
      "ይህን ዩአርኤል በሳምሰንግ ስልክዎ አሳሽ ላይ ይክፈቱ።",
      "የላይኛውን የሶስት ነጥብ ምልክት ይጫኑ።",
      "ከምናሌው ውስጥ 'Install App' ወይም 'Add to Home Screen' የሚለውን ይጫኑ።",
      "ያለ ኢንተርኔት በስልክዎ መተግበሪያ ፍጥነት ይደሰቱ።"
    ],
    nativeTitle: "የካፓሲተር (Capacitor) ተወላጅ ሞተር",
    nativeDesc: "ይህን መተግበሪያ በቀጥታ በApple App Store ወይም በSamsung Galaxy Store ለማሳተም በስራ ቦታ መዝገብ ውስጥ የተካተተውን የCapacitor ውቅር መጠቀም ይችላሉ።",
    capCommandsTitle: "የማጠናቀቂያ ትዕዛዞች",
    simulationTitle: "የሞባይል እይታ ማሳያ",
    simStatus: "ለማከማቻ ዝግጁ"
  },
  ti: {
    widgetTitle: "ናይ ሞባይልን አፕ ስቶርን መመዝገቢ",
    widgetSub: "ናይ ስፖርት መተግበሪያኹም ኣብ ሞባይልኩም ብቀሊሉ ንኽሰርሕ ብPWAን Capacitorን ቴክኖሎጅታት ተዳልዩ ኣሎ።",
    tabPWA: "📱 ቀጥታ ኣብ ሞባይል ንምጽዓን",
    tabNative: "🛠️ ናይ አፕልን ሳምሰንግን አፕ ስቶር",
    pwaTitle: "ቀጥታ ናይ PWA ምጽዓን",
    pwaDesc: "ኣብ iPhone ወይ ሳምሰንግ ሞባይልኩም ብዘይ ዝኾነ ተወሳኺ ሶፍትዌር እቲ ኣፕሊኬሽን ቀጥታ ክትጽዕንዎን ብዘይ ኢንተርኔት ክትጥቀሙሉን ትኽእሉ ኢኹም።",
    iosHeading: "ንኣይፎን ሞባይል (Safari)",
    iosSteps: [
      "እዚ URL ናይቲ ኣፕሊኬሽን ኣብ Safari ይኽፈቱ።",
      "ነቲ ናይ 'Share' (ሓበሬታ ምክፋል) ምልክት ጠውቑ።",
      "ንድሕሪት ብምውራድ 'Add to Home Screen' ዝብል ምረጹ።",
      "ካብ ስልክኹም 'Apex Gym' ከፊቱኹም ብዘይ ገደብ ተጠቐሙ።"
    ],
    samsungHeading: "ንሳምሰንግ ዝምችት (Chrome / Samsung Internet)",
    samsungSteps: [
      "እዚ URL ኣብ ሳምሰንግ ሞባይልኩም ይኽፈቱ።",
      "ነቲ ናይ ሰለስተ ነጥቢ ምልክት ጠውቑ።",
      "ካብቶም ምርጫታት 'Install App' ወይ 'Add to Home Screen' ዝብል ምረጹ።",
      "ብዘይ ኢንተርኔት ብሙሉእ ዓቕሚ ስልጠናኹም ተኸታተሉ።"
    ],
    nativeTitle: "ናይ Capacitor ወላዲ ስርዓት",
    nativeDesc: "ነዚ መተግበሪያ ብቀጥታ ኣብ Apple App Store ወይ ሳምሰንግ Galaxy Store ንምውጻእ ኣብዚ ቀሪቡ ዘሎ ውቅራት ክትጥቀሙ ትኽእሉ ኢኹም።",
    capCommandsTitle: "ናይ ምጽዓን ትእዛዛት",
    simulationTitle: "ናይ ሞባይል ምርኢት",
    simStatus: "ንመኽዘን ድሉው"
  },
  ar: {
    widgetTitle: "مُهيّئ تطبيقات أبل وسامسونج",
    widgetSub: "برنامج مدرب الجيم متكامل بنسبة ١٠٠٪ مع معايير PWA وأكواد Capacitor لتثبيته كبرنامج حقيقي على هاتفك أو تصديره للمتاجر الرسمية.",
    tabPWA: "📱 تثبيت PWA فوري للهاتف",
    tabNative: "🛠️ تصدير لمتجر أبل وسامسونج",
    pwaTitle: "التطبيق الويب التقدمي (بث مباشر سريع)",
    pwaDesc: "تطبيقات الـ PWA مدعومة كلياً من متصفحات هواتف الايفون وأجهزة سامسونج. لا تحتاج إلى حاسوب لتشغيله كبرنامج حقيقي في الجيم وبسرعة مذهلة دون إنترنت!",
    iosHeading: "التثبيت على هواتف الايفون (Safari)",
    iosSteps: [
      "افتح رابط الموقع الحالي في متصفح Safari على جهاز الايفون الخاص بك.",
      "اضغط على أيقونة 'مشاركة' (المربع الذي يحتوي على سهم يشير للأعلى).",
      "انزل للأسفل واضغط على زر 'إضافة إلى الصفحة الرئيسية' (Add to Home Screen).",
      "افتح تطبيق 'Apex Gym' من شاشتك الرئيسية ليعمل بملء الشاشة وبشكل مستقل تماماً."
    ],
    samsungHeading: "التثبيت على أجهزة سامسونج وأندرويد (Chrome / Samsung Internet)",
    samsungSteps: [
      "افتح الرابط الحالي على هاتف السامسونج الخاص بك.",
      "اضغط على أيقونة الثلاث نقاط الرأسية في زاوية المتصفح.",
      "اختر 'تثبيت التطبيق' (Install App) أو 'الإضافة للشاشة الرئيسية'.",
      "سيعمل التطبيق كبرنامج محلي مع تمكين كامل خدمات الارتجاع المالي والحسي في يدك."
    ],
    nativeTitle: "مُحرك Capacitor لتجهيز ملفات الأندرويد والـ iOS",
    nativeDesc: "لتوليد ملفات تطبيق من نوع (.IPA) لمتجر تطبيقات أبل أو (.APK) لهواتف سامسونج جالاكسي، تم تجهيز ملف التكامل الرئيسي في جذر المشروع.",
    capCommandsTitle: "أوامر التشغيل وبناء بيئات التطوير",
    simulationTitle: "محاكاة التثبيت والجهاز",
    simStatus: "جاهز ومجهّز للتصدير الفوري"
  },
  es: {
    widgetTitle: "Movilizador de App Store y Móvil",
    widgetSub: "Tu app de entrenamiento Apex Fitness está preparada con configuraciones de vanguardia para PWA y empaquetado nativo.",
    tabPWA: "📱 Instalación PWA Directa",
    tabNative: "🛠️ Compilación Nativa Apple / Samsung",
    pwaTitle: "Aplicación Web Progresiva (Instala sin tiendas)",
    pwaDesc: "Las PWAs son nativamente compatibles con iPhone y Samsung. ¡Disfruta de una app rápida, sin barras de navegación del navegador, y lista para el gimnasio sin descargar de Google Play, Galaxy Store o App Store!",
    iosHeading: "Instalación en iPhone (Safari)",
    iosSteps: [
      "Abre esta dirección URL en Safari desde tu iPhone.",
      "Presiona el botón de 'Compartir' (el icono del cuadrado con una flecha hacia arriba).",
      "Desplázate hacia abajo y selecciona 'Agregar a Pantalla de Inicio'.",
      "Abre 'Apex Gym' desde tu celular para iniciar en pantalla completa y 100% offline."
    ],
    samsungHeading: "Instalación en Samsung / Android (Chrome o Samsung Internet)",
    samsungSteps: [
      "Abre este sitio URL en tu dispositivo Samsung.",
      "Haz clic en el menú de tres puntos o en la alerta de instalación superior.",
      "Selecciona 'Instalar Aplicación' o 'Añadir a pantalla de inicio'.",
      "Consigue un rendimiento asombroso con latencia cero en tus levantamientos de peso."
    ],
    nativeTitle: "Consola Capacitor (Empaquetado Nativo Regular)",
    nativeDesc: "Si deseas compilar archivos binarios (.IPA para App Store o .APK/.AAB para Samsung Galaxy Store / Google Play Store), utiliza el framework Capacitor listo para compilar.",
    capCommandsTitle: "Comandos de Terminal para Compilar",
    simulationTitle: "Simulación de Icono de Launcher",
    simStatus: "Configurado para Publicación"
  }
};

export default function MobileMobilizer({ language = "en" }: MobileMobilizerProps) {
  const m = MOBILIZER_TRANSLATIONS[language] || MOBILIZER_TRANSLATIONS.en;
  const [activeTab, setActiveTab] = useState<"pwa" | "native">("pwa");
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const capacitorCommands = [
    { cmd: "npm i @capacitor/core @capacitor/cli", desc: "Install core native engine" },
    { cmd: "npx cap init \"Apex Fitness\" \"com.apex.gym\" --web-dir=dist", desc: "Bootstrap bundle and bundle identifier" },
    { cmd: "npm run build && npx cap add ios && npx cap add android", desc: "Generate Xcode and Android Studio fully functional configurations" },
    { cmd: "npx cap sync", desc: "Sync latest React layout updates inside native platforms" },
    { cmd: "npx cap open ios", desc: "Launch Swift project directly in Xcode to compile for iPhone iOS" },
    { cmd: "npx cap open android", desc: "Launch Kotlin gradle project inside Android Studio for Samsung/Google Play" }
  ];

  const handleCopyCmd = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(text);
    setTimeout(() => setCopiedCmd(null), 3000);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
      
      {/* Widget Header with Launcher mock */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-zinc-850 pb-6">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full flex items-center gap-1">
              <Smartphone className="w-3.5 h-3.5 animate-pulse" />
              100% Mobile Ready
            </span>
            <span className="bg-lime-400/10 border border-lime-400/20 text-lime-400 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
              PWA V2 Active
            </span>
          </div>

          <h2 className="text-2xl font-black uppercase tracking-tight text-white italic">
            {m.widgetTitle}
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed font-sans">
            {m.widgetSub}
          </p>
        </div>

        {/* Live Simulation Device Widget */}
        <div className="flex items-center gap-4.5 bg-zinc-950 border border-zinc-800 p-4 rounded-2xl shrink-0 max-w-xs">
          <img 
            src={pwaIcon} 
            alt="Apex Gym App Launcher Icon" 
            className="w-12 h-12 rounded-2xl shadow-lg border border-zinc-800 shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="space-y-1">
            <span className="text-[10px] font-black text-lime-400 uppercase tracking-widest block font-mono">
              {m.simStatus}
            </span>
            <h4 className="text-xs font-black uppercase text-zinc-100 tracking-tight">Apex Gym</h4>
            <p className="text-[9.5px] text-zinc-500 leading-none">v2.1 Build Complete</p>
          </div>
        </div>
      </div>

      {/* Selector Tabs */}
      <div className="flex bg-zinc-950 border border-zinc-850 p-1 rounded-2xl gap-1">
        <button
          onClick={() => setActiveTab("pwa")}
          className={`flex-1 py-3 px-3 rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer ${
            activeTab === "pwa"
              ? "bg-zinc-900 border border-zinc-800 text-lime-400 shadow-sm"
              : "text-zinc-500 hover:text-zinc-300"
          }`}
        >
          {m.tabPWA}
        </button>
        <button
          onClick={() => setActiveTab("native")}
          className={`flex-1 py-3 px-3 rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer ${
            activeTab === "native"
              ? "bg-zinc-900 border border-zinc-800 text-lime-400 shadow-sm"
              : "text-zinc-500 hover:text-zinc-300"
          }`}
        >
          {m.tabNative}
        </button>
      </div>

      {/* Tab Contents: PWA */}
      {activeTab === "pwa" && (
        <div className="space-y-6 animate-fadeIn">
          <div className="space-y-2">
            <h3 className="text-sm font-black uppercase text-zinc-150 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-lime-400" />
              {m.pwaTitle}
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              {m.pwaDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* iOS */}
            <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-5 space-y-4">
              <h4 className="text-xs font-black uppercase text-white flex items-center gap-2 border-b border-zinc-850/65 pb-2.5">
                <Apple className="w-4 h-4 text-zinc-300" />
                {m.iosHeading}
              </h4>
              <ol className="space-y-3.5">
                {m.iosSteps.map((step, idx) => (
                  <li key={idx} className="flex gap-3 items-start text-xs text-zinc-300">
                    <span className="w-5 h-5 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[10px] font-mono shrink-0 text-lime-404 text-lime-400">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Samsung & Android */}
            <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-5 space-y-4">
              <h4 className="text-xs font-black uppercase text-white flex items-center gap-2 border-b border-zinc-850/65 pb-2.5">
                <Smartphone className="w-4 h-4 text-cyan-405 text-cyan-400" />
                {m.samsungHeading}
              </h4>
              <ol className="space-y-3.5">
                {m.samsungSteps.map((step, idx) => (
                  <li key={idx} className="flex gap-3 items-start text-xs text-zinc-300">
                    <span className="w-5 h-5 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[10px] font-mono shrink-0 text-lime-404 text-lime-400">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* Tab Contents: Native iOS & Android wrapping with Capacitor */}
      {activeTab === "native" && (
        <div className="space-y-6 animate-fadeIn">
          <div className="space-y-2">
            <h3 className="text-sm font-black uppercase text-zinc-150 flex items-center gap-2">
              <Box className="w-4 h-4 text-lime-400" />
              {m.nativeTitle}
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              {m.nativeDesc}
            </p>
          </div>

          <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-5 space-y-4">
            <h4 className="text-xs font-black uppercase text-white flex items-center gap-2 border-b border-zinc-850 pb-2.5">
              <Code className="w-4 h-4 text-lime-400" />
              {m.capCommandsTitle}
            </h4>

            <div className="space-y-3">
              {capacitorCommands.map((command, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-zinc-900 border border-zinc-850 rounded-xl gap-3 hover:border-zinc-800 transition">
                  <div className="space-y-0.5.">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase block font-mono">
                      Step {idx + 1}: {command.desc}
                    </span>
                    <code className="text-xs text-lime-450 text-lime-400 font-mono select-all block break-all pt-1">
                      {command.cmd}
                    </code>
                  </div>

                  <button
                    onClick={() => handleCopyCmd(command.cmd)}
                    className={`py-1.5 px-3 rounded-lg text-[9px] font-black uppercase tracking-wider transition shrink-0 ${
                      copiedCmd === command.cmd
                        ? "bg-lime-400 text-black font-bold"
                        : "bg-zinc-950 text-zinc-400 hover:text-white border border-zinc-800"
                    }`}
                  >
                    {copiedCmd === command.cmd ? "Copied" : "Copy"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-2xl flex items-center gap-3">
        <ShieldCheck className="w-5 h-5 text-lime-400 flex-shrink-0" />
        <p className="text-[10px] text-zinc-500 uppercase font-bold leading-normal">
          Designed with biometric standard responsiveness. The app's layout, sound feedback triggers, local storage state persistence, and camera/microphone frame permissions conform directly with Apple Human Interface Guidelines and Google Material Design constraints.
        </p>
      </div>

    </div>
  );
}
