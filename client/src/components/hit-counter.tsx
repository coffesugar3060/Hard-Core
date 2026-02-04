import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, RotateCcw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface HitCounterProps {
  targetReps: number;
  onCountChange: (count: number) => void;
}

export function HitCounter({ targetReps, onCountChange }: HitCounterProps) {
  const [count, setCount] = useState(0);

  const increment = () => {
    const newCount = count + 1;
    setCount(newCount);
    onCountChange(newCount);
  };

  const decrement = () => {
    if (count > 0) {
      const newCount = count - 1;
      setCount(newCount);
      onCountChange(newCount);
    }
  };

  const reset = () => {
    setCount(0);
    onCountChange(0);
  };

  const progress = Math.min((count / targetReps) * 100, 100);
  const isComplete = count >= targetReps;

  return (
    <Card className={`border-2 ${isComplete ? "border-green-500" : "border-primary/30"}`}>
      <CardContent className="p-4 space-y-4">
        <div className="text-center">
          <div className="text-sm text-muted-foreground mb-1">Hit Counter</div>
          <motion.div
            key={count}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className={`text-4xl font-bold ${isComplete ? "text-green-500" : "text-primary"}`}
          >
            {count}
          </motion.div>
          <div className="text-sm text-muted-foreground">
            / {targetReps} target
          </div>
        </div>

        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            className={`h-full ${isComplete ? "bg-green-500" : "bg-primary"}`}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={decrement}
            disabled={count === 0}
            className="flex-1"
            data-testid="button-decrement"
          >
            <Minus className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            onClick={increment}
            className="flex-[2]"
            data-testid="button-increment"
          >
            <Plus className="w-4 h-4 mr-1" />
            Hit
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={reset}
            data-testid="button-reset-counter"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
