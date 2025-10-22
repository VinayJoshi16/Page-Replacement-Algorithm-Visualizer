import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Cpu, Zap, BarChart3 } from "lucide-react";
import { useState } from "react";
import AlgorithmInfoDialog from "@/components/AlgorithmInfoDialog";
import VisualizationInfoDialog from "@/components/VisualizationInfoDialog";
import PerformanceInfoDialog from "@/components/PerformanceInfoDialog";

const Index = () => {
  const navigate = useNavigate();
  const [isAlgorithmInfoOpen, setIsAlgorithmInfoOpen] = useState(false);
  const [isVisualizationInfoOpen, setIsVisualizationInfoOpen] = useState(false);
  const [isPerformanceInfoOpen, setIsPerformanceInfoOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Animated background gradient */}
      <div className="fixed inset-0 bg-gradient-secondary opacity-50" />
      <div className="fixed inset-0 bg-gradient-hero" />
      
      <div className="relative z-10 container mx-auto px-4 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8 max-w-4xl mx-auto"
        >
          {/* Hero Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-primary/20"
          >
            <Cpu className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Operating System Memory Management
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold bg-gradient-primary bg-clip-text text-transparent leading-tight"
          >
            Page Replacement
            <br />
            Algorithm Visualizer
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Explore how operating systems manage memory with interactive simulations of FIFO, LRU, and Optimal algorithms
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="pt-4"
          >
            <Button
              size="lg"
              onClick={() => navigate("/simulator")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg rounded-xl shadow-glow hover:shadow-card transition-all duration-300 hover:scale-105"
            >
              <Zap className="w-5 h-5 mr-2" />
              Get Started
            </Button>
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="grid md:grid-cols-3 gap-6 pt-16"
          >
            {[
              {
                icon: Cpu,
                title: "Interactive Visualization",
                description: "Watch page replacements happen in real-time with smooth animations",
                onClick: () => setIsVisualizationInfoOpen(true),
              },
              {
                icon: Zap,
                title: "Multiple Algorithms",
                description: "Compare FIFO, LRU, and Optimal algorithms side by side",
                onClick: () => setIsAlgorithmInfoOpen(true),
              },
              {
                icon: BarChart3,
                title: "Performance Metrics",
                description: "Analyze page faults, hit ratios, and efficiency scores",
                onClick: () => setIsPerformanceInfoOpen(true),
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + index * 0.1, duration: 0.6 }}
                onClick={feature.onClick}
                className="group p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-card cursor-pointer hover:scale-105"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="fixed top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-glow-pulse" />
      <div className="fixed bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Info Dialogs */}
      <AlgorithmInfoDialog open={isAlgorithmInfoOpen} onOpenChange={setIsAlgorithmInfoOpen} />
      <VisualizationInfoDialog open={isVisualizationInfoOpen} onOpenChange={setIsVisualizationInfoOpen} />
      <PerformanceInfoDialog open={isPerformanceInfoOpen} onOpenChange={setIsPerformanceInfoOpen} />
    </div>
  );
};

export default Index;
