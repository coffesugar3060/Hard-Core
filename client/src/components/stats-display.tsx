import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Flame, Target, Star, TrendingUp } from "lucide-react";
import { CATEGORY_LABELS } from "@/lib/tasks";
import type { UserStats } from "@shared/schema";

interface StatsDisplayProps {
  stats: UserStats;
}

export function StatsDisplay({ stats }: StatsDisplayProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/30">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
            <Target className="w-4 h-4" />
            Completed
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold" data-testid="text-total-completed">
            {stats.totalTasksCompleted}
          </div>
          <p className="text-xs text-muted-foreground">tasks total</p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-orange-500/20 to-orange-500/5 border-orange-500/30">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
            <Flame className="w-4 h-4" />
            Streak
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold" data-testid="text-current-streak">
            {stats.currentStreak}
          </div>
          <p className="text-xs text-muted-foreground">days active</p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-yellow-500/20 to-yellow-500/5 border-yellow-500/30">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
            <Trophy className="w-4 h-4" />
            Best Streak
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold" data-testid="text-longest-streak">
            {stats.longestStreak}
          </div>
          <p className="text-xs text-muted-foreground">days record</p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-500/20 to-purple-500/5 border-purple-500/30">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
            <Star className="w-4 h-4" />
            Favorite
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-xl font-bold truncate" data-testid="text-favorite-category">
            {stats.favoriteCategory
              ? CATEGORY_LABELS[stats.favoriteCategory]
              : "N/A"}
          </div>
          <p className="text-xs text-muted-foreground">category</p>
        </CardContent>
      </Card>
    </div>
  );
}
