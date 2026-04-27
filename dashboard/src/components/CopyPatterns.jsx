export default function CopyPatterns({ patterns }) {
  const working = patterns.filter(p => p.type === 'working')
  const notWorking = patterns.filter(p => p.type === 'notworking')

  const Section = ({ title, items, isWorking }) => (
    <div>
      <h2 className={`text-base font-semibold mb-3 flex items-center gap-2 ${isWorking ? 'text-emerald-400' : 'text-red-400'}`}>
        <span>{isWorking ? '✓' : '✗'}</span> {title}
      </h2>
      <div className="space-y-4">
        {items.map((p, i) => (
          <div key={i} className={`rounded-xl border p-5 ${
            isWorking ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-red-500/20 bg-red-500/5'
          }`}>
            <h3 className="text-white font-semibold mb-3">{p.title}</h3>
            <div className="flex gap-4 flex-wrap mb-3">
              {p.campaigns.map((c, ci) => (
                <span key={ci} className={`text-xs px-2 py-0.5 rounded-full border ${
                  isWorking
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                    : 'border-red-500/30 bg-red-500/10 text-red-300'
                }`}>{c}</span>
              ))}
            </div>
            {p.example && (
              <div className="bg-gray-900 border border-gray-700 rounded-lg p-3 mb-3 font-mono text-xs text-gray-300 whitespace-pre-wrap leading-relaxed">
                {p.example}
              </div>
            )}
            <p className={`text-sm ${isWorking ? 'text-emerald-200/70' : 'text-red-200/70'}`}>
              {isWorking ? '→ ' : '→ '}{p.note}
            </p>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="grid grid-cols-2 gap-8 max-w-6xl">
      <Section title="What's Working" items={working} isWorking />
      <Section title="What Isn't Working" items={notWorking} isWorking={false} />
    </div>
  )
}
