import React from 'react';
import './BackButton.css';

export default function BackButton({ onClick }) {
  return (
    <button className="back-btn" onClick={onClick}>
      ← Back
    </button>
  );
}
