interface TableRow {
  feature: string;
  option1: string;
  option2: string;
}

interface ComparisonTableProps {
  id?: string;
  title?: string;
  caption?: string;
  headers: string[];
  rows: string[][] | TableRow[];
  children?: React.ReactNode;
}

export function ComparisonTable({ caption, headers, rows, children }: ComparisonTableProps) {
  if (rows.length === 0 && !children) return null;

  const hasCustomRender = children !== undefined;

  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6 sm:p-8 mb-8 overflow-x-auto">
      {caption && <h3 className="text-xl font-bold text-white mb-4">{caption}</h3>}
      {hasCustomRender ? (
        <div>{children}</div>
      ) : (
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700/50">
              {headers.map((h, i) => (
                <th key={i} className="text-left py-3 px-4 text-slate-400 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row: any, index) => {
              const cells = Array.isArray(row) ? row : [row.feature, row.option1, row.option2];
              return (
                <tr key={index} className="border-b border-slate-700/30 last:border-0">
                  {cells.map((cell: string, ci: number) => (
                    <td key={ci} className={`py-3 px-4 ${ci === 0 ? 'text-white font-medium' : 'text-slate-300'}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
