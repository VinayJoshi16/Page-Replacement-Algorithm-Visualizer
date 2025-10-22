import { motion } from "framer-motion";

interface MemoryFrameProps {
  page: number | null;
  isReplaced?: boolean;
  isPageFault?: boolean;
}

const MemoryFrame = ({ page, isReplaced, isPageFault }: MemoryFrameProps) => {
  return (
    <motion.div
      layout
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{
        scale: 1,
        opacity: 1,
        boxShadow: isReplaced && isPageFault ? "var(--shadow-glow)" : "none",
      }}
      transition={{ duration: 0.3 }}
      className={`
        w-20 h-20 rounded-xl flex items-center justify-center text-2xl font-bold
        border-2 transition-all duration-300
        ${
          page === null
            ? "bg-muted/30 border-border text-muted-foreground"
            : isReplaced && isPageFault
            ? "bg-destructive/20 border-destructive text-destructive animate-glow-pulse"
            : !isPageFault && page !== null
            ? "bg-success/20 border-success text-success"
            : "bg-card border-primary text-foreground"
        }
      `}
    >
      {page !== null ? page : "-"}
    </motion.div>
  );
};

export default MemoryFrame;
