import { motion } from "framer-motion";
import type { TokenBreakdown } from "../data/turns";

interface Props {
  breakdown: TokenBreakdown;
  totalTokens: number;
}

const segments: { key: keyof TokenBreakdown; label: string; color: string; dotColor: string }[] = [
  { key: "system", label: "系统", color: "bg-indigo-500", dotColor: "bg-indigo-500" },
  { key: "history", label: "历史", color: "bg-emerald-500", dotColor: "bg-emerald-500" },
  { key: "memory", label: "记忆", color: "bg-amber-500", dotColor: "bg-amber-500" },
  { key: "current", label: "当前", color: "bg-sky-500", dotColor: "bg-sky-500" },
];

export default function TokenBar({ breakdown, totalTokens }: Props) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs text-gray-500">Token 组成</span>
        <span className="text-xs text-gray-400 font-mono">~{totalTokens.toLocaleString()} tokens</span>
      </div>
      <div className="flex rounded-full overflow-hidden h-2.5 bg-gray-800">
        {segments.map((seg) =>
          breakdown[seg.key] > 0 ? (
            <motion.div
              key={seg.key}
              className={`${seg.color} h-full`}
              initial={{ width: 0 }}
              animate={{ width: `${breakdown[seg.key]}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          ) : null,
        )}
      </div>
      <div className="flex gap-3 mt-1.5 flex-wrap">
        {segments.map((seg) =>
          breakdown[seg.key] > 0 ? (
            <div key={seg.key} className="flex items-center gap-1 text-[11px] text-gray-400">
              <div className={`w-1.5 h-1.5 rounded-full ${seg.dotColor}`} />
              <span>
                {seg.label} {breakdown[seg.key]}%
                <span className="text-gray-600 ml-0.5">
                  ({Math.round(totalTokens * breakdown[seg.key] / 100)})
                </span>
              </span>
            </div>
          ) : null,
        )}
      </div>
    </div>
  );
}
