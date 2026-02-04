import type { Task, TaskCategoryType, TaskIntensityType } from "@shared/schema";

export const TASK_DATABASE: Task[] = [
  // Punching tasks
  {
    id: "p1",
    title: "Fist Combo",
    description: "Deliver controlled punches with your fist",
    category: "punching",
    intensity: "medium",
    reps: 20,
  },
  {
    id: "p2",
    title: "Light Jabs",
    description: "Quick, light jabs to build endurance",
    category: "punching",
    intensity: "easy",
    reps: 30,
  },
  {
    id: "p3",
    title: "Power Hits",
    description: "Stronger, deliberate punches",
    category: "punching",
    intensity: "hard",
    reps: 15,
  },
  {
    id: "p4",
    title: "Ultimate Challenge",
    description: "Maximum intensity punches",
    category: "punching",
    intensity: "extreme",
    reps: 10,
  },

  // Slapping tasks
  {
    id: "s1",
    title: "Open Palm Slaps",
    description: "Firm open-hand slaps",
    category: "slapping",
    intensity: "medium",
    reps: 25,
  },
  {
    id: "s2",
    title: "Light Taps",
    description: "Gentle slapping to warm up",
    category: "slapping",
    intensity: "easy",
    reps: 40,
  },
  {
    id: "s3",
    title: "Alternating Slaps",
    description: "Switch hands with each slap",
    category: "slapping",
    intensity: "hard",
    reps: 20,
  },

  // Squeezing tasks
  {
    id: "sq1",
    title: "Grip Training",
    description: "Firm squeeze and hold",
    category: "squeezing",
    intensity: "medium",
    duration: 30,
  },
  {
    id: "sq2",
    title: "Light Pressure",
    description: "Gentle squeezing for warmup",
    category: "squeezing",
    intensity: "easy",
    duration: 20,
  },
  {
    id: "sq3",
    title: "Intense Grip",
    description: "Strong squeeze with brief holds",
    category: "squeezing",
    intensity: "hard",
    duration: 45,
  },
  {
    id: "sq4",
    title: "Maximum Pressure",
    description: "Full-force squeezing",
    category: "squeezing",
    intensity: "extreme",
    duration: 30,
  },

  // Binding tasks
  {
    id: "b1",
    title: "Basic Wrap",
    description: "Simple binding with rope or band",
    category: "binding",
    intensity: "easy",
    duration: 120,
  },
  {
    id: "b2",
    title: "Tight Bind",
    description: "Secure binding for extended time",
    category: "binding",
    intensity: "medium",
    duration: 300,
  },
  {
    id: "b3",
    title: "Endurance Binding",
    description: "Extended binding challenge",
    category: "binding",
    intensity: "hard",
    duration: 600,
  },

  // Stretching tasks
  {
    id: "st1",
    title: "Gentle Pull",
    description: "Light stretching and pulling",
    category: "stretching",
    intensity: "easy",
    reps: 15,
  },
  {
    id: "st2",
    title: "Moderate Stretch",
    description: "Steady pulling with holds",
    category: "stretching",
    intensity: "medium",
    duration: 60,
  },
  {
    id: "st3",
    title: "Intense Stretch",
    description: "Strong pulling challenge",
    category: "stretching",
    intensity: "hard",
    duration: 90,
  },

  // Flicking tasks
  {
    id: "f1",
    title: "Finger Flicks",
    description: "Quick flicks with fingers",
    category: "flicking",
    intensity: "easy",
    reps: 30,
  },
  {
    id: "f2",
    title: "Snap Flicks",
    description: "Stronger finger snaps",
    category: "flicking",
    intensity: "medium",
    reps: 25,
  },
  {
    id: "f3",
    title: "Power Flicks",
    description: "Maximum intensity flicking",
    category: "flicking",
    intensity: "hard",
    reps: 20,
  },

  // Kneeling tasks
  {
    id: "k1",
    title: "Light Knee Press",
    description: "Gentle kneeling pressure",
    category: "kneeling",
    intensity: "easy",
    duration: 30,
  },
  {
    id: "k2",
    title: "Sustained Pressure",
    description: "Moderate kneeling with body weight",
    category: "kneeling",
    intensity: "medium",
    duration: 45,
  },
  {
    id: "k3",
    title: "Full Weight Press",
    description: "Full body weight kneeling",
    category: "kneeling",
    intensity: "hard",
    duration: 30,
  },
];

export const PENALTY_TASKS: Task[] = [
  {
    id: "penalty1",
    title: "Punishment Slaps",
    description: "Hard slaps as punishment for touching",
    category: "slapping",
    intensity: "hard",
    reps: 15,
  },
  {
    id: "penalty2",
    title: "Penalty Punches",
    description: "Strong punches for breaking rules",
    category: "punching",
    intensity: "hard",
    reps: 10,
  },
  {
    id: "penalty3",
    title: "Squeeze Penalty",
    description: "Hard squeeze and hold as punishment",
    category: "squeezing",
    intensity: "hard",
    duration: 30,
  },
  {
    id: "penalty4",
    title: "Flick Punishment",
    description: "Intense flicks for rule breaking",
    category: "flicking",
    intensity: "hard",
    reps: 20,
  },
];

export const CATEGORY_COLORS: Record<TaskCategoryType, string> = {
  punching: "hsl(0, 72%, 55%)",
  slapping: "hsl(24, 100%, 55%)",
  squeezing: "hsl(280, 65%, 60%)",
  binding: "hsl(200, 70%, 50%)",
  stretching: "hsl(45, 93%, 50%)",
  flicking: "hsl(160, 60%, 45%)",
  kneeling: "hsl(320, 70%, 55%)",
};

export const CATEGORY_LABELS: Record<TaskCategoryType, string> = {
  punching: "Punching",
  slapping: "Slapping",
  squeezing: "Squeezing",
  binding: "Binding",
  stretching: "Stretching",
  flicking: "Flicking",
  kneeling: "Kneeling",
};

export const INTENSITY_COLORS: Record<TaskIntensityType, string> = {
  easy: "hsl(142, 71%, 45%)",
  medium: "hsl(45, 93%, 50%)",
  hard: "hsl(24, 100%, 55%)",
  extreme: "hsl(0, 72%, 55%)",
};

export const INTENSITY_LABELS: Record<TaskIntensityType, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  extreme: "Extreme",
};

export function getRandomTask(
  intensity?: TaskIntensityType,
  category?: TaskCategoryType
): Task {
  let filtered = TASK_DATABASE;
  
  if (intensity) {
    filtered = filtered.filter((t) => t.intensity === intensity);
  }
  
  if (category) {
    filtered = filtered.filter((t) => t.category === category);
  }
  
  if (filtered.length === 0) {
    filtered = TASK_DATABASE;
  }
  
  return filtered[Math.floor(Math.random() * filtered.length)];
}

export function getRandomPenaltyTask(): Task {
  return PENALTY_TASKS[Math.floor(Math.random() * PENALTY_TASKS.length)];
}

export function isHittingTask(category: TaskCategoryType): boolean {
  return ["punching", "slapping", "flicking"].includes(category);
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) {
    return `${seconds}s`;
  }
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;
  if (remaining === 0) {
    return `${minutes}m`;
  }
  return `${minutes}m ${remaining}s`;
}
