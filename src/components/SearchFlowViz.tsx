import { motion } from "framer-motion";
import type { ScoredChunk } from "../data/turns";

interface SearchFlow {
  query: string;
  vectorResults: ScoredChunk[];
  bm25Results: ScoredChunk[];
  finalResults: ScoredChunk[];
}

interface Props {
  searchFlow: SearchFlow;
}

function ResultList({
  title,
  results,
  scoreKey,
  delay,
}: {
  title: string;
  results: ScoredChunk[];
  scoreKey: "score" | "compositeScore";
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <h4 className="text-[10px] text-gray-500 uppercase tracking-wider mb-1.5">{title}</h4>
      <div className="space-y-1">
        {results.map((r, i) => (
          <div key={i} className="flex items-start gap-2 text-[11px] bg-gray-900 rounded-md p-2 border border-gray-800">
            <span className="text-indigo-400 font-mono font-semibold shrink-0">
              {(scoreKey === "compositeScore" ? (r.compositeScore ?? r.score ?? 0) : (r.score ?? 0)).toFixed(2)}
            </span>
            <span className="text-gray-400 leading-snug">{r.preview}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function SearchFlowViz({ searchFlow }: Props) {
  return (
    <div className="space-y-4">
      {/* Query */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-indigo-500/10 border border-indigo-500/30 rounded-lg p-3"
      >
        <p className="text-[10px] text-indigo-400 uppercase tracking-wider mb-1">查询</p>
        <p className="text-sm text-white font-medium">{searchFlow.query}</p>
      </motion.div>

      {/* Embed step */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="flex items-center gap-2 text-xs text-gray-500"
      >
        <div className="w-px h-4 bg-gray-700 ml-4" />
        <span>Embed query → 1536 维向量</span>
      </motion.div>

      {/* Two parallel paths */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <div className="w-2 h-2 rounded-full bg-sky-500" />
            <span className="text-[10px] text-gray-400">向量搜索 (权重 0.7)</span>
          </div>
          <ResultList title="" results={searchFlow.vectorResults} scoreKey="score" delay={0.3} />
        </div>
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="text-[10px] text-gray-400">BM25 搜索 (权重 0.3)</span>
          </div>
          <ResultList title="" results={searchFlow.bm25Results} scoreKey="score" delay={0.45} />
        </div>
      </div>

      {/* Merge step */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex items-center gap-2 text-xs text-gray-500"
      >
        <div className="flex-1 h-px bg-gray-800" />
        <span className="shrink-0">合并 + MMR 重排序</span>
        <div className="flex-1 h-px bg-gray-800" />
      </motion.div>

      {/* Final results */}
      <ResultList title="最终结果" results={searchFlow.finalResults} scoreKey="compositeScore" delay={0.75} />
    </div>
  );
}
