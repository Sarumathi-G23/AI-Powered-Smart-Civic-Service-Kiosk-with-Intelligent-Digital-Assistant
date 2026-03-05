import React, { useState, useRef } from 'react';
import BackButton from '../components/BackButton.jsx';
import './LoginScreen.css';

export default function LoginScreen({ goTo }) {
  const [method, setMethod] = useState('otp');
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const otpRefs = useRef([]);

  const handleOtpInput = (val, idx) => {
    const updated = [...otpValues];
    updated[idx] = val.slice(-1);
    setOtpValues(updated);
    if (val && idx < 5) otpRefs.current[idx + 1]?.focus();
  };

  const AUTH_METHODS = [
    { id: 'otp',  icon: '📱', label: 'OTP Login',       color: 'blue' },
    { id: 'face', icon: '🤳', label: 'Face ID',          color: 'green' },
    { id: 'qr',   icon: '⚡', label: 'QR Scan',          color: 'orange' },
  ];

  return (
    <div className="login-screen">
      <BackButton onClick={() => goTo('welcome')} />

      <div className="screen-head">
        <h2 className="screen-title">Verify Identity</h2>
        <p className="screen-sub">Choose your preferred authentication method</p>
      </div>

      <div className="auth-grid">
        {AUTH_METHODS.map(m => (
          <div
            key={m.id}
            className={`auth-card ${method === m.id ? 'selected' : ''}`}
            onClick={() => { setMethod(m.id); if (m.id === 'qr') goTo('dashboard'); }}
          >
            <div className={`auth-icon ${m.color}`}>{m.icon}</div>
            <div className="auth-label">{m.label}</div>
          </div>
        ))}
      </div>

      {method === 'otp' && (
        <div className="otp-section">
          <div className="input-group">
            <label className="input-label">Mobile Number</label>
            <input className="input-field" type="tel" placeholder="+91  98765 43210" />
          </div>

          <label className="input-label" style={{ marginBottom: 10 }}>Enter OTP</label>
          <div className="otp-boxes">
            {otpValues.map((v, i) => (
              <input
                key={i}
                ref={el => otpRefs.current[i] = el}
                className="otp-box"
                maxLength={1}
                value={v}
                onChange={e => handleOtpInput(e.target.value, i)}
              />
            ))}
          </div>
          <div className="resend-text">Resend OTP in 0:28</div>

          <button className="btn-primary" onClick={() => goTo('dashboard')}>
            Verify &amp; Continue →
          </button>
        </div>
      )}

      {method === 'face' && (
        <div className="face-section">
          <div className="face-frame">🙂</div>
          <p className="face-hint">Position your face in the frame</p>
          <button className="btn-primary" onClick={() => goTo('dashboard')}>
            Recognised — Continue →
          </button>
        </div>
      )}
    </div>
  );
}
