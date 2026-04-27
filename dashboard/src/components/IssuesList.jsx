export default function IssuesList({ issues }) {
  return (
    <div className="space-y-4 max-w-3xl">
      <p className="text-sm text-gray-500">Issues identified during the audit, ordered by priority.</p>
      {issues.map((issue, i) => (
        <div
          key={i}
          className={`rounded-xl border p-5 ${
            issue.level === 'critical'
              ? 'border-red-500/40 bg-red-500/5'
              : 'border-amber-500/30 bg-amber-500/5'
          }`}
        >
          <div className="flex items-start gap-3">
            <span className={`mt-0.5 text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded flex-shrink-0 ${
              issue.level === 'critical'
                ? 'bg-red-500/20 text-red-400'
                : 'bg-amber-500/20 text-amber-400'
            }`}>
              {issue.level}
            </span>
            <div className="flex-1">
              <h3 className="text-white font-semibold mb-1">{issue.title}</h3>
              <p className="text-gray-400 text-sm mb-3">{issue.detail}</p>
              <div className="flex items-start gap-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide mt-0.5">Action:</span>
                <p className="text-sm text-gray-300">{issue.action}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
