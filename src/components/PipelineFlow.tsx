import { AnimatePresence, motion } from "framer-motion";
import type { Turn } from "../data/turns";
import type { DetailTarget } from "../hooks/useVizState";
import { PIPELINE_STAGES } from "../data/stages";
import PipelineStage from "./PipelineStage";

interface Props {
  turn: Turn;
  onStageClick: (target: DetailTarget) => void;
  onMemoryClick: () => void;
}

export default function PipelineFlow({ turn, onStageClick, onMemoryClick }: Props) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">
          处理流程
        </h2>
        {turn.memoryVisualization && (
          <button
            onClick={onMemoryClick}
            className="text-xs text-amber-300 hover:text-amber-200 bg-amber-500/15 hover:bg-amber-500/25 px-3 py-1.5 rounded-lg transition-colors font-medium border border-amber-500/20"
          >
            查看记忆详情
          </button>
        )}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={turn.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {PIPELINE_STAGES.map((stage, i) => {
            const annotation = turn.stages.find((s) => s.stageId === stage.id);
            if (!annotation) return null;
            return (
              <PipelineStage
                key={stage.id}
                stage={stage}
                annotation={annotation}
                isLast={i === PIPELINE_STAGES.length - 1}
                index={i}
                onClick={() => onStageClick({ type: "stage", stageId: stage.id })}
              />
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
