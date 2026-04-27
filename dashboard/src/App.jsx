import { useState } from 'react'
import { CAMPAIGNS_WITH_RATES, ISSUES, PATTERNS } from './data'
import OverviewCards from './components/OverviewCards'
import ReplyRateChart from './components/ReplyRateChart'
import BounceChart from './components/BounceChart'
import InterestedChart from './components/InterestedChart'
import CampaignTable from './components/CampaignTable'
import IssuesList from './components/IssuesList'
import CopyPatterns from './components/CopyPatterns'
import ScatterPlot from './components/ScatterPlot'

const TABS = ['Overview', 'Campaign Table', 'Charts', 'Issues', 'Copy Patterns']

export default function App() {
  const [tab, setTab] = useState('Overview')

  return (
    <div className="min-h-screen bg-[#0f1117] text-gray-100 font-sans">
      <div className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Smartlead Campaign Audit</h1>
          <p className="text-sm text-gray-500 mt-0.5">41 active campaigns · April 27, 2026</p>
        </div>
        <span className="text-xs bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-1 rounded-full font-medium">
          5 Critical Issues
        </span>
      </div>

      <div className="border-b border-gray-800 px-6">
        <div className="flex gap-1">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
                tab === t
                  ? 'text-white border-indigo-500'
                  : 'text-gray-400 border-transparent hover:text-gray-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-6">
        {tab === 'Overview' && (
          <div className="space-y-6">
            <OverviewCards campaigns={CAMPAIGNS_WITH_RATES} />
            <div className="grid grid-cols-2 gap-6">
              <ReplyRateChart campaigns={CAMPAIGNS_WITH_RATES} />
              <InterestedChart campaigns={CAMPAIGNS_WITH_RATES} />
            </div>
            <ScatterPlot campaigns={CAMPAIGNS_WITH_RATES} />
          </div>
        )}
        {tab === 'Campaign Table' && <CampaignTable campaigns={CAMPAIGNS_WITH_RATES} />}
        {tab === 'Charts' && (
          <div className="space-y-6">
            <ReplyRateChart campaigns={CAMPAIGNS_WITH_RATES} full />
            <BounceChart campaigns={CAMPAIGNS_WITH_RATES} />
            <InterestedChart campaigns={CAMPAIGNS_WITH_RATES} full />
          </div>
        )}
        {tab === 'Issues' && <IssuesList issues={ISSUES} />}
        {tab === 'Copy Patterns' && <CopyPatterns patterns={PATTERNS} />}
      </div>
    </div>
  )
}
