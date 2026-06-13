import React, { useState, useEffect } from "react";
import { Sparkles, Flame } from "lucide-react";
import { Language } from "../translations";

interface MotivationalQuoteProps {
  currentTab: string;
  language: Language;
}

const TITLES: Record<Language, string> = {
  en: "APEX MOTIVATION PROTOCOL",
  am: "የአፕክስ ማበረታቻ ፕሮቶኮል",
  ti: "ናይ ኣፕክስ ድርኺት ፕሮቶኮል",
  ar: "بروتوكول شحن العزيمة مـن أبيكس",
  es: "PROTOCOLO DE MOTIVACIÓN APEX"
};

const QUOTES: Record<Language, string[]> = {
  en: [
    "The only bad workout is the one that didn't happen. Commit to the process.",
    "No shortcuts. Only clean reps, precise science, and unwavering consistency.",
    "Every drop of sweat is a down payment on the future version of yourself.",
    "Amateurs wait for motivation. Elite athletes rely on ironclad discipline.",
    "Your mind will want to quit a thousand times before your physical body ever does.",
    "Success isn't given. It is earned daily on the platform and in the kitchen.",
    "The resistance you fight today builds the strength you command tomorrow."
  ],
  am: [
    "ያልተጀመረው ጥንካሬ ፈጽሞ ፍሬ አያፈራም። በሂደቱ ላይ እምነት ይኑርዎት።",
    "ምንም ዓይነት አቋራጭ መንገድ የለም፤ ጽኑ ልምምድ፣ ሳይንስ እና ወጥነት ብቻ።",
    "እያንዳንዱ የላብ ጠብታ ለወደፊቱ ራስዎ የሚከፍሉት ውድ መዋዕለ ንዋይ ነው።",
    "ጀማሪዎች ስሜትን ይጠብቃሉ፤ ልሂቃን አትሌቶች ግን በጠንካرا ዲሲፕሊን ይመራሉ።",
    "ሰውነትዎ ከመዛሉ በፊት አእምሮዎ ሺ ጊዜ ተስፋ እንዲቆርጡ ሊያባብልዎት ይችላል።",
    "ስኬት በነጻ አይሰጥም። በየቀኑ በስፖርት ሜዳው እና በኩሽናዎ ውስጥ የሚገነባ ነው።",
    "ዛሬ የሚጋፈጡት ከባድ እንቅፋት ነገ የሚቆጣጠሩትን ጥنካሬ ይገነባል።"
  ],
  ti: [
    "ዘይተጀመረ ጥንካሬ ፈጺሙ ፍረ ኣየፍርን። በቲ መስርሕ እምነት ይሃሉኹም።",
    "ዝኾነ ናይ ዓወት ቀሊል መገዲ የለን፤ ጻዕሪ፣ ዘመናዊ ሳይንስን ቀጻልነትን ጥራሕ።",
    "ነፍሲ ወከፍ ናይ ጻዕሪ ላብ መጻኢ መንነትኩም ንምህናጽ ዝተኸፈለ ዋጋ እዩ።",
    "ጀመርቲ ድርኺት ወይ ዓቕሊ ይጽበዩ፤ ክኢላታት ግን ብጽኑዕ ዲሲፕሊን ይሰርሑ።",
    "ሰብነትኩም ቅድሚ ምድካሙ ሓሳብኩም ሕጂ ግዘ ተስፋ ክትቆርጹ ክደፋፍኣኩም ይኽእል እዩ።",
    "ዓወት ብላሽ ኣይውሃብን። ኣብ መዓልታዊ ስፖርታዊ ልምምድኩምን መግብኹምን ዝተመስረተ እዩ።",
    "ሎሚ ዘሕለፍኩምዎ ጻዕሪ ጽባሕ ንእትውንንዎ ዓቢይ ሓይሊ ምኽንያት እዩ።"
  ],
  ar: [
    "التمرين السيئ الوحيد هو الذي لم تقم به اليوم. التزم بالرحلة والمحاولة.",
    "لا توجد طرق مختصرة نحو المجد. فقط العرق المستمر، والالتزام العلمي والبدني.",
    "كل قطرة عرق تسكبها اليوم هي بمثابة دفعة أولى مقدمة لصالح مستقبلك القادم.",
    "الهواة ينتظرون هبوط الحافز بكسل، بينما يبني أبطال النخبة جدولهم على أساس الانضباط الحديدي.",
    "سيتوسل إليك عقلك للاستسلام والتوقف ألف مرة قبل أن يبدأ جسدك في الانهيار الفعلي.",
    "النجاح لا يدق باب أحد. إنه ينتزع بالجهد اليومي الشاق على بساط الساحة وفي المطبخ.",
    "المقاومة التي تقاتلها بجهدك اليوم تبني هيبة القوة العضلية التي ستتحكم بها غداً."
  ],
  es: [
    "El único entrenamiento malo es el que decidiste no hacer. Comprométete con tu meta.",
    "No existen atajos. Solo repeticiones precisas, ciencia deportiva y consistencia absoluta.",
    "Cada gota de sudor es un pago inicial irrevocable para la mejor versión de ti mismo.",
    "Los amateurs esperan la motivación ideal. La élite confía en una disciplina inquebrantable.",
    "Tu mente te pedirá que te rindas mil veces antes de que tu cuerpo realmente lo necesite.",
    "El éxito no se regala. Se gana cada santo día en la plataforma y con cada alimento.",
    "La dura resistencia contra la que luchas hoy esculpe la fuerza soberana que comandarás mañana."
  ]
};

