import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, History, BarChart3, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { RouletteWheel } from "@/components/roulette-wheel";
import { TaskCard } from "@/components/task-card";
import { FilterControls } from "@/components/filter-controls";
import { StatsDisplay } from "@/components/stats-display";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Task, TaskCategoryType, TaskIntensityType, UserStats, CompletedTask } from "@shared/schema";

export default function Home() {
  const { toast } = useToast();
  const [isSpinning, setIsSpinning] = useState(false);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [selectedIntensity, setSelectedIntensity] = useState<TaskIntensityType | undefined>();
  const [selectedCategory, setSelectedCategory] = useState<TaskCategoryType | undefined>();

  const { data: stats } = useQuery<UserStats>({
    queryKey: ["/api/stats"],
  });

  const completeMutation = useMutation({
    mutationFn: async ({ taskId, rating }: { taskId: string; rating: number }) => {
      return apiRequest("POST", "/api/history", { taskId, rating });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/history"] });
      toast({
        title: "Task Completed!",
        description: "Great job! Keep pushing your limits.",
      });
      setCurrentTask(null);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save task completion.",
        variant: "destructive",
      });
    },
  });

  const handleTaskSelected = (task: Task) => {
    setCurrentTask(task);
  };

  const handleComplete = (rating: number) => {
    if (currentTask) {
      completeMutation.mutate({ taskId: currentTask.id, rating });
    }
  };

  const handleSkip = () => {
    setCurrentTask(null);
    toast({
      title: "Task Skipped",
      description: "Spin again when you're ready.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold hidden sm:block">Beat Your Balls</h1>
          </div>
          
          <nav className="flex items-center gap-2">
            <Link href="/history">
              <Button variant="ghost" size="sm" data-testid="link-history">
                <History className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">History</span>
              </Button>
            </Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-2"
        >
          <h2 className="text-3xl sm:text-4xl font-bold flex items-center justify-center gap-2">
            <Sparkles className="w-8 h-8 text-primary" />
            Daily Challenge
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Spin the wheel to get your random task. Filter by intensity or category for a customized experience.
          </p>
        </motion.div>

        {stats && <StatsDisplay stats={stats} />}

        <FilterControls
          selectedIntensity={selectedIntensity}
          setSelectedIntensity={setSelectedIntensity}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <div className="flex flex-col items-center gap-8">
          <AnimatePresence mode="wait">
            {currentTask ? (
              <motion.div
                key="task"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full flex justify-center"
              >
                <TaskCard
                  task={currentTask}
                  onComplete={handleComplete}
                  onSkip={handleSkip}
                />
              </motion.div>
            ) : (
              <motion.div
                key="wheel"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <RouletteWheel
                  onTaskSelected={handleTaskSelected}
                  isSpinning={isSpinning}
                  setIsSpinning={setIsSpinning}
                  selectedIntensity={selectedIntensity}
                  selectedCategory={selectedCategory}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="text-center text-xs text-muted-foreground pt-8">
          <p>Practice safely. Know your limits. Stay consensual.</p>
        </div>
      </main>
    </div>
  );
}
