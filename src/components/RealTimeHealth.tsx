import React, { useState, useEffect, useRef } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Heart, Flame, ShieldAlert, Activity, Play, Square, Settings, Award, Droplet, RotateCcw, Plus, Sparkles } from "lucide-react";
import { HealthSnapshot } from "../types";
import { Language } from "../translations";

const HYDRATION_TRANSLATIONS: Record<Language, {
  widgetTitle: string;
  targetLabel: string;
  targetCapped: string;
  cupLabel: string;
  bottleLabel: string;
  flaskLabel: string;
  resetBtn: string;
  congratsMsg: string;
  hydrationSub: string;
}> = {
  en: {
    widgetTitle: "Daily Hydration Station",
    targetLabel: "Daily Target",
    targetCapped: "Hydrated",
    cupLabel: "+250ml Cup",
    bottleLabel: "+500ml Bottle",
    flaskLabel: "+750ml Flask",
    resetBtn: "Reset",
    congratsMsg: "Optimal hydration goal achieved! Cells fully optimized for peak lift torque.",
    hydrationSub: "Keep muscle fiber tissues lubricated to prevent standard cramp lockups during mechanical routines."
  },
  am: {
    widgetTitle: "የዕለት ውሃ አቅርቦት",
    targetLabel: "የቀን ግብ",
    targetCapped: "የተሟላ",
    cupLabel: "+250ሚ.ሊ ብርጭቆ",
    bottleLabel: "+500ሚ.ሊ ጠርሙስ",
    flaskLabel: "+750ሚ.ሊ ታኒካ",
    resetBtn: "አጽዳ",
    congratsMsg: "የዕለት ውሃ መጠጣት ግብዎ ተሳክቷል! የጡንቻ ሴሎችዎ ሙሉ በሙሉ ተነቃቅተዋል።",
    hydrationSub: "በስፖርት እንቅስቃሴዎች ወቅት የጡንቻ መሳብን ለመከላከል ሰውነትዎን በውሃ ያርጥቡ።"
  },
  ti: {
    widgetTitle: "ናይ ማይ ምቁጽጻር ማእከል",
    targetLabel: "ናይ ሎሚ ሸቶ",
    targetCapped: "ዝተማልአ",
    cupLabel: "+250ሚ.ሊ ብርጭቆ",
    bottleLabel: "+500ሚ.ሊ ታኒካ",
    flaskLabel: "+750ሚ.ሊ ዓብዪ",
    resetBtn: "ባዶ ግበር",
    congratsMsg: "ናይ ሎሚ ማይ ምስታይ ሸቶኹም ተማሊኡ ኣሎ! ጭዋዳታትኩም ንስልጠና ድሉዋት እዮም።",
    hydrationSub: "ኣብ ስልጠና እዋን ጭዋዳታት ምእንቲ ከይሕለሉ ኩሉ ግዜ ማይ ብብዝሒ ስተዩ።"
  },
  ar: {
    widgetTitle: "محطة الترطيب المائي والارتواء",
    targetLabel: "السعيات والمستهدف اليومي",
    targetCapped: "مرتوي تماماً",
    cupLabel: "+٢٥٠ مل كوب",
    bottleLabel: "+٥٠٠ مل عبوة",
    flaskLabel: "+٧٥٠ مل قارورة",
    resetBtn: "إعادة تعيين",
    congratsMsg: "تم تحقيق مستهدف الترطيب اليومي للمقاطع العضلية بنجاح بنسبة ١٠0٪!",
    hydrationSub: "حافظ على تزييت الألياف العضلية لإنقاص احتمالية التشنجات المفاجئة أثناء المجهود البدني العالي."
  },
  es: {
    widgetTitle: "Estación de Hidratación",
    targetLabel: "Meta Diaria",
    targetCapped: "Hidratado",
    cupLabel: "+250ml Vaso",
    bottleLabel: "+500ml Botella",
    flaskLabel: "+750ml Termo",
    resetBtn: "Reiniciar",
    congratsMsg: "¡Meta óptima de hidratación alcanzada! Células completamente lubricadas para el rendimiento.",
    hydrationSub: "Mantén flexibles las fibras musculares para evitar contracciones espasmódicas y fatiga prematura."
  }
};

interface RealTimeHealthProps {
  onAddPoints: (pts: number) => void;
  onUnlockMilestone: (id: string) => void;
  language?: Language;
}

