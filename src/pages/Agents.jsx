import React from 'react'
import { useNavigate } from 'react-router-dom'

const AGENTS = [
  {
    id: 'claims-assistant-01',
    name: 'ClaimsAssistant-01',
    systems: 'Payments, Claims',
    risk: 'Medium',
  },
  {
    id: 'card-dispute-02',
    name: 'CardDispute-02',
    systems: 'Card Core',
    risk: 'High',
  },
  {
    id: 'supportbot-l2',
    name: 'SupportBot-L2',
    systems: 'CRM, Email',
    risk: 'Medium',
  },
]

export default function Agents() {
  const navigate = useNavigate()
  return (
    <>
      <div>
        <div className="page-title">Agents</div>
        <div className="page-subtitle">
          All AI agents, their connected systems, and enforced policies.
        </div>
      </div>
      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Agent</th>
                <th>Systems</th>
                <th>Risk tier</th>
              </tr>
            </thead>
            <tbody>
              {AGENTS.map((a) => (
                <tr
                  key={a.id}
                  style={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/agents/${a.id}`)}
                >
                  <td>{a.name}</td>
                  <td>{a.systems}</td>
                  <td>
                    <span
                      className={'badge ' + (a.risk === 'High' ? 'danger' : 'warning')}
                    >
                      {a.risk}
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
