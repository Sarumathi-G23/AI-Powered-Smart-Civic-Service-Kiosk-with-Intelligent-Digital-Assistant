import React from 'react';
import './Header.css';

export default function Header({ onVoice }) {
  return (
    <header className="header">
      <div className="logo">
        <div className="logo-icon">🛡️</div>
        <div className="logo-text">
          <div className="brand">SUVIDHA<span>+</span></div>
          <div className="tagline">Smart Civic Services</div>
        </div>
      </div>

      <div className="header-right">
        <div className="notif-btn" title="Notifications">
          🔔
          <div className="notif-dot" />
        </div>
        <button className="voice-btn" title="Voice Assistant" onClick={onVoice}>
          🎙️
        </button>
      </div>
    </header>
  );
}
