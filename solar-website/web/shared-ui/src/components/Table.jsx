import React from "react";

// columns: [{ key: "name", label: "Service" }]   rows: array of objects
export default function Table({ columns, rows, empty = "Nothing to show yet." }) {
  if (!rows || rows.length === 0) return <p className="sui-empty">{empty}</p>;

  return (
    <div className="sui-table-wrap">
      <table className="sui-table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.id || i}>
              {columns.map((c) => (
                <td key={c.key} data-label={c.label}>
                  {c.render ? c.render(row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
