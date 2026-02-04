import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Clock, 
  Repeat, 
  Check, 
  X, 
  Star,
  Play,
  Pause,
  RotateCcw,
  Link2,
  Sparkles,
  User
} from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { HitCounter } from "./hit-counter";
import {
  CATEGORY_COLORS,
  CATEGORY_LABELS,
  INTENSITY_COLORS,
  INTENSITY_LABELS,
  formatDuration,
  isHittingTask,
} from "@/lib/tasks";
import type { Task } from "@shared/schema";

interface TaskCardProps {
  task: Task;
  onComplete: (rating: number, hitCount?: number, bonuses?: { tiedBalls: boolean; shavedBalls: boolean; nakedState: string }) => void;
  onSkip: () => void;
  isPenalty?: boolean;
}

export function TaskCard({ task, onComplete, onSkip, isPenalty }: TaskCardProps) {
  const [timerActive, setTimerActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(task.duration || 0);
  const [timerCompleted, setTimerCompleted] = useState(false);
  const [rating, setRating] = useState(0);
  const [showRating, setShowRating] = useState(false);
  const [hitCount, setHitCount] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const [tiedBalls, setTiedBalls] = useState(false);
  const [shavedBalls, setShavedBalls] = useState(false);
  const [nakedState, setNakedState] = useState("dressed");

  const showHitCounter = isHittingTask(task.category) && task.reps;

  const clearTimerInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    clearTimerInterval();

    if (timerActive) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            clearTimerInterval();
            setTimerActive(false);
            setTimerCompleted(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return clearTimerInterval;
  }, [timerActive, clearTimerInterval]);

  useEffect(() => {
    setTimeRemaining(task.duration || 0);
    setTimerActive(false);
    setTimerCompleted(false);
    setRating(0);
    setShowRating(false);
    setHitCount(0);
    setTiedBalls(false);
    setShavedBalls(false);
    setNakedState("dressed");
    clearTimerInterval();
  }, [task.id, task.duration, clearTimerInterval]);

  useEffect(() => {
    return clearTimerInterval;
  }, [clearTimerInterval]);

  const startTimer = () => {
    if (!task.duration) return;
    if (timeRemaining === 0) {
      setTimeRemaining(task.duration);
    }
    setTimerCompleted(false);
    setTimeout(() => setTimerActive(true), 0);
  };

  const pauseTimer = () => {
    setTimerActive(false);
  };

  const resetTimer = () => {
    setTimerActive(false);
    setTimeRemaining(task.duration || 0);
    setTimerCompleted(false);
  };

  const handleComplete = () => {
    setTimerActive(false);
    setShowRating(true);
  };

  const calculateBonus = () => {
    let bonus = 0;
    if (tiedBalls) bonus += 2;
    if (shavedBalls) bonus += 3;
    if (nakedState === "pants") bonus += 1;
    if (nakedState === "naked") bonus += 2;
    return bonus;
  };

  const submitRating = () => {
    const bonuses = { tiedBalls, shavedBalls, nakedState };
    onComplete(rating || 3, showHitCounter ? hitCount : undefined, bonuses);
    setShowRating(false);
  };

  const progress = task.duration 
    ? ((task.duration - timeRemaining) / task.duration) * 100 
    : 0;

  const isPaused = !timerActive && !timerCompleted && timeRemaining > 0 && timeRemaining < (task.duration || 0);
  const canStart = !timerActive && !timerCompleted && timeRemaining > 0;

  const totalBonus = calculateBonus();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={task.id}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: -20 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md"
      >
        <Card className={`border-2 ${isPenalty ? "border-destructive" : ""}`} style={!isPenalty ? { borderColor: CATEGORY_COLORS[task.category] } : undefined}>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="space-y-1">
                {isPenalty && (
                  <Badge variant="destructive" className="mb-1">
                    PENALTY
                  </Badge>
                )}
                <CardTitle className="text-xl font-bold" data-testid="text-task-title">
                  {task.title}
                </CardTitle>
              </div>
              <div className="flex gap-2 flex-wrap">
                <Badge
                  style={{ backgroundColor: CATEGORY_COLORS[task.category] }}
                  className="text-white"
                  data-testid="badge-category"
                >
                  {CATEGORY_LABELS[task.category]}
                </Badge>
                <Badge
                  style={{ backgroundColor: INTENSITY_COLORS[task.intensity] }}
                  className="text-white"
                  data-testid="badge-intensity"
                >
                  {INTENSITY_LABELS[task.intensity]}
                </Badge>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <p className="text-muted-foreground" data-testid="text-task-description">
              {task.description}
            </p>

            <div className="flex items-center gap-4 text-sm">
              {task.reps && (
                <div className="flex items-center gap-2 bg-muted px-3 py-2 rounded-md">
                  <Repeat className="w-4 h-4 text-primary" />
                  <span className="font-semibold" data-testid="text-reps">{task.reps} reps</span>
                </div>
              )}
              {task.duration && (
                <div className="flex items-center gap-2 bg-muted px-3 py-2 rounded-md">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="font-semibold" data-testid="text-duration">
                    {formatDuration(task.duration)}
                  </span>
                </div>
              )}
            </div>

            {showHitCounter && task.reps && (
              <HitCounter 
                targetReps={task.reps} 
                onCountChange={setHitCount}
              />
            )}

            {task.duration && (
              <div className="space-y-3">
                <Progress value={progress} className="h-3" />
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-mono font-bold" data-testid="text-timer">
                    {formatDuration(timeRemaining)}
                  </span>
                  <div className="flex gap-2">
                    {canStart && !isPaused && (
                      <Button size="sm" onClick={startTimer} data-testid="button-start-timer">
                        <Play className="w-4 h-4 mr-1" />
                        Start
                      </Button>
                    )}
                    {isPaused && (
                      <Button size="sm" onClick={startTimer} data-testid="button-resume-timer">
                        <Play className="w-4 h-4 mr-1" />
                        Resume
                      </Button>
                    )}
                    {timerActive && (
                      <Button 
                        size="sm" 
                        variant="secondary" 
                        onClick={pauseTimer}
                        data-testid="button-pause-timer"
                      >
                        <Pause className="w-4 h-4 mr-1" />
                        Pause
                      </Button>
                    )}
                    {(timerActive || timerCompleted || isPaused) && (
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={resetTimer}
                        data-testid="button-reset-timer"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {showRating && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-muted rounded-lg space-y-4"
              >
                <div className="space-y-3">
                  <p className="text-sm font-medium text-center">Bonus modifiers</p>
                  
                  <div className="flex items-center justify-between p-2 bg-background rounded-md">
                    <div className="flex items-center gap-2">
                      <Link2 className="w-4 h-4 text-primary" />
                      <Label htmlFor="tied-bonus" className="text-sm">Balls tied?</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-green-500">+2</span>
                      <Switch
                        id="tied-bonus"
                        checked={tiedBalls}
                        onCheckedChange={setTiedBalls}
                        data-testid="switch-tied-balls"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-2 bg-background rounded-md">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-primary" />
                      <Label htmlFor="shaved-bonus" className="text-sm">Balls shaved?</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-green-500">+3</span>
                      <Switch
                        id="shaved-bonus"
                        checked={shavedBalls}
                        onCheckedChange={setShavedBalls}
                        data-testid="switch-shaved-balls"
                      />
                    </div>
                  </div>

                  <div className="p-2 bg-background rounded-md space-y-2">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-primary" />
                      <Label className="text-sm">Clothing status?</Label>
                    </div>
                    <RadioGroup 
                      value={nakedState} 
                      onValueChange={setNakedState}
                      className="flex flex-col gap-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="dressed" id="dressed" data-testid="radio-dressed" />
                        <Label htmlFor="dressed" className="text-sm font-normal">Fully dressed</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="pants" id="pants" data-testid="radio-pants" />
                        <Label htmlFor="pants" className="text-sm font-normal">
                          Only pants off <span className="text-green-500 text-xs">+1</span>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="naked" id="naked" data-testid="radio-naked" />
                        <Label htmlFor="naked" className="text-sm font-normal">
                          Fully naked <span className="text-green-500 text-xs">+2</span>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {totalBonus > 0 && (
                    <div className="text-center text-sm text-green-500 font-medium">
                      Total bonus: +{totalBonus} to rating
                    </div>
                  )}
                </div>

                <div className="border-t pt-4 space-y-3">
                  <p className="text-sm font-medium text-center">
                    Rate this experience
                  </p>
                  <div className="flex justify-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setRating(star)}
                        className="p-1 hover:scale-110 transition-transform"
                        data-testid={`button-star-${star}`}
                      >
                        <Star
                          className={`w-8 h-8 ${
                            star <= rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-muted-foreground"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  {rating > 0 && totalBonus > 0 && (
                    <p className="text-center text-sm text-muted-foreground">
                      Final rating: {rating} + {totalBonus} = <span className="font-bold text-primary">{rating + totalBonus}</span>
                    </p>
                  )}
                  <Button 
                    className="w-full" 
                    onClick={submitRating}
                    disabled={rating === 0}
                    data-testid="button-submit-rating"
                  >
                    Submit
                  </Button>
                </div>
              </motion.div>
            )}
          </CardContent>

          {!showRating && (
            <CardFooter className="flex gap-3">
              {!isPenalty && (
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={onSkip}
                  data-testid="button-skip"
                >
                  <X className="w-4 h-4 mr-2" />
                  Skip
                </Button>
              )}
              <Button
                className={isPenalty ? "w-full" : "flex-1"}
                onClick={handleComplete}
                data-testid="button-complete"
              >
                <Check className="w-4 h-4 mr-2" />
                Complete
              </Button>
            </CardFooter>
          )}
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}
