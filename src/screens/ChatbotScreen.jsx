import React, { useState, useRef, useEffect } from 'react';
import BackButton from '../components/BackButton.jsx';
import './ChatbotScreen.css';

const BOT_REPLIES = {
  'how to pay bills?': "To pay your bills:\n1. Go to Pay Bills from the home screen\n2. Select the department (Electricity / Gas / Water)\n3. Your bill details load automatically\n4. Tap 'Pay Now' and choose UPI or card\n5. Collect your printed receipt 🎉",
  'track complaint status': "To track complaints:\n1. Tap 'Service Status' on the home screen\n2. All your active complaints show with real-time progress\n3. You'll also receive SMS updates on your mobile 📱",
  'new water connection': "For a new water connection:\n1. Tap 'New Connection' on the home screen\n2. Fill in the application form\n3. Upload required documents (ID proof, address proof)\n4. Pay the connection fee\n5. Inspection within 7 working days 🔧",
  'office timings': "Civic office timings:\n🕘 Monday–Friday: 9:00 AM – 5:30 PM\n🕘 Saturday: 9:00 AM – 1:00 PM\n❌ Sunday & Holidays: Closed\n\nEmergency: 1912 (electricity) · 1916 (water) 📞",
};

const QUICK_REPLIES = [
  'How to pay bills?',
  'Track complaint status',
  'New water connection',
  'Office timings',
];

export default function ChatbotScreen({ goTo }) {
  const [messages, setMessages] = useState([
    {
      id: 1, role: 'bot',
      text: "Hello! 👋 I'm SUVIDHA AI Assistant. I can help with bill payments, complaints, service status, new connections, and more. What would you like to do today?",
      showQuick: true,
    },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const userMsg = { id: Date.now(), role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      const key = text.toLowerCase().replace('?', '').trim() + '?';
      const reply =
        BOT_REPLIES[text.toLowerCase()] ||
        BOT_REPLIES[key] ||
        "I understand your query. Let me help you! For immediate assistance please call our helpline at 1800-XXX-XXXX or visit the nearest civic office.";

      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'bot', text: reply }]);
    }, 700);
  };

  return (
    <div className="chatbot-screen">
      <BackButton onClick={() => goTo('dashboard')} />

      <div className="screen-head" style={{ marginBottom: 16 }}>
        <h2 className="screen-title">Help Assistant</h2>
        <p className="screen-sub">Ask anything about civic services</p>
      </div>

      <div className="chat-window">
        {messages.map(msg => (
          <div key={msg.id} className={`msg ${msg.role}`}>
            {msg.role === 'bot' && <div className="bot-avatar">🤖</div>}
            <div>
              <div className="msg-bubble">
                {msg.text.split('\n').map((line, i) => (
                  <span key={i}>{line}{i < msg.text.split('\n').length - 1 && <br />}</span>
                ))}
              </div>
              {msg.showQuick && (
                <div className="quick-replies">
                  {QUICK_REPLIES.map(q => (
                    <button key={q} className="qr-btn" onClick={() => sendMessage(q)}>{q}</button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="chat-input-bar">
        <button className="mic-btn">🎙️</button>
        <div className="chat-input-wrap">
          <input
            className="chat-input"
            placeholder="Type your message…"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
          />
          <button className="send-btn" onClick={() => sendMessage(input)}>➤</button>
        </div>
      </div>
    </div>
  );
}
