import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <div className="logo-mark">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <polygon points="11,2 20,7 20,15 11,20 2,15 2,7" stroke="var(--gold-400)" strokeWidth="1.5" fill="none"/>
              <polygon points="11,6 16,9 16,13 11,16 6,13 6,9" fill="var(--gold-400)" opacity="0.3"/>
              <circle cx="11" cy="11" r="2" fill="var(--gold-400)"/>
            </svg>
          </div>
          <span className="logo-name">LoanSight</span>
          <span className="logo-tag">AI</span>
        </div>

        <nav className="header-nav" aria-label="Main navigation">
          <span className="nav-badge">
            <span className="badge-dot" aria-hidden="true"/>
            Model Active
          </span>
        </nav>
      </div>
    </header>
  )
}
