import React from 'react';
import BackButton from '../components/BackButton.jsx';
import './StatusScreen.css';

const TICKETS = [
  {
    icon: '⚡', color: 'gold',
    title: 'Power Outage — Street 14',
    id: 'CMP-TN-2026-4821',
    progress: 65,
    statusClass: 'processing',
    status: '⏳ In Progress — Lineman assigned',
    gradient: 'linear-gradient(90deg, #FFB800, #FF6B2B)',
  },
  {
    icon: '💧', color: 'blue',
    title: 'New Water Connection',
    id: 'REQ-TN-2026-1104',
    progress: 100,
    statusClass: 'resolved',
    status: '✅ Resolved — Connection active',
    gradient: 'linear-gradient(90deg, #00C864, #00A050)',
  },
  {
    icon: '🏙️', color: 'red',
    title: 'Road Pothole — 4th Cross',
    id: 'CMP-TN-2026-3392',
    progress: 20,
    statusClass: 'pending',
    status: '🕐 Pending — Awaiting review',
    gradient: 'linear-gradient(90deg, #C8D4F0, #8090B0)',
  },
];

export default function StatusScreen({ goTo }) {
  return (
    <div className="status-screen">
      <BackButton onClick={() => goTo('dashboard')} />

      <div className="screen-head">
        <h2 className="screen-title">Service Status</h2>
        <p className="screen-sub">Track all your requests in real-time</p>
      </div>

      <div className="tracker-list">
        {TICKETS.map(t => (
          <div className="tracker-card" key={t.id}>
            <div className={`tracker-icon ${t.color}`}>{t.icon}</div>
            <div className="tracker-info">
              <div className="tracker-title">{t.title}</div>
              <div className="tracker-id">{t.id}</div>
              <div className="tracker-bar">
                <div
                  className="tracker-fill"
                  style={{ width: `${t.progress}%`, background: t.gradient }}
                />
              </div>
              <div className={`tracker-status ${t.statusClass}`}>{t.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
