import React, { useState, useEffect } from "react";
import { Milestone, SocialFeedPost, UserProfile } from "../types";
import { INITIAL_SOCIAL_FEED, INITIAL_LEADERBOARD } from "../data";
import { Trophy, MessageCircle, Heart, Share2, Award, Send, Users, Sparkles, Check, Activity, Flame } from "lucide-react";
import { Language } from "../translations";

interface SocialLeaderboardProps {
  profile: UserProfile;
  milestones: Milestone[];
  language?: Language;
  onAddPoints?: (pts: number) => void;
}

export interface WeeklyChallenge {
  id: string;
  type: "steps" | "lifting" | "hydration";
  title: string;
  description: string;
  joined: boolean;
  userProgress: number;
  groupProgress: number;
  target: number;
  unit: string;
  xpReward: number;
}

const CHALLENGE_TRANSLATIONS: Record<Language, {
  weeklyTitle: string;
  weeklySub: string;
  joinBtn: string;
  joinedStatus: string;
  personalContribution: string;
  groupTarget: string;
  logSteps: string;
  logSession: string;
  logHydration: string;
  challengeSuccess: string;
  activeChallenges: string;
  stepsLabel: string;
  stepsDesc: string;
  liftingLabel: string;
  liftingDesc: string;
  hydrationLabel: string;
  hydrationDesc: string;
}> = {
  en: {
    weeklyTitle: "WEEKLY GROUP CHALLENGES",
    weeklySub: "Unite with the community to crush massive weekly milestones and claim bonus XP.",
    joinBtn: "Join Team",
    joinedStatus: "Active & Opted-In",
    personalContribution: "Personal Share",
    groupTarget: "Group Target",
    logSteps: "Log +2,500 Steps",
    logSession: "Log Heavy Session",
    logHydration: "Log +1,000ml",
    challengeSuccess: "Task complete! Group goal accomplished.",
    activeChallenges: "Active Group Objectives",
    stepsLabel: "Community STEP Storm",
    stepsDesc: "Walk or run to rack up collective planetary steps.",
    liftingLabel: "Iron Protocol",
    liftingDesc: "Maintain structural weightlifting consistency as a squad.",
    hydrationLabel: "Hydro Strike Force",
    hydrationDesc: "Log maximum fluid intake to sustain fiber elasticity."
  },
  am: {
    weeklyTitle: "የሳምንት የቡድን ግብ",
    weeklySub: "ጉርሻ ነጥቦችን ለማግኘት ከማህበረሰቡ ጋር በመተባበር ታላላቅ ሳምንታዊ ግቦችን ይሰብሩ።",
    joinBtn: "ቡድንን ተቀላቀል",
    joinedStatus: "በመከታተል ላይ",
    personalContribution: "የእርስዎ ድርሻ",
    groupTarget: "የቡድን ግብ",
    logSteps: "+2,500 እርምጃ ይቅረጹ",
    logSession: "የክብደት ልምምድ መዝግብ",
    logHydration: "+1,000ሚ.ሊ መዝግብ",
    challengeSuccess: "የቡድኑ ግብ በስኬት ተጠናቋል!",
    activeChallenges: "ንቁ የቡድን እንቅስቃሴዎች",
    stepsLabel: "የማህበረሰብ የጋራ እርምጃ",
    stepsDesc: "የጋራ እርምጃዎችን ብዛት ለማሳደግ ይራመዱ ወይም ይሩጡ።",
    liftingLabel: "የብረት ጀግኖች",
    liftingDesc: "ሙሉ ቡድኑ በጋرا ጥንካሬንና ወጥነትን ይጠብቃል።",
    hydrationLabel: "የውሃ ደጋፊዎች",
    hydrationDesc: "ለጡንቻ ጥንካሬ ከፍተኛውን የውሃ መጠን ይመዝግቡ።"
  },
  ti: {
    weeklyTitle: "ናይ ሰሙን ናይ ጉጅለ ሸቶ",
    weeklySub: "ተወሳኺ ነጥብታት ንምርካብ ምስ ማሕበረሰብኩም ብምዃን ዓበይቲ ሸቶታት ስበሩ።",
    joinBtn: "ጉጅለ ተጸንበር",
    joinedStatus: "ተሳቲፍኩም ኣለኹም",
    personalContribution: "ናትኩም እጃም",
    groupTarget: "ናይ ጉጅለ ሸቶ",
    logSteps: "+2,500 ስጉምቲ መዝግብ",
    logSession: "ናይ ክብደት ስልጠና መዝግብ",
    logHydration: "+1,000ሚ.ሊ መዝግብ",
    challengeSuccess: "ናይ ጉጅለ ሸቶ ብዓወት ተፈጺሙ ኣሎ!",
    activeChallenges: "ንቁሕ ናይ ጉጅለ ስراሓت",
    stepsLabel: "ናይ ማሕበረሰብ ሓባራዊ ስጉምቲ",
    stepsDesc: "ሓባራዊ ስጉምትታት ንምውሳኽ ብእግሪ ተጓዓዙ ወይ ብጉያ ተወዳደሩ።",
    liftingLabel: "መረን ሓጺን",
    liftingDesc: "ምስ መሓዙትኩም ብምዃን ናይ ክብደት ምልዓል ወጥነት ሓልዉ።",
    hydrationLabel: "ሓይሊ ማይ",
    hydrationDesc: "ጭዋዳታትኩም ክልምልሙ ዝለዓለ መጠን ማይ መዝግቡ።"
  },
  ar: {
    weeklyTitle: "التحديات المجتمعية الأسبوعية",
    weeklySub: "اتحد مع مجتمع كمال الأجسام لتحطيم الأهداف الضخمة واحصل على نقاط فخرية مضافة.",
    joinBtn: "انضمام للفريق",
    joinedStatus: "منضم ونشط حالياً",
    personalContribution: "مساهمتك الفردية",
    groupTarget: "المستهدف الجماعي المشترك",
    logSteps: "تسجيل +٢٥٠٠ خطوة",
    logSession: "تسجيل جولة أوزان",
    logHydration: "تسجيل +١٠٠٠ مل",
    challengeSuccess: "تم اكتمال التحدي بنجاح! أحسنت يا بطل.",
    activeChallenges: "الأهداف الجماعية النشطة",
    stepsLabel: "عاصفة الخطوات الجماعية",
    stepsDesc: "امشِ أو اجرِ لرفع المجموع الكلي للخطوات مع زملائك.",
    liftingLabel: "بروتوكول الحديد المتكامل",
    liftingDesc: "حافظ على وتيرة رفع الأثقال بشكل مستقر ككتلة واحدة.",
    hydrationLabel: "قوة الارتواء المائي",
    hydrationDesc: "قم بتسجيل أقصى كمية مياه لمرونة الأنسجة العضلية للجروب."
  },
  es: {
    weeklyTitle: "CHALLENGES GRUPALES",
    weeklySub: "Únete a la comunidad de Apex Fitness para superar grandes metas semanales y ganar XP de bonus.",
    joinBtn: "Unirse al Grupo",
    joinedStatus: "Unido y Auto-rastreando",
    personalContribution: "Aporte Personal",
    groupTarget: "Meta de Grupo",
    logSteps: "Loguear +2.500 Pasos",
    logSession: "Loguear Entrenamiento",
    logHydration: "Loguear +1.000ml",
    challengeSuccess: "¡Reto grupal completado con éxito!",
    activeChallenges: "Objetivos de Grupo Activos",
    stepsLabel: "Tormenta de Pasos",
    stepsDesc: "Camina o corre para acumular pasos planetarios colectivos.",
    liftingLabel: "Protocolo del Acero",
    liftingDesc: "Mantengan la constancia de levantamiento de pesas en escuadrón.",
    hydrationLabel: "Fuerza Hidratante",
    hydrationDesc: "Registren la máxima ingesta de fluidos para lubricar los músculos de todos."
  }
};

