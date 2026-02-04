import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, History, Sparkles, AlertTriangle, Trophy } from "lucide-react";
import { Link } from "wouter";
import { RouletteWheel } from "@/components/roulette-wheel";
import { TaskCard } from "@/components/task-card";
import { FilterControls } from "@/components/filter-controls";
import { StatsDisplay } from "@/components/stats-display";
import { PostTaskQuestionnaire } from "@/components/post-task-questionnaire";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { getRandomPenaltyTask, isHittingTask } from "@/lib/tasks";
import type { Task, TaskCategoryType, TaskIntensityType, UserStats } from "@shared/schema";

type AppState = "wheel" | "task" | "questionnaire" | "penalty" | "done";

export default function Home() {
  const { toast } = useToast();
  const [isSpinning, setIsSpinning] = useState(false);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [selectedIntensity, setSelectedIntensity] = useState<TaskIntensityType | undefined>();
  const [selectedCategory, setSelectedCategory] = useState<TaskCategoryType | undefined>();
  const [appState, setAppState] = useState<AppState>("wheel");
  const [lastHitCount, setLastHitCount] = useState<number | undefined>();
  const [penaltyQueue, setPenaltyQueue] = useState<Task[]>([]);
  const [sessionComplete, setSessionComplete] = useState(false);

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
    setAppState("task");
  };

  const handleTaskComplete = (rating: number, hitCount?: number, bonuses?: { tiedBalls: boolean; shavedBalls: boolean; nakedState: string }) => {
    if (currentTask) {
      let totalRating = rating;
      let bonusText = "";
      
      if (bonuses) {
        if (bonuses.tiedBalls) {
          totalRating += 2;
          bonusText += " +2 tied";
        }
        if (bonuses.shavedBalls) {
          totalRating += 3;
          bonusText += " +3 shaved";
        }
        if (bonuses.nakedState === "pants") {
          totalRating += 1;
          bonusText += " +1 pants";
        } else if (bonuses.nakedState === "naked") {
          totalRating += 2;
          bonusText += " +2 naked";
        }
      }
      
      completeMutation.mutate({ taskId: currentTask.id, rating: totalRating });
      if (hitCount !== undefined && isHittingTask(currentTask.category)) {
        setLastHitCount(hitCount);
      } else {
        setLastHitCount(undefined);
      }
      toast({
        title: "Task Completed!",
        description: bonusText ? `Rating: ${rating}${bonusText} = ${totalRating}` : "Now answer a few questions.",
      });
      setAppState("questionnaire");
    }
  };

  const handlePenaltyTaskComplete = (rating: number) => {
    toast({
      title: "Penalty Completed!",
      description: "Punishment served.",
    });
    
    const remaining = penaltyQueue.slice(1);
    if (remaining.length > 0) {
      setPenaltyQueue(remaining);
      setCurrentTask(remaining[0]);
    } else {
      setPenaltyQueue([]);
      setCurrentTask(null);
      setAppState("wheel");
    }
  };

  const handleSkip = () => {
    setCurrentTask(null);
    setAppState("wheel");
    toast({
      title: "Task Skipped",
      description: "Spin again when you're ready.",
    });
  };

  const handlePenaltyTasks = (count: number) => {
    const penalties: Task[] = [];
    for (let i = 0; i < count; i++) {
      penalties.push(getRandomPenaltyTask());
    }
    setPenaltyQueue(penalties);
    setCurrentTask(penalties[0]);
    setAppState("penalty");
    toast({
      title: `${count} Penalty Task${count > 1 ? "s" : ""} Assigned!`,
      description: "You must complete your punishment.",
      variant: "destructive",
    });
  };

  const handleContinue = () => {
    setCurrentTask(null);
    setAppState("wheel");
    toast({
      title: "Keep Going!",
      description: "Spin the wheel for another challenge.",
    });
  };

  const handleFinish = () => {
    setSessionComplete(true);
    setAppState("done");
    setCurrentTask(null);
  };

  const handleNewSession = () => {
    setSessionComplete(false);
    setAppState("wheel");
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
            {penaltyQueue.length > 0 && (
              <Badge variant="destructive" className="mr-2">
                <AlertTriangle className="w-3 h-3 mr-1" />
                {penaltyQueue.length} Penalty
              </Badge>
            )}
            <Link href="/marathon">
              <Button variant="ghost" size="sm" data-testid="link-marathon">
                <Trophy className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Marathon</span>
              </Button>
            </Link>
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
            {appState === "done" ? "Session Complete" : "Daily Challenge"}
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            {appState === "done"
              ? "Great work today! Come back tomorrow for more."
              : "Spin the wheel to get your random task. Filter by intensity or category for a customized experience."}
          </p>
        </motion.div>

        {stats && appState !== "done" && <StatsDisplay stats={stats} />}

        {appState === "wheel" && (
          <FilterControls
            selectedIntensity={selectedIntensity}
            setSelectedIntensity={setSelectedIntensity}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        )}

        <div className="flex flex-col items-center gap-8">
          <AnimatePresence mode="wait">
            {appState === "wheel" && (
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

            {appState === "task" && currentTask && (
              <motion.div
                key="task"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full flex justify-center"
              >
                <TaskCard
                  task={currentTask}
                  onComplete={handleTaskComplete}
                  onSkip={handleSkip}
                />
              </motion.div>
            )}

            {appState === "questionnaire" && (
              <motion.div
                key="questionnaire"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full flex justify-center"
              >
                <PostTaskQuestionnaire
                  onPenaltyTasks={handlePenaltyTasks}
                  onContinue={handleContinue}
                  onFinish={handleFinish}
                  hitCount={lastHitCount}
                />
              </motion.div>
            )}

            {appState === "penalty" && currentTask && (
              <motion.div
                key="penalty"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full flex justify-center"
              >
                <TaskCard
                  task={currentTask}
                  onComplete={handlePenaltyTaskComplete}
                  onSkip={() => {}}
                  isPenalty
                />
              </motion.div>
            )}

            {appState === "done" && (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center space-y-6"
              >
                <div className="w-24 h-24 mx-auto rounded-full bg-green-500/20 flex items-center justify-center">
                  <Zap className="w-12 h-12 text-green-500" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Well Done!</h3>
                  <p className="text-muted-foreground">
                    You've completed today's session. Your balls are properly worked.
                  </p>
                </div>
                <Button onClick={handleNewSession} size="lg" data-testid="button-new-session">
                  Start New Session
                </Button>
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
