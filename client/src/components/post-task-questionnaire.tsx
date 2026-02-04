import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, Check, X, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type QuestionStep = "touched" | "came" | "red" | "done";

interface PostTaskQuestionnaireProps {
  onPenaltyTasks: (count: number) => void;
  onContinue: () => void;
  onFinish: () => void;
  hitCount?: number;
}

export function PostTaskQuestionnaire({
  onPenaltyTasks,
  onContinue,
  onFinish,
  hitCount,
}: PostTaskQuestionnaireProps) {
  const [step, setStep] = useState<QuestionStep>("touched");

  const handleTouchedAnswer = (touched: boolean) => {
    if (touched) {
      onPenaltyTasks(1);
    } else {
      setStep("came");
    }
  };

  const handleCameAnswer = (came: boolean) => {
    if (came) {
      onPenaltyTasks(2);
    } else {
      setStep("red");
    }
  };

  const handleRedAnswer = (red: boolean) => {
    if (red) {
      setStep("done");
    } else {
      onContinue();
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="w-full max-w-md"
      >
        <Card className="border-2 border-primary/50">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <AlertTriangle className="w-5 h-5 text-primary" />
              Questionnaire
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {hitCount !== undefined && hitCount > 0 && (
              <div className="p-4 bg-muted rounded-lg text-center">
                <div className="text-3xl font-bold text-primary">{hitCount}</div>
                <div className="text-sm text-muted-foreground">hits performed</div>
              </div>
            )}

            {step === "touched" && (
              <div className="space-y-4">
                <p className="text-center font-medium">
                  Did you touch or masturbate your penis during the task?
                </p>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleTouchedAnswer(false)}
                    data-testid="button-touched-no"
                  >
                    <X className="w-4 h-4 mr-2" />
                    No
                  </Button>
                  <Button
                    variant="destructive"
                    className="flex-1"
                    onClick={() => handleTouchedAnswer(true)}
                    data-testid="button-touched-yes"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Yes
                  </Button>
                </div>
              </div>
            )}

            {step === "came" && (
              <div className="space-y-4">
                <p className="text-center font-medium">
                  Did your penis cum during the task?
                </p>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleCameAnswer(false)}
                    data-testid="button-came-no"
                  >
                    <X className="w-4 h-4 mr-2" />
                    No
                  </Button>
                  <Button
                    variant="destructive"
                    className="flex-1"
                    onClick={() => handleCameAnswer(true)}
                    data-testid="button-came-yes"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Yes
                  </Button>
                </div>
              </div>
            )}

            {step === "red" && (
              <div className="space-y-4">
                <p className="text-center font-medium">
                  Are your balls red?
                </p>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleRedAnswer(false)}
                    data-testid="button-red-no"
                  >
                    <X className="w-4 h-4 mr-2" />
                    No
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={() => handleRedAnswer(true)}
                    data-testid="button-red-yes"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Yes
                  </Button>
                </div>
              </div>
            )}

            {step === "done" && (
              <div className="space-y-4 text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-green-500/20 flex items-center justify-center">
                  <Check className="w-8 h-8 text-green-500" />
                </div>
                <p className="font-medium text-lg">
                  Great job! You're done for today.
                </p>
                <p className="text-sm text-muted-foreground">
                  Come back tomorrow for more challenges!
                </p>
                <Button 
                  className="w-full" 
                  onClick={onFinish}
                  data-testid="button-finish-session"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Finish Session
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}
