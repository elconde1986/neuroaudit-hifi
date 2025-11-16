import React from 'react'

const ROWS = [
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
    ts: '2025-11-15 12:45',
    agent: 'CRM-AutoNote',
    action: 'Update 214 customer notes',
    system: 'CRM',
    risk: 'Low',
    status: 'Allowed',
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

export default function ActivityLog() {
  return (
    <>
      <div>
        <div className="page-title">Activity log</div>
        <div className="page-subtitle">
          Every AI-driven action in one place. Filter by agent, system, risk, and outcome.
        </div>
      </div>

      <div className="card">
        <div className="pills-row">
          <span className="chip">
            <span className="chip-dot" />
            Last 24h
          </span>
          <span className="chip">All agents</span>
          <span className="chip">All systems</span>
          <span className="chip">Status: Allowed, Blocked, Needs review</span>
          <span className="chip">Risk: Low • Medium • High • Critical</span>
        </div>
      </div>

      <div className="card">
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
              {ROWS.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.ts}</td>
                  <td>{row.agent}</td>
                  <td>{row.action}</td>
                  <td>{row.system}</td>
                  <td>
                    <span
                      className={
                        'badge ' +
                        (row.risk === 'Critical'
                          ? 'danger'
                          : row.risk === 'High'
                          ? 'warning'
                          : 'success')
                      }
                    >
                      {row.risk}
                    </span>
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
    </>
  )
}
