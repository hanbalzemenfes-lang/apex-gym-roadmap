import { Milestone, BarcodeEquipment, SocialFeedPost } from "./types";

export const DEFAULT_MILESTONES: Milestone[] = [
  {
    id: "m1",
    title: "Iron Initiate",
    target: "Log your first workout or equipment scan",
    status: "achieved",
    pointsRequired: 0,
    category: "consistency",
    rewardBadge: "🔰 Rookie Grip"
  },
  {
    id: "m2",
    title: "Century Presser",
    target: "Reach level 3 with continuous training",
    status: "unlocked",
    pointsRequired: 150,
    category: "strength",
    rewardBadge: "🛡️ Bronze Plate"
  },
  {
    id: "m7",
    title: "Oxidation Warrior",
    target: "Perform a high-intensity cardio session above 140 BPM average",
    status: "unlocked",
    pointsRequired: 250,
    category: "stamina",
    rewardBadge: "🏃 Oxygen Tank"
  },
  {
    id: "m3",
    title: "Hypertrophy Architect",
    target: "Generate a custom AI personalized plan",
    status: "locked",
    pointsRequired: 300,
    category: "strength",
    rewardBadge: "🧱 Anabolic Planner"
  },
  {
    id: "m8",
    title: "Metabolic Dynamo",
    target: "Schedule custom nutrition meals targeting over 3,200 calories",
    status: "locked",
    pointsRequired: 400,
    category: "nutrition",
    rewardBadge: "🔥 Anabolic Furnace"
  },
  {
    id: "m4",
    title: "Consistent Fueler",
    target: "Complete 3 full days of customized meal logs",
    status: "locked",
    pointsRequired: 500,
    category: "nutrition",
    rewardBadge: "🍌 Macro Master"
  },
  {
    id: "m9",
    title: "Heavy Iron Titan",
    target: "Complete 10 high-intensity compound training sets",
    status: "locked",
    pointsRequired: 650,
    category: "strength",
    rewardBadge: "🦾 Heavy Titan"
  },
  {
    id: "m5",
    title: "Real-time Pulse Master",
    target: "Sustain a high-cardio pulse state of 140+ with real-time logs",
    status: "locked",
    pointsRequired: 750,
    category: "stamina",
    rewardBadge: "⚡ HyperPulse"
  },
  {
    id: "m10",
    title: "Consistency Champion",
    target: "Maintain daily streak points active for five consecutive logs",
    status: "locked",
    pointsRequired: 900,
    category: "consistency",
    rewardBadge: "📅 Calendar Breaker"
  },
  {
    id: "m11",
    title: "Sub-100 Pulse Vital Recovery",
    target: "Verify heart rate recovery drop down to baseline resting rate",
    status: "locked",
    pointsRequired: 1050,
    category: "stamina",
    rewardBadge: "🧠 Neural Calm"
  },
  {
    id: "m6",
    title: "Titan of the Iron Temple",
    target: "Accrue 1,200 lifetime roadmap progression points from drills",
    status: "locked",
    pointsRequired: 1200,
    category: "consistency",
    rewardBadge: "🏆 Temple Guardian"
  },
  {
    id: "m12",
    title: "Apex Emperor status",
    target: "Reach absolute mastery of overall functional parameter metrics",
    status: "locked",
    pointsRequired: 1500,
    category: "consistency",
    rewardBadge: "👑 Apex Overlord"
  }
];

