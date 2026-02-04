import type { Task } from "@shared/schema";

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
