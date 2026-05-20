// components/ZipDetailPanel.js
import { UTILITY_COLORS } from '../lib/data'
import {
  ResponsiveContainer, LineChart, Line,
  XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts'

const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

export default function ZipDetailPanel({ data, onClose }) {
  if (!data) return null

  const total = data.avgElectric + data.avgGas + data.avgWater + data.avgWastewater
  const annualTotal = total * 12

  // Build a trend chart from the zip's trend data (6 months recent)
  const trendData = (data.trend || []).map((v, i) => ({
    name: MONTHS_SHORT[i + 6],
    total: v,
  }))

  const utilityBreakdown = [
    { label: 'Electric', value: data.avgElectric, pct: Math.round(data.avgElectric / total * 100), color: UTILITY_COLORS.electric },
    { label: 'Gas',      value: data.avgGas,      pct: Math.round(data.avgGas / total * 100),      color: UTILITY_COLORS.gas },
    { label: 'Water',    value: data.avgWater,    pct: Math.round(data.avgWater / total * 100),    color: UTILITY_COLORS.water },
    { label: 'Wastewater', value: data.avgWastewater, pct: Math.round(data.avgWastewater / total * 100), color: UTILITY_COLORS.wastewater },
  ]

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid rgba(74,222,128,0.3)',
      borderRadius: 16,
      padding: 24,
      position: 'sticky',
      top: 80,
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 800, color: 'var(--volt)', lineHeight: 1 }}>
            {data.zip}
          </div>
          <div style={{ fontSize: 15, color: 'var(--text-1)', marginTop: 4, fontWeight: 500 }}>
            {data.neighborhood}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>
            {data.type} · {data.housingType}
          </div>
        </div>
        <button
          onClick={onClose}
          style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)', borderRadius: 8,
            width: 32, height: 32, cursor: 'pointer', color: 'var(--text-2)', fontSize: 16,
            display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >×</button>
      </div>

      {/* Total cost */}
      <div style={{
        background: 'rgba(74,222,128,0.06)',
        border: '1px solid rgba(74,222,128,0.15)',
        borderRadius: 10,
        padding: '14px 18px',
        marginBottom: 20,
      }}>
        <div style={{ fontSize: 11, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
          Average monthly total
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 40, fontWeight: 500, color: 'var(--text-1)' }}>
            ${total}
          </span>
          <span style={{ color: 'var(--text-3)', fontSize: 13 }}>/ month</span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 4 }}>
          ≈ ${annualTotal.toLocaleString()} per year · All KUB utilities
        </div>
      </div>

      {/* Breakdown */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 12, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
          Utility breakdown
        </div>

        {/* Stacked bar */}
        <div style={{ display: 'flex', height: 8, borderRadius: 4, overflow: 'hidden', marginBottom: 14, gap: 1 }}>
          {utilityBreakdown.map(u => (
            <div key={u.label} style={{ flex: u.pct, background: u.color, transition: 'flex 0.4s ease' }} />
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {utilityBreakdown.map(u => (
            <div key={u.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 10, height: 10, borderRadius: 3, background: u.color, flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: 13, color: 'var(--text-2)' }}>{u.label}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-1)' }}>
                ${u.value}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-3)', width: 30, textAlign: 'right' }}>
                {u.pct}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Mini trend */}
      {trendData.length > 0 && (
        <div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
            Recent trend (total, last 6 mo.)
          </div>
          <div style={{ height: 90 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="2 2" stroke="rgba(74,222,128,0.07)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: 'var(--text-3)', fontSize: 10 }} tickLine={false} axisLine={false} />
                <YAxis hide domain={['auto', 'auto']} />
                <Tooltip
                  contentStyle={{ background: 'var(--bg-raised)', border: '1px solid var(--border-mid)', borderRadius: 6, fontSize: 11 }}
                  formatter={v => [`$${v}`, 'Total']}
                />
                <Line type="monotone" dataKey="total" stroke="var(--volt)" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Provider info */}
      <div style={{
        marginTop: 16,
        paddingTop: 14,
        borderTop: '1px solid var(--border)',
        fontSize: 11,
        color: 'var(--text-3)',
        lineHeight: 1.6,
      }}>
        <strong style={{ color: 'var(--text-2)' }}>Provider:</strong> Knoxville Utilities Board (KUB)<br/>
        <strong style={{ color: 'var(--text-2)' }}>Rate (electric):</strong> $20.50/mo base + 12.32¢/kWh<br/>
        <strong style={{ color: 'var(--text-2)' }}>Source:</strong> KUB published rates 2024–2025, EIA TN data
      </div>
    </div>
  )
}
