import type { BootstrapFile } from "../data/bootstrap-files";
import CodeBlock from "./CodeBlock";

interface Props {
  file: BootstrapFile;
}

export default function BootstrapFileCard({ file }: Props) {
  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <code className="text-sm font-mono text-indigo-300 font-semibold">{file.name}</code>
          <span className={`text-[10px] px-2 py-0.5 rounded-full ${file.categoryColor}`}>
            {file.category}
          </span>
          <span className="text-[10px] text-gray-600">加载顺序 #{file.loadOrder}</span>
        </div>
        <p className="text-sm text-gray-400 font-medium">{file.tagline}</p>
      </div>

      <div>
        <h4 className="text-xs text-gray-500 uppercase tracking-wider mb-2">说明</h4>
        <p className="text-sm text-gray-300 leading-relaxed">{file.description}</p>
      </div>

      <div>
        <h4 className="text-xs text-gray-500 uppercase tracking-wider mb-2">示例内容</h4>
        <CodeBlock content={file.example} />
      </div>
    </div>
  );
}
