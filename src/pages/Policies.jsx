import React from 'react'

const POLICIES = [
  {
    name: 'High-value refunds require human review',
    id: 'POL-REFUNDS-001',
    scope: 'Payments',
    rules: [
      'IF action.type = "refund"',
      'AND amount > $500',
      'THEN require human approval',
    ],
  },
  {
    name: 'Block bulk exports of PII outside secure enclave',
    id: 'POL-PII-004',
    scope: 'Data Lake',
    rules: [
      'IF action.type = "export"',
      'AND contains_pii = true',
      'AND destination != "secure_enclave"',
      'THEN block and alert',
    ],
  },
]

export default function Policies() {
  const [selected, setSelected] = React.useState(POLICIES[0])

  return (
    <>
      <div>
        <div className="page-title">Policy builder</div>
        <div className="page-subtitle">
          Opinionated guardrails for AI agents – in plain language your teams understand.
        </div>
      </div>

      <div className="columns-2">
        <div className="card">
          <div className="card-header">Policies</div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 13 }}>
            {POLICIES.map((p) => (
              <li
                key={p.id}
                style={{
                  padding: '8px 8px',
                  borderRadius: 10,
                  cursor: 'pointer',
                  backgroundColor:
                    selected.id === p.id ? 'rgba(79,70,229,0.14)' : 'transparent',
                }}
                onClick={() => setSelected(p)}
              >
                <div>{p.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  {p.scope} • {p.id}
                </div>
              </li>
            ))}
          </ul>
          <button className="btn secondary" style={{ marginTop: 12 }}>
            + New policy
          </button>
        </div>
        <div className="card">
          <div className="card-header">Rule canvas</div>
          {selected && (
            <>
              <div style={{ fontSize: 14, marginBottom: 8 }}>{selected.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
                Scope: {selected.scope}
              </div>
              <div
                style={{
                  borderRadius: 12,
                  border: '1px solid var(--border-subtle)',
                  padding: 12,
                  background:
                    'linear-gradient(135deg, rgba(49,46,129,0.7), rgba(15,23,42,0.9))',
                  marginBottom: 12,
                }}
              >
                {selected.rules.map((r, idx) => (
                  <div key={idx} style={{ fontSize: 12, color: '#e5e7eb' }}>
                    {r}
                  </div>
                ))}
              </div>
              <button className="btn" style={{ marginRight: 8 }}>
                Simulate impact
              </button>
              <button className="btn secondary">Save draft</button>
            </>
          )}
        </div>
      </div>
    </>
  )
}
