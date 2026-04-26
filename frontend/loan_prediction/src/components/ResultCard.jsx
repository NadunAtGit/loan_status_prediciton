import './ResultCard.css'

function ProbBar({ label, value, color }) {
  const pct = value != null ? Math.round(value * 100) : null
  return (
    <div className="prob-row">
      <div className="prob-meta">
        <span className="prob-label">{label}</span>
        <span className="prob-value" style={{ color }}>
          {pct != null ? `${pct}%` : '—'}
        </span>
      </div>
      <div className="prob-track">
        <div
          className="prob-fill"
          style={{
            width: pct != null ? `${pct}%` : '0%',
            background: color,
          }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${label}: ${pct}%`}
        />
      </div>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="result-card skeleton" aria-busy="true" aria-label="Loading prediction">
      <div className="sk-block sk-title" />
      <div className="sk-block sk-badge" />
      <div className="sk-block sk-bar" />
      <div className="sk-block sk-bar short" />
      <div className="sk-block sk-text" />
      <div className="sk-block sk-text short" />
    </div>
  )
}

function EmptyState() {
  return (
    <div className="result-card empty-state" aria-label="Awaiting input">
      <div className="empty-icon" aria-hidden="true">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="22" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5"/>
          <circle cx="24" cy="24" r="14" stroke="rgba(240,192,96,0.15)" strokeWidth="1.5"/>
          <circle cx="24" cy="24" r="4" fill="rgba(240,192,96,0.2)"/>
          <circle cx="24" cy="24" r="2" fill="var(--gold-500)"/>
        </svg>
      </div>
      <p className="empty-title">Awaiting Analysis</p>
      <p className="empty-sub">
        Complete the form and submit to receive your instant loan eligibility prediction.
      </p>

      <div className="empty-features">
        {[
          { icon: '⚡', text: 'Instant prediction' },
          { icon: '🔒', text: 'Secure & private' },
          { icon: '🎯', text: '87.2% F1 accuracy' },
        ].map(({ icon, text }) => (
          <div className="feature-chip" key={text}>
            <span aria-hidden="true">{icon}</span>
            <span>{text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ResultCard({ result, loading }) {
  if (loading) return <SkeletonCard />
  if (!result)  return <EmptyState />

  if (!result.ok) {
    return (
      <div className="result-card error-card" role="alert">
        <div className="verdict-icon error" aria-hidden="true">✕</div>
        <h3 className="verdict-title error">Request Failed</h3>
        <p className="error-detail">{String(result.error)}</p>
        <p className="error-hint">
          Make sure the FastAPI server is running at <code>localhost:8000</code>.
        </p>
      </div>
    )
  }

  const approved = result.label === 'Approved'
  const conf     = result.confidence

  return (
    <div
      className={`result-card verdict-card ${approved ? 'approved' : 'rejected'}`}
      role="region"
      aria-label={`Prediction result: ${result.label}`}
    >
      {/* Verdict header */}
      <div className="verdict-header">
        <div className={`verdict-icon ${approved ? 'approved' : 'rejected'}`} aria-hidden="true">
          {approved ? '✓' : '✕'}
        </div>
        <div>
          <p className="verdict-eyebrow">Prediction Result</p>
          <h3 className={`verdict-title ${approved ? 'approved' : 'rejected'}`}>
            {result.label}
          </h3>
        </div>

        {conf && (
          <div className={`confidence-badge ${conf.toLowerCase()}`} aria-label={`Confidence: ${conf}`}>
            {conf}
          </div>
        )}
      </div>

      {/* Probability bars */}
      {result.probability_approved != null && (
        <div className="prob-section" aria-label="Probability breakdown">
          <p className="prob-heading">Probability Breakdown</p>
          <ProbBar
            label="Approved"
            value={result.probability_approved}
            color="var(--green-400)"
          />
          <ProbBar
            label="Rejected"
            value={result.probability_rejected}
            color="var(--red-400)"
          />
        </div>
      )}

      {/* Confidence explanation */}
      <div className="insight-box" aria-label="Model insight">
        <p className="insight-label">Model Insight</p>
        <p className="insight-text">
          {approved
            ? conf === 'High'
              ? 'Strong financial profile. The model is highly confident in approval based on income, credit history, and loan parameters.'
              : conf === 'Medium'
              ? 'Moderate approval likelihood. Consider increasing income or reducing loan amount to strengthen the application.'
              : 'Marginal approval. A co-applicant income or improved credit history could significantly improve confidence.'
            : conf === 'High'
            ? 'Application shows significant risk factors. Credit history or debt-to-income ratio needs improvement.'
            : 'Borderline rejection. Small improvements in credit score or income could shift the outcome.'
          }
        </p>
      </div>

      {/* Data row */}
      <div className="data-row">
        <div className="data-item">
          <span className="data-label">Raw Score</span>
          <span className="data-value">{result.prediction}</span>
        </div>
        <div className="data-item">
          <span className="data-label">Confidence</span>
          <span className="data-value">{conf ?? '—'}</span>
        </div>
        <div className="data-item">
          <span className="data-label">Model</span>
          <span className="data-value">SVM</span>
        </div>
      </div>
    </div>
  )
}
