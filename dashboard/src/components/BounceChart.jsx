import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer, Cell } from 'recharts'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-3 text-sm shadow-xl">
      <p className="font-medium text-white mb-1">{d.name}</p>
      <p className="text-amber-400">Bounce rate: {d.bounceRate}%</p>
      <p className="text-gray-400">Bounces: {d.bounces} / {d.sent.toLocaleString()} sent</p>
    </div>
  )
}

export default function BounceChart({ campaigns }) {
  const sorted = [...campaigns].sort((a, b) => b.bounceRate - a.bounceRate)
  const avg = campaigns.reduce((s, c) => s + c.bounceRate, 0) / campaigns.length

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
      <h2 className="text-sm font-semibold text-white mb-1">Bounce Rate by Campaign</h2>
      <p className="text-xs text-gray-500 mb-4">Campaigns above 2% are damaging your sending domains</p>
      <ResponsiveContainer width="100%" height={500}>
        <BarChart data={sorted} layout="vertical" margin={{ left: 0, right: 24, top: 0, bottom: 0 }}>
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
          <ReferenceLine x={2} stroke="#ef4444" strokeDasharray="4 2" label={{ value: 'danger 2%', fill: '#f87171', fontSize: 11 }} />
          <ReferenceLine x={avg} stroke="#6366f1" strokeDasharray="4 2" label={{ value: `avg ${avg.toFixed(1)}%`, fill: '#818cf8', fontSize: 11 }} />
          <Bar dataKey="bounceRate" radius={[0, 4, 4, 0]} maxBarSize={22}>
            {sorted.map(entry => (
              <Cell
                key={entry.id}
                fill={
                  entry.bounceRate >= 2 ? '#ef4444' :
                  entry.bounceRate >= 1 ? '#f59e0b' :
                  '#10b981'
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
