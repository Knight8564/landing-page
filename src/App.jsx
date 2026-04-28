import './App.css'
import { useState } from 'react'

function App() {
  const [showMessage, setShowMessage] = useState(false)

  return (
    <div className="container">
      <div className="cyber-overlay"></div> {/* Visual flair */}
      
      <h1 style={{ color: '#00f2ff', textShadow: '0 0 10px #00f2ff', marginBottom: '30px' }}>
        SYSTEM_HUB_V1.0
      </h1>

      <a href="https://portfolio-bulacan.vercel.app" className="portfolio-card">
        <h2 style={{ margin: 0, color: '#fff' }}>JOHN FREDERICK_BULACAN</h2>
        <p style={{ color: '#888' }}>[ VIEW_PROFESSIONAL_PORTFOLIO ]</p>
        
        <button className="glow-button">
          INITIALIZE_LINK
        </button>
      </a>

      <button className="glow-button" style={{ marginTop: '20px' }} onClick={() => setShowMessage(true)}>
        MODULE: DIGITAL_INVITATION_V2
      </button>

      <p style={{ marginTop: '40px', fontSize: '0.8rem', color: '#444' }}>
        DECODING_STATUS: STANDBY...
      </p>

      {showMessage && (
        <div className="splash-overlay">
          <div className="splash-message">
            <div className="splash-text">hi!

due to some internal error, this was deployed way delayed than expected, if youre seeing this, i apologize if the site youre looking for isnt available yet....turns out coding alone is tedious

hopefully you bear with me and its been pretty hard dealing with things that people left abruptly...

i know this is inconvenient but this is i have to work with in the past 72 hrs and its taking a toll to myself already...hope you understand

thanks!</div>
            <button className="close-button" onClick={() => setShowMessage(false)}>ACKNOWLEDGE</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App