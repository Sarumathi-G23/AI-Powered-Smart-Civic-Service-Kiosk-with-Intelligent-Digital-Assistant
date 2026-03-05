import React, { useState } from 'react'
import './App.css'
import Header        from './components/Header'
import BottomNav     from './components/BottomNav'
import WelcomeScreen   from './screens/WelcomeScreen'
import LoginScreen     from './screens/LoginScreen'
import DashboardScreen from './screens/DashboardScreen'
import BillScreen      from './screens/BillScreen'
import ComplaintScreen from './screens/ComplaintScreen'
import StatusScreen    from './screens/StatusScreen'
import ChatbotScreen   from './screens/ChatbotScreen'
import SuccessScreen   from './screens/SuccessScreen'

export default function App() {
  const [screen, setScreen]         = useState('welcome')
  const [successType, setSuccessType] = useState('payment')

  const goTo = (s) => { setScreen(s); window.scrollTo(0,0) }

  const handleSuccess = (type) => { setSuccessType(type); goTo('success') }

  const showHeader = screen !== 'welcome'
  const showNav    = !['welcome','login','chatbot'].includes(screen)

  return (
    <>
      {/* Fixed background — negative z-index so it never covers content */}
      <div className="bg-layer" />
      <div className="bg-grid"  />

      <div className="app-shell">
        {showHeader && <Header onVoice={() => goTo('chatbot')} />}

        <main className={`main-content ${showNav ? 'with-nav' : ''}`} key={screen}>
          {screen === 'welcome'   && <WelcomeScreen   goTo={goTo} />}
          {screen === 'login'     && <LoginScreen     goTo={goTo} />}
          {screen === 'dashboard' && <DashboardScreen goTo={goTo} />}
          {screen === 'bill'      && <BillScreen      goTo={goTo} onSuccess={() => handleSuccess('payment')} />}
          {screen === 'complaint' && <ComplaintScreen goTo={goTo} onSuccess={() => handleSuccess('complaint')} />}
          {screen === 'status'    && <StatusScreen    goTo={goTo} />}
          {screen === 'chatbot'   && <ChatbotScreen   goTo={goTo} />}
          {screen === 'success'   && <SuccessScreen   goTo={goTo} type={successType} />}
        </main>

        {showNav && <BottomNav active={screen} goTo={goTo} />}
      </div>
    </>
  )
}
