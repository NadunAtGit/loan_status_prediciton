import './Hero.css'

export default function Hero({ onStart }) {
  return (
    <section className="hero" aria-label="Hero section">

      {/* Decorative grid lines */}
      <div className="hero-grid" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="grid-line" style={{ animationDelay: `${i * 0.1}s` }} />
        ))}
      </div>

      <div className="hero-content">
        <div className="hero-eyebrow">
          <span className="eyebrow-line" aria-hidden="true"/>
          Powered by SVM · MLflow · FastAPI
          <span className="eyebrow-line" aria-hidden="true"/>
        </div>

        <h1 className="hero-title">
          Know your loan
          <br />
          <em>before you apply.</em>
        </h1>

        <p className="hero-subtitle">
          Instant AI-driven approval prediction based on your financial profile.
          Trained on real lending data with 87% F1 accuracy.
        </p>

        <div className="hero-actions">
          <button
            className="btn-primary"
            onClick={onStart}
            aria-label="Start loan prediction"
          >
            <span>Check Eligibility</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="hero-stats" role="list" aria-label="Model statistics">
          {[
            { value: '87.2%', label: 'F1 Score' },
            { value: '96.5%', label: 'Recall' },
            { value: '614',   label: 'Training Samples' },
            { value: 'SVM',   label: 'Model Type' },
          ].map(({ value, label }) => (
            <div className="stat-item" key={label} role="listitem">
              <span className="stat-value">{value}</span>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative orb */}
      <div className="hero-orb" aria-hidden="true"/>
    </section>
  )
}
