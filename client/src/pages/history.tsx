import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowLeft, History as HistoryIcon, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { HistoryList } from "@/components/history-list";
import { StatsDisplay } from "@/components/stats-display";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Zap } from "lucide-react";
import type { CompletedTask, UserStats } from "@shared/schema";

export default function HistoryPage() {
  const { data: history, isLoading: historyLoading } = useQuery<CompletedTask[]>({
    queryKey: ["/api/history"],
  });

  const { data: stats, isLoading: statsLoading } = useQuery<UserStats>({
    queryKey: ["/api/stats"],
  });

  const isLoading = historyLoading || statsLoading;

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