export default function MotivationalQuote({ currentTab, language }: MotivationalQuoteProps) {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    // Whenever tab changes, trigger a small fade out/in effect and pick a new index
    setFade(false);
    const timeout = setTimeout(() => {
      const list = QUOTES[language] || QUOTES.en;
      
      setQuoteIndex((prevIndex) => {
        if (list.length <= 1) return 0;
        let nextIndex = prevIndex;
        // Keep choosing a new random index until it's different from the previous one
        while (nextIndex === prevIndex) {
          nextIndex = Math.floor(Math.random() * list.length);
        }
        return nextIndex;
      });
      setFade(true);
    }, 150);

    return () => clearTimeout(timeout);
  }, [currentTab, language]);

  const activeQuoteList = QUOTES[language] || QUOTES.en;
  const quoteText = activeQuoteList[quoteIndex] || activeQuoteList[0];
  const titleText = TITLES[language] || TITLES.en;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm relative overflow-hidden border-l-4 border-l-lime-400">
      
      {/* Background ambient aesthetic light */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-lime-400/5 rounded-full blur-2xl pointer-events-none"></div>
      
      <div className="flex items-start gap-3.5 relative z-10">
        <div className="p-2.5 bg-zinc-950 text-lime-400 rounded-xl border border-zinc-800 shrink-0">
          <Flame className="w-4 h-4 text-lime-400 animate-pulse" />
        </div>
        <div className="space-y-1">
          <h4 className="text-[10px] font-black uppercase text-lime-400 tracking-wider flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-lime-400" />
            {titleText}
          </h4>
          <p className={`text-xs md:text-sm text-zinc-300 font-medium leading-relaxed italic transition-opacity duration-200 ${fade ? "opacity-100" : "opacity-0"}`}>
            "{quoteText}"
          </p>
        </div>
      </div>

      <div className="hidden lg:flex flex-col items-end text-right relative z-10 shrink-0">
        <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest block">ACTIVE STATUS</span>
        <span className="text-[11px] font-bold text-lime-400 font-mono flex items-center gap-1.5 uppercase mt-0.5">
          <span className="w-1.5 h-1.5 bg-lime-400 rounded-full inline-block animate-pulse"></span>
          ENGAGED
        </span>
      </div>

    </div>
  );
}
