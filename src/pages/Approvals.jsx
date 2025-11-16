import React from 'react'

const QUEUE = [
  {
    id: 'REQ-9812',
    ts: '2025-11-15 14:23',
    agent: 'ClaimsAssistant-01',
    description: 'Issue refund $842.19 to CARD-4821',
    reason: 'Amount & channel exceed auto-approve threshold',
    risk: 'High',
  },
  {
    id: 'REQ-9801',
    ts: '2025-11-15 13:55',
    agent: 'SupportBot-L2',
    description: 'Grant temporary SSO access to vendor mailbox',
    reason: 'Privileged scope outside baseline',
    risk: 'Critical',
  },
]

export default function Approvals() {
  const [selected, setSelected] = React.useState(QUEUE[0])

  return (
    <>
      <div>
        <div className="page-title">Approvals queue</div>
        <div className="page-subtitle">
          Human-in-the-loop decisions for edge-case or high-risk agent actions.
        </div>
      </div>

      <div className="columns-2">
        <div className="card">
          <div className="card-header">Pending requests</div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Agent</th>
                  <th>Requested at</th>
                  <th>Risk</th>
                </tr>
              </thead>
              <tbody>
                {QUEUE.map((req) => (
                  <tr
                    key={req.id}
                    onClick={() => setSelected(req)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td>{req.id}</td>
                    <td>{req.agent}</td>
                    <td>{req.ts}</td>
                    <td>
                      <span
                        className={
                          'badge ' + (req.risk === 'Critical' ? 'danger' : 'warning')
                        }
                      >
                        {req.risk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div className="card-header">Request details</div>
          {selected ? (
            <>
              <div style={{ fontSize: 12, marginBottom: 8, color: 'var(--text-muted)' }}>
                {selected.id} • {selected.agent} • {selected.ts}
              </div>
              <div style={{ fontSize: 14, marginBottom: 12 }}>{selected.description}</div>
              <div
                style={{
                  fontSize: 12,
                  padding: 12,
                  borderRadius: 12,
                  border: '1px solid var(--border-subtle)',
                  marginBottom: 16,
                }}
              >
                <div style={{ fontWeight: 500, marginBottom: 4 }}>Why this needs review</div>
                <div style={{ color: 'var(--text-muted)' }}>{selected.reason}</div>
              </div>
              <div className="approval-actions">
                <button className="btn">Approve</button>
                <button className="btn danger">Deny</button>
                <button className="btn secondary">Mark for follow-up</button>
              </div>
            </>
          ) : (
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Select a request on the left to review details.
            </div>
          )}
        </div>
      </div>
    </>
  )
}
