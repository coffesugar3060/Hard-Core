import { format, parseISO } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Star, Clock, Repeat } from "lucide-react";
import {
  CATEGORY_COLORS,
  CATEGORY_LABELS,
  INTENSITY_COLORS,
  INTENSITY_LABELS,
  formatDuration,
} from "@/lib/tasks";
import type { CompletedTask } from "@shared/schema";

interface HistoryListProps {
  history: CompletedTask[];
}

export function HistoryList({ history }: HistoryListProps) {
  if (history.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">
            No completed tasks yet. Spin the wheel to get started!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Recent History
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-4">
            {history.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg"
                data-testid={`history-item-${item.id}`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <h4 className="font-semibold">{item.task.title}</h4>
                    <span className="text-xs text-muted-foreground">
                      {format(parseISO(item.completedAt), "MMM d, h:mm a")}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                    {item.task.description}
                  </p>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <Badge
                      className="text-xs text-white"
                      style={{ backgroundColor: CATEGORY_COLORS[item.task.category] }}
                    >
                      {CATEGORY_LABELS[item.task.category]}
                    </Badge>
                    <Badge
                      className="text-xs text-white"
                      style={{ backgroundColor: INTENSITY_COLORS[item.task.intensity] }}
                    >
                      {INTENSITY_LABELS[item.task.intensity]}
                    </Badge>
                    {item.task.reps && (
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Repeat className="w-3 h-3" />
                        {item.task.reps}
                      </span>
                    )}
                    {item.task.duration && (
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDuration(item.task.duration)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= item.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-muted-foreground/30"
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
