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

export type TaskCategoryType = z.infer<typeof TaskCategory>;
export type TaskIntensityType = z.infer<typeof TaskIntensity>;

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

export type InsertCompletedTask = z.infer<typeof insertCompletedTaskSchema>;

export const users = null;
export const insertUserSchema = z.object({
  username: z.string(),
  password: z.string(),
});
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = { id: string; username: string; password: string };
