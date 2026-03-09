import type { MemoryChunk } from "../data/turns";

interface Props {
  chunks: MemoryChunk[];
}

const CHUNK_COLORS = [
  { bg: "bg-indigo-500/15", border: "border-indigo-500/40", text: "text-indigo-300" },
  { bg: "bg-emerald-500/15", border: "border-emerald-500/40", text: "text-emerald-300" },
  { bg: "bg-amber-500/15", border: "border-amber-500/40", text: "text-amber-300" },
  { bg: "bg-sky-500/15", border: "border-sky-500/40", text: "text-sky-300" },
  { bg: "bg-pink-500/15", border: "border-pink-500/40", text: "text-pink-300" },
];

export default function ChunkingViz({ chunks }: Props) {
  const totalTokens = chunks.reduce((sum, c) => sum + c.tokenCount, 0);
  const avgTokens = Math.round(totalTokens / chunks.length);

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-gray-900 rounded-lg p-2.5 border border-gray-800">
          <p className="text-[10px] text-gray-500">分块数</p>
          <p className="text-sm font-semibold text-white">{chunks.length}</p>
        </div>
        <div className="bg-gray-900 rounded-lg p-2.5 border border-gray-800">
          <p className="text-[10px] text-gray-500">平均 tokens</p>
          <p className="text-sm font-semibold text-white">{avgTokens}</p>
        </div>
        <div className="bg-gray-900 rounded-lg p-2.5 border border-gray-800">
          <p className="text-[10px] text-gray-500">最大/块</p>
          <p className="text-sm font-semibold text-white">400</p>
        </div>
      </div>

      {/* Chunks */}
      <div className="space-y-2">
        {chunks.map((chunk, i) => {
          const color = CHUNK_COLORS[i % CHUNK_COLORS.length];
          return (
            <div key={chunk.id} className={`rounded-lg border ${color.border} ${color.bg} p-3`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-mono font-semibold ${color.text}`}>
                    {chunk.id}
                  </span>
                  <span className="text-[10px] text-gray-500">
                    L{chunk.startLine}–L{chunk.endLine}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-gray-500">
                    {chunk.tokenCount} tokens
                  </span>
                  {chunk.overlapTokens > 0 && (
                    <span className="text-[10px] bg-gray-800 text-gray-400 px-1.5 py-0.5 rounded">
                      重叠 {chunk.overlapTokens}t
                    </span>
                  )}
                </div>
              </div>
              {/* Token bar */}
              <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden mb-2">
                <div
                  className={`h-full rounded-full ${color.bg.replace("/15", "/50")}`}
                  style={{ width: `${(chunk.tokenCount / 400) * 100}%` }}
                />
              </div>
              <pre className="text-[11px] text-gray-400 font-mono whitespace-pre-wrap leading-relaxed">
                {chunk.content}
              </pre>
            </div>
          );
        })}
      </div>
    </div>
  );
}
