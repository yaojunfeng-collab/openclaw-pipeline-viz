interface Props {
  content: string;
  maxLines?: number;
}

export default function CodeBlock({ content, maxLines }: Props) {
  const lines = content.split("\n");
  const truncated = maxLines && lines.length > maxLines;
  const displayLines = truncated ? lines.slice(0, maxLines) : lines;

  return (
    <div className="bg-gray-900 rounded-md border border-gray-800 overflow-x-auto">
      <pre className="text-xs text-gray-300 p-3 font-mono leading-relaxed whitespace-pre-wrap">
        {displayLines.join("\n")}
        {truncated && (
          <span className="text-gray-600">{`\n... +${lines.length - maxLines!} 行`}</span>
        )}
      </pre>
    </div>
  );
}
