import React, { useState, useMemo } from 'react'

const SCENARIOS = [
  {
    id: 'refunds',
    label: 'High-value refunds',
    baseActions: 6128,
    baseRouted: 482,
    baseBlocked: 17,
    description:
      'Apply refund guardrails to the last N days of AI-driven refund decisions across card and bank accounts.',
  },
  {
    id: 'pii_exports',
    label: 'Bulk PII exports',
    baseActions: 824,
    baseRouted: 96,
    baseBlocked: 41,
    description:
      'Simulate blocking bulk exports of personally identifiable information leaving your data lake.',
  },
  {
    id: 'credit_decisions',
    label: 'Credit limit changes',
    baseActions: 9502,
    baseRouted: 712,
    baseBlocked: 23,
    description:
      'Stress test AI-driven credit decisions before they impact real customers and regulators.',
  },
]

const TIME_WINDOWS = [
  { id: '7', label: 'Last 7 days', multiplier: 0.35 },
  { id: '30', label: 'Last 30 days', multiplier: 1 },
  { id: '90', label: 'Last 90 days', multiplier: 2.4 },
]

export default function Simulation() {
  const [scenarioId, setScenarioId] = useState('refunds')
  const [windowId, setWindowId] = useState('30')
  const [approvalThreshold, setApprovalThreshold] = useState(500)
  const [blockAggression, setBlockAggression] = useState(60)

  const scenario = useMemo(
    () => SCENARIOS.find((s) => s.id === scenarioId),
    [scenarioId]
  )
  const window = useMemo(
    () => TIME_WINDOWS.find((w) => w.id === windowId),
    [windowId]
  )

  const metrics = useMemo(() => {
    const multiplier = window.multiplier
    const baseActions = Math.round(scenario.baseActions * multiplier)

    const thresholdFactor = (800 - approvalThreshold) / 500
    const routed = Math.round(
      scenario.baseRouted * multiplier * (1 + thresholdFactor * 0.8)
    )

    const aggressionFactor = blockAggression / 100
    const extraBlocked = Math.round(
      scenario.baseBlocked * multiplier * aggressionFactor * 0.8
    )
    const blocked = Math.round(scenario.baseBlocked * multiplier + extraBlocked)

    const low = Math.max(0, Math.round(baseActions * 0.78))
    const medium = Math.max(0, Math.round(baseActions * 0.14))
    const high = Math.max(0, Math.round(routed * 0.5))
    const critical = Math.max(0, Math.round(blocked))

    return {
      baseActions,
      routed,
      blocked,
      low,
      medium,
      high,
      critical,
    }
  }, [scenario, window, approvalThreshold, blockAggression])

  const totalRiskCount =
    metrics.low + metrics.medium + metrics.high + metrics.critical || 1

  const segments = [
    { label: 'Low', value: metrics.low, color: '#22c55e' },
    { label: 'Medium', value: metrics.medium, color: '#facc15' },
    { label: 'High', value: metrics.high, color: '#f97316' },
    { label: 'Critical', value: metrics.critical, color: '#f97373' },
  ]

  return (
    <>
      <div>
        <div className="page-title">Simulation results</div>
        <div className="page-subtitle">
          Test how new policies would reshape AI agent behavior before you put them in
          front of customers, auditors, or regulators.
        </div>
      </div>

      <div className="columns-2">
        <div className="card">
          <div className="card-header">Scenario</div>

          <div className="field">
            <div className="field-label">What are you testing?</div>
            <select
              className="field-input"
              value={scenarioId}
              onChange={(e) => setScenarioId(e.target.value)}
            >
              {SCENARIOS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <div className="field-label">Time window</div>
            <select
              className="field-input"
              value={windowId}
              onChange={(e) => setWindowId(e.target.value)}
            >
              {TIME_WINDOWS.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.label}
                </option>
              ))}
            </select>
          </div>

          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
            {scenario.description}
          </div>

          <div className="field">
            <div className="field-label">
              Threshold to route for human approval (e.g. refund amount)
            </div>
            <input
              type="range"
              min="100"
              max="1000"
              step="50"
              value={approvalThreshold}
              onChange={(e) => setApprovalThreshold(Number(e.target.value))}
              style={{ width: '100%' }}
            />
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
              Current threshold: <strong>${'{'}approvalThreshold{'}'}</strong> — lower means more
              actions get routed to humans.
            </div>
          </div>

          <div className="field">
            <div className="field-label">
              Block aggression (how hard you want to stop risky behavior)
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={blockAggression}
              onChange={(e) => setBlockAggression(Number(e.target.value))}
              style={{ width: '100%' }}
            />
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
              Current aggression:{' '}
              <strong>
                {blockAggression <= 30
                  ? 'Conservative'
                  : blockAggression <= 70
                  ? 'Balanced'
                  : 'Aggressive'}
              </strong>{' '}
              – higher means more blocks, fewer auto-approvals.
            </div>
          </div>

          <div
            style={{
              marginTop: 16,
              paddingTop: 12,
              borderTop: '1px solid var(--border-subtle)',
              fontSize: 12,
              color: 'var(--text-muted)',
            }}
          >
            These numbers are based on <strong>mock activity</strong> but the flow mirrors
            how the real product would behave on top of your logs, event streams, and
            model outputs.
          </div>
        </div>

        <div className="card">
          <div className="card-header">Impact summary</div>

          <div className="grid-3" style={{ marginBottom: 16 }}>
            <div>
              <div className="card-header">Actions evaluated</div>
              <div className="card-metric">{metrics.baseActions.toLocaleString()}</div>
              <div className="card-footer">Across the selected scenario & window.</div>
            </div>
            <div>
              <div className="card-header">Routed to humans</div>
              <div className="card-metric" style={{ color: '#4f46e5' }}>
                {metrics.routed.toLocaleString()}
              </div>
              <div className="card-footer">
                {Math.round((metrics.routed / metrics.baseActions) * 100)}% of all actions.
              </div>
            </div>
            <div>
              <div className="card-header">Hard-blocked</div>
              <div className="card-metric" style={{ color: '#f97373' }}>
                {metrics.blocked.toLocaleString()}
              </div>
              <div className="card-footer">
                Things your current stack would have missed entirely.
              </div>
            </div>
          </div>

          <div className="card-header" style={{ marginTop: 8, marginBottom: 8 }}>
            Risk distribution
          </div>
          <div
            style={{
              borderRadius: 12,
              border: '1px solid var(--border-subtle)',
              padding: 12,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                display: 'flex',
                height: 18,
                borderRadius: 999,
                overflow: 'hidden',
              }}
            >
              {segments.map((seg) => {
                const widthPct = Math.max(
                  4,
                  (seg.value / totalRiskCount) * 100 || 0
                )
                return (
                  <div
                    key={seg.label}
                    style={{
                      width: `${widthPct}%`,
                      backgroundColor: seg.color,
                    }}
                  />
                )
              })}
            </div>
            <div
              style={{
                display: 'flex',
                gap: 12,
                marginTop: 8,
                fontSize: 11,
                color: 'var(--text-muted)',
                flexWrap: 'wrap',
              }}
            >
              {segments.map((seg) => (
                <div key={seg.label} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 999,
                      backgroundColor: seg.color,
                    }}
                  />
                  <span>
                    {seg.label}: {seg.value.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="card-header" style={{ marginBottom: 8 }}>
            How this would change your world
          </div>
          <ul style={{ fontSize: 12, color: 'var(--text-muted)', paddingLeft: 18 }}>
            <li>
              <strong>{metrics.blocked.toLocaleString()} actions</strong> that slipped
              through in baseline would be blocked or quarantined.
            </li>
            <li>
              <strong>{metrics.routed.toLocaleString()} actions</strong> become
              human-reviewed instead of blindly auto-executed by agents.
            </li>
            <li>
              Policy owners can tune <em>“route vs block”</em> based on tolerance for
              customer friction and risk.
            </li>
          </ul>

          <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
            <button className="btn secondary">Export scenario as report</button>
            <button className="btn secondary">Share link with risk team</button>
          </div>
        </div>
      </div>
    </>
  )
}
