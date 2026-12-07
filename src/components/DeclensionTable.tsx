type TableRow = {
  label: string
  labelDe?: string
  cells: string[]
  key?: boolean
}

type Table = {
  title: string
  de?: string
  columns: string[]
  rows: TableRow[]
  note?: string
  wrap?: boolean
}

type Props = {
  table: Table
}

export function DeclensionTable({ table }: Props) {
  return (
    <section className="pron-table-card" aria-label={table.title}>
      <div className="pron-table-head">
        <div>
          <h3 className="pron-table-title">{table.title}</h3>
          {table.de && (
            <p className="pron-table-de" dir="ltr" lang="de">
              {table.de}
            </p>
          )}
        </div>
      </div>

      <div
        className="pron-table-scroll"
        tabIndex={0}
        role="region"
        aria-label={`${table.title} — جدول قابل للتمرير`}
      >
        <table className={`pron-table${table.wrap ? ' is-wrap' : ''}`}>
          <thead>
            <tr>
              {table.columns.map((column, index) => (
                <th key={`${column}-${index}`} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={`${row.label}-${row.cells.join('-')}`} className={row.key ? 'is-key' : undefined}>
                <th scope="row">
                  <span className="pron-table-label">{row.label}</span>
                  {row.labelDe && (
                    <span className="pron-table-label-de" dir="ltr" lang="de">
                      {row.labelDe}
                    </span>
                  )}
                </th>
                {row.cells.map((cell, index) => (
                  <td key={`${cell}-${index}`}>
                    {cell === '—' ? (
                      <span className="pron-table-empty" aria-label="لا توجد صيغة">
                        —
                      </span>
                    ) : (
                      <span dir="auto">{cell}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {table.note && <p className="pron-table-note">{table.note}</p>}
    </section>
  )
}
