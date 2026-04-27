export default function OverviewCards({ campaigns }) {
  const totalSent = campaigns.reduce((s, c) => s + c.sent, 0)
  const totalReplies = campaigns.reduce((s, c) => s + c.replies, 0)
  const totalBounces = campaigns.reduce((s, c) => s + c.bounces, 0)
  const totalInterested = campaigns.reduce((s, c) => s + c.interested, 0)
  const avgReply = (campaigns.reduce((s, c) => s + c.replyRate, 0) / campaigns.length).toFixed(2)
  const avgBounce = (campaigns.reduce((s, c) => s + c.bounceRate, 0) / campaigns.length).toFixed(2)
  const criticalCount = campaigns.filter(c => c.critical).length
  const topPerformers = campaigns.filter(c => c.replyRate >= 2).length

  const cards = [
    { label: 'Total Emails Sent', value: totalSent.toLocaleString(), sub: `${campaigns.length} active campaigns`, color: 'indigo' },
    { label: 'Total Replies', value: totalReplies.toLocaleString(), sub: `${avgReply}% avg reply rate`, color: 'emerald' },
    { label: 'Interested Leads', value: totalInterested.toLocaleString(), sub: `${(totalInterested / totalSent * 100).toFixed(2)}% of sends`, color: 'violet' },
    { label: 'Total Bounces', value: totalBounces.toLocaleString(), sub: `${avgBounce}% avg bounce rate`, color: 'amber' },
    { label: 'Top Performers', value: topPerformers, sub: 'campaigns with reply ≥ 2%', color: 'sky' },
    { label: 'Critical Issues', value: criticalCount, sub: 'require immediate action', color: 'red' },
  ]

  const colorMap = {
    indigo: 'border-indigo-500/30 bg-indigo-500/5 text-indigo-400',
    emerald: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400',
    violet: 'border-violet-500/30 bg-violet-500/5 text-violet-400',
    amber: 'border-amber-500/30 bg-amber-500/5 text-amber-400',
    sky: 'border-sky-500/30 bg-sky-500/5 text-sky-400',
    red: 'border-red-500/30 bg-red-500/5 text-red-400',
  }

  return (
    <div className="grid grid-cols-3 gap-4 lg:grid-cols-6">
      {cards.map(c => (
        <div key={c.label} className={`rounded-xl border p-4 ${colorMap[c.color]}`}>
          <p className="text-xs text-gray-500 mb-1">{c.label}</p>
          <p className="text-2xl font-bold text-white">{c.value}</p>
          <p className="text-xs mt-1 opacity-70">{c.sub}</p>
        </div>
      ))}
    </div>
  )
}
