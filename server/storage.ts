import type { Task, CompletedTask, UserStats, InsertCompletedTask, TaskCategoryType } from "@shared/schema";
import { TASK_DATABASE } from "./tasks";
import { randomUUID } from "crypto";

export interface IStorage {
  getTasks(): Promise<Task[]>;
  getTask(id: string): Promise<Task | undefined>;
  getHistory(): Promise<CompletedTask[]>;
  addToHistory(entry: InsertCompletedTask): Promise<CompletedTask>;
  getStats(): Promise<UserStats>;
}

export class MemStorage implements IStorage {
  private tasks: Map<string, Task>;
  private history: CompletedTask[];
  private stats: UserStats;

  constructor() {
    this.tasks = new Map();
    this.history = [];
    this.stats = {
      totalTasksCompleted: 0,
      favoriteCategory: null,
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: null,
    };

    for (const task of TASK_DATABASE) {
      this.tasks.set(task.id, task);
    }
  }

  async getTasks(): Promise<Task[]> {
    return Array.from(this.tasks.values());
  }

  async getTask(id: string): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async getHistory(): Promise<CompletedTask[]> {
    return [...this.history].sort(
      (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
    );
  }

  async addToHistory(entry: InsertCompletedTask): Promise<CompletedTask> {
    const task = this.tasks.get(entry.taskId);
    if (!task) {
      throw new Error("Task not found");
    }

    const completedTask: CompletedTask = {
      id: randomUUID(),
      taskId: entry.taskId,
      task,
      completedAt: new Date().toISOString(),
      rating: entry.rating,
    };

    this.history.push(completedTask);
    this.updateStats(task);

    return completedTask;
  }

  private updateStats(task: Task): void {
    this.stats.totalTasksCompleted++;

    const today = new Date().toISOString().split("T")[0];
    const lastActive = this.stats.lastActiveDate;

    if (lastActive) {
      const lastDate = new Date(lastActive);
      const todayDate = new Date(today);
      const diffTime = todayDate.getTime() - lastDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        this.stats.currentStreak++;
      } else if (diffDays > 1) {
        this.stats.currentStreak = 1;
      }
    } else {
      this.stats.currentStreak = 1;
    }

    this.stats.lastActiveDate = today;

    if (this.stats.currentStreak > this.stats.longestStreak) {
      this.stats.longestStreak = this.stats.currentStreak;
    }

    const categoryCount: Record<string, number> = {};
    for (const item of this.history) {
      categoryCount[item.task.category] = (categoryCount[item.task.category] || 0) + 1;
    }
    
    let maxCount = 0;
    let favCategory: TaskCategoryType | null = null;
    for (const [cat, count] of Object.entries(categoryCount)) {
      if (count > maxCount) {
        maxCount = count;
        favCategory = cat as TaskCategoryType;
      }
    }
    this.stats.favoriteCategory = favCategory;
  }

  async getStats(): Promise<UserStats> {
    return { ...this.stats };
  }
}

export const storage = new MemStorage();
