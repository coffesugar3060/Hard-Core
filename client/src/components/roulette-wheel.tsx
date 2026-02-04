import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TASK_DATABASE, CATEGORY_COLORS, CATEGORY_LABELS } from "@/lib/tasks";
import type { Task, TaskCategoryType, TaskIntensityType } from "@shared/schema";

interface RouletteWheelProps {
  onTaskSelected: (task: Task) => void;
  isSpinning: boolean;
  setIsSpinning: (spinning: boolean) => void;
  selectedIntensity?: TaskIntensityType;
  selectedCategory?: TaskCategoryType;
}

export function RouletteWheel({
  onTaskSelected,
  isSpinning,
  setIsSpinning,
  selectedIntensity,
  selectedCategory,
}: RouletteWheelProps) {
  const [rotation, setRotation] = useState(0);
  const wheelRef = useRef<HTMLDivElement>(null);

  const categories: TaskCategoryType[] = [
    "punching",
    "slapping",
    "squeezing",
    "binding",
    "stretching",
    "flicking",
    "kneeling",
  ];

  const segmentAngle = 360 / categories.length;

  const spin = () => {
    if (isSpinning) return;

    setIsSpinning(true);

    let filteredTasks = TASK_DATABASE;
    if (selectedIntensity) {
      filteredTasks = filteredTasks.filter((t) => t.intensity === selectedIntensity);
    }
    if (selectedCategory) {
      filteredTasks = filteredTasks.filter((t) => t.category === selectedCategory);
    }
    if (filteredTasks.length === 0) {
      filteredTasks = TASK_DATABASE;
    }

    const selectedTask = filteredTasks[Math.floor(Math.random() * filteredTasks.length)];
    const categoryIndex = categories.indexOf(selectedTask.category);
    const targetAngle = categoryIndex * segmentAngle + segmentAngle / 2;
    const spins = 5 + Math.random() * 3;
    const finalRotation = spins * 360 + (360 - targetAngle);

    setRotation((prev) => prev + finalRotation);

    setTimeout(() => {
      setIsSpinning(false);
      onTaskSelected(selectedTask);
    }, 4000);
  };

  return (
    <div className="relative flex flex-col items-center gap-6">
      <div className="relative">
        <div
          className={`absolute -inset-4 rounded-full bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 blur-xl ${
            isSpinning ? "animate-pulse-glow" : ""
          }`}
        />
        
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20">
          <div className="w-0 h-0 border-l-[15px] border-r-[15px] border-t-[25px] border-l-transparent border-r-transparent border-t-primary drop-shadow-lg" />
        </div>

        <motion.div
          ref={wheelRef}
          className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full border-4 border-primary/50 shadow-2xl overflow-visible"
          style={{
            background: `conic-gradient(${categories
              .map(
                (cat, i) =>
                  `${CATEGORY_COLORS[cat]} ${i * segmentAngle}deg ${(i + 1) * segmentAngle}deg`
              )
              .join(", ")})`,
          }}
          animate={{ rotate: rotation }}
          transition={{
            duration: 4,
            ease: [0.17, 0.67, 0.12, 0.99],
          }}
        >
          {categories.map((category, index) => {
            const angle = index * segmentAngle + segmentAngle / 2;
            const radians = (angle - 90) * (Math.PI / 180);
            const radius = 100;
            const x = Math.cos(radians) * radius;
            const y = Math.sin(radians) * radius;

            return (
              <div
                key={category}
                className="absolute left-1/2 top-1/2 text-white font-bold text-xs sm:text-sm drop-shadow-lg whitespace-nowrap"
                style={{
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${angle}deg)`,
                }}
              >
                {CATEGORY_LABELS[category]}
              </div>
            );
          })}

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-background border-4 border-primary flex items-center justify-center shadow-xl">
              <Zap className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
            </div>
          </div>
        </motion.div>
      </div>

      <Button
        size="lg"
        onClick={spin}
        disabled={isSpinning}
        className="text-lg px-8 py-6 font-bold"
        data-testid="button-spin"
      >
        {isSpinning ? (
          <span className="flex items-center gap-2">
            <span className="animate-spin">
              <Zap className="w-5 h-5" />
            </span>
            Spinning...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            SPIN THE WHEEL
          </span>
        )}
      </Button>
    </div>
  );
}
