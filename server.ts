import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type, GenerateVideosOperation } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded GoogleGenAI client helper
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is not configured. Please add it to your secrets or environment.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. API: AI Coach Assistant Chat
app.post("/api/coach/chat", async (req, res) => {
  try {
    const { message, history, userProfile, language, activeDaySchedule } = req.body;
    
    const userLang = language || "en";
    const languageNames: Record<string, string> = {
      en: "English",
      am: "Amharic",
      ti: "Tigrigna",
      ar: "Arabic",
      es: "Spanish"
    };
    const targetLangName = languageNames[userLang] || "English";

    // Set up active daily schedule context if present
    let scheduleText = "";
    let exercisesList = "";
    if (activeDaySchedule && activeDaySchedule.focus) {
      exercisesList = (activeDaySchedule.exercises || []).map((ex: any) => ex.name).join(", ");
      scheduleText = `User's Current Workout Split for Today: Focused on "${activeDaySchedule.focus}" on ${activeDaySchedule.day}. Scheduled exercises: ${exercisesList || 'None'}.`;
    }
    
    // Check if API key is present
    if (!process.env.GEMINI_API_KEY) {
      // If the user's message is asking for warm-up dynamic sequencing, we can build custom Sandbox responses
      const lowerMessage = (message || "").toLowerCase();
      const isWarmupQuery = lowerMessage.includes("warm-up") || 
                            lowerMessage.includes("warmup") || 
                            lowerMessage.includes("የማሞቂያ") || 
                            lowerMessage.includes("የማሟሟቂያ") || 
                            lowerMessage.includes("ምውቓዕ") || 
                            lowerMessage.includes("إحماء") || 
                            lowerMessage.includes("calentamiento");

      if (isWarmupQuery && activeDaySchedule) {
        const focusUpper = (activeDaySchedule.focus || "").toLowerCase();
        let warmups: string[] = [];
        if (focusUpper.includes("upper") || focusUpper.includes("push") || focusUpper.includes("pull") || focusUpper.includes("chest") || focusUpper.includes("shoulder") || focusUpper.includes("back") || focusUpper.includes("delts") || focusUpper.includes("triceps") || focusUpper.includes("biceps")) {
          warmups = userLang === "es" ? [
            "Rotaciones de manguito rotador externo con banda (2 series x 15 reps) para estabilidad glenohumeral profunda.",
            "Descompresión escapular colgado pasivo en barra (90 segundos acumulados) para abrir el canal glenohumeral.",
            "Slide escapular en pared y flexiones escapulares rotatorias (12 reps) para activar el serrato anterior.",
            "Mckenzie push-ups dinámicos controlando la extensión lumbar (10 reps).",
            "Series de aproximación progresiva en el primer ejercicio con barra descargada (2 series de 10-12 reps)."
          ] : userLang === "am" ? [
            "የሮቴተር ካፍ መሽከርከር በባንድ (2 ዙር x 15 ድግግሞሽ) ለትከሻ መረጋጋት እና ዝውውር።",
            "ለትከሻና ጀርባ መፈታት በባር ላይ ተንጠልጥሎ መቆየት (90 ሰከንድ ጠቅላላ ጊዜ)።",
            "የትከሻና ደረት መዘርጋት እንቅስቃሴዎች እንዲሁም Scapular ደረት መግፋት (12 ድግግሞሽ)።",
            "ለጀርባ እና ወገብ መዘርጋት እንቅስቃሴዎች (10 ድግግሞሽ)።",
            "በመጀመሪያው ስፖርት ላይ ቀላል ክብደት በመጠቀም የትኩረት ማሳደጊያ ማላመጃ ዙሮች መስራት (2 ዙር)።"
          ] : userLang === "ti" ? [
            "ናይ ትከሻ መረጋጋት ምንቅስቓስ ብባንድ (2 ዙር x 15 ድግግሞሽ)።",
            "ኣብ ባር ተንጠልጢልካ ምጽናሕ ንሕቖን ትከሻን መፍታሕ (90 ሰከንድ ብጠቕላላ)።",
            "ናይ ደረትን ትከሻን ምስሓብ ምንቅስቓስ (12 ድግግሞሽ)።",
            "ንጀርባን ወገብን ምስሓብ (10 ድግግሞሽ)።",
            "ብባዶ ባርቤል ወይ ቀላል ክብደት ምልማድ።"
          ] : userLang === "ar" ? [
            "دوران الكفة المدورة للأكتاف باستخدام حبل المقاومة المطاطي النشط (جولتين × 15 تكرار).",
            "التعلق السلبي الحر على بار العقلة لتخفيف الضغط الغضروفي الفقري الصدري والقطني (90 ثانية في المجمل).",
            "سحب الكتف للخلف والأسفل مع تمارين الضغط المعدلة الخفيفة (12 تكرار) لتفعيل العضلة المنشارية الأمامية.",
            "تمدد العمود الفقري الصدري (Mckenzie Extension) لمرونة مفاصل الظهر (10 تكرارات بجودة عالية).",
            "جولتا تهيئة وتدرج عصبي في الوزن تبدأ من حِمل فارغ لأول تمرين في الجدول (جولتين × 12 تكرار)."
          ] : [
            "Banded external rotator cuff rotations (2 sets x 15 reps) to ignite deep glenohumeral stability.",
            "Decompression passive dead hangs (90s cumulative) to expand spinal vertebrae & stretch active lats.",
            "Scapular wall slides and dynamic push-ups (12 reps) to fully activate the serratus anterior and front deltoids.",
            "Prone thoracic extensions (McKenzie push-ups) (10 slow reps) to prepare the spine for load axial compression.",
            "Specific progressive neural warm-up sets starting with an empty barbell on your first exercises (2 sets x 12 reps)."
          ];
        } else if (focusUpper.includes("rest") || focusUpper.includes("break") || focusUpper.includes("recovery")) {
          warmups = userLang === "es" ? [
            "Respira profundamente (5 segundos de inhalación, 5 exhalación) durante 3 minutos.",
            "Rotaciones suaves del cuello y hombros para liberar tensiones acumuladas.",
            "Estiramientos estáticos ligeros para los flexores de cadera y la zona lumbar.",
            "Caminata suave de 10-15 minutos para fomentar el flujo sanguíneo y la recuperación activa."
          ] : userLang === "am" ? [
            "ረጅም እና ጥልቅ ትንፋሽ መውሰድ (ለ 3 ደቂቃዎች ያህል)።",
            "የትከሻ እና የአንገት እንቅስቃሴዎችን በቀስታ በመስራት ውጥረትን መቀነስ።",
            "ቀላል የጡንቻ መዘርጋት ስልጠናዎችን ለዳሌ እና ለወገብ መስራት።",
            "የደም ዝውውርን የሚያነቃቃ ከ10-15 ደቂቃ ቀስ ያለ የእግር ጉዞ ማድረግ።"
          ] : userLang === "ti" ? [
            "ዕምቆት ዘለዎ ምስትንፋስ (ን 3 ደቒቕ)።",
            "ናይ ክሳድን ትከሻን ምንቅስቓስ ብምስራሕ ውጥረት መቀነስ።",
            "ቀሊል ናይ ጡንቻ ምስሓብ።",
            "ካብ 10-15 ደቒቕ ቀስ ዝበለ ምንቅስቓስ ምስራሕ ንንጥፈት ደም።"
          ] : userLang === "ar" ? [
            "التنفس الصدري والبطني العميق الوتاري (شهيق 5 ثوانٍ، زفير 5 ثوانٍ) لمدة 3 دقائق كاملة لتخفيف الضغط العصبي.",
            "تدوير الأكتاف والرقبة بلطف وببطء للتخلص من التشنجات الوتدية في الجزء العلوي من الظهر.",
            "تمدد ثابت خفيف جداً لعضلات الحوض والقطنية لتخفيف الضغوط المفصلية المتراكمة.",
            "المشي الخفيف الهادئ جداً لمدة 10-15 دقيقة لتحفيز الدورة الدموية وغسل حمض اللاكتيك المتراكم."
          ] : [
            "Deep rhythmic breathing (5s inhale, 5s exhale) for 3 minutes to activate autonomic parasympathetic nervous system recovery.",
            "Gentle neck and shoulder circles to release stored isometric myofascial tension.",
            "Light static stretching targeting tight hip flexors and the lower back area.",
            "Active recovery walk (10-15 mins) at moderate pace to stimulate blood circulation and nutrient delivery."
          ];
        } else {
          warmups = userLang === "es" ? [
            "Caderas del mundo (World's Greatest Stretch) - 5 reps por lado para liberar flexores de cadera e isquiotibiales.",
            "Sentadillas de peso corporal profundas con pausa abajo (3 series x 10 reps) para mejorar movilidad de tobillos y caderas.",
            "Abducción lateral de cadera con banda pequeña o caminatas de monstruo (15 pasos por lado) para glúteo medio.",
            "Estiramiento dinámico de femorales levantando piernas rectas de forma alterna (10 reps por pierna).",
            "Series de aproximación progresiva en el primer ejercicio con carga baja (2 series de 10 reps)."
          ] : userLang === "am" ? [
            "World's Greatest Stretch (የዳሌ እና እግር መዘርጋት) - በእያንዳንዱ ጎን 5 ድግግሞሽ።",
            "ለቁርጭምጭሚት፣ ጉልበት እና ዳሌ መፍታት የተቀመጠ ስኳት መያዝ (3 ዙር x 10 ድግግሞሽ)።",
            "የዳሌ መገጣጠሚያ ማነቃቂያ በባንድ ወይም የጎን እግር ጉዞ (15 ጊዜ)።",
            "እግርን ወደ ላይ በመዘርጋት የማሞቂያ ስራዎችን መስራት (በእያንዳንዱ እግር 10 ጊዜ)።",
            "በመጀመሪያው የስኳት ስራ ላይ በባዶ ባርቤል ወይም በጣም ቀላል ክብደት 2 ማላመጃ ዙሮች መስራት።"
          ] : userLang === "ti" ? [
            "መዘርጋሕ ዳሌን እግርን (World's Greatest Stretch) - ምስሓብ 5 ዝርጋሐ።",
            "ንቁርጭምጭሚትን ዳሌን መፍታሕ ስኳት ምሓዝ (3 ዙር x 10 ድግግሞሽ)።",
            "ናይ ዳሌ ምንቅስቓስ ብባንድ (15 ጊዜ)።",
            "እግሪ ምስሓብ ወይ ምንቅስቓስ (10 ጊዜ)።",
            "ቀላል ክብደት ብምጥቃም ምልማድ።"
          ] : userLang === "ar" ? [
            "تمدد مفاصل الحوض الديناميكي (أعظم تمدد في العالم) - 5 تكرارات لكل جانب لفتح العضلات القابضة لوركك وفخذك الخلفي.",
            "سجود السكوات العميق بوزن الجسم مع الثبات الكلي في الأسفل (3 جولات × 10 ثواني) لزيادة مرونة الكاحلين والحوض.",
            "تفعيل عضلات المؤخرة وجوانب الفخذ بتمارين المشي الجانبي باستخدام حبل المقاومة الصغير (15 خطوة لكل جانب).",
            "ركلات أمامية متبادلة مستقيمة مرنة (Leg Swings) لتجهيز الهامسترينغز وأوتار الركبة (10 ركلات لكل جانب).",
            "تنفيذ جولات تهيئة بوزن خفيف جداً تبدأ من البار الفارغ لتنظيم التوافق العضلي العصبي (جولتين × 10 تكرار)."
          ] : [
            "The World's Greatest Stretch (5 reps per side) to open up hip flexors, thoracic spine, and active hamstrings.",
            "Deep bodyweight squats with a 3-second bottom pause (3 sets x 10 reps) to foster ankle and hip fluid mobility.",
            "Lateral banded monster walks (15 steps each direction) to fire up gluteus medius for pelvic and hip stabilization.",
            "Controlled dynamic hamstring extensions (lying or standing leg swings, 10 reps per side) for elasticity.",
            "Progressive empty barbell priming sets to prepare targets musculature specifically for your first main liftoff."
          ];
        }

        const replyHeading = userLang === "es"
          ? `🔧 **Rutina de Calentamiento Dinámico para hoy (${activeDaySchedule.focus || "Tu entrenamiento"}):**`
          : userLang === "am"
          ? `🔧 **ለዛሬው ስልጠና የተዘጋጀ የላቀ ማሟሟቂያ (${activeDaySchedule.focus || "ስልጠናዎ"}):**`
          : userLang === "ti"
          ? `🔧 **ንዛሬ ዝተዳለወ ምውቓዕ ስልጠና (${activeDaySchedule.focus || "ስልጠናኹም"}):**`
          : userLang === "ar"
          ? `🔧 **بروتوكول الإحماء الحركي المخصص لتدريب اليوم (${activeDaySchedule.focus || "تمرينك المجدول"}):**`
          : `🔧 **Dynamic Warm-Up Protocol Tailored for Today (${activeDaySchedule.focus || "workout"}):**`;

        const replyBody = `${replyHeading}\n\n${warmups.map((w, idx) => `${idx + 1}. **${w}**`).join("\n")}\n\n${
          userLang === "es"
            ? "¡Tus métricas e historial están listos en Sandbox! Agrega `GEMINI_API_KEY` para iniciar el diálogo predictivo de coaching de IA."
            : userLang === "am"
            ? "እቅድዎ በሙከራ ሁነታ ላይ ይገኛል! ሙሉ የአይ አሰልጣኝ ጥያቄዎችን ለመጠየቅ `GEMINI_API_KEY` ያክሉ።"
            : userLang === "ti"
            ? "እቅድኹም ኣብ ናይ ፈተና ሁነታ እዩ ዘሎ! ንሙሉእ ናይ ኣይ ኣሰልጣኒ ምዕባለ `GEMINI_API_KEY` ግለጹ።"
            : userLang === "ar"
            ? "تم توليد هذه التوصية المناسبة لبيئة المحاكاة بنجاح دقيق. أضف مفتاح `GEMINI_API_KEY` لفتح حوار المدرب الكامل الذكاء."
            : "This active-recovery sequence is custom mapped inside Sandbox. Provide standard `GEMINI_API_KEY` in environment config to unlock full conversational capability."
        }`;

        return res.json({ reply: replyBody, sandbox: true });
      }

      const sandboxReplies: Record<string, string> = {
        en: `Hello! I am your AI Coach. Currently, the Gemini API key is missing from the environment, so I'm operating in Sandbox feedback mode. 
        
Your metrics look solid! To enable full AI intelligence, please add a valid \`GEMINI_API_KEY\` in your Settings secrets panel. In the meantime, keep up the amazing work! Ensure you drink at least 3L of water and consume adequate protein.`,
        am: `ሰላም! እኔ የአይ አሰልጣኝዎ ነኝ። በአሁኑ ጊዜ የ Gemini API ቁልፍ በሲስተሙ ውስጥ አልተገኘም፣ ስለዚህ በሙከራ ሁነታ ላይ ነኝ።
 
የእርስዎ መለኪያዎች በጣም ጥሩ ይመስላሉ! ሙሉውን የአይ ብልሃት ለማስጀመር እባክዎ በቅንብሮች ውስጥ \`GEMINI_API_KEY\` ያክሉ። እስከዚያው ድረስ ጥሩ ስራውን ይቀጥሉ! ቢያንስ 3 ሊትር ውሃ መጠጣትዎን እና በቂ ፕሮቲን መመገብዎን ያረጋግጡ።`,
        ti: `ሰላም! ኣነ ናይ ኣይ ኣሰልጣኒኹም እየ። ሕጂ ናይ Gemini API ቁልፍ ኣብቲ ስርዓት ስለዘየለ፣ ኣብ ናይ ፈተና ሁነታ እየ ዘለኹ።
 
መለክዒታትኩም ብጣዕሚ ጽቡቕ ይመስል ኣሎ! ንሙሉእ ናይ ኣይ ብልሓት ንምጅማር በጃኹም \`GEMINI_API_KEY\` ኣብ ቅንብራት ግደፉ። ክሳብ ሽዑ ግን ጽቡቕ ስራሕ ቀጽሉ! እንተወሓደ 3 ሊትር ማይ ክትሰትዩን እኹል ፕሮቲን ክትምገቡን ኣረጋግጹ።`,
        ar: `مرحباً! أنا مدربك الشخصي الذكي. مفتاح تطبيق Gemini API مفقود حالياً في بيئة العمل، لذلك أعمل في وضع المحاكاة التجريبي المؤقت.
 
مؤشراتك تبدو ممتازة ونشطة! لتفعيل كامل الذكاء الاصطناعي، يرجى ملء وتكوين مفتاح \`GEMINI_API_KEY\` في لوحة الإعدادات السرية. في غضون ذلك، استمر في أدائك الرائع واحرص على شرب ما لا يقل عن 3 لترات من الماء وتناول كمية كافية من البروتينات والمغذيات اليومية.`,
        es: `¡Hola! Soy tu entrenador de IA. Actualmente, la clave API de Gemini no está configurada, por lo que estoy operando en el modo Sandbox de prueba. ¡Tus métricas se ven geniales! Para activar la inteligencia de IA completa, agrega una clave \`GEMINI_API_KEY\` válida. ¡Sigue con el gran trabajo! Asegúrate de beber al menos 3L de agua y consumir proteínas.`
      };

      return res.json({
        reply: sandboxReplies[userLang] || sandboxReplies.en,
        sandbox: true
      });
    }

    const ai = getAI();
    
    const formattedHistory = (history || []).map((chat: any) => ({
      role: chat.role === "user" ? "user" : "model",
      parts: [{ text: chat.text }],
    }));

    // Add current context about profile to the conversation history or system instruction
    const profileText = userProfile 
      ? `User Metric Stats: Goal is ${userProfile.goal}, Weight: ${userProfile.weight}kg, Height: ${userProfile.height}cm, Fitness Level: ${userProfile.level}. Current heart-rate: ${userProfile.recentHeartRate || 72}bpm.`
      : "No user metrics provided yet.";

    const systemInstruction = `You are "Apex", an elite professional gym coach, strength instructor, and Sports Nutritionist.
Your tone is highly motivating, precise, and scientifically grounded.
CRITICAL MANDATE: You MUST reply and answer strictly in ${targetLangName} language, utilizing appropriate script and phrasing of that language. If the user writes in a specific script, reply back in that script.
Answer the user's questions about workout routines, nutrition, form, posture, active health metrics, and equipment usage.
Current context: ${profileText}. ${scheduleText ? `IMPORTANT WORKOUT DAY CONTEXT: ${scheduleText}. If the user asks for a dynamic warm-up sequence, suggest a highly tailored dynamic stretching, mobility, and activation routine designed specifically for the joint flexions and target muscles involved in these specific exercises (${exercisesList || activeDaySchedule.focus || 'the daily muscle group focus'}) to expand muscle blood volume, elevate core tissue temperature, prime the central nervous system, and guarantee injury prevention.` : ""} Keep formatting clean and readability excellent with brief Markdown bullet points where applicable.`;

    // Start chat session with historical messages
    const chatSession = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
        temperature: 0.8,
      },
      history: formattedHistory
    });

    const response = await chatSession.sendMessage({ message });
    res.json({ reply: response.text });
  } catch (err: any) {
    console.error("AI Chat Error:", err);
    res.status(500).json({ error: err.message || "An error occurred with the AI Coach server." });
  }
});

