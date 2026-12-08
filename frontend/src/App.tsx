
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <span className="logo-icon">🌿</span>
          <h1>haven</h1>
        </div>

        <p className="header-message">
          Your space is private
        </p>
      </header>

      <main className="main-content">
        <section className="welcome-section">
          <p className="eyebrow">WELCOME TO HAVEN</p>

          <h2>A little space for you.</h2>

          <p className="welcome-text">
            Take a moment for yourself. Haven is a free
            space to reflect, track your mood and look
            after your wellbeing.
          </p>

          <div className="welcome-card">
            <span className="card-icon">✨</span>

            <h3>You're in the right place.</h3>

            <p>
              You don't have to have everything figured out.
              Start wherever you feel comfortable.
            </p>
          </div>
        </section>

        <footer>
          <p>No account. Always free.</p>
        </footer>
      </main>
    </div>
  )
}

export default App
