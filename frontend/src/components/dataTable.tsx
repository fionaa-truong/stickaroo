interface TableProps {
  columns: string[];
  data?: Record<string, any>[];
}

export default function DataTable({ columns, data }: TableProps) {
  return (
    <div className="flex justify-center">
      <table className="w-3/4 text-center">
        <thead className="text-grape-jelly">
          <tr>
            {columns.map((col) => (
              <th
                key={col}
                className="border-collapse border-b border-lilac px-4 py-2 capitalize"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data?.map((row, i) => (
            <tr
              key={i}
              className={i % 2 === 0 ? "bg-chewed-gum" : "bg-baby-pink"}
            >
              {columns.map((col) => (
                <td key={col} className="px-4 py-2">
                  {row[col]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
