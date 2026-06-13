export interface UserProfile {
  name: string;
  age: number;
  weight: number; // in kg
  height: number; // in cm
  goal: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  activityLevel: string;
  points: number; // For progression milestones
  level: number;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  notes: string;
}

export interface DailySchedule {
  day: string;
  focus: string;
  exercises: Exercise[];
}

export interface TrainingPlan {
  title: string;
  description: string;
  durationWeeks: number;
  weeklySchedule: DailySchedule[];
}

export interface Macros {
  protein: string;
  carbs: string;
  fats: string;
}

export interface Meal {
  time: string;
  name: string;
  ingredients: string[];
  protein: string;
}

export interface MealPlan {
  calories: number;
  macros: Macros;
  meals: Meal[];
}

export interface Milestone {
  id: string;
  title: string;
  target: string;
  status: "locked" | "unlocked" | "achieved";
  pointsRequired: number;
  category: "strength" | "stamina" | "nutrition" | "consistency";
  rewardBadge: string;
}

export interface BarcodeEquipment {
  code: string;
  name: string;
  category: string;
  primaryTarget: string;
  properForm: string;
  tips: string;
  caution: string;
}

export interface EquipmentLog {
  id: string;
  timestamp: string;
  equipmentCode: string;
  equipmentName: string;
  durationMinutes: number;
  setsCompleted: number;
}

export interface SocialFeedPost {
  id: string;
  userName: string;
  userBadge: string;
  avatarUrl: string;
  content: string;
  achievementBadge?: string;
  likes: number;
  likedByUser?: boolean;
  timeAgo: string;
  comments: { user: string; text: string }[];
}

export interface HealthSnapshot {
  heartRate: number;
  calorieBurn: number;
  activeMin: number;
}
