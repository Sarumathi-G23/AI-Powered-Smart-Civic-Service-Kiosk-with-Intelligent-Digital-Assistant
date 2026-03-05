import React, { useState } from 'react';
import BackButton from '../components/BackButton.jsx';
import './BillScreen.css';

const BILLS = {
  elec: {
    dept: 'TANGEDCO', title: 'Electricity Bill',
    status: 'Due Soon', statusClass: 'due',
    rows: [
      { k: 'Consumer No.', v: 'TN-EL-482910' },
      { k: 'Account Holder', v: 'Rajesh Kumar' },
      { k: 'Usage (Month)', v: '342 kWh' },
      { k: 'Billing Period', v: 'Feb 2026' },
      { k: 'Due Date', v: '15 Mar 2026', highlight: true },
    ],
    amount: '₹2,450', total: '₹2,499', fee: '+ ₹49 convenience fee',
    payable: true,
  },
  gas: {
    dept: 'INDANE GAS', title: 'Gas Bill',
    status: 'Paid', statusClass: 'paid',
    rows: [
      { k: 'Consumer No.', v: 'TN-GAS-10982' },
      { k: 'Cylinders', v: '2 × 14.2 kg' },
      { k: 'Due Date', v: 'Paid ✓', highlight: true },
    ],
    amount: '₹1,860', total: '₹1,860', fee: '',
    payable: false,
  },
  water: {
    dept: 'TWAD BOARD', title: 'Water Bill',
    status: 'Overdue', statusClass: 'overdue',
    rows: [
      { k: 'Connection No.', v: 'CBE-W-2219' },
      { k: 'Usage', v: '18 KL' },
      { k: 'Due Date', v: '28 Feb 2026 ⚠️', highlight: true },
    ],
    amount: '₹640', total: '₹640', fee: 'includes late fee',
    payable: true,
  },
};

const TABS = [
  { id: 'elec',  label: '⚡ Electricity' },
  { id: 'gas',   label: '🔥 Gas' },
  { id: 'water', label: '💧 Water' },
];

export default function BillScreen({ goTo, onSuccess }) {
  const [dept, setDept] = useState('elec');
  const bill = BILLS[dept];

  return (
    <div className="bill-screen">
      <BackButton onClick={() => goTo('dashboard')} />

      <div className="screen-head">
        <h2 className="screen-title">Pay Bills</h2>
        <p className="screen-sub">Select department and complete payment</p>
      </div>

      <div className="dept-tabs">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`dept-tab ${dept === t.id ? 'active' : ''}`}
            onClick={() => setDept(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="bill-card">
        <div className="bill-header">
          <div>
            <div className="bill-dept">{bill.dept}</div>
            <div className="bill-title-text">{bill.title}</div>
          </div>
          <div className={`bill-status ${bill.statusClass}`}>{bill.status}</div>
        </div>

        {bill.rows.map(r => (
          <div className="bill-row" key={r.k}>
            <span className="bill-key">{r.k}</span>
            <span className={`bill-val ${r.highlight ? 'highlight' : ''}`}>{r.v}</span>
          </div>
        ))}

        <div className="amount-box">
          <div>
            <div className="amount-label">Bill Amount</div>
            {bill.fee && <div className="amount-fee">{bill.fee}</div>}
          </div>
          <div className={`amount-val ${bill.payable ? 'orange' : 'green'}`}>{bill.amount}</div>
        </div>
      </div>

      {bill.payable ? (
        <button className="pay-btn" onClick={onSuccess}>
          💳 &nbsp; Pay {bill.total} Now
        </button>
      ) : (
        <button className="pay-btn paid">
          ✅ &nbsp; Already Paid
        </button>
      )}
    </div>
  );
}
