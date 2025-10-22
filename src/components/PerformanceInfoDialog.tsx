import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { BarChart3, TrendingUp, AlertCircle, Target } from "lucide-react";

interface PerformanceInfoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const PerformanceInfoDialog = ({ open, onOpenChange }: PerformanceInfoDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-card/95 backdrop-blur-sm border-primary/20">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Performance Metrics
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Understanding page faults, hit ratios, and efficiency scores
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">What is a Page Fault?</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              A <strong>page fault</strong> occurs when a program tries to access a page that is not currently in main memory (RAM). The operating system must then retrieve the page from secondary storage (disk), which is significantly slower than accessing RAM.
            </p>
            <div className="bg-background/80 p-4 rounded-lg">
              <p className="text-muted-foreground mb-2"><strong>Formula:</strong></p>
              <p className="font-mono text-sm text-foreground">Page Fault Rate = (Total Page Faults / Total Page References) × 100%</p>
            </div>
            <div className="mt-4 space-y-2 text-muted-foreground">
              <p className="flex items-start gap-2">
                <span className="text-destructive font-bold">⚠</span>
                <span><strong>Impact:</strong> Each page fault can cause delays of 1-10 milliseconds</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-destructive font-bold">⚠</span>
                <span><strong>Goal:</strong> Minimize page faults to improve system performance</span>
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Target className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">What is a Page Hit?</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              A <strong>page hit</strong> (also called a page success) occurs when a program requests a page that is already present in main memory. No disk access is needed, making this operation extremely fast.
            </p>
            <div className="bg-background/80 p-4 rounded-lg">
              <p className="text-muted-foreground mb-2"><strong>Relationship:</strong></p>
              <p className="font-mono text-sm text-foreground mb-2">Page Hits + Page Faults = Total Page References</p>
              <p className="font-mono text-sm text-foreground">Page Hit Count = Total References - Page Fault Count</p>
            </div>
            <div className="mt-4 space-y-2 text-muted-foreground">
              <p className="flex items-start gap-2">
                <span className="text-green-500 font-bold">✓</span>
                <span><strong>Performance:</strong> Page hits are serviced in nanoseconds (RAM access)</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-green-500 font-bold">✓</span>
                <span><strong>Ideal:</strong> Higher page hit count means better algorithm performance</span>
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Hit Ratio & Miss Ratio</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The <strong>hit ratio</strong> is the percentage of memory accesses that result in page hits. The <strong>miss ratio</strong> (or fault ratio) is the percentage that result in page faults.
            </p>
            <div className="bg-background/80 p-4 rounded-lg space-y-3">
              <div>
                <p className="text-muted-foreground mb-1"><strong>Hit Ratio Formula:</strong></p>
                <p className="font-mono text-sm text-foreground">Hit Ratio = (Page Hits / Total References) × 100%</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1"><strong>Miss Ratio Formula:</strong></p>
                <p className="font-mono text-sm text-foreground">Miss Ratio = (Page Faults / Total References) × 100%</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1"><strong>Relationship:</strong></p>
                <p className="font-mono text-sm text-foreground">Hit Ratio + Miss Ratio = 100%</p>
              </div>
            </div>
            <div className="mt-4 p-4 bg-accent/10 rounded-lg border border-accent/20">
              <p className="text-muted-foreground">
                <strong>Example:</strong> If you have 80 page hits and 20 page faults out of 100 references:<br/>
                Hit Ratio = 80/100 = <span className="text-green-500 font-semibold">80%</span><br/>
                Miss Ratio = 20/100 = <span className="text-destructive font-semibold">20%</span>
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Efficiency Score</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The <strong>efficiency score</strong> is a normalized metric (0-100) that indicates how well an algorithm is performing. Higher scores indicate better performance with fewer page faults.
            </p>
            <div className="bg-background/80 p-4 rounded-lg space-y-3">
              <div>
                <p className="text-muted-foreground mb-1"><strong>Calculation Method:</strong></p>
                <p className="font-mono text-sm text-foreground">Efficiency = (1 - Page Fault Rate) × 100</p>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-3 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                <span className="text-2xl">🏆</span>
                <div>
                  <p className="font-semibold text-foreground">90-100%: Excellent</p>
                  <p className="text-sm text-muted-foreground">Very few page faults, optimal performance</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-primary/10 rounded-lg border border-primary/20">
                <span className="text-2xl">👍</span>
                <div>
                  <p className="font-semibold text-foreground">70-89%: Good</p>
                  <p className="text-sm text-muted-foreground">Acceptable performance, room for improvement</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                <span className="text-2xl">⚠️</span>
                <div>
                  <p className="font-semibold text-foreground">50-69%: Fair</p>
                  <p className="text-sm text-muted-foreground">High page fault rate, consider optimization</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-destructive/10 rounded-lg border border-destructive/20">
                <span className="text-2xl">❌</span>
                <div>
                  <p className="font-semibold text-foreground">Below 50%: Poor</p>
                  <p className="text-sm text-muted-foreground">Excessive page faults, significant performance impact</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-accent/20 border-l-4">
            <h3 className="text-xl font-semibold text-foreground mb-3">Key Performance Factors</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">•</span>
                <span><strong>Number of Frames:</strong> More frames generally reduce page faults (except Belady's Anomaly in FIFO)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">•</span>
                <span><strong>Reference String Pattern:</strong> Locality of reference (temporal and spatial) affects performance</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">•</span>
                <span><strong>Algorithm Choice:</strong> LRU typically outperforms FIFO; Optimal is the theoretical best</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">•</span>
                <span><strong>Working Set Size:</strong> If working set {`>`} available frames, thrashing can occur</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">•</span>
                <span><strong>Real-World Impact:</strong> A 1% reduction in page fault rate can significantly improve system responsiveness</span>
              </li>
            </ul>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PerformanceInfoDialog;
