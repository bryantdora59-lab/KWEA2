// pages/index.js
import { useState, useMemo, useEffect } from 'react'
import Head from 'next/head'
import dynamic from 'next/dynamic'
import { ZIP_CODES, KUB_RATES } from '../lib/data'
import ZipCard from '../components/ZipCard'
import ZipDetailPanel from '../components/ZipDetailPanel'

// Recharts uses browser APIs, must be client-only
const TrendChart = dynamic(() => import('../components/TrendChart'), { ssr: false })

const UTILITY_TYPES = ['electric', 'gas', 'water', 'wastewater']
const SORT_OPTIONS = [
  { value: 'total_desc', label: 'Highest total' },
  { value: 'total_asc',  label: 'Lowest total' },
  { value: 'electric_desc', label: 'Highest electric' },
  { value: 'zip_asc',    label: 'Zip code A→Z' },
]
const AREA_TYPES = ['All', 'Urban', 'Suburban', 'Affluent Suburban', 'Suburban/Rural', 'Urban/Low-income', 'Urban/Mixed']

export default function Home() {
  const [selectedZip, setSelectedZip]         = useState(null)
  const [sortBy, setSortBy]                   = useState('total_desc')
  const [filterType, setFilterType]           = useState('All')
  const [activeUtilities, setActiveUtilities] = useState(['electric', 'gas', 'water'])
  const [chartType, setChartType]             = useState('area')
  const [eiaData, setEiaData]                 = useState(null)
  const [eiaSource, setEiaSource]             = useState('')
  const [search, setSearch]                   = useState('')

  useEffect(() => {
    fetch('/api/eia')
      .then(r => r.json())
      .then(d => {
        setEiaData(d.data)
        setEiaSource(d.source)
      })
      .catch(() => {})
  }, [])

  const filtered = useMemo(() => {
    let list = [...ZIP_CODES]

    if (filterType !== 'All') {
      list = list.filter(z => z.type === filterType)
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      list = list.filter(z =>
        z.zip.includes(q) ||
        z.neighborhood.toLowerCase().includes(q)
      )
    }

    const getTotal = z => z.avgElectric + z.avgGas + z.avgWater + z.avgWastewater

    switch (sortBy) {
      case 'total_desc':    list.sort((a, b) => getTotal(b) - getTotal(a)); break
      case 'total_asc':     list.sort((a, b) => getTotal(a) - getTotal(b)); break
      case 'electric_desc': list.sort((a, b) => b.avgElectric - a.avgElectric); break
      case 'zip_asc':       list.sort((a, b) => a.zip.localeCompare(b.zip)); break
    }

    return list
  }, [sortBy, filterType, search])

  const maxTotal = useMemo(() => {
    return Math.max(...ZIP_CODES.map(z => z.avgElectric + z.avgGas + z.avgWater + z.avgWastewater))
  }, [])

  const overallAvg = useMemo(() => {
    const totals = ZIP_CODES.map(z => z.avgElectric + z.avgGas + z.avgWater + z.avgWastewater)
    return Math.round(totals.reduce((s, v) => s + v, 0) / totals.length)
  }, [])

  const highestZip = useMemo(() => {
    return ZIP_CODES.reduce((best, z) => {
      const t = z.avgElectric + z.avgGas + z.avgWater + z.avgWastewater
      const bt = best.avgElectric + best.avgGas + best.avgWater + best.avgWastewater
      return t > bt ? z : best
    }, ZIP_CODES[0])
  }, [])

  const toggleUtility = (u) => {
    setActiveUtilities(prev =>
      prev.includes(u) ? prev.filter(x => x !== u) : [...prev, u]
    )
  }

  // Latest EIA rate if available
  const latestEiaRate = eiaData?.[eiaData.length - 1]?.pricePerKwh?.toFixed(2)

  return (
    <>
      <Head>
        <title>Knoxville Utility Costs — By ZIP Code</title>
        <meta name="description" content="Explore utility costs across Knoxville, TN zip codes. Electric, gas, water, and wastewater bills from 2024 to present." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div style={{ minHeight: '100vh' }}>
        {/* Header */}
        <header style={{
          borderBottom: '1px solid var(--border)',
          background: 'rgba(8,12,8,0.8)',
          backdropFilter: 'blur(12px)',
          position: 'sticky', top: 0, zIndex: 50,
          padding: '0 24px',
        }}>
          <div style={{ maxWidth: 1400, margin: '0 auto', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: 'var(--volt)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16,
              }}>⚡</div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--text-1)', lineHeight: 1.1 }}>
                  KnoxUtilities
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-3)', letterSpacing: '0.05em' }}>
                  KNOXVILLE, TN · 2024–PRESENT
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              {latestEiaRate && (
                <div style={{ fontSize: 12, color: 'var(--text-3)' }}>
                  TN avg rate: <span className="stat-pill">{latestEiaRate}¢/kWh</span>
                </div>
              )}
              <div style={{ fontSize: 11, color: 'var(--text-3)' }}>
                Source: KUB · EIA
              </div>
            </div>
          </div>
        </header>

        <main style={{ maxWidth: 1400, margin: '0 auto', padding: '32px 24px' }}>

          {/* Hero stats */}
          <div style={{ marginBottom: 36 }}>
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 5vw, 52px)',
              fontWeight: 800,
              lineHeight: 1.05,
              marginBottom: 8,
            }}>
              Utility costs across{' '}
              <span className="glow-text" style={{ color: 'var(--volt)' }}>Knoxville</span>
            </h1>
            <p style={{ fontSize: 15, color: 'var(--text-2)', maxWidth: 560, marginBottom: 24 }}>
              Average monthly utility bills (electric, gas, water, wastewater) by ZIP code. Data reflects KUB residential rates 2024–present.
            </p>

            {/* KPI row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, maxWidth: 700 }}>
              {[
                { label: 'City avg / month', value: `$${overallAvg}`, sub: 'all utilities combined' },
                { label: 'Highest ZIP', value: highestZip.zip, sub: `${highestZip.neighborhood} — $${highestZip.avgElectric + highestZip.avgGas + highestZip.avgWater + highestZip.avgWastewater}/mo` },
                { label: 'Electric rate (KUB)', value: '12.32¢', sub: 'per kWh + $20.50 base' },
                { label: 'ZIP codes tracked', value: ZIP_CODES.length, sub: 'Knox County' },
              ].map(kpi => (
                <div key={kpi.label} style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  padding: '14px 16px',
                }}>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                    {kpi.label}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 500, color: 'var(--text-1)', lineHeight: 1 }}>
                    {kpi.value}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 4 }}>{kpi.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Trend chart section */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: 20, marginBottom: 32 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 2 }}>
                  Monthly cost trend — Knoxville area
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-3)' }}>
                  Jan 2024 – Dec 2025 · KUB service area average
                  {eiaSource && <span> · {eiaSource}</span>}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {UTILITY_TYPES.filter(u => u !== 'wastewater').map(u => (
                  <button
                    key={u}
                    onClick={() => toggleUtility(u)}
                    className={`btn btn-ghost ${activeUtilities.includes(u) ? 'active' : ''}`}
                    style={{ fontSize: 12, padding: '5px 12px' }}
                  >
                    {u}
                  </button>
                ))}
                <div style={{ width: 1, background: 'var(--border)', margin: '0 4px' }} />
                {['area', 'bar'].map(t => (
                  <button
                    key={t}
                    onClick={() => setChartType(t)}
                    className={`btn btn-ghost ${chartType === t ? 'active' : ''}`}
                    style={{ fontSize: 12, padding: '5px 12px' }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <TrendChart activeUtilities={activeUtilities} chartType={chartType} />
          </div>

          {/* Filters + Grid + Detail */}
          <div style={{ display: 'grid', gridTemplateColumns: selectedZip ? '1fr 320px' : '1fr', gap: 24 }}>
            <div>
              {/* Filter bar */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 20, alignItems: 'center' }}>
                <input
                  type="text"
                  placeholder="Search ZIP or neighborhood…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  style={{
                    background: 'var(--bg-raised)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    padding: '8px 14px',
                    color: 'var(--text-1)',
                    fontFamily: 'var(--font-body)',
                    fontSize: 14,
                    outline: 'none',
                    width: 220,
                  }}
                />

                <select value={filterType} onChange={e => setFilterType(e.target.value)}>
                  {AREA_TYPES.map(t => <option key={t} value={t}>{t === 'All' ? 'All area types' : t}</option>)}
                </select>

                <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
                  {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>

                <div style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>
                  {filtered.length} zip{filtered.length !== 1 ? 's' : ''}
                </div>
              </div>

              {/* ZIP grid */}
              {filtered.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-3)' }}>
                  No ZIP codes match your filters.
                </div>
              ) : (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                  gap: 12,
                }}>
                  {filtered.map((zip, i) => (
                    <ZipCard
                      key={zip.zip}
                      data={zip}
                      rank={sortBy === 'total_desc' ? i + 1 : undefined}
                      maxTotal={maxTotal}
                      onClick={setSelectedZip}
                      selected={selectedZip?.zip === zip.zip}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Detail panel */}
            {selectedZip && (
              <ZipDetailPanel
                data={selectedZip}
                onClose={() => setSelectedZip(null)}
              />
            )}
          </div>
        </main>

        {/* Footer */}
        <footer style={{ borderTop: '1px solid var(--border)', padding: '20px 24px', marginTop: 48 }}>
          <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 12, color: 'var(--text-3)', lineHeight: 1.7, maxWidth: 600 }}>
              Data sources: <strong style={{ color: 'var(--text-2)' }}>Knoxville Utilities Board (KUB)</strong> published residential rate schedules 2024–2025 ·{' '}
              <strong style={{ color: 'var(--text-2)' }}>U.S. Energy Information Administration (EIA)</strong> Open Data API (TN residential electricity) ·{' '}
              ZIP code estimates incorporate housing vintage, density, and census demographic adjustments.
              Actual bills vary by household size, efficiency, and seasonal usage.
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-3)' }}>
              KUB: 865-524-2911 · kub.org
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