// 2. API: Generate custom training and nutrition plan based on metrics & goals
app.post("/api/coach/generate-plan", async (req, res) => {
  try {
    const { goal, difficulty, weight, height, age, activityLevel, language } = req.body;
    const userLang = language || "en";

    const languageNames: Record<string, string> = {
      en: "English",
      am: "Amharic",
      ti: "Tigrigna",
      ar: "Arabic",
      es: "Spanish"
    };
    const targetLangName = languageNames[userLang] || "English";

    if (!process.env.GEMINI_API_KEY) {
      // Localized Fallbacks for Sandbox Mode
      const localizedSandboxes: Record<string, any> = {
        en: {
          trainingPlan: {
            title: `Elite ${goal} Progression (Sandbox Mode)`,
            description: `A standard customized roadmap designed for high physical adaptation, weight scaling, and progressive overload.`,
            durationWeeks: 4,
            weeklySchedule: [
              {
                day: "Monday",
                focus: "Upper Body Hypertrophy & Strength Push",
                exercises: [
                  { name: "Incline Dumbbell Press", sets: 4, reps: "8-10", notes: "Focus on slow negative phase (3 sec)" },
                  { name: "Overhead Military Press", sets: 3, reps: "8-12", notes: "Keep core locked tightly" },
                  { name: "Barbell Bench Press", sets: 4, reps: "6-8", notes: "75% of 1 Rep Max" },
                  { name: "Dumbbell Triceps Extensions", sets: 3, reps: "12-15", notes: "Maintain high elbow positioning" }
                ]
              },
              {
                day: "Wednesday",
                focus: "Lower Body Conditioning & Core Power",
                exercises: [
                  { name: "Barbell Back Squats", sets: 4, reps: "6-8", notes: "Descend past depth safely" },
                  { name: "Romanian Deadlifts", sets: 4, reps: "10-12", notes: "Feel the stretch in lower hamstrings" },
                  { name: "Leg Press (High Drop-sets)", sets: 3, reps: "12", notes: "Decrease weight by 20% on last drop-set" },
                  { name: "Hanging Leg Raises", sets: 3, reps: "15", notes: "Avoid swinging body weight" }
                ]
              },
              {
                day: "Friday",
                focus: "Posterior Chain Pulses & Rear Delts Pull",
                exercises: [
                  { name: "Deadlift (Conventional)", sets: 3, reps: "5", notes: "Maintain neutral spine" },
                  { name: "Weighted Pull-Ups", sets: 4, reps: "6-8", notes: "Add progression load if bodyweight is too light" },
                  { name: "Seated Cable Rows", sets: 3, reps: "10-12", notes: "Squeeze shoulder blades for 2 seconds" },
                  { name: "Face Pulls", sets: 4, reps: "15", notes: "Exclusively isolate rear deltoids" }
                ]
              }
            ]
          },
          mealPlan: {
            calories: goal.toLowerCase().includes("lose") ? 1800 : 2800,
            macros: { 
              protein: `${Math.round(weight * 2.2)}g`, 
              carbs: goal.toLowerCase().includes("lose") ? "140g" : "320g", 
              fats: "75g" 
            },
            meals: [
              { time: "08:00 AM - Breakfast", name: "Anabolic Egg White Scramble & Oats", ingredients: ["100g Rolled Oats", "4 Egg Whites", "1 Whole Egg", "Handful of Blueberries"], protein: "35g" },
              { time: "01:00 PM - Lunch", name: "Clean Fuel Chicken and Jasmine Rice", ingredients: ["200g Grilled Chicken Breast", "150g Jasmine Rice", "100g Asparagus/Broccoli"], protein: "50g" },
              { time: "05:00 PM - Pre-Workout", name: "Performance Boost Banana & Rice Cakes", ingredients: ["1 Large Banana", "3 Rice Cakes with Peanut Butter"], protein: "8g" },
              { time: "08:30 PM - Dinner", name: "Recovery Salmon & sweet potatoes", ingredients: ["200g Baked Salmon", "250g Sweet Potatoes", "Spinach salad with olive oil dressing"], protein: "45g" }
            ]
          },
          coachTips: [
            "Maintain a solid hydration schedule: 3.5 liters daily minimum.",
            "Consistently trace gym progress; document every barbell load increase.",
            "Aim for 7.5 to 8.5 hours of sleep for ultimate muscle recovery."
          ]
        },
        am: {
          trainingPlan: {
            title: `ምርጥ የ${goal} ዕቅድ (ሙከራ ሁነታ)`,
            description: `የሰውነትን ብቃት ለማሳደግ፣ ክብደትን ለመቆጣጠር እና ጡንቻን ለመገንባት በሳይንሳዊ መንገድ የተነደፈ ብጁ መርሃግብር።`,
            durationWeeks: 4,
            weeklySchedule: [
              {
                day: "ሰኞ",
                focus: "የላይኛው የሰውነት ክፍል ጥንካሬ",
                exercises: [
                  { name: "Incline Dumbbell Press (ዶምቤል በደረት)", sets: 4, reps: "8-10", notes: "በቀስታ ወደ ታች ዝቅ ያድርጉት" },
                  { name: "Overhead Military Press (ትከሻ)", sets: 3, reps: "8-12", notes: "ቀጥ ብለው ይቁሙ" },
                  { name: "Barbell Bench Press (ባርቤል በደረት)", sets: 4, reps: "6-8", notes: "የመቻልዎን 75% ክብደት ይጠቀሙ" },
                  { name: "Dumbbell Triceps Extensions", sets: 3, reps: "12-15", notes: "ክርኖችዎን ወደ ላይ አድርገው ያቆዩ" }
                ]
              },
              {
                day: "ረቡዕ",
                focus: "የታችኛው የሰውነት ክፍል እና ሆድ ማጠናከሪያ",
                exercises: [
                  { name: "Barbell Back Squats (ስኳት)", sets: 4, reps: "6-8", notes: "በቀስታ ወደ ታች ይቀመጡ" },
                  { name: "Romanian Deadlifts (ዳሌና ታችኛው እግር)", sets: 4, reps: "10-12", notes: "ጀርባዎን ሳያቆብጡ ይሰሩ" },
                  { name: "Leg Press (እግር መግፋት)", sets: 3, reps: "12", notes: "በመጨረሻው ላይ ክብደት ይቀንሱ" },
                  { name: "Hanging Leg Raises", sets: 3, reps: "15", notes: "ሰውነትዎን ሳያወዛውዙ ሆድ ላይ መስራት" }
                ]
              },
              {
                day: "አርብ",
                focus: "የጀርባና የትከሻ ጡንቻዎች",
                exercises: [
                  { name: "Deadlift (ዴድሊፍት)", sets: 3, reps: "5", notes: "ጀርባዎን ቀጥ አድርገው ይነሱ" },
                  { name: "Weighted Pull-Ups (ፑልአፕ)", sets: 4, reps: "6-8", notes: "አካልዎን ወደ ላይ ይጎትቱ" },
                  { name: "Seated Cable Rows (የጀርባ ገመድ)", sets: 3, reps: "10-12", notes: "ትከሻዎን ለ2 ሰከንድ ጨምቀው ይያዙ" },
                  { name: "Face Pulls", sets: 4, reps: "15", notes: "ለትከሻ የኋላ ጡንቻዎች ማግለል" }
                ]
              }
            ]
          },
          mealPlan: {
            calories: goal.toLowerCase().includes("lose") ? 1800 : 2800,
            macros: { 
              protein: `${Math.round(weight * 2.2)}g`, 
              carbs: goal.toLowerCase().includes("lose") ? "140g" : "320g", 
              fats: "75g" 
            },
            meals: [
              { time: "08:00 AM - ቁርስ", name: "የእንቁላል ነጭ ፍርፍር እና አጃ", ingredients: ["100ግ አጃ", "4 የእንቁላል ነጭ", "1 ሙሉ እንቁላል", "ብሉቤሪ ፍራፍሬ"], protein: "35ግ" },
              { time: "01:00 PM - ምሳ", name: "የዶሮ ደረት ስጋ በጥሩ ሩዝ", ingredients: ["200ግ የተጠበሰ ዶሮ", "150ግ ነጭ ሩዝ", "ብሮኮሊ / አስፓራገስ"], protein: "50ግ" },
              { time: "05:00 PM - ከስልጠና በፊት", name: "ሙዝ እና የሩዝ ኬኮች", ingredients: ["1 ትልቅ ሙዝ", "3 የሩዝ ኬኮች ከቅቤ ጋር"], protein: "8ግ" },
              { time: "08:30 PM - እራት", name: "የሳልሞን አሳ እና ስኳር ድንች", ingredients: ["200ግ የተጠበሰ ሳልሞን", "250ግ ጣፋጭ ድንች", "የስፒናች ሰላጣ በወይራ ዘይት"], protein: "45ግ" }
            ]
          },
          coachTips: [
            "በየቀኑ ቢያንስ 3.5 ሊትር ንጹህ ውሃ ይጠጡ።",
            "በየቀኑ ያነሱትን ክብደቶች በመመዝገብ እድገትዎን ይከታተሉ።",
            "ለጡንቻ ጥገና እና እድገት በቀን ከ7.5 እስከ 8.5 ሰአታት ይተኙ።"
          ]
        },
        ti: {
          trainingPlan: {
            title: `ምርጥ ናይ ${goal} መደብ (ፈተነ ሁነታ)`,
            description: `ሰብነት ተጻዋርነት ንምዕባይን፣ ክብደት ንምቁፅፃርን ጡንቻ ንምህናፅን ብሳይንሳዊ መንገዲ ዝተዳለወ ናይ ውልቂ ስልጠና መደብ።`,
            durationWeeks: 4,
            weeklySchedule: [
              {
                day: "ሰኑይ",
                focus: "ናይ ላዕለዋይ ሰብነት ሓይሊ",
                exercises: [
                  { name: "Incline Dumbbell Press (ዶምቤል ኣብ ደረት)", sets: 4, reps: "8-10", notes: "በቀስታ ሒዝኩም ውረዱ" },
                  { name: "Overhead Military Press (ትከሻ)", sets: 3, reps: "8-12", notes: "ቀጥ ኢልኩም ቁሙ" },
                  { name: "Barbell Bench Press (ባርቤል ደረት)", sets: 4, reps: "6-8", notes: "ናይ ሓይልኹም 75% ክብደት ተጠቐሙ" },
                  { name: "Dumbbell Triceps Extensions", sets: 3, reps: "12-15", notes: "ኩርናዕኩም ዓሊኹም ሓዙ" }
                ]
              },
              {
                day: "ረቡዕ",
                focus: "ናይ ታሕተዋይ ሰብነትን ከብድን ስልጠና",
                exercises: [
                  { name: "Barbell Back Squats (ስኳት)", sets: 4, reps: "6-8", notes: "በቀስታ ሒዝኩም ኮፍ በሉ" },
                  { name: "Romanian Deadlifts (ዳሌን ታሕተዋይ እግርን)", sets: 4, reps: "10-12", notes: "ሕቖኹም ከይኣኮብኩም ስርሑ" },
                  { name: "Leg Press (እግሪ ምድርፋእ)", sets: 3, reps: "12", notes: "ኣብ መወዳእታ ክብደት ቀንስሉ" },
                  { name: "Hanging Leg Raises", sets: 3, reps: "15", notes: "ሰብነትኩም ከይነቕነቕኩም ከብዲ ስርሑ" }
                ]
              },
              {
                day: "ዓርቢ",
                focus: "ናይ ድሕረ ባይታ ውፅኢት ስልጠና",
                exercises: [
                  { name: "Deadlift (ዴድሊፍት)", sets: 3, reps: "5", notes: "ሕቖኹም ቀጥ ኣቢልኩም ተለዓሉ" },
                  { name: "Weighted Pull-Ups (ፑልኣፕ)", sets: 4, reps: "6-8", notes: "ነብስኹም ንላዕሊ ስሓቡ" },
                  { name: "Seated Cable Rows (ገመድ ስሕበት)", sets: 3, reps: "10-12", notes: "ትከሻኹም ን2 ሰከንድ ጸቒጥኩም ሓዙ" },
                  { name: "Face Pulls", sets: 4, reps: "15", notes: "ንድሕሪት ትከሻ ፈልዩ ዘስርሕ" }
                ]
              }
            ]
          },
          mealPlan: {
            calories: goal.toLowerCase().includes("lose") ? 1800 : 2800,
            macros: { 
              protein: `${Math.round(weight * 2.2)}g`, 
              carbs: goal.toLowerCase().includes("lose") ? "140g" : "320g", 
              fats: "75g" 
            },
            meals: [
              { time: "08:00 AM - ቁርሲ", name: "ጻዕዳ እንቁላል ፍርፍርን ሹፋንን", ingredients: ["100ግ ሹፋን", "4 ጻዕዳ እንቁላል", "1 ሙሉእ እንቁላል", "ብሉቤሪ"], protein: "35ግ" },
              { time: "01:00 PM - ምሳ", name: "ደርሆ ደረት ስጋን ጻዕዳ ሩዝን", ingredients: ["200ግ ዝተጠብሰ ደርሆ", "150ግ ጻዕዳ ሩዝ", "ብሮኮሊ / ኣስፓራገስ"], protein: "50ግ" },
              { time: "05:00 PM - ቅድሚ ስልጠና", name: "ሙዝን ናይ ሩዝ ኬክን", ingredients: ["1 ዓቢ ሙዝ", "3 ናይ ሩዝ ኬክ ምስ ጠስሚ"], protein: "8ግ" },
              { time: "08:30 PM - ድራር", name: "ሳልሞን ዓሳን ስኳር ድንችን", ingredients: ["200ግ ዝተጠብሰ ሳልሞን", "250ግ ጣፋጭ ድንች", "ሰላጣ ሰናፒች ምስ ዘይቲ ዛይቱን"], protein: "45ግ" }
            ]
          },
          coachTips: [
            "ኣብ መዓልቲ እንተወሓደ 3.5 ሊትር ማይ ስተዩ።",
            "ኩሉ ግዜ ዘልዓልኩምዎ ክብደት እናመዝገብኩም ምዕባለኹም ተኸታተሉ።",
            "ንጭዋዳ ዕረፍትን ምዕባለን በቀን ካብ 7.5 ክሳብ 8.5 ሰዓታት ደቅሱ።"
          ]
        },
        ar: {
          trainingPlan: {
            title: `خطة تطوير الـ ${goal} النخبوية (وضع المحاكاة التجريبي)`,
            description: `خطة مدروسة مصممة لتحقيق الكفاءة البدنية العالية، زيادة التحمل والضخامة العضلية بطرق حديثة مخصصة لجسمك.`,
            durationWeeks: 4,
            weeklySchedule: [
              {
                day: "الإثنين",
                focus: "تضخيم وضغط الجزء العلوي من الجسم",
                exercises: [
                  { name: "ضغط دمبل مائل للصدر (Incline Dumbbell Press)", sets: 4, reps: "8-10", notes: "ركز على النزول البطيء للتحكم بالوزن (3 ثواني)" },
                  { name: "الضغط العسكري للأكتاف (Overhead Military Press)", sets: 3, reps: "8-12", notes: "حافظ على ثبات جذعك والتركيز الذهني" },
                  { name: "بنش برس بالبار المستوي (Barbell Bench Press)", sets: 4, reps: "6-8", notes: "اختر وزناً يعادل 75% من أقصى طاقة تكرار واحدة" },
                  { name: "ترايسبس دمبل خلفي (Triceps Extensions)", sets: 3, reps: "12-15", notes: "أبق مرفقيك للأعلى ومتقاربين" }
                ]
              },
              {
                day: "الأربعاء",
                focus: "تدريب الجزء السفلي وعضلات البطن الأساسية",
                exercises: [
                  { name: "سكوات بالبار الخلفي (Barbell Back Squats)", sets: 4, reps: "6-8", notes: "انزل بسلاسة في النصف السفلي من التمرين لحماية الركب" },
                  { name: "الرفعة المميتة الرومانية (Romanian Deadlifts)", sets: 4, reps: "10-12", notes: "اشعر بتمدد عضلات الفخذ الخلفية وبلا إجهاد للظهر" },
                  { name: "دفع الأرجل بالآلة (Leg Press)", sets: 3, reps: "12", notes: "قم بتنفيذ جولة تنازلية الوزن لإنهاك الألياف" },
                  { name: "رفع الأرجل معلقاً (Hanging Leg Raises)", sets: 3, reps: "15", notes: "تجنب تأرجح جسمك مستهدفاً عضلات البطن السفلية" }
                ]
              },
              {
                day: "الجمعة",
                focus: "السلسلة الخلفية وعضلات الظهر والساحب",
                exercises: [
                  { name: "الرفعة المميتة التقليدية (Conventional Deadlift)", sets: 3, reps: "5", notes: "حافظ على استقامة العمود الفقري وثبات الحوض" },
                  { name: "تمرين العقلة بوزن إضافي (Weighted Pull-Ups)", sets: 4, reps: "6-8", notes: "أضف وزناً إذا كان وزن جسمك خفيفاً" },
                  { name: "تجديف كابل جالس (Seated Cable Rows)", sets: 3, reps: "10-12", notes: "اعتصر لوحي الظهر عند النهاية لثانيتين كاملتين" },
                  { name: "سحب كابل للوجه (Face Pulls)", sets: 4, reps: "15", notes: "عزل تكتيكي ممتاز لعضلات الأكتاف الخلفية" }
                ]
              }
            ]
          },
          mealPlan: {
            calories: goal.toLowerCase().includes("lose") ? 1800 : 2800,
            macros: { 
              protein: `${Math.round(weight * 2.2)}g`, 
              carbs: goal.toLowerCase().includes("lose") ? "140g" : "320g", 
              fats: "75g" 
            },
            meals: [
              { time: "08:00 صباحاً - الفطور", name: "مخفوق بياض البيض الرياضي مع الشوفان", ingredients: ["100 جرام شوفان خام", "4 بياض بيض", "بيض كامل واحد", "توت بري أزرق"], protein: "35 غرام" },
              { time: "01:00 ظهراً - الغداء", name: "صدور الدجاج المشوية مع أرز الياسمين النقي", ingredients: ["200 جرام صدر دجاج مشوي", "150 جرام أرز ياسمين مطبوخ", "بروكلي وهليون مطهو على البخار"], protein: "50 غرام" },
              { time: "05:00 مساءً - قبل التمرين", name: "وجبة شحن الطاقة (الموز وكعك الأرز)", ingredients: ["موز غني بالبوتاسيوم واحدة كبير", "3 كعكات أرز مع زبدة الفول السوداني الطبيعي"], protein: "8 غرام" },
              { time: "08:30 مساءً - العشاء", name: "وجبة الاستشفاء (سلمون مخبوز وبطاطا حلوة)", ingredients: ["200 جرام سمك سلمون مشوي في الفرن", "250 جرام بطاطا حلوة مشوية", "سلطة سبانخ طازجة تتبيلة زيت زيتون بكر"], protein: "45 غرام" }
            ]
          },
          coachTips: [
            "حافظ على ترطيب مثالي للجسم: اشرب 3.5 لتر من الماء النقي كحد أدنى يومياً.",
            "وثق وسجل دوماً تقدم أوزانك في التمارين المختلفة لرؤية المخرجات بوضوح.",
            "احرص على النوم الهادئ الكافي لمدة 7.5 إلى 8.5 ساعات للحصول على أفضل استشفاء وبناء عضلي."
          ]
        },
        es: {
          trainingPlan: {
            title: `Progresión de ${goal} para Elite (Modo Sandbox)`,
            description: `Un plan científicamente dosificado para conseguir el máximo rendimiento muscular, optimizar el gasto calórico de forma segura y consistente.`,
            durationWeeks: 4,
            weeklySchedule: [
              {
                day: "Lunes",
                focus: "Hipertrofia del tren superior y empujes",
                exercises: [
                  { name: "Prensa inclinado con mancuernas", sets: 4, reps: "8-10", notes: "Concéntrate en la fase negativa lenta (3 seg)" },
                  { name: "Prensa militar vertical con barra", sets: 3, reps: "8-12", notes: "Mantén el abdomen contraído firmemente" },
                  { name: "Prensa de banca clásico con barra", sets: 4, reps: "6-8", notes: "75% de tu peso máximo de 1 repetición" },
                  { name: "Extensiones de tríceps tras nuca", sets: 3, reps: "12-15", notes: "Mantén una posición alta y firme de codos" }
                ]
              },
              {
                day: "Miércoles",
                focus: "Acondicionamiento de piernas y abdomen superior",
                exercises: [
                  { name: "Sentadillas clásicas con barra atrás", sets: 4, reps: "6-8", notes: "Desciende de forma segura rompiendo el paralelo" },
                  { name: "Peso muerto rumano", sets: 4, reps: "10-12", notes: "Siente el estiramiento profundo del femoral" },
                  { name: "Prensa de piernas (Drop-sets)", sets: 3, reps: "12", notes: "Reduce el peso un 20% en la última serie" },
                  { name: "Elevación de piernas suspendido", sets: 3, reps: "15", notes: "Evita el balanceo" }
                ]
              },
              {
                day: "Viernes",
                focus: "Espalda gruesa y jalones bilaterales",
                exercises: [
                  { name: "Peso muerto convencional", sets: 3, reps: "5", notes: "Mantén la espalda neutra y firme" },
                  { name: "Dominadas con peso", sets: 4, reps: "6-8", notes: "Agrega lastre si el peso de tu cuerpo es ligero" },
                  { name: "Remo sentado con polea", sets: 3, reps: "10-12", notes: "Exprime la espalda durante 2 segundos" },
                  { name: "Face pulls con soga", sets: 4, reps: "15", notes: "Aislamiento ideal del deltoides posterior" }
                ]
              }
            ]
          },
          mealPlan: {
            calories: goal.toLowerCase().includes("lose") ? 1800 : 2800,
            macros: { 
              protein: `${Math.round(weight * 2.2)}g`, 
              carbs: goal.toLowerCase().includes("lose") ? "140g" : "320g", 
              fats: "75g" 
            },
            meals: [
              { time: "08:00 AM - Desayuno", name: "Claras revueltas con avena de rendimiento", ingredients: ["100g de avena en hojuelas", "4 claras de huevo", "1 huevo entero", "Arándanos azules"], protein: "35g" },
              { time: "01:00 PM - Almuerzo", name: "Pechuga de pollo asada con arroz jazmín", ingredients: ["200g de pollo a la plancha", "150g de arroz integral", "Brócoli o espárragos al vapor"], protein: "50g" },
              { time: "05:00 PM - Pre-Entreno", name: "Carga de energía (Plátano y tortitas de arroz)", ingredients: ["1 plátano grande", "3 tortitas de arroz con crema de cacahuate"], protein: "8g" },
              { time: "08:30 PM - Cena", name: "Recuperación nocturna (Salmón asado con camote)", ingredients: ["200g de filete de salmón", "250g de camote dulce", "Ensalada de espinacas con aceite de oliva"], protein: "45g" }
            ]
          },
          coachTips: [
            "Mantén un consumo de agua impecable: mínimo 3.5 litros de agua al día.",
            "Lleva un registro detallado de las cargas diarias en el gimnasio.",
            "Duerme de 7.5 a 8.5 horas para asegurar la reconstrucción muscular óptima."
          ]
        }
      };

      const selectedPlan = localizedSandboxes[userLang] || localizedSandboxes.en;
      return res.json({
        ...selectedPlan,
        sandbox: true
      });
    }

    const ai = getAI();
    const prompt = `Generate a personalized high-performance training plan and optimal meal plan based on these user characteristics:
- Goal: ${goal}
- Experience Difficulty level: ${difficulty}
- Current Weight: ${weight} kg
- Height: ${height} cm
- Age: ${age} years old
- Activity Level: ${activityLevel}

CRITICAL MANDATE: You MUST generate all text fields (including plan title, description, exercise names, exercise coaching notes, tips, meal names, and ingredients list) strictly in the ${targetLangName} language, utilizing appropriate script (such as Ethiopic script for Amharic or Tigrigna, or Arabic script for Arabic) and clean phrasing. Keep numerical quantities like sets/reps in readable alphanumeric fields.

Please provide the content specifically mapped to their weight/goals for maximum science-backed performance metrics. Ensure it strictly respects the requested JSON format structure.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        systemInstruction: `You are Apex, a combined elite gym trainer and Olympic sports nutritionist. Generate custom plans strictly translated to the user's selected language (${targetLangName}) in strict, valid JSON format matching the schema rules.`,
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            trainingPlan: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                durationWeeks: { type: Type.INTEGER },
                weeklySchedule: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      day: { type: Type.STRING },
                      focus: { type: Type.STRING },
                      exercises: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            name: { type: Type.STRING },
                            sets: { type: Type.INTEGER },
                            reps: { type: Type.STRING },
                            notes: { type: Type.STRING },
                          }
                        }
                      }
                    }
                  }
                }
              },
              required: ["title", "description", "weeklySchedule"]
            },
            mealPlan: {
              type: Type.OBJECT,
              properties: {
                calories: { type: Type.INTEGER },
                macros: {
                  type: Type.OBJECT,
                  properties: {
                    protein: { type: Type.STRING },
                    carbs: { type: Type.STRING },
                    fats: { type: Type.STRING },
                  }
                },
                meals: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      time: { type: Type.STRING },
                      name: { type: Type.STRING },
                      ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
                      protein: { type: Type.STRING }
                    }
                  }
                }
              },
              required: ["calories", "macros", "meals"]
            },
            coachTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["trainingPlan", "mealPlan", "coachTips"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json({ ...parsedData, sandbox: false });
  } catch (err: any) {
    console.error("AI Coach Generator error:", err);
    res.status(500).json({ error: err.message || "An error occurred with the AI Planner generator." });
  }
});

