// components/TrendChart.js
import {
  ResponsiveContainer, ComposedChart, Area, Line, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts'
import { MONTHLY_HISTORY, UTILITY_COLORS } from '../lib/data'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--bg-raised)',
      border: '1px solid var(--border-mid)',
      borderRadius: 8,
      padding: '10px 14px',
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
    }}>
      <div style={{ color: 'var(--text-2)', marginBottom: 6, fontFamily: 'var(--font-body)' }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, color: p.color }}>
          <span style={{ textTransform: 'capitalize' }}>{p.name}</span>
          <span>${p.value}</span>
        </div>
      ))}
    </div>
  )
}

export default function TrendChart({ activeUtilities = ['electric', 'gas', 'water'], chartType = 'area' }) {
  const data = MONTHLY_HISTORY

  const series = [
    { key: 'electric', color: UTILITY_COLORS.electric, label: 'Electric' },
    { key: 'gas',      color: UTILITY_COLORS.gas,      label: 'Gas' },
    { key: 'water',    color: UTILITY_COLORS.water,    label: 'Water' },
  ].filter(s => activeUtilities.includes(s.key))

  return (
    <div style={{ width: '100%', height: 280 }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(74,222,128,0.08)"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            tick={{ fill: 'var(--text-3)', fontFamily: 'var(--font-mono)', fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            interval={3}
          />
          <YAxis
            tick={{ fill: 'var(--text-3)', fontFamily: 'var(--font-mono)', fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={v => `$${v}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: 11, fontFamily: 'var(--font-body)', paddingTop: 8, color: 'var(--text-2)' }}
          />
          {series.map(s =>
            chartType === 'bar'
              ? <Bar key={s.key} dataKey={s.key} name={s.label} fill={s.color} opacity={0.8} radius={[2,2,0,0]} maxBarSize={18} />
              : (
                <Area
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={s.label}
                  stroke={s.color}
                  strokeWidth={1.5}
                  fill={`${s.color}18`}
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 0 }}
                />
              )
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
