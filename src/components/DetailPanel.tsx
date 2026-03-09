import { useMemo } from "react";
import type { DetailTarget } from "../hooks/useVizState";
import type { Turn } from "../data/turns";
import { PIPELINE_STAGES } from "../data/stages";
import { BOOTSTRAP_FILES } from "../data/bootstrap-files";
import BootstrapFileCard from "./BootstrapFileCard";
import MemoryExplorer from "./MemoryExplorer";
import CodeBlock from "./CodeBlock";

interface Props {
  target: DetailTarget;
  turn: Turn;
  onClose: () => void;
}

export default function DetailPanel({ target, turn, onClose }: Props) {
  // Derive a stable key that changes only when the target type/id changes
  const targetKey = useMemo(() => {
    if (!target) return "empty";
    if (target.type === "stage") return `stage-${target.stageId}`;
    if (target.type === "bootstrapFile") return `file-${target.fileName}`;
    if (target.type === "memory") return `memory-${target.turnId}`;
    if (target.type === "toolCall") return `tool-${target.turnId}-${target.toolIndex}`;
    return "unknown";
  }, [target]);

  if (!target) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-sm text-gray-500 text-center leading-relaxed px-6">
          点击左侧的流程阶段、引导文件<br />或工具调用查看详情
        </p>
      </div>
    );
  }

  return (
    <div key={targetKey} className="h-full overflow-y-auto">
      <div className="flex items-center justify-between mb-4 sticky top-0 bg-gray-950 py-2 z-10">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">详情</span>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-200 text-xs px-2.5 py-1 rounded-md hover:bg-gray-800 transition-colors"
        >
          关闭
        </button>
      </div>

      {target.type === "stage" && <StageDetail stageId={target.stageId} turn={turn} />}
      {target.type === "bootstrapFile" && <BootstrapFileDetail fileName={target.fileName} />}
      {target.type === "memory" && <MemoryDetail turn={turn} />}
      {target.type === "toolCall" && <ToolCallDetail turn={turn} toolIndex={target.toolIndex} />}
    </div>
  );
}

function StageDetail({ stageId, turn }: { stageId: string; turn: Turn }) {
  const stage = PIPELINE_STAGES.find((s) => s.id === stageId);
  const annotation = turn.stages.find((s) => s.stageId === stageId);
  if (!stage) return null;
  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-lg font-bold text-white">#{stage.number}</span>
          <h3 className="text-sm font-semibold text-gray-200">{stage.name}</h3>
        </div>
        <code className="text-[11px] text-gray-500 font-mono">{stage.sourceFile}</code>
      </div>
      <p className="text-sm text-gray-400 leading-relaxed">{stage.description}</p>
      {annotation && (
        <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-3">
          <p className="text-[10px] text-indigo-400 uppercase tracking-wider mb-1">本轮注解</p>
          <p className="text-sm text-gray-300">{annotation.annotation}</p>
        </div>
      )}
    </div>
  );
}

function BootstrapFileDetail({ fileName }: { fileName: string }) {
  const file = BOOTSTRAP_FILES.find((f) => f.name === fileName);
  if (!file) return <p className="text-sm text-gray-500">未找到文件 {fileName}</p>;
  return <BootstrapFileCard file={file} />;
}

function MemoryDetail({ turn }: { turn: Turn }) {
  if (!turn.memoryVisualization) {
    return <p className="text-sm text-gray-500">本轮无记忆操作</p>;
  }
  return <MemoryExplorer memViz={turn.memoryVisualization} />;
}

function ToolCallDetail({ turn, toolIndex }: { turn: Turn; toolIndex: number }) {
  const tc = turn.toolCalls[toolIndex];
  if (!tc) return null;
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-200">
        工具调用: <code className="text-indigo-400">{tc.name}</code>
      </h3>
      <div>
        <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">参数</p>
        <CodeBlock content={JSON.stringify(tc.args, null, 2)} />
      </div>
      <div>
        <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">结果</p>
        <CodeBlock content={tc.result} />
      </div>
    </div>
  );
}
