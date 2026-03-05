import React from 'react';
import './BottomNav.css';

const NAV_ITEMS = [
  { id: 'dashboard', icon: '🏠', label: 'Home' },
  { id: 'bill',      icon: '💳', label: 'Bills' },
  { id: 'status',    icon: '📊', label: 'Status' },
  { id: 'chatbot',   icon: '🤖', label: 'Assistant' },
];

export default function BottomNav({ active, goTo }) {
  return (
    <nav className="bottom-nav">
      <div className="nav-bar">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={`nav-item ${active === item.id ? 'active' : ''}`}
            onClick={() => goTo(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
