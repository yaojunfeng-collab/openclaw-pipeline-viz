interface FileState {
  path: string;
  before: string;
  after: string;
}

interface Props {
  fileStates: FileState[];
}

interface DiffLine {
  type: "same" | "add" | "remove";
  text: string;
}

function computeUnifiedDiff(before: string, after: string): DiffLine[] {
  const beforeLines = before ? before.split("\n") : [];
  const afterLines = after ? after.split("\n") : [];
  const result: DiffLine[] = [];

  // Simple LCS-based diff
  const beforeSet = new Set(beforeLines);
  const afterSet = new Set(afterLines);

  // For short files, use line-by-line comparison
  const maxLen = Math.max(beforeLines.length, afterLines.length);
  let bi = 0;
  let ai = 0;

  while (bi < beforeLines.length || ai < afterLines.length) {
    const b = bi < beforeLines.length ? beforeLines[bi] : undefined;
    const a = ai < afterLines.length ? afterLines[ai] : undefined;

    if (b === a) {
      result.push({ type: "same", text: b ?? "" });
      bi++;
      ai++;
    } else if (b !== undefined && !afterSet.has(b)) {
      result.push({ type: "remove", text: b });
      bi++;
    } else if (a !== undefined && !beforeSet.has(a)) {
      result.push({ type: "add", text: a });
      ai++;
    } else if (b !== undefined && a !== undefined) {
      // Both exist elsewhere — treat as remove + add
      result.push({ type: "remove", text: b });
      result.push({ type: "add", text: a });
      bi++;
      ai++;
    } else if (bi < maxLen) {
      bi++;
    } else {
      ai++;
    }
  }

  return result;
}

export default function MemoryDiffView({ fileStates }: Props) {
  return (
    <div className="space-y-4">
      {fileStates.map((fs) => {
        const lines = computeUnifiedDiff(fs.before, fs.after);
        const hasChanges = lines.some((l) => l.type !== "same");
        const isNew = !fs.before && !!fs.after;

        return (
          <div key={fs.path}>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <code className="text-xs font-mono text-gray-200 font-medium">{fs.path}</code>
              {isNew && (
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-medium">
                  新建
                </span>
              )}
              {!hasChanges && !isNew && (
                <span className="text-[10px] text-gray-500">无变化</span>
              )}
            </div>

            <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
              {lines.map((line, i) => (
                <div
                  key={i}
                  className={`px-3 py-0.5 text-xs font-mono whitespace-pre-wrap leading-relaxed flex ${
                    line.type === "add"
                      ? "bg-emerald-500/10 text-emerald-300"
                      : line.type === "remove"
                        ? "bg-red-500/10 text-red-300 line-through opacity-60"
                        : "text-gray-400"
                  }`}
                >
                  <span className="w-5 shrink-0 text-right mr-2 text-gray-600 select-none">
                    {line.type === "add" ? "+" : line.type === "remove" ? "-" : " "}
                  </span>
                  <span className="flex-1">{line.text || "\u00A0"}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
