import React from 'react'

const INTEGRATIONS = [
  { name: 'PostgreSQL', status: 'Connected', scope: 'Transaction metadata' },
  { name: 'Snowflake', status: 'Connected', scope: 'Analytics + PII classification' },
  { name: 'Salesforce', status: 'Connected', scope: 'CRM notes + cases' },
  { name: 'Slack', status: 'Planned', scope: 'Human approvals + alerts' },
]

export default function Integrations() {
  return (
    <>
      <div>
        <div className="page-title">Integrations</div>
        <div className="page-subtitle">
          Connect the systems your agents touch so every action is observable.
        </div>
      </div>
      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>System</th>
                <th>Status</th>
                <th>Scope</th>
              </tr>
            </thead>
            <tbody>
              {INTEGRATIONS.map((i) => (
                <tr key={i.name}>
                  <td>{i.name}</td>
                  <td>
                    <span
                      className={
                        'badge ' + (i.status === 'Connected' ? 'success' : 'warning')
                      }
                    >
                      {i.status}
                    </span>
                  </td>
                  <td>{i.scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button className="btn secondary" style={{ marginTop: 12 }}>
          + Add integration
        </button>
      </div>
    </>
  )
}
