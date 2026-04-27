import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-3 text-sm shadow-xl max-w-[200px]">
      <p className="font-medium text-white mb-1 text-xs leading-tight">{d.name}</p>
      <p className="text-emerald-400">Reply: {d.replyRate}%</p>
      <p className="text-amber-400">Bounce: {d.bounceRate}%</p>
      <p className="text-violet-400">Interested: {d.interested}</p>
      <p className="text-gray-400">Sent: {d.sent.toLocaleString()}</p>
    </div>
  )
}

export default function ScatterPlot({ campaigns }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
      <h2 className="text-sm font-semibold text-white mb-1">Reply Rate vs Bounce Rate</h2>
      <p className="text-xs text-gray-500 mb-4">
        Top-right = high reply + high bounce (dangerous). Top-left = high reply + clean list (ideal).
      </p>
      <ResponsiveContainer width="100%" height={340}>
        <ScatterChart margin={{ top: 10, right: 30, bottom: 20, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis
            type="number"
            dataKey="bounceRate"
            name="Bounce Rate"
            tickFormatter={v => `${v}%`}
            tick={{ fill: '#6b7280', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            label={{ value: 'Bounce Rate →', position: 'insideBottom', offset: -10, fill: '#6b7280', fontSize: 11 }}
          />
          <YAxis
            type="number"
            dataKey="replyRate"
            name="Reply Rate"
            tickFormatter={v => `${v}%`}
            tick={{ fill: '#6b7280', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            label={{ value: 'Reply Rate', angle: -90, position: 'insideLeft', fill: '#6b7280', fontSize: 11 }}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine x={2} stroke="#ef4444" strokeDasharray="4 2" />
          <ReferenceLine y={2} stroke="#10b981" strokeDasharray="4 2" />
          <Scatter
            data={campaigns}
            shape={(props) => {
              const { cx, cy, payload } = props
              const r = Math.max(4, Math.min(14, Math.sqrt(payload.sent / 300)))
              const fill = payload.critical ? '#ef4444' :
                payload.replyRate >= 3 ? '#10b981' :
                payload.replyRate >= 2 ? '#34d399' :
                payload.replyRate >= 1 ? '#6366f1' : '#f59e0b'
              return (
                <g>
                  <circle cx={cx} cy={cy} r={r} fill={fill} fillOpacity={0.8} stroke={fill} strokeWidth={1} />
                </g>
              )
            }}
          />
        </ScatterChart>
      </ResponsiveContainer>
      <p className="text-xs text-gray-600 mt-2">Circle size = volume sent. Green line = 2% reply threshold. Red line = 2% bounce danger zone.</p>
    </div>
  )
}
