import React from 'react'

export default function Settings() {
  return (
    <>
      <div>
        <div className="page-title">Settings</div>
        <div className="page-subtitle">
          Environments, access control, notifications, and exports.
        </div>
      </div>
      <div className="columns-2">
        <div className="card">
          <div className="card-header">Environment</div>
          <ul style={{ fontSize: 13 }}>
            <li>Active: PROD (us-east-1)</li>
            <li>Staging: connected</li>
            <li>Sandbox: connected</li>
          </ul>
        </div>
        <div className="card">
          <div className="card-header">Notifications</div>
          <ul style={{ fontSize: 13 }}>
            <li>Email alerts for Critical actions</li>
            <li>Slack alerts for new policies going live</li>
          </ul>
        </div>
      </div>
    </>
  )
}