export default function RealTimeHealth({ onAddPoints, onUnlockMilestone, language = "en" }: RealTimeHealthProps) {
  const hTrans = HYDRATION_TRANSLATIONS[language] || HYDRATION_TRANSLATIONS.en;
  
  const [waterIntake, setWaterIntake] = useState<number>(1000);
  const [waterTarget, setWaterTarget] = useState<number>(2500);

  // Load and check hydration stats from localStorage
  useEffect(() => {
    try {
      const today = new Date().toDateString();
      const stored = localStorage.getItem("apex_hydration_log_v1");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.date === today) {
          setWaterIntake(parsed.intake || 0);
          setWaterTarget(parsed.target || 2500);
        } else {
          setWaterIntake(0);
          setWaterTarget(parsed.target || 2500);
          localStorage.setItem("apex_hydration_log_v1", JSON.stringify({ date: today, intake: 0, target: parsed.target || 2500 }));
        }
      } else {
        localStorage.setItem("apex_hydration_log_v1", JSON.stringify({ date: today, intake: 0, target: 2500 }));
        setWaterIntake(0);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleUpdateIntake = (amount: number) => {
    const today = new Date().toDateString();
    setWaterIntake(prev => {
      const newIntake = amount === -prev ? 0 : Math.max(0, prev + amount);
      try {
        localStorage.setItem("apex_hydration_log_v1", JSON.stringify({ date: today, intake: newIntake, target: waterTarget }));
      } catch (e) {
        console.error(e);
      }
      return newIntake;
    });
    
    if (amount > 0) {
      onAddPoints(1);
    }
  };

  const [active, setActive] = useState(false);
  const [workoutType, setWorkoutType] = useState<"Rest" | "Cardio" | "HIIT">("Rest");
  const [bpm, setBpm] = useState(72);
  const [totalCalories, setTotalCalories] = useState(240);
  const [activeMin, setActiveMin] = useState(12);

  // sound warning trigger
  const [audioWarningEnabled, setAudioWarningEnabled] = useState(false);

  // Time-series array for the Recharts graph
  const [healthHistory, setHealthHistory] = useState<{ time: string; bpm: number; kcal: number }[]>([
    { time: "15:40", bpm: 71, kcal: 232 },
    { time: "15:41", bpm: 72, kcal: 234 },
    { time: "15:42", bpm: 75, kcal: 236 },
    { time: "15:43", bpm: 73, kcal: 238 },
    { time: "15:44", bpm: 72, kcal: 240 }
  ]);

  // Keep ref for audio beep synthesis to satisfy web restrictions safely
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Ticking telemetry data
  useEffect(() => {
    let interval: any = null;

    if (active) {
      interval = setInterval(() => {
        // Calculate new pulse based on workout intensity
        let targetMin = 65;
        let targetMax = 85;
        let calMultiplier = 0.15; // kcal per second

        if (workoutType === "Cardio") {
          targetMin = 130;
          targetMax = 150;
          calMultiplier = 0.35;
        } else if (workoutType === "HIIT") {
          targetMin = 160;
          targetMax = 188;
          calMultiplier = 0.55;
        }

        // Add a bit of random organic variance
        const newBpm = Math.floor(Math.random() * (targetMax - targetMin + 1)) + targetMin;
        setBpm(newBpm);

        // Update calories & active minutes
        setTotalCalories(prev => Math.round((prev + calMultiplier) * 10) / 10);
        
        // Add random slight chance of adding an active minute
        if (Math.random() > 0.8) {
          setActiveMin(prev => prev + 1);
        }

        // Audio Beep generator if enabled and rate is high
        if (audioWarningEnabled && newBpm > 140) {
          triggerAudioBeep();
        }

        // Milestone achievements trigger for sustained heart rate
        if (newBpm >= 140) {
          onUnlockMilestone("m5"); // Unlock HyperPulse badge
          onAddPoints(2); // gradual steady drip for workout intensity
        }

        // Add to historical graphing
        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
        
        setHealthHistory(prev => {
          const updated = [...prev, { time: timeStr, bpm: newBpm, kcal: Math.round(totalCalories) }];
          // keep only last 15 ticks to avoid overflow clutter
          if (updated.length > 20) {
            updated.shift();
          }
          return updated;
        });

      }, 1500); // refresh every 1.5 seconds
    } else {
      // Steady decay to normal resting bpm if simulator inactive
      interval = setInterval(() => {
        if (bpm > 75) {
          setBpm(prev => prev - 2);
          const now = new Date();
          const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
          setHealthHistory(prev => {
            const updated = [...prev, { time: timeStr, bpm: bpm - 2, kcal: Math.round(totalCalories) }];
            if (updated.length > 20) updated.shift();
            return updated;
          });
        }
      }, 3000);
    }

    return () => clearInterval(interval);
  }, [active, workoutType, bpm, totalCalories, audioWarningEnabled]);

  const triggerAudioBeep = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime); // high frequency sound
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) {
      console.warn("Audio Context blocked or unsupported.", e);
    }
  };

  const startSession = (type: "Rest" | "Cardio" | "HIIT") => {
    setWorkoutType(type);
    setActive(true);
    // instant update response feedback
    if (type === "Cardio") setBpm(132);
    else if (type === "HIIT") setBpm(168);
    else setBpm(72);
  };

  const stopSession = () => {
    setActive(false);
    setWorkoutType("Rest");
  };

  return (
    <div id="real-time-sect" className="space-y-8">
      
      {/* Target stats dashboards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Heart Rate Widget */}
        <div className="bg-lime-400 text-black rounded-3xl p-6.5 shadow-xl flex flex-col justify-between h-44 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="font-black uppercase text-xs tracking-tighter">Live Heart Rate</span>
            <div className={`p-1.5 rounded-full ${bpm > 140 ? "bg-black/25 animate-pulse" : ""}`}>
              <Heart className="w-5 h-5 text-black" fill="#000000" />
            </div>
          </div>
          <div>
            <span className="text-7xl font-black italic tracking-tighter">{bpm}</span>
            <span className="text-lg font-bold uppercase ml-1">bpm</span>
          </div>
        </div>

        {/* Caloric Burn Tracker */}
        <div className="bg-zinc-900 border border-zinc-850 text-zinc-100 rounded-3xl p-6.5 shadow-xl flex flex-col justify-between h-44 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="font-black uppercase text-xs tracking-tighter text-zinc-500">Calorie Burn</span>
            <span className="text-[10px] bg-zinc-800 px-2.5 py-1 rounded font-black uppercase text-zinc-350 border border-zinc-750">Daily Goal: 3k</span>
          </div>
          <div>
            <span className="text-7xl font-black italic tracking-tighter text-zinc-100">{totalCalories.toFixed(0)}</span>
            <span className="text-lg font-bold uppercase ml-1 text-zinc-500">kcal</span>
          </div>
        </div>

        {/* Active minutes tracker */}
        <div className="bg-zinc-900 border border-zinc-850 text-zinc-100 rounded-3xl p-6.5 shadow-xl flex flex-col justify-between h-44 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="font-black uppercase text-xs tracking-tighter text-zinc-500">Active Duration</span>
            <span className="text-[10px] bg-zinc-800 px-2.5 py-1 rounded font-black uppercase text-zinc-250 border border-zinc-750">75m Target</span>
          </div>
          <div>
            <span className="text-7xl font-black italic tracking-tighter text-zinc-150 text-zinc-100">{activeMin}</span>
            <span className="text-lg font-bold uppercase ml-1 text-zinc-500">mins</span>
          </div>
        </div>

      </div>

      {/* Simulator controller and live visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Live Recharts Graph Indicator */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <div>
              <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest block">Performance Waveform</span>
              <h3 className="text-3xl font-black italic uppercase tracking-tighter text-zinc-400 mt-1 leading-none mb-2">BIOMETRIC TRACKER</h3>
            </div>
            {active && (
              <span className="inline-flex items-center gap-1.5 text-[10px] text-lime-400 font-mono font-black animate-pulse bg-lime-400/10 px-3 py-1 rounded-full border border-lime-400/20 uppercase tracking-widest">
                ● LIVE RADAR ACTIVE
              </span>
            )}
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={healthHistory} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBpm" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a3e635" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#a3e635" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#71717a', fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <YAxis domain={[50, 200]} tick={{ fontSize: 10, fill: '#71717a', fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px', color: '#f4f4f5' }} />
                <Area type="monotone" dataKey="bpm" stroke="#a3e635" strokeWidth={3} fillOpacity={1} fill="url(#colorBpm)" name="Heart Rate (BPM)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Physical Exercise preset toggles */}
        <div className="space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6.5 shadow-xl">
            <h3 className="font-black text-white text-base uppercase tracking-wider mb-2">Simulation Engine</h3>
            <p className="text-xs text-zinc-400 leading-normal mb-6">
              Simulate high performance heart ranges to unlock milestones. Sprints & intense power squats require high glycogen utilization.
            </p>

            <div className="space-y-3">
              <button 
                onClick={() => startSession("Cardio")}
                className={`w-full py-3.5 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition flex items-center justify-between cursor-pointer border ${
                  active && workoutType === "Cardio"
                    ? "bg-lime-400 text-black border-lime-400"
                    : "bg-zinc-950 text-zinc-300 border-zinc-800 hover:bg-zinc-800"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Play className={`w-3.5 h-3.5 mr-1 ${active && workoutType === 'Cardio' ? 'fill-black' : 'fill-lime-400 text-lime-400'}`} /> Cardio Burn Pace
                </span>
                <span className={`font-mono text-[9px] px-2 py-0.5 rounded-full font-black ${active && workoutType === 'Cardio' ? 'bg-black text-lime-400' : 'bg-zinc-900 text-zinc-400'}`}>130-150 BPM</span>
              </button>

              <button 
                onClick={() => startSession("HIIT")}
                className={`w-full py-3.5 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition flex items-center justify-between cursor-pointer border ${
                  active && workoutType === "HIIT"
                    ? "bg-lime-400 text-black border-lime-400"
                    : "bg-zinc-950 text-zinc-300 border-zinc-800 hover:bg-zinc-800"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 mr-1" /> Engaging HIIT Peak
                </span>
                <span className={`font-mono text-[9px] px-2 py-0.5 rounded-full font-black ${active && workoutType === 'HIIT' ? 'bg-black text-lime-400' : 'bg-zinc-900 text-zinc-400'}`}>160-185 BPM</span>
              </button>

              <button 
                onClick={() => startSession("Rest")}
                className={`w-full py-3.5 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition flex items-center justify-between cursor-pointer border ${
                  active && workoutType === "Rest"
                    ? "bg-lime-400 text-black border-lime-400"
                    : "bg-zinc-950 text-zinc-300 border-zinc-800 hover:bg-zinc-800"
                }`}
              >
                <span>Rest Base Recovery</span>
                <span className={`font-mono text-[9px] px-2 py-0.5 rounded-full font-black ${active && workoutType === 'Rest' ? 'bg-black text-lime-400' : 'bg-zinc-900 text-zinc-400'}`}>65-85 BPM</span>
              </button>

              {active && (
                <button 
                  onClick={stopSession}
                  className="w-full py-4 px-4 rounded-xl text-xs font-black uppercase tracking-widest transition bg-zinc-100 hover:bg-zinc-200 text-black cursor-pointer flex items-center justify-center gap-2 mt-2"
                >
                  <Square className="w-3 h-3 fill-black text-black" /> Terminate Stream
                </button>
              )}
            </div>
          </div>

          {/* Daily Hydration Station Track Widget */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-white text-sm font-black uppercase tracking-wider flex items-center gap-2">
                <Droplet className="w-5 h-5 text-cyan-400 fill-cyan-400 shrink-0" />
                {hTrans.widgetTitle}
              </h3>
              <button
                type="button"
                onClick={() => handleUpdateIntake(-waterIntake)}
                className="text-[9px] uppercase font-black text-zinc-500 hover:text-red-400 transition cursor-pointer flex items-center gap-1"
                title="Reset Hydration Logs"
              >
                <RotateCcw className="w-3 h-3" />
                {hTrans.resetBtn}
              </button>
            </div>

            {/* Progression visual display */}
            <div className="grid grid-cols-12 gap-4 items-center">
              {/* Fluid Glass Representation - span 4 */}
              <div className="col-span-4 flex justify-center">
                <div className="relative w-14 h-28 bg-zinc-950 border-2 border-zinc-800 rounded-b-2xl rounded-t-md p-1 overflow-hidden shadow-inner flex flex-col justify-end">
                  {/* Active Liquid level background */}
                  <div 
                    className="w-full bg-gradient-to-t from-cyan-600 via-cyan-500 to-cyan-400 rounded-b-xl transition-all duration-500 ease-out relative"
                    style={{ height: `${Math.min(100, (waterIntake / waterTarget) * 100)}%` }}
                  >
                    {/* Soft wave animation effect overlay */}
                    <div className="absolute -top-1 left-0 right-0 h-1.5 bg-cyan-300 opacity-60 animate-pulse rounded-t-full" />
                  </div>
                  
                  {/* Target percentage float label overlay */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="text-[10px] font-black font-mono text-zinc-350 bg-zinc-950/80 px-1 py-0.5 rounded border border-zinc-850">
                      {Math.round(Math.min(100, (waterIntake / waterTarget) * 100))}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Target details and quick-trigger buttons - span 8 */}
              <div className="col-span-8 space-y-2.5">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] uppercase font-black text-zinc-500 tracking-wider p-0">{hTrans.targetLabel}</span>
                  <span className="text-zinc-100 font-mono text-xs font-bold">{waterIntake} / <span className="text-cyan-450 text-cyan-400 font-extrabold">{waterTarget} ml</span></span>
                </div>

                {/* Dynamic target volume slider to modify the goal */}
                <div className="space-y-1">
                  <input
                    type="range"
                    min="1000"
                    max="5000"
                    step="250"
                    value={waterTarget}
                    onChange={(e) => {
                      const newGoal = parseInt(e.target.value, 10);
                      setWaterTarget(newGoal);
                      try {
                        const today = new Date().toDateString();
                        localStorage.setItem("apex_hydration_log_v1", JSON.stringify({ date: today, intake: waterIntake, target: newGoal }));
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    className="w-full accent-cyan-450 accent-cyan-400 h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <p className="text-[9px] text-zinc-400 leading-relaxed font-sans">
                  {hTrans.hydrationSub}
                </p>
              </div>
            </div>

            {/* Buttons row */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handleUpdateIntake(250)}
                type="button"
                className="py-2.5 px-1 bg-zinc-950 hover:bg-cyan-500/10 border border-zinc-850 hover:border-cyan-500/50 hover:text-cyan-400 text-zinc-300 text-[9px] font-black uppercase tracking-wider rounded-xl transition cursor-pointer text-center"
              >
                {hTrans.cupLabel}
              </button>
              <button
                onClick={() => handleUpdateIntake(500)}
                type="button"
                className="py-2.5 px-1 bg-zinc-950 hover:bg-cyan-500/10 border border-zinc-850 hover:border-cyan-500/50 hover:text-cyan-400 text-zinc-300 text-[9px] font-black uppercase tracking-wider rounded-xl transition cursor-pointer text-center"
              >
                {hTrans.bottleLabel}
              </button>
              <button
                onClick={() => handleUpdateIntake(750)}
                type="button"
                className="py-2.5 px-1 bg-zinc-950 hover:bg-cyan-500/10 border border-zinc-850 hover:border-cyan-500/50 hover:text-cyan-400 text-zinc-300 text-[9px] font-black uppercase tracking-wider rounded-xl transition cursor-pointer text-center"
              >
                {hTrans.flaskLabel}
              </button>
            </div>

            {/* High achievement text flag */}
            {waterIntake >= waterTarget && (
              <div id="water-capped-msg" className="bg-cyan-950/20 border border-cyan-500/20 text-cyan-450 text-cyan-400 text-[10px] uppercase font-black tracking-wider p-3 rounded-2xl text-center leading-normal animate-fadeIn flex items-center justify-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 animate-pulse" />
                {hTrans.congratsMsg}
              </div>
            )}
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 flex items-start gap-4">
            <Settings className="w-5 h-5 text-lime-400 flex-shrink-0 mt-0.5 animate-spin" />
            <div className="space-y-2">
              <h4 className="text-xs font-black uppercase text-zinc-100 tracking-wider">Pulse Safety Alert</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Generates a synthesizer diagnostic warning sound past threshold 140+ BPM.
              </p>
              <label className="inline-flex items-center gap-2.5 mt-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={audioWarningEnabled} 
                  onChange={(e) => setAudioWarningEnabled(e.target.checked)}
                  className="rounded text-lime-400 focus:ring-lime-400/40 w-4 h-4 bg-zinc-950 border-zinc-800 shrink-0"
                />
                <span className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">Enable Sound Alerts</span>
              </label>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
