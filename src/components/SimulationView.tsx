import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SimulationResult } from "@/utils/algorithms";
import MemoryFrame from "./MemoryFrame";
import ResultsSummary from "./ResultsSummary";
import { Play, Pause, SkipForward, SkipBack } from "lucide-react";

interface SimulationViewProps {
  results: SimulationResult[];
}

const SimulationView = ({ results }: SimulationViewProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1000);

  const maxSteps = Math.max(...results.map((r) => r.steps.length));
  const currentResult = results[0];

  useEffect(() => {
    if (isPlaying && currentStep < maxSteps - 1) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, speed);
      return () => clearTimeout(timer);
    } else if (currentStep >= maxSteps - 1) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, maxSteps, speed]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    if (currentStep < maxSteps - 1) {
      setCurrentStep((prev) => prev + 1);
      setIsPlaying(false);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
      setIsPlaying(false);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  return (
    <div className="space-y-8">
      {/* Results Summary */}
      <ResultsSummary results={results} />

      {/* Simulation Controls */}
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-border">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-foreground">
            Step-by-Step Visualization
          </h2>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Speed:</span>
            <select
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="px-3 py-1 rounded-lg bg-background border border-border text-foreground"
            >
              <option value={2000}>0.5x</option>
              <option value={1000}>1x</option>
              <option value={500}>2x</option>
              <option value={250}>4x</option>
            </select>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <Button
            variant="outline"
            size="icon"
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="border-border hover:border-primary"
          >
            <SkipBack className="w-4 h-4" />
          </Button>
          <Button
            onClick={handlePlayPause}
            disabled={currentStep >= maxSteps - 1}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 mr-2" />
            ) : (
              <Play className="w-4 h-4 mr-2" />
            )}
            {isPlaying ? "Pause" : "Play"}
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handleNext}
            disabled={currentStep >= maxSteps - 1}
            className="border-border hover:border-primary"
          >
            <SkipForward className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            onClick={handleReset}
            className="border-border hover:border-primary"
          >
            Reset
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Step {currentStep + 1}</span>
            <span>of {maxSteps}</span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-primary"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / maxSteps) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Visualizations for each algorithm */}
        <div className="space-y-8">
          {results.map((result, index) => {
            const step = result.steps[currentStep];
            if (!step) return null;

            return (
              <motion.div
                key={result.algorithm}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-foreground">
                    {result.algorithm}
                  </h3>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">
                      Current Page: <span className="text-foreground font-semibold">{step.page}</span>
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        step.isPageFault
                          ? "bg-destructive/20 text-destructive"
                          : "bg-success/20 text-success"
                      }`}
                    >
                      {step.isPageFault ? "Page Fault" : "Page Hit"}
                    </span>
                  </div>
                </div>

                <div className="flex gap-4 flex-wrap">
                  <AnimatePresence mode="wait">
                    {step.frames.map((page, frameIndex) => (
                      <MemoryFrame
                        key={frameIndex}
                        page={page}
                        isReplaced={step.replacedIndex === frameIndex}
                        isPageFault={step.isPageFault}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

export default SimulationView;
