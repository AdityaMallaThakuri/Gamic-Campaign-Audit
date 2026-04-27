import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer, Cell } from 'recharts'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-3 text-sm shadow-xl">
      <p className="font-medium text-white mb-1">{d.name}</p>
      <p className="text-emerald-400">Reply rate: {d.replyRate}%</p>
      <p className="text-gray-400">Sent: {d.sent.toLocaleString()}</p>
      <p className="text-violet-400">Interested: {d.interested}</p>
    </div>
  )
}

export default function ReplyRateChart({ campaigns, full }) {
  const sorted = [...campaigns].sort((a, b) => b.replyRate - a.replyRate)
  const data = full ? sorted : sorted.slice(0, 15)
  const avg = campaigns.reduce((s, c) => s + c.replyRate, 0) / campaigns.length

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
      <h2 className="text-sm font-semibold text-white mb-4">
        Reply Rate by Campaign {!full && <span className="text-gray-500 font-normal">(top 15)</span>}
      </h2>
      <ResponsiveContainer width="100%" height={full ? 500 : 300}>
        <BarChart data={data} layout="vertical" margin={{ left: 0, right: 24, top: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" horizontal={false} />
          <XAxis
            type="number"
            tickFormatter={v => `${v}%`}
            tick={{ fill: '#6b7280', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={180}
            tick={{ fill: '#9ca3af', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <ReferenceLine x={avg} stroke="#4f46e5" strokeDasharray="4 2" label={{ value: `avg ${avg.toFixed(1)}%`, fill: '#818cf8', fontSize: 11 }} />
          <Bar dataKey="replyRate" radius={[0, 4, 4, 0]} maxBarSize={22}>
            {data.map(entry => (
              <Cell
                key={entry.id}
                fill={
                  entry.critical ? '#ef4444' :
                  entry.replyRate >= 3 ? '#10b981' :
                  entry.replyRate >= 2 ? '#34d399' :
                  entry.replyRate >= 1 ? '#6366f1' :
                  '#f59e0b'
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="flex gap-4 mt-3 text-xs text-gray-500">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" /> ≥ 3%</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-600 inline-block" /> 2–3%</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" /> 1–2%</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500 inline-block" /> &lt; 1%</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500 inline-block" /> Critical issue</span>
      </div>
    </div>
  )
}
