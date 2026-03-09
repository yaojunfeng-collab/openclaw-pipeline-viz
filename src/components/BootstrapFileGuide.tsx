import { BOOTSTRAP_FILES } from "../data/bootstrap-files";
import type { DetailTarget } from "../hooks/useVizState";

interface Props {
  activeFiles: string[];
  onSelectFile: (target: DetailTarget) => void;
}

export default function BootstrapFileGuide({ activeFiles, onSelectFile }: Props) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2.5 block">
        引导文件
      </label>
      <div className="space-y-1">
        {BOOTSTRAP_FILES.map((file) => {
          const isActive = activeFiles.some(
            (f) => f === file.name || (file.name === "memory/*.md" && f.startsWith("memory/")),
          );
          return (
            <button
              key={file.name}
              onClick={() =>
                onSelectFile({ type: "bootstrapFile", fileName: file.name })
              }
              className={`w-full text-left px-2.5 py-1.5 rounded-md text-[11px] transition-all border ${
                isActive
                  ? "border-indigo-500/30 bg-indigo-500/10 text-gray-200"
                  : "border-transparent text-gray-400 hover:text-gray-200 hover:bg-gray-800/60"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <code className="font-mono text-[10px] font-medium">{file.name}</code>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                )}
              </div>
              <p className="text-gray-500 text-[10px] mt-0.5 leading-tight truncate">
                {file.tagline}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
