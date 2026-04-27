import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-3 text-sm shadow-xl">
      <p className="font-medium text-white mb-1">{d.name}</p>
      <p className="text-violet-400">Interested: {d.interested}</p>
      <p className="text-gray-400">Interested rate: {d.interestedRate.toFixed(3)}%</p>
      <p className="text-gray-400">Reply rate: {d.replyRate}%</p>
    </div>
  )
}

export default function InterestedChart({ campaigns, full }) {
  const sorted = [...campaigns].sort((a, b) => b.interested - a.interested)
  const data = full ? sorted : sorted.slice(0, 15)

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
      <h2 className="text-sm font-semibold text-white mb-1">
        Interested Leads {!full && <span className="text-gray-500 font-normal">(top 15)</span>}
      </h2>
      <p className="text-xs text-gray-500 mb-4">Positive replies tagged as interested — the real business signal</p>
      <ResponsiveContainer width="100%" height={full ? 500 : 300}>
        <BarChart data={data} layout="vertical" margin={{ left: 0, right: 24, top: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" horizontal={false} />
          <XAxis
            type="number"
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
          <Bar dataKey="interested" radius={[0, 4, 4, 0]} maxBarSize={22}>
            {data.map(entry => (
              <Cell
                key={entry.id}
                fill={
                  entry.interested >= 40 ? '#8b5cf6' :
                  entry.interested >= 20 ? '#a78bfa' :
                  entry.interested >= 10 ? '#c4b5fd' :
                  entry.interested === 0 ? '#374151' :
                  '#ddd6fe'
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
