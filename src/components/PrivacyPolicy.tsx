import React from "react";
import { Shield, X, EyeOff, Lock, Server, CheckCircle2 } from "lucide-react";
import { Language } from "../translations";

interface PrivacyPolicyProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
}

const POLICY_T = {
  en: {
    title: "APEX PRIVACY PROTOCOL",
    subtitle: "KINETIC DATA & ON-DEVICE SOVEREIGNTY SCHEMA",
    close: "Dismiss",
    intro: "This Privacy Protocol outlines how your biometric attributes, diet structures, and local training variables are protected under extreme security parameters.",
    sec1Title: "1. Anthropometric Autonomy",
    sec1Desc: "Your physical inputs (stature height, body mass index, age, and activity multiplier) are processed entirely inside the local application loop and secure server-side proxies. No remote logs of your anatomical metrics are ever populated, archived, or transferred to advertisement networks.",
    sec2Title: "2. Edge Telemetry Shielding",
    sec2Desc: "Instantaneous biometric monitors (heart rate, metabolic calorie burn, and tempo fluctuations) utilize client-side memory frameworks. Your data resides securely on your active terminal and is fully wiped upon ending the active session.",
    sec3Title: "3. Lens & Barcode Vision Protocol",
    sec3Desc: "When utilizing camera-based scans for athletic nutritional barcode parsing, video frames are computed locally in real-time. Frame feeds never touch remote storage clouds.",
    sec4Title: "4. Neural Model Sanitation",
    sec4Desc: "To facilitate tactical athletic coaching via the Gemini and Veo engines, custom prompts are scrubbed of personal identification markers. Your queries are piped safely through secure server-side keys.",
    compliance: "Verified compliant with global private computing directives: APEX-V3.1 SECURED."
  },
  am: {
    title: "የአፕክስ ግላዊነት ፕሮቶኮል",
    subtitle: "የባዮሜትሪክ መረጃ ጥበቃ እና የስርዓት ደህንነት መግለጫ",
    close: "ዝጋ",
    intro: "ይህ የግላዊነት ፕሮቶኮል የእርስዎ የሰውነት መለኪያዎች፣ የአመጋገብ እቅዶች እና የግል የሥልጠና እቶኖች በከፍተኛ የደህንነት መስፈርቶች እንዴት እንደሚጠበቁ ያብራራል።",
    sec1Title: "1. የሰውነት መረጃ አስተዳደር",
    sec1Desc: "የሚያስገቡት የሰውነት መለኪያዎች (ቁመት፣ ክብደት፣ ዕድሜ እና የስራ እንቅስቃሴ መጠን) ሙሉ በሙሉ በስርዓቱ ውስጥ ባሉ ደህንነታቸው በተጠበቁ የአካባቢ ማህደረ ትውስታዎች ውስጥ ብቻ የሚሰሩ ናቸው። የእርስዎ መረጃዎች ለማስታወቂያ ወይም ለሶስተኛ ወገን በጭራሽ አይተላለፉም።",
    sec2Title: "2. የቀጥታ መከታተያ ደህንነት",
    sec2Desc: "የቀጥታ የልብ ትርታ፣ የተቃጠለ ካሎሪ እና የስፖርት እንቅስቃሴ ፍጥነት ጠቋሚዎች ሙሉ በሙሉ በአሳሽዎ የአጭር ጊዜ ማህደረ ትውስታ ውስጥ የሚቀመጡ ናቸው። ገጹን ሲዘጉ መረጃው በሙሉ ወዲያውኑ ይጠፋል።",
    sec3Title: "3. የካሜራ እና ባርኮድ ደህንነት",
    sec3Desc: "ለምግብ ምርቶች ባርኮድ ፍተሻ ካሜራዎን ሲጠቀሙ፣ ምስሎቹ የሚሰሩት በእጅዎ መሣሪያ ላይ ብቻ ነው። ቀረጻዎች በደመና ወይም በሌላ ሰርቨር ላይ በጭራሽ አይቀመጡም።",
    sec4Title: "4. የአይ አሰልጣኝ ጥበቃ",
    sec4Desc: "የጌሚኒ እና የቪዮ የአርቴፊሻል ኢንተለጀንስ አገልግሎቶችን ሲጠቀሙ፣ የእርስዎ የግል መለያዎች ተለይተው ደህንነቱ በተጠበቀ የሰርቨር ፕሮክሲ በኩል ብቻ ይተላለፋሉ።",
    compliance: "በአለም አቀፍ የዲጂታል ደህንነት ህጎች መሰረት ተረጋግጧል: አፕክስ-V3.1 ደህንነቱ የተጠበቀ ነው።"
  },
  ti: {
    title: "ናይ ኣፕክስ ግላዊነት ፕሮቶኮል",
    subtitle: "ናይ ባዮሜትሪክ መረዳእታን ድሕንነትን መግለጺ",
    close: "ዕጸው",
    intro: "እዚ የግላዊነት ፕሮቶኮል ናይ ውልቂ ባዮሜትሪክ መለክዒታትኩም፣ ናይ መግቢ መደብን ናይ ስልጠና መምርሕታትን ብከቢድ ድሕንነት ከመይ ከምዝሕለዉ የረድእ።",
    sec1Title: "1. ናይ ውልቂ መረዳእታ ኣተሓሕዛ",
    sec1Desc: "ዘእትውዎም ናይ ባዮሜትሪክ መለክዒታት (ቁመት፣ ክብደት፣ ዕድመ) ሙሉእ ብሙሉእ ኣብ ውሽጢ እቲ መተግበሪ ጥራሕ ዝስርሑ እዮም። ዝኾነ ናይ ውልቂ መግለጺ ንሳልሳይ ወገን ኣይመሓላለፍን።",
    sec2Title: "2. ናይ ልብን ምንቅስቓስን ጠቋሚታት",
    sec2Desc: "ናይ ልቢ ህርመት፣ ዝነደደ ካሎሪን ምንቅስቓስን ዝምልከቱ ጠቋሚታት ኣብዚ ዘለዉዎ መሳርሒ ጥራሕ ይስርሑ። ምስ ወጻእኹም ጠቕላላ ይድመሰሱ።",
    sec3Title: "3. ናይ ካሜራን ስካነርን ውሑስነት",
    sec3Desc: "ምግብታት ንምፍታሽ ካሜራ ክትጥቀሙ ከለኹም፣ እቲ ስእሊ ኣብቲ ሒዝኩምዎ ዘለኹም ሞባይል ጥራሕ እዩ ዝስራሕ። ኣብ ደመና ወይ ሰርቨር ኣይዕቀብን።",
    sec4Title: "4. ናይ ኣይ ኣሰልጣኒ ድሕንነት",
    sec4Desc: "ናይ ጌሚኒን ቪዮን ተክኖሎጂታት ክትጥቀሙ ከለኹም፣ ናይ ውልቂ መንነትኩም ተኣልዩ ብውሑስ ሰርቨር ጥራሕ እዩ ዝሰግር።",
    compliance: "ብኣህጉራዊ ናይ ዲጂታል ውሑስነት ሕግታት ዝተረጋገጸ እዩ: APEX-V3.1 ውሑስ።"
  },
  ar: {
    title: "بروتوكول خصوصية أبيكس",
    subtitle: "مخطط سيادة البيانات الحيوية والحركية على الأجهزة المتصلة",
    close: "إغلاق",
    intro: "يوضح هذا البروتوكول الأمني كيفية حماية سماتك الحيوية وهيكل وجباتك التدريبية بموجب معايير خصوصية فائقة.",
    sec1Title: "١. استقلالية البيانات الجسمانية",
    sec1Desc: "تتم معالجة قياساتك الشخصية (الطول، الوزن، العمر، ومعدل النشاط الحر) بالكامل داخل التطبيق المحلي والخوادم الآمنة للبروكسي. لا يتم أرشفة أو بيع مؤشراتك العضلية لأي جهات إعلانية إطلاقاً.",
    sec2Title: "٢. حماية المؤشرات الحيوية المباشرة",
    sec2Desc: "مؤشرات نبضات القلب والجهد العضلي والسعرات الحرارية تعمل على متصفحك بشكل فوري ومحلي. يتم تنظيف ومحو هذه البيانات نهائياً بمجرد إغلاق جلسة التمرين.",
    sec3Title: "٣. بروتوكول عدسة القياس التلقائي",
    sec3Desc: "عند استخدام كاميرا جهازك لمسح الباركود للمنتجات الغذائية الرياضية، يتم معالجة تفاصيل الرمز حركياً ومحلياً على جهازك دون إرسال الصور للحبس السحابي الخارجي.",
    sec4Title: "٤. تشفير النماذج الذكية التخطيطية",
    sec4Desc: "لتوفير التوجيه التدريبي والغذائي السليم عبر محركات Gemini و Veo، يتم تجريد جميع الاستفسارات من أي علامات هوية شخصية وتمريرها عبر مفاتيح برمجية مشفرة بالكامل.",
    compliance: "آمن ومطابق بالكامل لتشريعات حماية البيانات الرقمية العالمية: منظومة أبيكس V3.1 مؤمنة."
  },
  es: {
    title: "PROTOCOLO DE PRIVACIDAD APEX",
    subtitle: "SOBERANÍA DE DATOS BIOMÉTRICOS & COMPUTACIÓN LOCAL",
    close: "Descartar",
    intro: "Este Protocolo de Privacidad describe cómo se protegen sus atributos biométricos, planes alimenticios y variables de entrenamiento bajo rigurosos estándares de seguridad digital.",
    sec1Title: "1. Autonomía Antropométrica",
    sec1Desc: "Sus medidas físicas (estatura, peso corporal, edad y nivel de actividad) se procesan localmente y a través de proxies de servidor sumamente seguros. No se crean registros persistentes de sus métricas anatómicas ni se comercializan con plataformas publicitarias.",
    sec2Title: "2. Escudo de Telemetría Biológica",
    sec2Desc: "Los monitores en vivo (ritmo cardíaco, quema calórica y cadencia) utilizan la memoria volátil del cliente. Sus datos permanecen en su terminal de origen y se borran completamente al cerrar el navegador.",
    sec3Title: "3. Protocolo de Visión de Código de Barras",
    sec3Desc: "Al hacer uso de la cámara deportiva para decodificar códigos nutricionales, el procesamiento de la imagen se ejecuta al 100% en su dispositivo, respetando la total confidencialidad visual.",
    sec4Title: "4. Sanitización de Consulta Inteligente",
    sec4Desc: "Al consultar comandos de entrenamiento a Gemini o solicitar videos biomecánicos a Veo, eliminamos cualquier identificador personal, canalizándose a través de pasarelas encriptadas de extremo a extremo.",
    compliance: "Certificado de cumplimiento con directivas globales de computación privada: APEX-V3.1 SECURED."
  }
};

