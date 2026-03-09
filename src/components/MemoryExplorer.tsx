import { useState } from "react";
import type { MemoryVisualization } from "../data/turns";
import MemoryDiffView from "./MemoryDiffView";
import ChunkingViz from "./ChunkingViz";
import SearchFlowViz from "./SearchFlowViz";
import SqliteStateView from "./SqliteStateView";

interface Props {
  memViz: MemoryVisualization;
}

type MemTab = "diff" | "chunks" | "search" | "sqlite";

const TABS: { id: MemTab; label: string }[] = [
  { id: "diff", label: "文件变化" },
  { id: "chunks", label: "分块" },
  { id: "search", label: "搜索流程" },
  { id: "sqlite", label: "SQLite" },
];

export default function MemoryExplorer({ memViz }: Props) {
  const availableTabs = TABS.filter((t) => {
    if (t.id === "chunks") return memViz.chunks && memViz.chunks.length > 0;
    if (t.id === "search") return !!memViz.searchFlow;
    if (t.id === "sqlite") return !!memViz.sqliteChanges;
    return true;
  });

  const [tab, setTab] = useState<MemTab>(availableTabs[0]?.id ?? "diff");

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-300">记忆详情</h3>

      {/* Tab bar — plain CSS, no layoutId to avoid animation conflicts */}
      <div className="flex gap-1 bg-gray-900 rounded-lg p-1">
        {availableTabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`relative flex-1 text-[11px] py-1.5 rounded-md transition-all duration-150 ${
              tab === t.id
                ? "text-white bg-gray-700"
                : "text-gray-500 hover:text-gray-300"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === "diff" && <MemoryDiffView fileStates={memViz.fileStates} />}
      {tab === "chunks" && memViz.chunks && <ChunkingViz chunks={memViz.chunks} />}
      {tab === "search" && memViz.searchFlow && <SearchFlowViz searchFlow={memViz.searchFlow} />}
      {tab === "sqlite" && memViz.sqliteChanges && <SqliteStateView sqliteChanges={memViz.sqliteChanges} />}
    </div>
  );
}
