import React from 'react'
import { useNavigate } from 'react-router-dom'

const MOCK_STATS = {
  totalActions: '18,392',
  blocked: '217',
  approvals: '36',
}

const MOCK_RISKS = [
  {
    ts: '2025-11-15 14:23',
    agent: 'ClaimsAssistant-01',
    action: 'Issue refund $842.19',
    system: 'Payments',
    risk: 'High',
    status: 'Blocked',
  },
  {
    ts: '2025-11-15 13:10',
    agent: 'SupportBot-L2',
    action: 'Export PII dataset',
    system: 'Data Lake',
    risk: 'Critical',
    status: 'Blocked',
  },
  {
    ts: '2025-11-15 12:03',
    agent: 'CardDispute-02',
    action: 'Close 31 disputes',
    system: 'Card Core',
    risk: 'Medium',
    status: 'Allowed',
  },
]

export default function Dashboard() {
  const navigate = useNavigate()
  return (
    <>
      <div>
        <div className="page-title">Overview</div>
        <div className="page-subtitle">
          End-to-end observability and control for AI agent actions across your stack.
        </div>
      </div>

      <div className="grid-3">
        <div className="card" onClick={() => navigate('/activity')} style={{ cursor: 'pointer' }}>
          <div className="card-header">Agent actions (24h)</div>
          <div className="card-metric">{MOCK_STATS.totalActions}</div>
          <div className="card-footer">Click to drill into the full activity log.</div>
        </div>
        <div
          className="card"
          onClick={() => navigate('/activity')}
          style={{ cursor: 'pointer', borderColor: '#b91c1c' }}
        >
          <div className="card-header">High-risk actions blocked</div>
          <div className="card-metric" style={{ color: '#f97373' }}>
            {MOCK_STATS.blocked}
          </div>
          <div className="card-footer">Policies blocked these before they hit production.</div>
        </div>
        <div
          className="card"
          onClick={() => navigate('/approvals')}
          style={{ cursor: 'pointer', borderColor: '#4f46e5' }}
        >
          <div className="card-header">Awaiting human approval</div>
          <div className="card-metric">{MOCK_STATS.approvals}</div>
          <div className="card-footer">Route edge-case actions through ops teams.</div>
        </div>
      </div>

      <div className="columns-2">
        <div className="card">
          <div className="card-header">Recent high-risk actions</div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Agent</th>
                  <th>Action</th>
                  <th>System</th>
                  <th>Risk</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_RISKS.map((row, idx) => (
                  <tr key={idx}>
                    <td>{row.ts}</td>
                    <td>{row.agent}</td>
                    <td>{row.action}</td>
                    <td>{row.system}</td>
                    <td>
                      <span className="badge danger">{row.risk}</span>
                    </td>
                    <td>
                      <span
                        className={
                          'badge ' + (row.status === 'Blocked' ? 'danger' : 'success')
                        }
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div className="card-header">Top active agents</div>
          <ul style={{ margin: 0, paddingLeft: 16, fontSize: 13 }}>
            <li>ClaimsAssistant-01 – refunds, disputes, ex gratia</li>
            <li>CardDispute-02 – chargebacks, representments</li>
            <li>SupportBot-L2 – sensitive customer workflows</li>
          </ul>
          <div className="card-footer" style={{ marginTop: 12 }}>
            <span className="chip">
              <span className="chip-dot" />
              45 agents live • 18 systems
            </span>
          </div>
        </div>
      </div>
    </>
  )
}