export const BARCODE_CATALOG: BarcodeEquipment[] = [
  {
    code: "EQ-SQ-101",
    name: "Barbell Power Cage / Squat Rack",
    category: "Free Weights / Compound",
    primaryTarget: "Quadriceps, Glutes, Lower Back",
    properForm: "Set the safety bars at hip height. Position barbell across mid-traps. Break at the hips first, lower until thighs are parallel to ground, and push through midfoot.",
    tips: "Keep your gaze forward or slightly down. Do not lift heels or curl your chest forward.",
    caution: "Always use safety pins and collar locks. Do not drop lower back into spine flexion under high compression load."
  },
  {
    code: "EQ-DB-202",
    name: "Epic Dumbbell & Adjustable Bench Sector",
    category: "Free Weights / Isolation & Compound",
    primaryTarget: "Pectorals, Anterior Deltoids, Triceps",
    properForm: "Secure incline angle (30 or 45 degrees). Sit back, bring dumbbells to chest with neutral grip. Press dumbbells upwards while rotating palms to face forward.",
    tips: "Retract and depress shoulder blades during press. Maintain active leg-drive through your heels.",
    caution: "Control the dumbbells down carefully; throwing them weights can risk rotator cuff tears."
  },
  {
    code: "EQ-LP-505",
    name: "Linear Leg Press 45-Degree Machine",
    category: "Machines / Closed Chain",
    primaryTarget: "Gluteus Maximus, Quadriceps, Hamstrings",
    properForm: "Place feet shoulder-width on carriage platform. Release safety handles. Lower the carriage slowly under full control without lifting your lower spine from the seat.",
    tips: "Adjust foot height to shift load focus (High feet focus glutes/hamstrings; lower feet isolate quadriceps).",
    caution: "NEVER lock your knees straight at the top of the lift. Keep an active soft-bend."
  },
  {
    code: "EQ-CB-303",
    name: "Cross-Trainer Elliptical Cardio Deck",
    category: "Cardio Metrics / Aerobic",
    primaryTarget: "Cardiovascular System, Calves",
    properForm: "Ensure feet reside securely flat on pedal surfaces. Grab outer moving poles to include back / arm push-pull action. Standard posture, keep core engaged.",
    tips: "Incorporate high resistance interval peaks matching your real-time heart rate spikes to burn stubborn fats.",
    caution: "Do not lean fully forward or rely on static handles to bear your full upper weight."
  },
  {
    code: "EQ-CP-404",
    name: "Multi-Angle Cable Pulley Station",
    category: "Cables / Variable Tension",
    primaryTarget: "Latissimus Dorsi, Rotator Muscles, Triceps / Biceps",
    properForm: "Set pulleys to high for extensions/rows or low for curls/shoulders. Grip handles securely, brace core, and pull towards targets while isolating the joints.",
    tips: "Excellent for time-under-tension. Squeeze at maximum flexion point and return with a 3-second negative.",
    caution: "Check cable wire integrity prior to pulling high loads."
  }
];

export const INITIAL_SOCIAL_FEED: SocialFeedPost[] = [
  {
    id: "p1",
    userName: "Sarah 'Gladiator' Jenkins",
    userBadge: "🔥 Level 9 Iron Master",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120",
    content: "Smashed through my morning Compound Routine squat goals! Just locked down a clean double reps at 120kg. Unlocked a new level on the Apex Roadmap! Get yours!",
    achievementBadge: "🛡️ Bronze Plate",
    likes: 14,
    likedByUser: false,
    timeAgo: "2 hours ago",
    comments: [
      { user: "Dana Linn Bailey", text: "Form looked pristine, Sarah! Lower body power is real." },
      { user: "Markus Ruhl", text: "AMAZING! STABILIZE CORES ON THIRD REP!" }
    ]
  },
  {
    id: "p2",
    userName: "Nate Coldburn",
    userBadge: "⚡ Level 4 Caloric Shredder",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120",
    content: "Successfully completed my Real-Time Pulse session! Kept an average active heart rate of 145 bpm over 40 minutes on the Elliptical Cross-Trainer. Highly recommend the custom AI Hydration checklist.",
    achievementBadge: "🔰 Rookie Grip",
    likes: 8,
    likedByUser: true,
    timeAgo: "4 hours ago",
    comments: [
      { user: "Sarah Jenkins", text: "Nice work Nate! Cardio pacing on absolute fire." }
    ]
  }
];

export const INITIAL_LEADERBOARD = [
  { name: "Marcus 'Beastmaster' Ruhl", level: 12, points: 2850, badge: "💎 Titanium Bar", avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120" },
  { name: "Sarah 'Gladiator' Jenkins", level: 9, points: 1980, badge: "🏆 Temple Guardian", avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120" },
  { name: "John 'The Lift' Doe", level: 6, points: 1210, badge: "🛡️ Bronze Plate", avatarUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=120" },
  { name: "Nate Coldburn", level: 4, points: 940, badge: "🔰 Rookie Grip", avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120" },
  { name: "Sophia 'Sprint' Lin", level: 3, points: 410, badge: "🔰 Rookie Grip", avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=120" }
];
