import { motion, AnimatePresence } from "framer-motion";
import type { Turn, Scenario } from "../data/turns";

interface Props {
  scenario: Scenario;
  turnIndex: number;
  turn: Turn;
}

export default function ConversationBubbles({ scenario, turnIndex, turn }: Props) {
  // Build all messages: previous turns collapsed, current expanded
  const allItems: Array<{
    type: "collapsed" | "user" | "bot" | "tools";
    text: string;
    isCurrent: boolean;
    turnId: number;
  }> = [];

  for (let i = 0; i <= turnIndex; i++) {
    const t = scenario.turns[i];
    const isCurrent = i === turnIndex;

    if (!isCurrent && i < turnIndex) {
      // Collapsed summary for past turns
      allItems.push({
        type: "collapsed",
        text: `${t.userMessage.slice(0, 30)}… → ${t.botReply.slice(0, 30)}…`,
        isCurrent: false,
        turnId: t.id,
      });
    } else {
      allItems.push({ type: "user", text: t.userMessage, isCurrent, turnId: t.id });
      if (t.toolCalls.length > 0) {
        allItems.push({
          type: "tools",
          text: t.toolCalls.map((tc) => tc.name).join(" → "),
          isCurrent,
          turnId: t.id,
        });
      }
      allItems.push({ type: "bot", text: t.botReply, isCurrent, turnId: t.id });
    }
  }

  return (
    <div className="space-y-2">
      <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
        对话 · 第 {turn.id} 轮
      </h2>
      <AnimatePresence mode="popLayout">
        {allItems.map((item, i) => {
          if (item.type === "collapsed") {
            return (
              <motion.div
                key={`collapsed-${item.turnId}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[11px] text-gray-600 bg-gray-900/50 rounded-lg px-3 py-1.5 border border-gray-800/50"
              >
                第 {item.turnId} 轮: {item.text}
              </motion.div>
            );
          }

          if (item.type === "tools") {
            return (
              <motion.div
                key={`tools-${item.turnId}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, delay: 0.05 }}
                className="flex justify-center"
              >
                <div className="flex items-center gap-1.5 text-[10px] text-gray-500 bg-gray-900 border border-gray-800 rounded-full px-3 py-1">
                  <span className="text-gray-600">工具:</span>
                  <code className="text-amber-400/80">{item.text}</code>
                </div>
              </motion.div>
            );
          }

          return (
            <motion.div
              key={`${item.type}-${item.turnId}-${i}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: item.isCurrent ? 0.1 : 0 }}
              className={`flex ${item.type === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  item.type === "user"
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-800 text-gray-200"
                }`}
              >
                {item.text}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
