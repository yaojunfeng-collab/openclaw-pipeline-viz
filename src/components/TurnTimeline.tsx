import { motion } from "framer-motion";
import type { Scenario } from "../data/turns";

interface Props {
  scenario: Scenario;
  turnIndex: number;
  onSelect: (index: number) => void;
}

export default function TurnTimeline({ scenario, turnIndex, onSelect }: Props) {
  return (
    <div className="mb-6">
      <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3 block">
        轮次
      </label>
      <div className="space-y-0">
        {scenario.turns.map((turn, i) => {
          const isActive = i === turnIndex;
          const isPast = i < turnIndex;
          return (
            <div key={turn.id} className="flex gap-3">
              {/* Connector line + dot */}
              <div className="flex flex-col items-center">
                <motion.div
                  animate={{
                    backgroundColor: isActive ? "#6366f1" : isPast ? "#6b7280" : "#374151",
                    scale: isActive ? 1.15 : 1,
                  }}
                  transition={{ duration: 0.2 }}
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                >
                  <span className={isActive ? "text-white" : isPast ? "text-gray-200" : "text-gray-400"}>
                    {i + 1}
                  </span>
                </motion.div>
                {i < scenario.turns.length - 1 && (
                  <div className={`w-px flex-1 min-h-[16px] ${isPast ? "bg-gray-500" : "bg-gray-700"}`} />
                )}
              </div>

              {/* Turn summary */}
              <button
                onClick={() => onSelect(i)}
                className={`flex-1 text-left pb-3 pt-0.5 transition-colors ${
                  isActive ? "text-white" : isPast ? "text-gray-300 hover:text-gray-200" : "text-gray-400 hover:text-gray-200"
                }`}
              >
                <p className="text-xs leading-snug line-clamp-2">
                  {turn.userMessage}
                </p>
                {turn.diffFromPrevious && (
                  <div className="flex gap-1.5 mt-1 flex-wrap">
                    {turn.diffFromPrevious.messagesAdded > 0 && (
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded">
                        +{turn.diffFromPrevious.messagesAdded} 消息
                      </span>
                    )}
                    {turn.diffFromPrevious.memoryLinesAdded > 0 && (
                      <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded">
                        +{turn.diffFromPrevious.memoryLinesAdded} 记忆
                      </span>
                    )}
                  </div>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
