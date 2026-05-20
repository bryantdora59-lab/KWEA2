// components/ZipCard.js
import { UTILITY_COLORS } from '../lib/data'

function getRating(total) {
  if (total >= 350) return { label: 'Very High', cls: 'badge-high' }
  if (total >= 290) return { label: 'High',      cls: 'badge-high' }
  if (total >= 240) return { label: 'Moderate',  cls: 'badge-mid' }
  return                   { label: 'Low',        cls: 'badge-low' }
}

function MiniBar({ value, max, color }) {
  const pct = Math.min((value / max) * 100, 100)
  return (
    <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 4, height: 4, overflow: 'hidden' }}>
      <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 4, transition: 'width 0.5s ease' }} />
    </div>
  )
}

export default function ZipCard({ data, rank, maxTotal, onClick, selected }) {
  const total = data.avgElectric + data.avgGas + data.avgWater + data.avgWastewater
  const rating = getRating(total)

  return (
    <div
      onClick={() => onClick(data)}
      style={{
        background: selected ? 'rgba(74, 222, 128, 0.07)' : 'var(--bg-card)',
        border: `1px solid ${selected ? 'rgba(74, 222, 128, 0.4)' : 'var(--border)'}`,
        borderRadius: 12,
        padding: '16px',
        cursor: 'pointer',
        transition: 'all 0.15s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
      className="animate-fadeUp"
    >
      {rank && (
        <div style={{
          position: 'absolute', top: 12, right: 14,
          fontFamily: 'var(--font-mono)', fontSize: 11,
          color: 'var(--text-3)', letterSpacing: '0.05em',
        }}>
          #{rank}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--volt)', lineHeight: 1 }}>
            {data.zip}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 3 }}>
            {data.neighborhood}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>
            {data.type}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 28, fontWeight: 500, color: 'var(--text-1)', lineHeight: 1 }}>
            ${total}
            <span style={{ fontSize: 13, color: 'var(--text-3)', fontWeight: 400 }}>/mo</span>
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>avg total utility cost</div>
        </div>
        <span className={`badge ${rating.cls}`}>{rating.label}</span>
      </div>

      {/* Utility breakdown bars */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {[
          { label: 'Electric', value: data.avgElectric, color: UTILITY_COLORS.electric },
          { label: 'Gas',      value: data.avgGas,      color: UTILITY_COLORS.gas },
          { label: 'Water',    value: data.avgWater,    color: UTILITY_COLORS.water },
          { label: 'Waste',    value: data.avgWastewater, color: UTILITY_COLORS.wastewater },
        ].map(({ label, value, color }) => (
          <div key={label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
              <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{label}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-2)' }}>${value}</span>
            </div>
            <MiniBar value={value} max={maxTotal * 0.55} color={color} />
          </div>
        ))}
      </div>

      <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--border)', fontSize: 11, color: 'var(--text-3)' }}>
        {data.housingType}
      </div>
    </div>
  )
}
