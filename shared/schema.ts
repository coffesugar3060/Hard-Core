import { z } from "zod";

export const TaskCategory = z.enum([
  "punching",
  "slapping", 
  "squeezing",
  "binding",
  "stretching",
  "flicking",
  "kneeling"
]);

export const TaskIntensity = z.enum(["easy", "medium", "hard", "extreme"]);

export const MarathonType = z.enum(["endurance", "finish"]);

export type TaskCategoryType = z.infer<typeof TaskCategory>;
export type TaskIntensityType = z.infer<typeof TaskIntensity>;
export type MarathonTypeValue = z.infer<typeof MarathonType>;

export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategoryType;
  intensity: TaskIntensityType;
  reps?: number;
  duration?: number;
}

export interface CompletedTask {
  id: string;
  taskId: string;
  task: Task;
  completedAt: string;
  rating: number;
}

export interface MarathonResult {
  id: string;
  type: MarathonTypeValue;
  hits: number;
  durationSeconds: number;
  tiedBalls: boolean;
  hadPenalty: boolean;
  completedAt: string;
  score: number;
}

export interface MarathonLeaderboardEntry {
  id: string;
  type: MarathonTypeValue;
  hits: number;
  durationSeconds: number;
  score: number;
  completedAt: string;
}

export interface UserStats {
  totalTasksCompleted: number;
  favoriteCategory: TaskCategoryType | null;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
}

export const insertCompletedTaskSchema = z.object({
  taskId: z.string(),
  rating: z.number().min(1).max(5),
});

export const insertMarathonResultSchema = z.object({
  type: MarathonType,
  hits: z.number().min(0),
  durationSeconds: z.number().min(0),
  tiedBalls: z.boolean(),
  hadPenalty: z.boolean(),
});

export type InsertCompletedTask = z.infer<typeof insertCompletedTaskSchema>;
export type InsertMarathonResult = z.infer<typeof insertMarathonResultSchema>;

export const users = null;
export const insertUserSchema = z.object({
  username: z.string(),
  password: z.string(),
});
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = { id: string; username: string; password: string };
