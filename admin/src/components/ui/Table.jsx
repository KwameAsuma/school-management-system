export function Table({ columns, data, onRowClick, loading = false, getRowClassName }) {
  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div
          className="animate-spin w-5 h-5 rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-primary)]"
          aria-label="Loading"
        />
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-center py-8 text-[var(--color-text-muted)] text-14 font-body">
        No data found
      </div>
    );
  }

  return (
    <div className="overflow-x-auto" style={{ WebkitOverflowScrolling: "touch" }}>
      <table className="w-full border-collapse min-w-[40rem]">
        <thead>
          <tr className="bg-[var(--color-bg)]">
            {columns.map((col) => (
              <th
                key={col.key}
                className="py-3 px-4 text-left text-11 font-semibold uppercase tracking-[0.8px] text-[var(--color-text-muted)] font-body"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr
              key={row.id || idx}
              className={`border-b border-[var(--color-border)] hover:bg-[var(--color-surface-2)] cursor-pointer transition ${getRowClassName ? getRowClassName(row) : ""}`}
              onClick={() => onRowClick && onRowClick(row)}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className="py-3 px-4 text-14 text-[var(--color-text)] font-body"
                >
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