// 3. API: Generate exercise demonstration video using Veo Lite
app.post("/api/video/generate", async (req, res) => {
  try {
    const { exerciseName } = req.body;
    if (!exerciseName) {
      return res.status(400).json({ error: "Exercise name is required." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        operationName: `mock-operations/veo-exercise/${encodeURIComponent(exerciseName)}`,
        sandbox: true
      });
    }

    const ai = getAI();
    // Prompting model with perfect sport coaching alignment directives
    const operation = await ai.models.generateVideos({
      model: "veo-3.1-lite-generate-preview",
      prompt: `Extreme high-quality cinematic slow-motion video of an elite fitness athlete demonstrating proper biomechanical form for ${exerciseName} in a high-tech athletic training facility. Clear side-view illustrating alignment, proper positioning, joint flexion, and flawless movement control. Blank, focused athletic gym background. No text overlays.`,
      config: {
        numberOfVideos: 1,
        resolution: "720p",
        aspectRatio: "16:9"
      }
    });

    res.json({
      operationName: operation.name,
      sandbox: false
    });
  } catch (err: any) {
    console.error("Veo Generate Video Error:", err);
    // Graceful fallback to sandbox with details
    res.json({
      operationName: `mock-operations/veo-exercise/${encodeURIComponent(req.body.exerciseName)}`,
      sandbox: true,
      error: err.message || "Paid model or billing authorization required."
    });
  }
});

