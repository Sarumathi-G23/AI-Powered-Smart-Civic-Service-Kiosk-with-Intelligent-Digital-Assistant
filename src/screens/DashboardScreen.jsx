import React from 'react';
import './DashboardScreen.css';

const SERVICES = [
  { id: 'bill',      icon: '💡', label: 'Pay Bills',         desc: 'Electricity, Gas & Water', accent: 'blue'   },
  { id: 'complaint', icon: '📋', label: 'Register Complaint',desc: 'Report civic issues',       accent: 'orange' },
  { id: 'newconn',   icon: '🔌', label: 'New Connection',    desc: 'Apply for service',         accent: 'green'  },
  { id: 'status',    icon: '📊', label: 'Service Status',    desc: 'Track your requests',       accent: 'gold'   },
  { id: 'upload',    icon: '📤', label: 'Upload Docs',       desc: 'Submit ID & proofs',        accent: 'cyan'   },
  { id: 'emergency', icon: '🚨', label: 'Emergency',         desc: 'Outages & warnings',        accent: 'red'    },
  { id: 'receipts',  icon: '📥', label: 'Receipts',          desc: 'Get payment proofs',        accent: 'purple' },
  { id: 'chatbot',   icon: '🤖', label: 'Help Chatbot',      desc: 'AI-powered assist',         accent: 'teal'   },
];

export default function DashboardScreen({ goTo }) {
  const handleService = (id) => {
    if (['bill', 'complaint', 'status', 'chatbot'].includes(id)) {
      goTo(id);
    } else {
      // Toast for unimplemented screens
      const toast = document.createElement('div');
      toast.textContent = `Opening ${id}…`;
      toast.style.cssText = 'position:fixed;bottom:120px;left:50%;transform:translateX(-50%);background:rgba(26,110,255,0.9);color:white;padding:12px 24px;border-radius:100px;font-size:14px;z-index:9999;white-space:nowrap;';
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 2000);
    }
  };

  return (
    <div className="dashboard-screen">
      <div className="welcome-card">
        <div className="user-avatar">👤</div>
        <div>
          <div className="welcome-name">Welcome, Citizen</div>
          <div className="welcome-id">ID: TN-2025-48291 · Coimbatore</div>
        </div>
      </div>

      <div className="section-label">Our Services</div>

      <div className="services-grid">
        {SERVICES.map(svc => (
          <div
            key={svc.id}
            className={`service-card ${svc.accent}`}
            onClick={() => handleService(svc.id)}
          >
            <div className={`svc-icon ${svc.accent}`}>{svc.icon}</div>
            <div>
              <div className="svc-name">{svc.label}</div>
              <div className="svc-desc">{svc.desc}</div>
            </div>
            <div className="svc-arrow">→</div>
          </div>
        ))}
      </div>
    </div>
  );
}
