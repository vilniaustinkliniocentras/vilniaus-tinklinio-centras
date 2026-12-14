import type { TournamentResultRow } from "@/lib/news/types";

type TournamentResultsTableProps = {
  rows: TournamentResultRow[];
  caption: string;
};

export function TournamentResultsTable({ rows, caption }: TournamentResultsTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-vtc-gray-200 bg-white shadow-sm">
      <table className="min-w-full text-left text-sm">
        <caption className="px-4 pt-4 pb-2 text-left text-base font-semibold text-gray-900 sm:px-6">
          {caption}
        </caption>
        <thead>
          <tr className="border-b border-vtc-gray-200 bg-vtc-gray-50">
            <th scope="col" className="px-4 py-3 font-semibold text-gray-700 sm:px-6">
              Vieta
            </th>
            <th scope="col" className="px-4 py-3 font-semibold text-gray-700 sm:px-6">
              Komanda
            </th>
            <th scope="col" className="hidden px-4 py-3 font-semibold text-gray-700 sm:table-cell sm:px-6">
              Pastaba
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={`${row.place}-${row.team}`}
              className={
                row.isVtcTeam
                  ? "border-b border-vtc-navy/10 bg-vtc-navy-50/80"
                  : "border-b border-vtc-gray-100"
              }
            >
              <td className="px-4 py-3 font-semibold text-vtc-navy sm:px-6">{row.place}</td>
              <td
                className={`px-4 py-3 sm:px-6 ${
                  row.isVtcTeam ? "font-bold text-vtc-navy" : "font-medium text-gray-900"
                }`}
              >
                {row.team}
              </td>
              <td className="hidden px-4 py-3 text-gray-600 sm:table-cell sm:px-6">
                {row.note ?? "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}