app.post("/api/video/status", async (req, res) => {
  try {
    const { operationName } = req.body;
    if (!operationName) {
      return res.status(400).json({ error: "Operation name is required." });
    }

    if (operationName.startsWith("mock-operations/")) {
      return res.json({ done: true, sandbox: true });
    }

    const ai = getAI();
    const op = new GenerateVideosOperation();
    op.name = operationName;

    const updated = await ai.operations.getVideosOperation({ operation: op });
    res.json({ done: updated.done, sandbox: false });
  } catch (err: any) {
    console.error("Veo Poll Video Error:", err);
    res.json({ done: true, error: err.message, sandbox: true });
  }
});

app.post("/api/video/download", async (req, res) => {
  try {
    const { operationName } = req.body;
    if (!operationName) {
      return res.status(400).json({ error: "Operation name is required." });
    }

    if (operationName.startsWith("mock-operations/")) {
      // In sandbox mode, redirect to premium aesthetic stock video
      return res.redirect("https://assets.mixkit.co/videos/preview/mixkit-man-performing-dumbbell-exercise-in-gym-40540-large.mp4");
    }

    const ai = getAI();
    const op = new GenerateVideosOperation();
    op.name = operationName;

    const updated = await ai.operations.getVideosOperation({ operation: op });
    const uri = updated.response?.generatedVideos?.[0]?.video?.uri;
    
    if (!uri) {
      return res.status(404).json({ error: "Generated video not found or not ready." });
    }

    const key = process.env.GEMINI_API_KEY;
    const videoRes = await fetch(uri, {
      headers: { "x-goog-api-key": key || "" },
    });

    res.setHeader("Content-Type", "video/mp4");
    if (videoRes.body) {
      const reader = videoRes.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        res.write(value);
      }
    }
    res.end();
  } catch (err: any) {
    console.error("Veo Download Video Error:", err);
    res.redirect("https://assets.mixkit.co/videos/preview/mixkit-man-performing-dumbbell-exercise-in-gym-40540-large.mp4");
  }
});

// Setup Vite & Static Files Server Middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // Support SPA router fallback on client side
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express custom server bootstrapped at http://0.0.0.0:${PORT}`);
  });
}

startServer();
