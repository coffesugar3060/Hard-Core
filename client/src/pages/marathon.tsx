import { useState, useRef, useCallback, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Zap, 
  Timer, 
  Play, 
  Pause, 
  Square,
  Trophy,
  Target,
  AlertTriangle,
  Check,
  X,
  Home,
  Link2
} from "lucide-react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ThemeToggle } from "@/components/theme-toggle";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { getRandomPenaltyTask } from "@/lib/tasks";
import { TaskCard } from "@/components/task-card";
import type { MarathonTypeValue, MarathonLeaderboardEntry, Task } from "@shared/schema";

type MarathonState = "select" | "rules" | "running" | "input" | "confirm_cum" | "questionnaire" | "penalty" | "result";

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

export default function Marathon() {
  const { toast } = useToast();
  const [state, setState] = useState<MarathonState>("select");
  const [marathonType, setMarathonType] = useState<MarathonTypeValue>("endurance");
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [tiedBalls, setTiedBalls] = useState(false);
  const [hitCount, setHitCount] = useState<string>("");
  const [hadPenalty, setHadPenalty] = useState(false);
  const [didCum, setDidCum] = useState(false);
  const [penaltyTasks, setPenaltyTasks] = useState<Task[]>([]);
  const [currentPenaltyIndex, setCurrentPenaltyIndex] = useState(0);
  const [lastResult, setLastResult] = useState<{ hits: number; time: number; score: number } | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const { data: enduranceLeaderboard } = useQuery<MarathonLeaderboardEntry[]>({
    queryKey: ["/api/marathon/leaderboard", "endurance"],
    queryFn: async () => {
      const res = await fetch("/api/marathon/leaderboard/endurance");
      return res.json();
    },
  });

  const { data: finishLeaderboard } = useQuery<MarathonLeaderboardEntry[]>({
    queryKey: ["/api/marathon/leaderboard", "finish"],
    queryFn: async () => {
      const res = await fetch("/api/marathon/leaderboard/finish");
      return res.json();
    },
  });

  const saveMutation = useMutation({
    mutationFn: async (data: { 
      type: MarathonTypeValue; 
      hits: number; 
      durationSeconds: number;
      tiedBalls: boolean;
      hadPenalty: boolean;
    }) => {
      return apiRequest("POST", "/api/marathon", data);
    },
    onSuccess: async (response) => {
      const result = await response.json();
      setLastResult({ hits: result.hits, time: result.durationSeconds, score: result.score });
      queryClient.invalidateQueries({ queryKey: ["/api/marathon/leaderboard"] });
      queryClient.invalidateQueries({ queryKey: ["/api/marathon/history"] });
      setState("result");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save marathon result.",
        variant: "destructive",
      });
    },
  });

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    return clearTimer;
  }, [clearTimer]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    } else {
      clearTimer();
    }
    return clearTimer;
  }, [isRunning, clearTimer]);

  const startMarathon = (type: MarathonTypeValue) => {
    setMarathonType(type);
    setState("rules");
  };

  const beginTimer = () => {
    setElapsedTime(0);
    setIsRunning(true);
    setState("running");
  };

  const stopTimer = () => {
    setIsRunning(false);
    setState("input");
  };

  const handleHitSubmit = () => {
    const hits = parseInt(hitCount) || 0;
    if (hits < 0) {
      toast({ title: "Invalid", description: "Enter a valid number of hits." });
      return;
    }
    if (marathonType === "finish") {
      setState("confirm_cum");
    } else {
      setState("questionnaire");
    }
  };

  const handleCumConfirmation = (cameSuccessfully: boolean) => {
    setDidCum(cameSuccessfully);
    if (!cameSuccessfully) {
      toast({
        title: "Marathon Not Complete",
        description: "You must cum to complete this marathon. Try again!",
        variant: "destructive",
      });
      resetMarathon();
      return;
    }
    setState("questionnaire");
  };

  const handleEnduranceQuestionnaire = (touched: boolean, came: boolean) => {
    if (came) {
      setHadPenalty(true);
      const penalties = [getRandomPenaltyTask(), getRandomPenaltyTask()];
      setPenaltyTasks(penalties);
      setCurrentPenaltyIndex(0);
      setState("penalty");
      toast({
        title: "2 Penalty Tasks!",
        description: "No cumming allowed in endurance mode!",
        variant: "destructive",
      });
    } else if (touched) {
      setHadPenalty(true);
      const penalties = [getRandomPenaltyTask()];
      setPenaltyTasks(penalties);
      setCurrentPenaltyIndex(0);
      setState("penalty");
      toast({
        title: "Penalty Task!",
        description: "No touching allowed!",
        variant: "destructive",
      });
    } else {
      saveResult(false);
    }
  };

  const handleFinishQuestionnaire = (touched: boolean) => {
    if (touched) {
      setHadPenalty(true);
      const penalties = [getRandomPenaltyTask()];
      setPenaltyTasks(penalties);
      setCurrentPenaltyIndex(0);
      setState("penalty");
      toast({
        title: "Penalty Task!",
        description: "No touching allowed - hands-free only!",
        variant: "destructive",
      });
    } else {
      saveResult(false);
    }
  };

  const handlePenaltyComplete = () => {
    if (currentPenaltyIndex < penaltyTasks.length - 1) {
      setCurrentPenaltyIndex(prev => prev + 1);
    } else {
      saveResult(true);
    }
  };

  const saveResult = (withPenalty: boolean) => {
    const hits = parseInt(hitCount) || 0;
    saveMutation.mutate({
      type: marathonType,
      hits,
      durationSeconds: elapsedTime,
      tiedBalls,
      hadPenalty: withPenalty,
    });
  };

  const resetMarathon = () => {
    setState("select");
    setElapsedTime(0);
    setHitCount("");
    setTiedBalls(false);
    setHadPenalty(false);
    setDidCum(false);
    setPenaltyTasks([]);
    setCurrentPenaltyIndex(0);
    setLastResult(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Trophy className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold hidden sm:block">Marathons</h1>
          </div>
          
          <nav className="flex items-center gap-2">
            <Link href="/">
              <Button variant="ghost" size="sm" data-testid="link-home">
                <Home className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Home</span>
              </Button>
            </Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        <AnimatePresence mode="wait">
          {state === "select" && (
            <motion.div
              key="select"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold">Choose Your Marathon</h2>
                <p className="text-muted-foreground">Test your limits with these endurance challenges</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <Card className="hover-elevate cursor-pointer border-2 border-primary/30" onClick={() => startMarathon("endurance")} data-testid="card-marathon-endurance">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-primary" />
                      Beat Until You Can't
                    </CardTitle>
                    <CardDescription>
                      Hit your balls as long as you can. No cumming allowed.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Stopwatch tracks your time</li>
                      <li>• Self-count your hits</li>
                      <li>• No touching or masturbating</li>
                      <li>• No cumming allowed</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="hover-elevate cursor-pointer border-2 border-orange-500/30" onClick={() => startMarathon("finish")} data-testid="card-marathon-finish">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-orange-500" />
                      Beat Until You Cum
                    </CardTitle>
                    <CardDescription>
                      Keep hitting until you finish. Hands-free only.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Stopwatch tracks your time</li>
                      <li>• Self-count your hits</li>
                      <li>• No touching or masturbating</li>
                      <li>• Must cum to complete</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-yellow-500" />
                      Endurance Leaderboard
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {enduranceLeaderboard && enduranceLeaderboard.length > 0 ? (
                      <div className="space-y-2">
                        {enduranceLeaderboard.slice(0, 5).map((entry, i) => (
                          <div key={entry.id} className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2">
                              <span className="font-bold text-muted-foreground">#{i + 1}</span>
                              <span>{entry.hits} hits</span>
                            </span>
                            <Badge variant="secondary">{entry.score} pts</Badge>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">No entries yet. Be the first!</p>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-orange-500" />
                      Finish Leaderboard
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {finishLeaderboard && finishLeaderboard.length > 0 ? (
                      <div className="space-y-2">
                        {finishLeaderboard.slice(0, 5).map((entry, i) => (
                          <div key={entry.id} className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2">
                              <span className="font-bold text-muted-foreground">#{i + 1}</span>
                              <span>{entry.hits} hits</span>
                            </span>
                            <Badge variant="secondary">{entry.score} pts</Badge>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">No entries yet. Be the first!</p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          )}

          {state === "rules" && (
            <motion.div
              key="rules"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md mx-auto space-y-6"
            >
              <Card className="border-2 border-primary/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-primary" />
                    {marathonType === "endurance" ? "Beat Until You Can't" : "Beat Until You Cum"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold">Rules:</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      {marathonType === "endurance" ? (
                        <>
                          <li>1. Start the stopwatch and begin hitting</li>
                          <li>2. Count your hits yourself</li>
                          <li>3. NO touching or masturbating your penis</li>
                          <li>4. NO cumming allowed</li>
                          <li>5. Stop when you can't continue</li>
                        </>
                      ) : (
                        <>
                          <li>1. Start the stopwatch and begin hitting</li>
                          <li>2. Count your hits yourself</li>
                          <li>3. NO touching or masturbating your penis</li>
                          <li>4. You MUST cum to complete</li>
                          <li>5. Stop the timer when you finish</li>
                        </>
                      )}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-2">
                      <Link2 className="w-4 h-4 text-primary" />
                      <Label htmlFor="tied">Balls tied?</Label>
                    </div>
                    <Switch
                      id="tied"
                      checked={tiedBalls}
                      onCheckedChange={setTiedBalls}
                      data-testid="switch-tied-balls"
                    />
                  </div>

                  {tiedBalls && (
                    <p className="text-sm text-green-500 flex items-center gap-1">
                      <Check className="w-4 h-4" />
                      +2 bonus points, reduced penalty
                    </p>
                  )}

                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1" onClick={resetMarathon} data-testid="button-back">
                      Back
                    </Button>
                    <Button className="flex-1" onClick={beginTimer} data-testid="button-start-marathon">
                      <Play className="w-4 h-4 mr-2" />
                      Start
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {state === "running" && (
            <motion.div
              key="running"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center justify-center min-h-[60vh] space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-xl font-semibold text-muted-foreground">
                  {marathonType === "endurance" ? "Beat Until You Can't" : "Beat Until You Cum"}
                </h2>
                {tiedBalls && (
                  <Badge variant="outline" className="text-green-500 border-green-500">
                    <Link2 className="w-3 h-3 mr-1" />
                    Balls Tied
                  </Badge>
                )}
              </div>

              <motion.div
                className="text-8xl font-mono font-bold text-primary"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                data-testid="text-timer"
              >
                {formatTime(elapsedTime)}
              </motion.div>

              <div className="flex items-center gap-2">
                <Timer className="w-5 h-5 text-muted-foreground animate-pulse" />
                <span className="text-muted-foreground">Counting your time...</span>
              </div>

              <Button 
                size="lg" 
                variant="destructive" 
                onClick={stopTimer}
                className="px-8"
                data-testid="button-stop-marathon"
              >
                <Square className="w-5 h-5 mr-2" />
                Stop
              </Button>

              <p className="text-sm text-muted-foreground text-center max-w-xs">
                {marathonType === "endurance" 
                  ? "Keep going as long as you can. Stop when you can't continue."
                  : "Keep hitting until you cum. Stop the timer when you finish."}
              </p>
            </motion.div>
          )}

          {state === "input" && (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md mx-auto space-y-6"
            >
              <Card className="border-2 border-primary/50">
                <CardHeader>
                  <CardTitle>How many hits?</CardTitle>
                  <CardDescription>
                    Enter the number of hits you counted during the marathon.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="text-sm text-muted-foreground">Time</div>
                    <div className="text-3xl font-mono font-bold text-primary">
                      {formatTime(elapsedTime)}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hits">Number of Hits</Label>
                    <Input
                      id="hits"
                      type="number"
                      min="0"
                      placeholder="Enter hit count"
                      value={hitCount}
                      onChange={(e) => setHitCount(e.target.value)}
                      className="text-center text-2xl h-14"
                      data-testid="input-hit-count"
                    />
                  </div>

                  <Button 
                    className="w-full" 
                    onClick={handleHitSubmit}
                    disabled={!hitCount || parseInt(hitCount) < 0}
                    data-testid="button-submit-hits"
                  >
                    Continue
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {state === "confirm_cum" && (
            <motion.div
              key="confirm_cum"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md mx-auto"
            >
              <Card className="border-2 border-orange-500/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-orange-500" />
                    Confirm Completion
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-center font-medium">
                    Did you successfully cum during this marathon?
                  </p>
                  <p className="text-center text-sm text-muted-foreground">
                    Remember: You must cum hands-free to complete this marathon.
                  </p>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => handleCumConfirmation(false)}
                      data-testid="button-did-not-cum"
                    >
                      <X className="w-4 h-4 mr-2" />
                      No, I didn't
                    </Button>
                    <Button
                      className="flex-1 bg-orange-500 hover:bg-orange-600"
                      onClick={() => handleCumConfirmation(true)}
                      data-testid="button-did-cum"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Yes, I did!
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {state === "questionnaire" && (
            <motion.div
              key="questionnaire"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md mx-auto"
            >
              <Card className="border-2 border-primary/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-primary" />
                    Honesty Check
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {marathonType === "endurance" ? (
                    <div className="space-y-4">
                      <p className="text-center font-medium">
                        Be honest about any rule violations:
                      </p>
                      <div className="flex flex-col gap-3">
                        <Button
                          variant="outline"
                          className="w-full"
                          onClick={() => handleEnduranceQuestionnaire(false, false)}
                          data-testid="button-no-violation"
                        >
                          <Check className="w-4 h-4 mr-2" />
                          I followed all rules
                        </Button>
                        <Button
                          variant="destructive"
                          className="w-full"
                          onClick={() => handleEnduranceQuestionnaire(true, false)}
                          data-testid="button-touched"
                        >
                          I touched/masturbated (1 penalty)
                        </Button>
                        <Button
                          variant="destructive"
                          className="w-full"
                          onClick={() => handleEnduranceQuestionnaire(false, true)}
                          data-testid="button-came"
                        >
                          I came (2 penalties)
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-center font-medium">
                        Did you touch or masturbate your penis during the marathon?
                      </p>
                      <p className="text-center text-sm text-muted-foreground">
                        Remember: Hands-free only means no touching!
                      </p>
                      <div className="flex gap-3">
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={() => handleFinishQuestionnaire(false)}
                          data-testid="button-no-violation"
                        >
                          <Check className="w-4 h-4 mr-2" />
                          No, hands-free
                        </Button>
                        <Button
                          variant="destructive"
                          className="flex-1"
                          onClick={() => handleFinishQuestionnaire(true)}
                          data-testid="button-touched"
                        >
                          <X className="w-4 h-4 mr-2" />
                          Yes, I touched
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {state === "penalty" && penaltyTasks.length > 0 && (
            <motion.div
              key="penalty"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center gap-4"
            >
              <Badge variant="destructive" className="text-lg px-4 py-1">
                Penalty {currentPenaltyIndex + 1} of {penaltyTasks.length}
              </Badge>
              <TaskCard
                task={penaltyTasks[currentPenaltyIndex]}
                onComplete={handlePenaltyComplete}
                onSkip={() => {}}
                isPenalty
              />
            </motion.div>
          )}

          {state === "result" && lastResult && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-md mx-auto"
            >
              <Card className="border-2 border-green-500/50">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Trophy className="w-8 h-8 text-green-500" />
                  </div>
                  <CardTitle>Marathon Complete!</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-3 bg-muted rounded-lg">
                      <div className="text-2xl font-bold text-primary">{lastResult.hits}</div>
                      <div className="text-xs text-muted-foreground">Hits</div>
                    </div>
                    <div className="p-3 bg-muted rounded-lg">
                      <div className="text-2xl font-bold text-primary">{formatTime(lastResult.time)}</div>
                      <div className="text-xs text-muted-foreground">Time</div>
                    </div>
                    <div className="p-3 bg-muted rounded-lg">
                      <div className="text-2xl font-bold text-green-500">{lastResult.score}</div>
                      <div className="text-xs text-muted-foreground">Score</div>
                    </div>
                  </div>

                  {tiedBalls && (
                    <p className="text-sm text-green-500 text-center">+2 bonus for tied balls!</p>
                  )}
                  {hadPenalty && (
                    <p className="text-sm text-destructive text-center">
                      -{tiedBalls ? "1" : "2"} penalty for rule violation
                    </p>
                  )}

                  <Button className="w-full" onClick={resetMarathon} data-testid="button-new-marathon">
                    Start New Marathon
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
