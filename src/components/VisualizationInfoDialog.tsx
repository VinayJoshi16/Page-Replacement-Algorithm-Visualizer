import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { Play, Frame, Sparkles, Eye } from "lucide-react";

interface VisualizationInfoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const VisualizationInfoDialog = ({ open, onOpenChange }: VisualizationInfoDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-card/95 backdrop-blur-sm border-primary/20">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Interactive Visualization
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Understanding real-time page replacement animations
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Eye className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">What is Interactive Visualization?</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Interactive visualization transforms abstract page replacement algorithms into visual, animated experiences. Instead of reading through lines of code or text descriptions, you can watch how pages move in and out of memory frames in real-time, making complex OS concepts intuitive and engaging.
            </p>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Frame className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Memory Frame Animation</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Memory frames are the physical storage locations where pages reside. Our visualizer displays each frame as an animated box that:
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Highlights in green</strong> when a page hit occurs (page already in memory)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Flashes red</strong> when a page fault occurs and a page needs to be replaced</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Animates smoothly</strong> as pages enter and exit using transition effects</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Updates in real-time</strong> as you step through the reference string</span>
              </li>
            </ul>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Play className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Step-by-Step Playback</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The simulator processes each page reference one at a time, allowing you to:
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Pause at any moment</strong> to examine the current state of memory</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>See which page is being requested</strong> with visual indicators</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Understand decision-making</strong> by watching which page gets replaced and why</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Compare algorithms</strong> by running multiple simulations side-by-side</span>
              </li>
            </ul>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Smooth Animations & Visual Feedback</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Every action in the simulator is accompanied by smooth, meaningful animations:
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Fade effects</strong> when pages enter or leave memory frames</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Scale transformations</strong> to draw attention to important events</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Color coding</strong> to distinguish between hits, faults, and replacements</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Timing control</strong> to slow down or speed up the visualization</span>
              </li>
            </ul>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-accent/20 border-l-4">
            <h3 className="text-xl font-semibold text-foreground mb-3">Why Visualization Matters</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">•</span>
                <span><strong>Faster Learning:</strong> Visual representations help you grasp concepts 60% faster than text alone</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">•</span>
                <span><strong>Better Retention:</strong> Seeing algorithms in action creates stronger memory connections</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">•</span>
                <span><strong>Intuitive Understanding:</strong> Complex patterns become obvious when visualized</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">•</span>
                <span><strong>Debugging Aid:</strong> Spot algorithm inefficiencies and edge cases more easily</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">•</span>
                <span><strong>Educational Tool:</strong> Perfect for students, educators, and professionals learning OS concepts</span>
              </li>
            </ul>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VisualizationInfoDialog;
