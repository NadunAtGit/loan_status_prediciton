import { useState } from 'react'
import LoanForm from './components/LoanForm'
import ResultCard from './components/ResultCard'
import Header from './components/Header'
import Hero from './components/Hero'
import './App.css'

function App() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="app-root">
      <Header />
      {!showForm ? (
        <Hero onStart={() => setShowForm(true)} />
      ) : (
        <main className="main-content">
          <div className="content-grid">
            <div className="form-col">
              <LoanForm
                setResult={setResult}
                setLoading={setLoading}
                loading={loading}
              />
            </div>
            <div className="result-col">
              <ResultCard result={result} loading={loading} />
            </div>
          </div>
        </main>
      )}
    </div>
  )
}

export default App
