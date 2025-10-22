import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Play, RotateCcw } from "lucide-react";
import AlgorithmCard from "@/components/AlgorithmCard";
import SimulationView from "@/components/SimulationView";
import { Algorithm, runSimulation, SimulationResult } from "@/utils/algorithms";
import { toast } from "sonner";

const Simulator = () => {
  const navigate = useNavigate();
  const [selectedAlgorithms, setSelectedAlgorithms] = useState<Algorithm[]>([]);
  const [frameCount, setFrameCount] = useState<number>(3);
  const [referenceString, setReferenceString] = useState<string>("7,0,1,2,0,3,0,4,2,3,0,3,2");
  const [results, setResults] = useState<SimulationResult[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);

  const toggleAlgorithm = (algorithm: Algorithm) => {
    setSelectedAlgorithms((prev) =>
      prev.includes(algorithm)
        ? prev.filter((a) => a !== algorithm)
        : [...prev, algorithm]
    );
  };

  const handleSimulate = () => {
    if (selectedAlgorithms.length === 0) {
      toast.error("Please select at least one algorithm");
      return;
    }

    if (frameCount < 1 || frameCount > 10) {
      toast.error("Frame count must be between 1 and 10");
      return;
    }

    const pages = referenceString
      .split(",")
      .map((s) => parseInt(s.trim()))
      .filter((n) => !isNaN(n));

    if (pages.length === 0) {
      toast.error("Please enter a valid reference string");
      return;
    }

    setIsSimulating(true);
    const simulationResults = selectedAlgorithms.map((algorithm) =>
      runSimulation(algorithm, pages, frameCount)
    );
    setResults(simulationResults);
    toast.success("Simulation started!");
  };

  const handleReset = () => {
    setResults([]);
    setIsSimulating(false);
    setSelectedAlgorithms([]);
    toast.info("Simulation reset");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed inset-0 bg-gradient-secondary opacity-30" />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="text-foreground hover:text-primary"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          
          {isSimulating && (
            <Button
              variant="outline"
              onClick={handleReset}
              className="border-border hover:border-primary"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          )}
        </motion.div>

        {!isSimulating ? (
          <>
            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                Configure Your Simulation
              </h1>
              <p className="text-lg text-muted-foreground">
                Select algorithms and set parameters to begin
              </p>
            </motion.div>

            {/* Algorithm Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <h2 className="text-2xl font-semibold mb-6 text-foreground">
                Choose Algorithm(s)
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <AlgorithmCard
                  name="FIFO"
                  title="First In First Out"
                  description="Replaces the oldest page in memory. Simple but may not always be optimal."
                  selected={selectedAlgorithms.includes("FIFO")}
                  onSelect={() => toggleAlgorithm("FIFO")}
                />
                <AlgorithmCard
                  name="LRU"
                  title="Least Recently Used"
                  description="Replaces the page that hasn't been used for the longest time. Often performs well."
                  selected={selectedAlgorithms.includes("LRU")}
                  onSelect={() => toggleAlgorithm("LRU")}
                />
                <AlgorithmCard
                  name="Optimal"
                  title="Optimal Algorithm"
                  description="Replaces the page that won't be used for the longest time. Best performance but impractical."
                  selected={selectedAlgorithms.includes("Optimal")}
                  onSelect={() => toggleAlgorithm("Optimal")}
                />
              </div>
            </motion.div>

            {/* Configuration */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-border">
                <h2 className="text-2xl font-semibold mb-6 text-foreground">
                  Configuration
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="frames" className="text-foreground">
                      Number of Frames
                    </Label>
                    <Input
                      id="frames"
                      type="number"
                      min="1"
                      max="10"
                      value={frameCount}
                      onChange={(e) => setFrameCount(parseInt(e.target.value) || 3)}
                      className="bg-background border-border"
                    />
                    <p className="text-sm text-muted-foreground">
                      Memory frames available (1-10)
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reference" className="text-foreground">
                      Reference String
                    </Label>
                    <Input
                      id="reference"
                      type="text"
                      value={referenceString}
                      onChange={(e) => setReferenceString(e.target.value)}
                      placeholder="e.g., 7,0,1,2,0,3,0,4"
                      className="bg-background border-border"
                    />
                    <p className="text-sm text-muted-foreground">
                      Comma-separated page numbers
                    </p>
                  </div>
                </div>

                <Button
                  onClick={handleSimulate}
                  className="mt-6 w-full md:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg rounded-xl shadow-glow"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Run Simulation
                </Button>
              </Card>
            </motion.div>
          </>
        ) : (
          <SimulationView results={results} />
        )}
      </div>
    </div>
  );
};

export default Simulator;
