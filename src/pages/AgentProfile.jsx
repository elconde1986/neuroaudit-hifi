import React from 'react'
import { useParams } from 'react-router-dom'

export default function AgentProfile() {
  const { id } = useParams()
  const agentName =
    id === 'claims-assistant-01'
      ? 'ClaimsAssistant-01'
      : id === 'card-dispute-02'
      ? 'CardDispute-02'
      : 'SupportBot-L2'

  return (
    <>
      <div>
        <div className="page-title">Agent: {agentName}</div>
        <div className="page-subtitle">
          Behavior, connected systems, and enforced policies for this agent.
        </div>
      </div>
      <div className="columns-2">
        <div className="card">
          <div className="card-header">Overview</div>
          <ul style={{ fontSize: 13 }}>
            <li>Environment: PROD</li>
            <li>Owner: Risk & Controls</li>
            <li>Risk tier: {id === 'card-dispute-02' ? 'High' : 'Medium'}</li>
          </ul>
        </div>
        <div className="card">
          <div className="card-header">Linked policies</div>
          <ul style={{ fontSize: 13 }}>
            <li>POL-REFUNDS-001 – High-value refunds require review</li>
            <li>POL-PII-004 – Block bulk PII exports</li>
          </ul>
        </div>
      </div>
    </>
  )
}
