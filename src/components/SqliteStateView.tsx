interface SqliteChanges {
  chunksInserted: number;
  chunksTotal: number;
  newRows: Array<Record<string, string>>;
}

interface Props {
  sqliteChanges: SqliteChanges;
}

export default function SqliteStateView({ sqliteChanges }: Props) {
  const columns = sqliteChanges.newRows.length > 0
    ? Object.keys(sqliteChanges.newRows[0])
    : ["id", "path", "start_line", "end_line", "tokens", "hash"];

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="flex items-center gap-4">
        <div className="bg-gray-900 rounded-lg px-3 py-2 border border-gray-800">
          <span className="text-[10px] text-gray-500">chunks 表</span>
          <div className="text-sm font-semibold text-white">
            {sqliteChanges.chunksTotal} 行
            {sqliteChanges.chunksInserted > 0 && (
              <span className="text-emerald-400 text-xs ml-1.5">
                (+{sqliteChanges.chunksInserted})
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Table */}
      {sqliteChanges.newRows.length > 0 && (
        <div className="overflow-x-auto">
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2">
            本轮新增行
          </p>
          <table className="w-full text-[11px] font-mono">
            <thead>
              <tr className="border-b border-gray-800">
                {columns.map((col) => (
                  <th key={col} className="text-left text-gray-500 font-normal py-1.5 px-2">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sqliteChanges.newRows.map((row, i) => (
                <tr key={i} className="border-b border-gray-800/50 bg-emerald-500/5">
                  {columns.map((col) => (
                    <td key={col} className="py-1.5 px-2 text-emerald-300">
                      {row[col] ?? ""}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {sqliteChanges.newRows.length === 0 && (
        <p className="text-xs text-gray-600">本轮无新增数据</p>
      )}
    </div>
  );
}
