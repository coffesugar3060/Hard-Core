import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowLeft, History as HistoryIcon, Loader2, Trophy, Clock, Target } from "lucide-react";
import { Link } from "wouter";
import { HistoryList } from "@/components/history-list";
import { StatsDisplay } from "@/components/stats-display";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import { Zap } from "lucide-react";
import type { CompletedTask, UserStats, MarathonResult } from "@shared/schema";

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function HistoryPage() {
  const { data: history, isLoading: historyLoading } = useQuery<CompletedTask[]>({
    queryKey: ["/api/history"],
  });

  const { data: stats, isLoading: statsLoading } = useQuery<UserStats>({
    queryKey: ["/api/stats"],
  });

  const { data: marathonHistory, isLoading: marathonLoading } = useQuery<MarathonResult[]>({
    queryKey: ["/api/marathon/history"],
  });

  const isLoading = historyLoading || statsLoading || marathonLoading;

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold hidden sm:block">History</h1>
            </div>
          </div>
          
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-2"
        >
          <h2 className="text-3xl sm:text-4xl font-bold flex items-center justify-center gap-2">
            <HistoryIcon className="w-8 h-8 text-primary" />
            Your Progress
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Track your completed challenges and see your statistics.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {stats && <StatsDisplay stats={stats} />}

            {marathonHistory && marathonHistory.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-yellow-500" />
                      Marathon History
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {marathonHistory.map((marathon) => (
                        <div
                          key={marathon.id}
                          className="flex items-center justify-between p-3 bg-muted rounded-lg"
                          data-testid={`marathon-entry-${marathon.id}`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              marathon.type === "endurance" ? "bg-primary/20" : "bg-orange-500/20"
                            }`}>
                              {marathon.type === "endurance" ? (
                                <Target className="w-5 h-5 text-primary" />
                              ) : (
                                <Zap className="w-5 h-5 text-orange-500" />
                              )}
                            </div>
                            <div>
                              <div className="font-medium">
                                {marathon.type === "endurance" ? "Beat Until You Can't" : "Beat Until You Cum"}
                              </div>
                              <div className="text-sm text-muted-foreground flex items-center gap-3">
                                <span className="flex items-center gap-1">
                                  <Target className="w-3 h-3" />
                                  {marathon.hits} hits
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {formatTime(marathon.durationSeconds)}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant={marathon.hadPenalty ? "destructive" : "secondary"}>
                              {marathon.score} pts
                            </Badge>
                            <div className="text-xs text-muted-foreground mt-1">
                              {formatDate(marathon.completedAt)}
                            </div>
                            {marathon.tiedBalls && (
                              <Badge variant="outline" className="text-xs text-green-500 border-green-500 mt-1">
                                Tied
                              </Badge>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <HistoryList history={history || []} />
            </motion.div>
          </>
        )}
      </main>
    </div>
  );
}
