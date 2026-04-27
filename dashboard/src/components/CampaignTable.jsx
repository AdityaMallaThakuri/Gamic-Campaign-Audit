import { useState } from 'react'

const COLS = [
  { key: 'name', label: 'Campaign', sortable: false },
  { key: 'sent', label: 'Sent', sortable: true },
  { key: 'replyRate', label: 'Reply %', sortable: true },
  { key: 'bounceRate', label: 'Bounce %', sortable: true },
  { key: 'interested', label: 'Interested', sortable: true },
  { key: 'interestedRate', label: 'Int. Rate', sortable: true },
  { key: 'steps', label: 'Steps', sortable: true },
]

function Badge({ value, type }) {
  if (type === 'reply') {
    if (value >= 3) return <span className="text-emerald-400 font-semibold">{value}%</span>
    if (value >= 2) return <span className="text-emerald-600 font-medium">{value}%</span>
    if (value >= 1) return <span className="text-indigo-400">{value}%</span>
    return <span className="text-amber-500">{value}%</span>
  }
  if (type === 'bounce') {
    if (value >= 2) return <span className="text-red-400 font-semibold">{value}%</span>
    if (value >= 1) return <span className="text-amber-400">{value}%</span>
    return <span className="text-gray-400">{value}%</span>
  }
  return null
}

export default function CampaignTable({ campaigns }) {
  const [sort, setSort] = useState({ key: 'replyRate', dir: 'desc' })
  const [filter, setFilter] = useState('')

  const toggle = (key) => {
    if (!COLS.find(c => c.key === key)?.sortable) return
    setSort(s => s.key === key ? { key, dir: s.dir === 'desc' ? 'asc' : 'desc' } : { key, dir: 'desc' })
  }

  const filtered = campaigns
    .filter(c => c.name.toLowerCase().includes(filter.toLowerCase()))
    .sort((a, b) => {
      const mul = sort.dir === 'desc' ? -1 : 1
      return (a[sort.key] - b[sort.key]) * mul
    })

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <input
          type="text"
          placeholder="Filter campaigns..."
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-indigo-500 w-72"
        />
        <span className="text-xs text-gray-500">{filtered.length} of {campaigns.length} campaigns</span>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800">
              {COLS.map(col => (
                <th
                  key={col.key}
                  onClick={() => toggle(col.key)}
                  className={`px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide select-none ${
                    col.sortable ? 'cursor-pointer hover:text-gray-300' : ''
                  }`}
                >
                  {col.label}
                  {col.sortable && sort.key === col.key && (
                    <span className="ml-1 text-indigo-400">{sort.dir === 'desc' ? '↓' : '↑'}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => (
              <tr
                key={c.id}
                className={`border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors ${
                  c.critical ? 'bg-red-500/5' : ''
                }`}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    {c.critical && (
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                    )}
                    <span className="text-gray-200 font-medium">{c.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-400">{c.sent.toLocaleString()}</td>
                <td className="px-4 py-3"><Badge value={c.replyRate} type="reply" /></td>
                <td className="px-4 py-3"><Badge value={c.bounceRate} type="bounce" /></td>
                <td className="px-4 py-3 text-violet-400 font-medium">{c.interested}</td>
                <td className="px-4 py-3 text-gray-400">{c.interestedRate.toFixed(3)}%</td>
                <td className="px-4 py-3 text-gray-500">{c.steps}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-xs text-gray-600 flex gap-4">
        <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" /> Critical issue flagged</span>
        <span>Reply % colors: <span className="text-emerald-400">≥3%</span> / <span className="text-emerald-600">2–3%</span> / <span className="text-indigo-400">1–2%</span> / <span className="text-amber-500">&lt;1%</span></span>
      </div>
    </div>
  )
}
