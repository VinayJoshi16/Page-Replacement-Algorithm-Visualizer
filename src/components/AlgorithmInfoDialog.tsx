import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Clock, Layers, Sparkles } from "lucide-react";

interface AlgorithmInfoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AlgorithmInfoDialog = ({ open, onOpenChange }: AlgorithmInfoDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-card/95 backdrop-blur-sm border-primary/20">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Page Replacement Algorithms
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Comprehensive guide to FIFO, LRU, and Optimal algorithms
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="fifo" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-background/50">
            <TabsTrigger value="fifo" className="data-[state=active]:bg-primary/20">
              <Clock className="w-4 h-4 mr-2" />
              FIFO
            </TabsTrigger>
            <TabsTrigger value="lru" className="data-[state=active]:bg-primary/20">
              <Layers className="w-4 h-4 mr-2" />
              LRU
            </TabsTrigger>
            <TabsTrigger value="optimal" className="data-[state=active]:bg-primary/20">
              <Sparkles className="w-4 h-4 mr-2" />
              Optimal
            </TabsTrigger>
          </TabsList>

          {/* FIFO Tab */}
          <TabsContent value="fifo" className="space-y-4 mt-4">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
              <h3 className="text-xl font-semibold text-foreground mb-3">Definition</h3>
              <p className="text-muted-foreground leading-relaxed">
                FIFO (First In First Out) is the simplest page replacement algorithm. It replaces the oldest page in memory - the one that has been in memory the longest. This algorithm maintains a queue of pages in the order they arrived.
              </p>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
              <h3 className="text-xl font-semibold text-foreground mb-3">How It Works</h3>
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                <li>Pages are stored in a queue based on their arrival time</li>
                <li>When a page fault occurs and memory is full, the page at the front of the queue (oldest) is removed</li>
                <li>The new page is added to the back of the queue</li>
                <li>No consideration is given to how frequently or recently a page was used</li>
              </ol>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
              <h3 className="text-xl font-semibold text-foreground mb-3">Algorithm Pseudocode</h3>
              <div className="bg-background/80 p-4 rounded-lg font-mono text-sm text-muted-foreground">
                <pre>{`for each page in reference_string:
    if page exists in frames:
        page_hit++
    else:
        page_fault++
        if frames_not_full:
            add page to first empty frame
        else:
            replace oldest page (front of queue)
            add new page to back of queue`}</pre>
              </div>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-accent/20 border-l-4">
              <h3 className="text-xl font-semibold text-foreground mb-3">Important Notes</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Belady's Anomaly:</strong> FIFO can suffer from this phenomenon where increasing the number of frames can actually increase page faults</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Time Complexity:</strong> O(1) for each page reference operation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Advantages:</strong> Simple to implement and understand, minimal overhead</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Disadvantages:</strong> Doesn't consider page usage patterns, may replace frequently used pages</span>
                </li>
              </ul>
            </Card>
          </TabsContent>

          {/* LRU Tab */}
          <TabsContent value="lru" className="space-y-4 mt-4">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
              <h3 className="text-xl font-semibold text-foreground mb-3">Definition</h3>
              <p className="text-muted-foreground leading-relaxed">
                LRU (Least Recently Used) replaces the page that has not been used for the longest period of time. This algorithm assumes that pages that have been heavily used in the past are likely to be used again in the near future.
              </p>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
              <h3 className="text-xl font-semibold text-foreground mb-3">How It Works</h3>
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                <li>Each page maintains a timestamp of its last access time</li>
                <li>When a page is referenced, its timestamp is updated to the current time</li>
                <li>On page fault with full memory, the page with the oldest timestamp is replaced</li>
                <li>This ensures recently accessed pages stay in memory longer</li>
              </ol>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
              <h3 className="text-xl font-semibold text-foreground mb-3">Algorithm Pseudocode</h3>
              <div className="bg-background/80 p-4 rounded-lg font-mono text-sm text-muted-foreground">
                <pre>{`for each page at time t:
    if page exists in frames:
        page_hit++
        update last_used_time[page] = t
    else:
        page_fault++
        if frames_not_full:
            add page to empty frame
            last_used_time[page] = t
        else:
            find page with minimum last_used_time
            replace that page
            last_used_time[new_page] = t`}</pre>
              </div>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-accent/20 border-l-4">
              <h3 className="text-xl font-semibold text-foreground mb-3">Important Notes</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Stack Algorithm:</strong> LRU is a stack algorithm and doesn't suffer from Belady's Anomaly</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Time Complexity:</strong> O(n) for finding LRU page, can be optimized to O(1) with proper data structures</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Advantages:</strong> Better performance than FIFO, considers usage patterns, widely used in practice</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Disadvantages:</strong> More complex to implement, requires tracking timestamps or counters</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Implementation:</strong> Can use doubly linked list + hash map for O(1) operations</span>
                </li>
              </ul>
            </Card>
          </TabsContent>

          {/* Optimal Tab */}
          <TabsContent value="optimal" className="space-y-4 mt-4">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
              <h3 className="text-xl font-semibold text-foreground mb-3">Definition</h3>
              <p className="text-muted-foreground leading-relaxed">
                Optimal (also called Belady's Algorithm or MIN) replaces the page that will not be used for the longest period of time in the future. This algorithm provides the lowest possible page fault rate for any given page reference string.
              </p>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
              <h3 className="text-xl font-semibold text-foreground mb-3">How It Works</h3>
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                <li>Looks ahead in the reference string to see when each page will be used next</li>
                <li>When a page fault occurs, identifies which page in memory will not be used for the longest time</li>
                <li>Replaces that page with the new page</li>
                <li>If a page will never be used again, it's replaced immediately</li>
              </ol>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10">
              <h3 className="text-xl font-semibold text-foreground mb-3">Algorithm Pseudocode</h3>
              <div className="bg-background/80 p-4 rounded-lg font-mono text-sm text-muted-foreground">
                <pre>{`for each page at position i:
    if page exists in frames:
        page_hit++
    else:
        page_fault++
        if frames_not_full:
            add page to empty frame
        else:
            for each frame_page:
                find next_use in reference_string[i+1:]
                if not found: next_use = infinity
            replace page with farthest next_use
            add new page to that frame`}</pre>
              </div>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-accent/20 border-l-4">
              <h3 className="text-xl font-semibold text-foreground mb-3">Important Notes</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Theoretical Only:</strong> Cannot be implemented in real systems as it requires future knowledge</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Benchmark:</strong> Used as a performance benchmark to compare other algorithms against</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Lowest Page Faults:</strong> Guarantees the minimum number of page faults for any reference string</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Time Complexity:</strong> O(n²) where n is the number of frames (needs to look ahead for each page)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>No Belady's Anomaly:</strong> Being optimal, it never exhibits anomalous behavior</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Practical Use:</strong> Helps evaluate efficiency of practical algorithms like LRU and FIFO</span>
                </li>
              </ul>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default AlgorithmInfoDialog;
