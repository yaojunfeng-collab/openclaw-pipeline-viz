import { motion } from "framer-motion";
import type { DiffFromPrevious } from "../data/turns";
import CollapsibleSection from "./CollapsibleSection";

interface Props {
  diff: DiffFromPrevious;
}

export default function DiffSummary({ diff }: Props) {
  const items = [
    { label: "消息", value: `+${diff.messagesAdded}`, color: "text-emerald-400", show: diff.messagesAdded > 0 },
    { label: "工具", value: diff.toolsChanged ? "变化" : "不变", color: diff.toolsChanged ? "text-amber-400" : "text-gray-600", show: true },
    { label: "记忆", value: diff.memoryLinesAdded > 0 ? `+${diff.memoryLinesAdded} 行` : "不变", color: diff.memoryLinesAdded > 0 ? "text-sky-400" : "text-gray-600", show: true },
    { label: "会话", value: `+${diff.sessionTurnsAdded} 轮`, color: "text-indigo-400", show: diff.sessionTurnsAdded > 0 },
  ];

  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
        与上轮的变化
      </h2>
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="flex gap-2 flex-wrap mb-3"
      >
        {items.filter(it => it.show).map((item) => (
          <div key={item.label} className="bg-gray-900 rounded-lg px-3 py-2 border border-gray-800">
            <p className="text-[10px] text-gray-500">{item.label}</p>
            <p className={`text-sm font-semibold ${item.color}`}>{item.value}</p>
          </div>
        ))}
      </motion.div>
      <CollapsibleSection title="详情">
        <pre className="text-[11px] text-gray-400 font-mono whitespace-pre-wrap leading-relaxed">
          {diff.details}
        </pre>
      </CollapsibleSection>
    </div>
  );
}
