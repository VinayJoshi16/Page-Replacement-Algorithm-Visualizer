import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Circle } from "lucide-react";

interface AlgorithmCardProps {
  name: string;
  title: string;
  description: string;
  selected: boolean;
  onSelect: () => void;
}

const AlgorithmCard = ({
  name,
  title,
  description,
  selected,
  onSelect,
}: AlgorithmCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      <Card
        onClick={onSelect}
        className={`
          relative p-6 cursor-pointer transition-all duration-300 
          bg-card/50 backdrop-blur-sm
          ${
            selected
              ? "border-primary shadow-glow"
              : "border-border hover:border-primary/50"
          }
        `}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
            <span className="text-lg font-bold text-primary-foreground">
              {name.substring(0, 1)}
            </span>
          </div>
          {selected ? (
            <CheckCircle2 className="w-6 h-6 text-primary" />
          ) : (
            <Circle className="w-6 h-6 text-muted-foreground" />
          )}
        </div>

        <h3 className="text-xl font-semibold mb-2 text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>

        {selected && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-primary origin-left rounded-b-lg"
          />
        )}
      </Card>
    </motion.div>
  );
};

export default AlgorithmCard;
