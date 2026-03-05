import React from 'react';
import './SuccessScreen.css';

const PAYMENT_RECEIPT = [
  { k: 'Transaction ID', v: 'TXN-2026-8821049', highlight: true },
  { k: 'Consumer No.',   v: 'TN-EL-482910' },
  { k: 'Amount Paid',    v: '₹2,499',       amount: true },
  { k: 'Date & Time',    v: '05 Mar 2026, 11:42 AM' },
  { k: 'Payment Mode',   v: 'UPI' },
  { k: 'Status',         v: '✓ Confirmed',  green: true },
];

const COMPLAINT_RECEIPT = [
  { k: 'Complaint ID',   v: 'CMP-TN-2026-9921', highlight: true },
  { k: 'Category',       v: 'Electricity — Power Outage' },
  { k: 'Priority',       v: 'Medium 🟡' },
  { k: 'Submitted On',   v: '05 Mar 2026, 11:42 AM' },
  { k: 'Expected TAT',   v: '24 – 48 Hours' },
  { k: 'Status',         v: '✓ Registered', green: true },
];

export default function SuccessScreen({ goTo, type }) {
  const isPayment = type === 'payment';
  const rows = isPayment ? PAYMENT_RECEIPT : COMPLAINT_RECEIPT;
  const title = isPayment ? 'Payment Successful!' : 'Complaint Registered!';
  const sub   = isPayment
    ? 'Your bill has been paid successfully. A receipt has been sent to your registered mobile.'
    : 'Your complaint has been submitted. Our team will reach out within 24–48 hours.';

  return (
    <div className="success-screen">
      <div className="success-icon">✅</div>

      <h2 className="success-title">{title}</h2>
      <p className="success-sub">{sub}</p>

      <div className="receipt-card">
        {rows.map(r => (
          <div className="receipt-row" key={r.k}>
            <span className="receipt-key">{r.k}</span>
            <span className={`receipt-val ${r.highlight ? 'cyan' : ''} ${r.amount ? 'orange' : ''} ${r.green ? 'green' : ''}`}>
              {r.v}
            </span>
          </div>
        ))}
      </div>

      <div className="success-actions">
        <button className="btn-primary" onClick={() => alert('Printing receipt…')}>
          🖨️ Print Receipt
        </button>
        <button className="btn-secondary" onClick={() => goTo('dashboard')}>
          🏠 Back to Home
        </button>
      </div>
    </div>
  );
}
