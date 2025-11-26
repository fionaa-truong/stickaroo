interface TableProps {
  columns: string[];
  data?: Record<string, any>[];
}

export default function DataTable({ columns, data }: TableProps) {
  return (
    <div className="flex justify-center">
      <div className="w-3/4 overflow-hidden rounded-lg shadow-lg shadow-taffy">
        <table className="w-full">
          <thead className="bg-chewed-gum text-grape-jelly">
            {/* dynamically create table headers based on the provided columns */}
            <tr>
              {columns.map((col, colIndex) => (
                <th
                  key={col}
                  className={`border-collapse border-b-2 border-lilac px-4 py-2 font-medium ${colIndex === columns.length - 1 ? "" : "border-r-2"}`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          {/* dynamically fill in table entries based on the provided data */}
          <tbody>
            {data?.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={
                  rowIndex % 2 === 0 ? "bg-baby-pink" : "bg-chewed-gum"
                }
              >
                {columns.map((col, colIndex) => (
                  <td
                    key={col}
                    className={`border-lilac px-4 py-2 text-mauve ${colIndex === columns.length - 1 ? "" : "border-r-2"}`}
                  >
                    {row[col]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
