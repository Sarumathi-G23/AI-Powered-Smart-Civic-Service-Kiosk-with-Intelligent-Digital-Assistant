import React, { useState } from 'react';
import BackButton from '../components/BackButton.jsx';
import './ComplaintScreen.css';

const CATEGORIES = ['⚡ Electricity', '🔥 Gas', '💧 Water', '🏙️ Municipal', '🛣️ Roads'];

const ISSUE_OPTIONS = {
  '⚡ Electricity': ['Power Outage', 'Meter Fault', 'Voltage Fluctuation', 'Billing Error', 'Transformer Issue'],
  '🔥 Gas':         ['Gas Leakage', 'No Supply', 'Billing Error', 'Connection Issue'],
  '💧 Water':       ['No Water Supply', 'Low Pressure', 'Contaminated Water', 'Meter Issue'],
  '🏙️ Municipal':   ['Garbage Not Collected', 'Drainage Blocked', 'Streetlight Fault', 'Property Tax Issue'],
  '🛣️ Roads':       ['Pothole', 'Road Damage', 'Broken Footpath', 'Illegal Encroachment'],
};

export default function ComplaintScreen({ goTo, onSuccess }) {
  const [cat, setCat]           = useState('⚡ Electricity');
  const [priority, setPriority] = useState('medium');
  const [desc, setDesc]         = useState('');

  return (
    <div className="complaint-screen">
      <BackButton onClick={() => goTo('dashboard')} />

      <div className="screen-head">
        <h2 className="screen-title">Register Complaint</h2>
        <p className="screen-sub">Report any civic issue quickly</p>
      </div>

      <div className="cat-row">
        {CATEGORIES.map(c => (
          <button
            key={c}
            className={`cat-chip ${cat === c ? 'active' : ''}`}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="complaint-form">
        <div className="input-group">
          <label className="input-label">Issue Type</label>
          <select className="input-field select-field">
            {(ISSUE_OPTIONS[cat] || []).map(opt => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div className="input-group">
          <label className="input-label">Description</label>
          <textarea
            className="input-field textarea-field"
            placeholder="Describe your issue in detail…"
            value={desc}
            onChange={e => setDesc(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label className="input-label">Location</label>
          <input
            className="input-field"
            defaultValue="12/4, Anna Nagar, Coimbatore - 641001"
          />
        </div>

        <div>
          <label className="input-label" style={{ marginBottom: 10, display: 'block' }}>Priority Level</label>
          <div className="priority-row">
            {['low', 'medium', 'high'].map(p => (
              <button
                key={p}
                className={`priority-btn ${p} ${priority === p ? 'active' : ''}`}
                onClick={() => setPriority(p)}
              >
                {p === 'low' ? '🟢 Low' : p === 'medium' ? '🟡 Medium' : '🔴 High'}
              </button>
            ))}
          </div>
        </div>

        <button className="btn-submit" onClick={onSuccess}>
          Submit Complaint →
        </button>
      </div>
    </div>
  );
}
