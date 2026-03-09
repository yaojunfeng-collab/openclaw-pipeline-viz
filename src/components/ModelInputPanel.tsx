import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Turn } from "../data/turns";
import type { DetailTarget } from "../hooks/useVizState";
import TokenBar from "./TokenBar";
import CollapsibleSection from "./CollapsibleSection";
import CodeBlock from "./CodeBlock";

interface Props {
  turn: Turn;
  onOpenDetail: (target: DetailTarget) => void;
}

type Tab = "input" | "output";

export default function ModelInputPanel({ turn, onOpenDetail }: Props) {
  const [tab, setTab] = useState<Tab>("input");

  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
        模型输入 / 输出
      </h2>

      {/* Tab selector */}
      <div className="flex gap-1 bg-gray-900 rounded-lg p-1 mb-4">
        {(["input", "output"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 text-sm py-1.5 rounded-md transition-all duration-150 ${
              tab === t ? "text-white bg-gray-700" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            {t === "input" ? "输入" : "输出"}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === "input" ? (
          <motion.div
            key="input"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.12 }}
            className="space-y-3"
          >
            <TokenBar breakdown={turn.modelInput.tokenBreakdown} totalTokens={turn.modelInput.totalTokens} />

            {/* System files */}
            <CollapsibleSection title="系统提示词（引导文件）" badge={`${turn.modelInput.systemFiles.length} 个`}>
              <div className="flex flex-wrap gap-1.5">
                {turn.modelInput.systemFiles.map((f) => (
                  <button
                    key={f}
                    onClick={() => onOpenDetail({ type: "bootstrapFile", fileName: f })}
                    className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-md font-mono hover:bg-gray-700 hover:text-indigo-300 transition-colors cursor-pointer"
                  >
                    {f}
                  </button>
                ))}
              </div>
            </CollapsibleSection>

            {/* Messages */}
            <CollapsibleSection title="消息历史" badge={`${turn.modelInput.messages.length} 条`}>
              <div className="space-y-1.5">
                {turn.modelInput.messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`text-xs p-2 rounded-md border ${
                      msg.isNew
                        ? "border-indigo-500/30 bg-indigo-500/5"
                        : "border-gray-800/50 bg-gray-900/50"
                    }`}
                  >
                    <span className={`text-[10px] font-semibold uppercase tracking-wider ${
                      msg.role === "user" ? "text-sky-400" : msg.role === "assistant" ? "text-emerald-400" : "text-amber-400"
                    }`}>
                      {msg.role}
                      {msg.isNew && <span className="ml-1.5 text-indigo-400 normal-case">new</span>}
                    </span>
                    <p className="text-gray-400 mt-0.5 leading-snug line-clamp-2">{msg.content}</p>
                  </div>
                ))}
              </div>
            </CollapsibleSection>

            {/* Tools */}
            <CollapsibleSection title="工具列表" badge={`${turn.modelInput.tools.length} 个`}>
              <div className="flex flex-wrap gap-1">
                {turn.modelInput.tools.map((tool) => (
                  <span key={tool} className="text-[11px] bg-gray-800 text-gray-400 px-1.5 py-0.5 rounded font-mono">
                    {tool}
                  </span>
                ))}
              </div>
            </CollapsibleSection>
          </motion.div>
        ) : (
          <motion.div
            key="output"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.12 }}
            className="space-y-3"
          >
            {/* Bot reply */}
            <CollapsibleSection title="回复内容" defaultOpen>
              <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">{turn.botReply}</p>
            </CollapsibleSection>

            {/* Tool calls */}
            {turn.toolCalls.length > 0 && (
              <CollapsibleSection title="工具调用" badge={`${turn.toolCalls.length} 次`} defaultOpen>
                <div className="space-y-2">
                  {turn.toolCalls.map((tc, i) => (
                    <button
                      key={i}
                      onClick={() => onOpenDetail({ type: "toolCall", turnId: turn.id, toolIndex: i })}
                      className="w-full text-left bg-gray-900 rounded-md p-2 border border-gray-800 hover:border-gray-600 transition-colors"
                    >
                      <code className="text-xs font-mono text-indigo-400 font-semibold">{tc.name}</code>
                      <p className="text-[11px] text-gray-500 mt-0.5 truncate">{tc.result}</p>
                    </button>
                  ))}
                </div>
              </CollapsibleSection>
            )}

            {/* File changes */}
            {turn.stateChanges.length > 0 && (
              <CollapsibleSection title="文件变更" badge={`${turn.stateChanges.length} 个`} defaultOpen>
                <div className="space-y-2">
                  {turn.stateChanges.map((fc, i) => (
                    <div key={i} className="text-xs">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                          fc.action === "created" ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"
                        }`}>
                          {fc.action === "created" ? "新建" : "修改"}
                        </span>
                        <span className="font-mono text-gray-300">{fc.path}</span>
                        <span className="text-gray-600">+{fc.linesAdded} 行</span>
                      </div>
                      {fc.preview && <CodeBlock content={fc.preview} maxLines={4} />}
                    </div>
                  ))}
                </div>
              </CollapsibleSection>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
