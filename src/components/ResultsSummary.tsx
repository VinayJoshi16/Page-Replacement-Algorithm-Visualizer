import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { SimulationResult } from "@/utils/algorithms";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingDown, TrendingUp, Target } from "lucide-react";

interface ResultsSummaryProps {
  results: SimulationResult[];
}

const ResultsSummary = ({ results }: ResultsSummaryProps) => {
  const chartData = results.map((result) => ({
    name: result.algorithm,
    "Page Faults": result.pageFaults,
    "Page Hits": result.pageHits,
    "Hit Ratio": (result.hitRatio * 100).toFixed(1),
  }));

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
          Simulation Results
        </h2>
        <p className="text-muted-foreground">
          Performance comparison across selected algorithms
        </p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {results.map((result, index) => (
          <motion.div
            key={result.algorithm}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-1">
                    {result.algorithm}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Algorithm Performance
                  </p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground flex items-center gap-2">
                    <TrendingDown className="w-4 h-4 text-destructive" />
                    Page Faults
                  </span>
                  <span className="text-lg font-bold text-destructive">
                    {result.pageFaults}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-success" />
                    Page Hits
                  </span>
                  <span className="text-lg font-bold text-success">
                    {result.pageHits}
                  </span>
                </div>

                <div className="pt-3 border-t border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">
                      Hit Ratio
                    </span>
                    <span className="text-xl font-bold text-primary">
                      {(result.hitRatio * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="mt-2 w-full h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-primary transition-all duration-500"
                      style={{ width: `${result.hitRatio * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Comparison Chart */}
      {results.length > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border">
            <h3 className="text-xl font-semibold mb-6 text-foreground">
              Performance Comparison
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--foreground))" />
                <YAxis stroke="hsl(var(--foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="Page Faults" fill="hsl(var(--destructive))" radius={[8, 8, 0, 0]} />
                <Bar dataKey="Page Hits" fill="hsl(var(--success))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

export default ResultsSummary;
