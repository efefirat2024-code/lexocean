import Link from "next/link";

const stats = [
  { label: "Contracts analyzed", value: "12" },
  { label: "Avg. review time", value: "4.2 min" },
  { label: "High-risk clauses flagged", value: "31" },
];

const recentAnalyses = [
  {
    name: "Voyage_Charterparty_MV_Nordic_Star.pdf",
    date: "Jul 6, 2026",
    risk: "Medium Risk",
    riskColor: "bg-amber-100 text-amber-800",
  },
  {
    name: "Time_Charter_Baltic_Endeavour.pdf",
    date: "Jul 3, 2026",
    risk: "High Risk",
    riskColor: "bg-red-100 text-red-800",
  },
  {
    name: "COA_Grain_Shipment_Q3.pdf",
    date: "Jun 28, 2026",
    risk: "Low Risk",
    riskColor: "bg-emerald-100 text-emerald-800",
  },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-5xl px-8 py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-navy">
            Welcome back
          </h1>
          <p className="mt-1 text-sm text-muted">
            Here&apos;s an overview of your contract review activity.
          </p>
        </div>
        <Link
          href="/upload"
          className="inline-flex h-10 items-center justify-center rounded-full bg-navy px-6 text-sm font-medium text-white shadow-sm transition-colors hover:bg-navy-light"
        >
          Upload Contract
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-white p-6"
          >
            <p className="text-sm text-muted">{stat.label}</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-navy">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold text-navy">Recent analyses</h2>
        <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-slate-50/60">
              <tr>
                <th className="px-6 py-3 font-medium text-muted">Contract</th>
                <th className="px-6 py-3 font-medium text-muted">Analyzed</th>
                <th className="px-6 py-3 font-medium text-muted">Risk</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody>
              {recentAnalyses.map((row) => (
                <tr key={row.name} className="border-b border-border last:border-0">
                  <td className="px-6 py-4 font-medium text-navy">{row.name}</td>
                  <td className="px-6 py-4 text-muted">{row.date}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${row.riskColor}`}
                    >
                      {row.risk}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href="/analysis"
                      className="text-sm font-medium text-accent hover:underline"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
