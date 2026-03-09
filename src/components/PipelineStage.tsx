import { motion } from "framer-motion";
import type { StageAnnotation } from "../data/turns";
import type { Stage } from "../data/stages";

interface Props {
  stage: Stage;
  annotation: StageAnnotation;
  isLast: boolean;
  index: number;
  onClick: () => void;
}

export default function PipelineStage({ stage, annotation, isLast, index, onClick }: Props) {
  return (
    <motion.div
      className="relative flex gap-3 cursor-pointer group"
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25, delay: index * 0.06 }}
      onClick={onClick}
    >
      {/* Vertical connector line + dot */}
      <div className="flex flex-col items-center">
        <motion.div
          animate={{
            backgroundColor: annotation.emphasized ? "#6366f1" : annotation.active ? "#4b5563" : "#1f2937",
            scale: annotation.emphasized ? 1.15 : 1,
            boxShadow: annotation.emphasized ? "0 0 12px rgba(99,102,241,0.4)" : "none",
          }}
          transition={{ duration: 0.3 }}
          className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0"
        >
          <span className={annotation.active ? "text-white" : "text-gray-600"}>
            {stage.number}
          </span>
        </motion.div>
        {!isLast && (
          <div className={`w-px flex-1 min-h-[20px] ${annotation.active ? "bg-gray-700" : "bg-gray-800/50"}`} />
        )}
      </div>

      {/* Stage content */}
      <motion.div
        animate={{
          borderColor: annotation.emphasized ? "#6366f1" : annotation.active ? "#374151" : "#1f2937",
          backgroundColor: annotation.emphasized ? "rgba(99,102,241,0.06)" : "transparent",
        }}
        transition={{ duration: 0.3 }}
        className="flex-1 border rounded-lg px-3 py-2 mb-1 group-hover:border-gray-600 transition-colors"
      >
        <div className="flex items-baseline justify-between gap-2">
          <h3 className={`text-sm font-semibold ${
            annotation.emphasized ? "text-indigo-300" : annotation.active ? "text-gray-200" : "text-gray-600"
          }`}>
            {stage.name}
          </h3>
          <code className="text-[10px] text-gray-600 font-mono truncate hidden sm:block">
            {stage.sourceFile}
          </code>
        </div>
        {annotation.active && (
          <p className={`text-xs mt-1 leading-snug ${annotation.emphasized ? "text-indigo-300/80" : "text-gray-500"}`}>
            {annotation.annotation}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}
