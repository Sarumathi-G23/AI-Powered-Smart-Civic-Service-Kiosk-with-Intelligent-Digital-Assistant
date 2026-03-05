import React, { useState } from 'react';
import './WelcomeScreen.css';

const LANGS = ['English', 'தமிழ்', 'हिन्दी'];

export default function WelcomeScreen({ goTo }) {
  const [lang, setLang] = useState('English');
  const [contrast, setContrast] = useState(false);

  const toggleContrast = () => {
    setContrast(!contrast);
    document.body.style.filter = contrast ? '' : 'invert(1) hue-rotate(180deg)';
  };

  return (
    <div className="welcome-screen">
      <div className="welcome-badge">
        <span className="badge-dot" />
        AI-Powered Civic Assistant
      </div>

      <h1 className="welcome-title">
        Your City.<br />
        <span className="title-accent">Your Service.</span><br />
        Your Way.
      </h1>

      <p className="welcome-subtitle">
        One smart kiosk for all your civic utility needs — fast, secure, and in your language.
      </p>

      <div className="lang-row">
        {LANGS.map(l => (
          <button
            key={l}
            className={`lang-btn ${lang === l ? 'active' : ''}`}
            onClick={() => setLang(l)}
          >
            {l}
          </button>
        ))}
      </div>

      <button className="start-btn" onClick={() => goTo('login')}>
        ▶ &nbsp; Get Started
      </button>

      <div className="acc-row">
        <div className="acc-chip">🔡 A+</div>
        <div className="acc-chip" onClick={toggleContrast}>◑ Contrast</div>
        <div className="acc-chip">♿ Access</div>
      </div>
    </div>
  );
}