export default function SocialLeaderboard({ profile, milestones, language = "en", onAddPoints }: SocialLeaderboardProps) {
  const [feed, setFeed] = useState<SocialFeedPost[]>(INITIAL_SOCIAL_FEED);
  const [leaderboard, setLeaderboard] = useState(INITIAL_LEADERBOARD);

  // New post builder
  const [desc, setDesc] = useState("");
  const [selectedBadge, setSelectedBadge] = useState("");

  // Comment draft keys
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  const [challenges, setChallenges] = useState<WeeklyChallenge[]>(() => {
    try {
      const stored = localStorage.getItem("apex_weekly_challenges_v1");
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
    return [
      {
        id: "challenge-steps",
        type: "steps",
        title: "Community STEP Storm",
        description: "Walk or run to rack up collective planetary steps.",
        joined: false,
        userProgress: 4500,
        groupProgress: 76400,
        target: 100000,
        unit: "steps",
        xpReward: 35
      },
      {
        id: "challenge-lifting",
        type: "lifting",
        title: "Iron Protocol",
        description: "Maintain structural weightlifting consistency as a squad.",
        joined: false,
        userProgress: 2,
        groupProgress: 38,
        target: 50,
        unit: "sessions",
        xpReward: 50
      },
      {
        id: "challenge-hydration",
        type: "hydration",
        title: "Hydro Strike Force",
        description: "Log maximum fluid intake to sustain fiber elasticity.",
        joined: false,
        userProgress: 1200,
        groupProgress: 11200,
        target: 15000,
        unit: "ml",
        xpReward: 25
      }
    ];
  });

  const handleJoinChallenge = (id: string) => {
    const updated = challenges.map(c => {
      if (c.id === id) {
        return { ...c, joined: !c.joined };
      }
      return c;
    });
    setChallenges(updated);
    try {
      localStorage.setItem("apex_weekly_challenges_v1", JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleContributeChallenge = (id: string, amount: number) => {
    const updated = challenges.map(c => {
      if (c.id === id) {
        const newGroup = Math.min(c.target, c.groupProgress + amount);
        const newUser = c.userProgress + amount;
        return {
          ...c,
          groupProgress: newGroup,
          userProgress: newUser
        };
      }
      return c;
    });
    setChallenges(updated);
    try {
      localStorage.setItem("apex_weekly_challenges_v1", JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
    if (onAddPoints) {
      onAddPoints(20); // Award 20 XP points per auto-tracked contribution!
    }
  };

  const chTrans = CHALLENGE_TRANSLATIONS[language] || CHALLENGE_TRANSLATIONS.en;

  const getLocalizedChallengeDetails = (type: "steps" | "lifting" | "hydration", lang: Language) => {
    const trans = CHALLENGE_TRANSLATIONS[lang] || CHALLENGE_TRANSLATIONS.en;
    if (type === "steps") {
      return { title: trans.stepsLabel, desc: trans.stepsDesc };
    } else if (type === "lifting") {
      return { title: trans.liftingLabel, desc: trans.liftingDesc };
    } else {
      return { title: trans.hydrationLabel, desc: trans.hydrationDesc };
    }
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc.trim()) return;

    const newPost: SocialFeedPost = {
      id: "post-" + Date.now(),
      userName: profile.name || "Active Lifter",
      userBadge: `🔥 Level ${profile.level} ${profile.difficulty}`,
      avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120", // default template avatar
      content: desc,
      achievementBadge: selectedBadge || undefined,
      likes: 0,
      likedByUser: false,
      timeAgo: "Just now",
      comments: []
    };

    setFeed(prev => [newPost, ...prev]);
    setDesc("");
    setSelectedBadge("");
  };

  const handleLike = (id: string) => {
    setFeed(prev =>
      prev.map(post => {
        if (post.id === id) {
          const liked = !post.likedByUser;
          return {
            ...post,
            likedByUser: liked,
            likes: liked ? post.likes + 1 : post.likes - 1
          };
        }
        return post;
      })
    );
  };

  const handleSendComment = (postId: string) => {
    const text = commentDrafts[postId];
    if (!text || !text.trim()) return;

    setFeed(prev =>
      prev.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [...post.comments, { user: profile.name, text: text.trim() }]
          };
        }
        return post;
      })
    );

    setCommentDrafts(prev => ({ ...prev, [postId]: "" }));
  };

  const achievedBadges = milestones
    .filter(m => m.status === "achieved")
    .map(m => m.rewardBadge);

  return (
    <div id="social-leaderboard-sect" className="space-y-8">
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Community Leaderboard standing */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6.5 shadow-xl">
            <h3 className="font-black text-white border-b border-zinc-800 pb-4 uppercase tracking-wider text-xs flex items-center gap-2">
              <Trophy className="w-4 h-4 text-lime-400" /> Apex Standings
            </h3>

            <div className="mt-5 space-y-4">
              
              {/* Inject user's live profile position dynamically */}
              <div className="bg-lime-400 text-black rounded-2xl p-4.5 flex justify-between items-center shadow-lg border border-lime-300">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-black text-lime-400 font-extrabold font-mono text-xs flex items-center justify-center">
                    #3
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-tight">{profile.name} (You)</p>
                    <p className="text-[10px] font-bold text-black/70 uppercase">Lvl {profile.level} {profile.difficulty}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono text-xs font-black">{profile.points} PTS</span>
                </div>
              </div>

              {leaderboard.map((user, idx) => (
                <div key={idx} className="flex justify-between items-center p-3.5 rounded-2xl bg-zinc-950 border border-zinc-850 hover:bg-zinc-800 transition duration-150">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded bg-zinc-900 text-lime-450 text-lime-400 font-black text-xs flex items-center justify-center font-mono border border-zinc-800">
                      RANK {idx === 0 ? "1" : idx === 1 ? "2" : String(idx + 1)}
                    </div>
                    <img 
                      src={user.avatarUrl} 
                      alt="" 
                      className="w-8 h-8 rounded-full object-cover border border-zinc-750"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="text-xs font-black text-zinc-100 uppercase tracking-tight">{user.name}</p>
                      <p className="text-[10px] text-zinc-400 font-bold uppercase">Lvl {user.level} · {user.badge}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-xs font-black text-zinc-200">{user.points} PTS</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Group Challenges Card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6.5 shadow-xl space-y-4">
            <div>
              <h3 className="font-black text-white uppercase tracking-wider text-xs flex items-center gap-2">
                <Users className="w-4 h-4 text-lime-400" /> {chTrans.weeklyTitle}
              </h3>
              <p className="text-[10px] text-zinc-500 mt-1 leading-relaxed">{chTrans.weeklySub}</p>
            </div>

            <div className="space-y-4 pt-1">
              {challenges.map((c) => {
                const isGroupCompleted = c.groupProgress >= c.target;
                const loc = getLocalizedChallengeDetails(c.type, language);
                const progressPct = Math.round((c.groupProgress / c.target) * 100);

                return (
                  <div key={c.id} className="p-4 bg-zinc-950 border border-zinc-850 rounded-2xl space-y-3 hover:border-zinc-800 transition">
                    
                    {/* Header info */}
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h4 className="text-xs font-black uppercase text-zinc-100 tracking-tight">{loc.title}</h4>
                        <p className="text-[9px] text-zinc-500 mt-0.5 leading-normal">{loc.desc}</p>
                      </div>
                      <span className="bg-lime-400/10 border border-lime-400/20 text-lime-400 text-[8.5px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full font-mono shrink-0">
                        +{c.xpReward} XP
                      </span>
                    </div>

                    {/* Join / Status line */}
                    <div className="flex justify-between items-center gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() => handleJoinChallenge(c.id)}
                        className={`text-[9px] uppercase font-black tracking-widest px-3 py-1.5 rounded-xl transition cursor-pointer ${
                          c.joined
                            ? "bg-lime-400 text-black shadow shadow-lime-400/10 hover:bg-lime-500"
                            : "bg-zinc-900 border border-zinc-800 hover:border-lime-400/40 text-zinc-400 hover:text-white"
                        }`}
                      >
                        {c.joined ? (
                          <span className="flex items-center gap-1">
                            <Check className="w-3 h-3 stroke-[2.5]" />
                            {chTrans.joinedStatus}
                          </span>
                        ) : (
                          chTrans.joinBtn
                        )}
                      </button>

                      <div className="text-right">
                        <span className="text-[9.5px] text-zinc-400 font-mono">
                          {chTrans.groupTarget}: <strong className="text-zinc-200">{c.groupProgress}</strong> / <span className="text-zinc-500">{c.target} {c.unit}</span>
                        </span>
                      </div>
                    </div>

                    {/* Progress tracking bar */}
                    <div className="space-y-1">
                      <div className="h-2 bg-zinc-900 rounded-full overflow-hidden border border-zinc-850/30 flex items-center">
                        <div 
                          className="h-full transition-all duration-500 bg-lime-400"
                          style={{ width: `${Math.min(100, progressPct)}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[8.5px] font-mono text-zinc-500">
                        <span>{progressPct}% Done</span>
                        {c.joined && (
                          <span className="text-[9px] text-lime-450 text-lime-400 font-bold uppercase">
                            {chTrans.personalContribution}: <strong className="font-mono">{c.userProgress}</strong>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action auto-tracker stimulators */}
                    {c.joined && !isGroupCompleted && (
                      <div className="pt-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            let amount = 0;
                            if (c.type === "steps") amount = 2500;
                            else if (c.type === "lifting") amount = 1;
                            else if (c.type === "hydration") amount = 1000;
                            handleContributeChallenge(c.id, amount);
                          }}
                          className="py-1.5 px-3 bg-zinc-900 hover:bg-lime-400/10 border border-zinc-800 hover:border-lime-400/30 text-lime-400 text-[8.5px] font-black uppercase tracking-widest rounded-xl transition cursor-pointer flex items-center justify-center gap-1"
                        >
                          <Activity className="w-3 h-3" />
                          {c.type === "steps"
                            ? chTrans.logSteps
                            : c.type === "lifting"
                            ? chTrans.logSession
                            : chTrans.logHydration}
                        </button>
                      </div>
                    )}

                    {/* Complete Banner */}
                    {isGroupCompleted && (
                      <div className="bg-lime-950/20 border border-lime-400/20 text-lime-400 text-[8.5px] uppercase font-black tracking-wider p-2.5 rounded-xl text-center leading-relaxed">
                        🎉 {chTrans.challengeSuccess}
                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Social communication feed */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Post publishing card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="font-black text-sm text-white uppercase tracking-wider">Broadcast Milestones</h3>
            
            <form onSubmit={handleCreatePost} className="space-y-4">
              <textarea
                placeholder="Declare reps successfully loaded, record weights achieved, or invite local lifters for compound training cycles..."
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 focus:border-lime-400/50 rounded-2xl p-4.5 text-xs text-zinc-200 h-22 resize-none transition outline-none"
              />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] uppercase font-black text-zinc-500 tracking-wider">Attach Badge:</span>
                  <select
                    value={selectedBadge}
                    onChange={(e) => setSelectedBadge(e.target.value)}
                    className="bg-zinc-950 text-zinc-300 text-xs px-3 py-1.5 rounded-xl border border-zinc-800 font-bold focus:outline-none focus:border-lime-400/40"
                  >
                    <option value="">No Badge Attachment</option>
                    {achievedBadges.map((badge, idx) => (
                      <option key={idx} value={badge}>{badge}</option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="bg-lime-400 hover:bg-lime-500 text-black font-black text-xs py-2.5 px-5 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition shadow-md uppercase tracking-widest"
                >
                  <Share2 className="w-4 h-4 text-black" /> Share Post
                </button>
              </div>
            </form>
          </div>

          {/* Social feed list */}
          <div className="space-y-5">
            {feed.map((post) => (
              <div key={post.id} className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6.5 shadow-xl space-y-4 animate-fadeIn">
                
                {/* Header info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img 
                      src={post.avatarUrl} 
                      alt="" 
                      className="w-9 h-9 rounded-full object-cover border border-zinc-700"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-sm font-black text-zinc-100 uppercase tracking-tight">{post.userName}</h4>
                      <p className="text-[10px] text-zinc-400 font-bold uppercase">{post.userBadge} · {post.timeAgo}</p>
                    </div>
                  </div>

                  {post.achievementBadge && (
                    <span className="bg-lime-400/10 border border-lime-400/20 text-lime-400 text-[9px] font-black font-mono px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-lime-400" /> {post.achievementBadge}
                    </span>
                  )}
                </div>

                {/* Content body */}
                <p className="text-xs text-zinc-300 leading-relaxed font-bold tracking-normal">{post.content}</p>

                {/* Action panel */}
                <div className="flex items-center gap-6 border-t border-b border-zinc-850 py-3.5 text-xs font-black uppercase tracking-wider">
                  <button 
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-1.5 transition cursor-pointer ${
                      post.likedByUser ? "text-lime-400 font-black" : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${post.likedByUser ? "fill-lime-400 text-lime-400" : ""}`} />
                    <span>{post.likes} Likes</span>
                  </button>

                  <span className="flex items-center gap-1.5 text-zinc-500 select-none">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments?.length || 0} Comments</span>
                  </span>
                </div>

                {/* Comment lists nested */}
                {post.comments?.length > 0 && (
                  <div className="space-y-3.5 bg-zinc-950 p-4 rounded-2xl border border-zinc-850">
                    {post.comments.map((c, idx) => (
                      <div key={idx} className="text-xs leading-normal">
                        <span className="font-black text-lime-400 uppercase tracking-tight block">{c.user || "Apex Member"}</span>
                        <span className="text-zinc-400 block mt-1 font-bold">{c.text}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Send inline comment */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Contribute training feedback..."
                    value={commentDrafts[post.id] || ""}
                    onChange={(e) => setCommentDrafts({ ...commentDrafts, [post.id]: e.target.value })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSendComment(post.id);
                    }}
                    className="flex-1 bg-zinc-950 border border-zinc-850 focus:border-lime-400/40 rounded-xl px-4 py-2.5 text-xs text-zinc-200 outline-none transition"
                  />
                  <button
                    onClick={() => handleSendComment(post.id)}
                    className="p-3 bg-zinc-800 hover:bg-zinc-700 text-lime-400 rounded-xl flex items-center justify-center cursor-pointer transition border border-zinc-750"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}