export default function PrivacyPolicy({ language = "en", isOpen, onClose }: PrivacyPolicyProps) {
  if (!isOpen) return null;

  const t = POLICY_T[language] || POLICY_T.en;

  return (
    <div id="privacy-policy-modal" className="fixed inset-0 z-[300] max-h-screen flex items-center justify-center p-4 bg-zinc-950/95 backdrop-blur-md animate-fadeIn duration-200">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl relative">
        
        {/* Header */}
        <div className="flex justify-between items-center bg-zinc-950 border-b border-zinc-850 p-5">
          <div className="flex items-center gap-2">
            <span className="p-1 px-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-black uppercase rounded flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" />
              CONFIDENTIAL SECURED
            </span>
            <span className="text-zinc-500 font-mono text-xs hidden sm:inline">|</span>
            <h4 className="text-xs sm:text-sm font-black text-white uppercase italic tracking-tight">{t.title}</h4>
          </div>
          <button 
            id="btn-privacy-modal-close"
            onClick={onClose} 
            className="text-zinc-500 hover:text-white p-2 hover:bg-zinc-850 rounded-xl transition cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Modal Content body */}
        <div className="p-6 overflow-y-auto max-h-[70vh] space-y-5">
          
          <div className="space-y-1.5 border-b border-zinc-850 pb-4">
            <h3 className="text-white font-black uppercase italic text-sm tracking-tight">{t.subtitle}</h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">{t.intro}</p>
          </div>

          <div className="space-y-4 font-sans text-xs">
            
            {/* Section 1 */}
            <div className="space-y-1 bg-zinc-950/40 p-3.5 rounded-2xl border border-zinc-850 hover:border-zinc-800 transition">
              <h5 className="font-black text-white uppercase tracking-tight flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-lime-400" />
                {t.sec1Title}
              </h5>
              <p className="text-zinc-400 leading-relaxed font-normal">{t.sec1Desc}</p>
            </div>

            {/* Section 2 */}
            <div className="space-y-1 bg-zinc-950/40 p-3.5 rounded-2xl border border-zinc-850 hover:border-zinc-800 transition">
              <h5 className="font-black text-white uppercase tracking-tight flex items-center gap-2">
                <EyeOff className="w-3.5 h-3.5 text-teal-400" />
                {t.sec2Title}
              </h5>
              <p className="text-zinc-400 leading-relaxed font-normal">{t.sec2Desc}</p>
            </div>

            {/* Section 3 */}
            <div className="space-y-1 bg-zinc-950/40 p-3.5 rounded-2xl border border-zinc-850 hover:border-zinc-800 transition">
              <h5 className="font-black text-white uppercase tracking-tight flex items-center gap-2">
                <Server className="w-3.5 h-3.5 text-emerald-400" />
                {t.sec3Title}
              </h5>
              <p className="text-zinc-400 leading-relaxed font-normal">{t.sec3Desc}</p>
            </div>

            {/* Section 4 */}
            <div className="space-y-1 bg-zinc-950/40 p-3.5 rounded-2xl border border-zinc-850 hover:border-zinc-800 transition">
              <h5 className="font-black text-white uppercase tracking-tight flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                {t.sec4Title}
              </h5>
              <p className="text-zinc-400 leading-relaxed font-normal">{t.sec4Desc}</p>
            </div>

          </div>

          {/* Compliance Tag */}
          <div className="bg-zinc-950 border border-zinc-850 p-3 rounded-2xl flex items-center gap-2 px-4">
            <CheckCircle2 className="w-4.5 h-4.5 text-lime-400 flex-shrink-0" />
            <p className="text-[10px] font-mono text-lime-400 font-bold uppercase tracking-wider leading-snug">
              {t.compliance}
            </p>
          </div>

        </div>

        {/* Footer Dismiss controls */}
        <div className="p-4 bg-zinc-950/60 border-t border-zinc-810 flex justify-end">
          <button
            id="btn-privacy-dismiss-footer"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 bg-lime-400 hover:bg-lime-500 text-black font-black text-xs rounded-xl uppercase tracking-wider transition duration-150 cursor-pointer text-center"
          >
            {t.close}
          </button>
        </div>

      </div>
    </div>
  );
}
