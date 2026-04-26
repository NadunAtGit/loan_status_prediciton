import { useState } from 'react'
import { predictLoan } from '../api/loanApi'
import './LoanForm.css'

const INITIAL = {
  Gender: 'Male',
  Married: 'Yes',
  Dependents: '0',
  Education: 'Graduate',
  Self_Employed: 'No',
  ApplicantIncome: '',
  CoapplicantIncome: '',
  LoanAmount: '',
  Loan_Amount_Term: '360',
  Credit_History: '1.0',
  Property_Area: 'Urban',
}

/* Reusable field sub-components */
function SegmentField({ label, name, options, value, onChange, hint }) {
  return (
    <div className="field-group">
      <label className="field-label">{label}</label>
      {hint && <span className="field-hint">{hint}</span>}
      <div className="segment-control" role="group" aria-label={label}>
        {options.map(opt => (
          <button
            type="button"
            key={opt.value}
            className={`segment-btn ${value === opt.value ? 'active' : ''}`}
            onClick={() => onChange(name, opt.value)}
            aria-pressed={value === opt.value}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function NumberField({ label, name, value, onChange, placeholder, prefix, suffix, hint, min, max }) {
  return (
    <div className="field-group">
      <label className="field-label" htmlFor={name}>{label}</label>
      {hint && <span className="field-hint">{hint}</span>}
      <div className="input-wrapper">
        {prefix && <span className="input-affix prefix">{prefix}</span>}
        <input
          id={name}
          type="number"
          name={name}
          value={value}
          onChange={e => onChange(name, e.target.value)}
          placeholder={placeholder}
          min={min}
          max={max}
          className="text-input"
          autoComplete="off"
        />
        {suffix && <span className="input-affix suffix">{suffix}</span>}
      </div>
    </div>
  )
}

export default function LoanForm({ setResult, setLoading, loading }) {
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})

  const set = (name, value) => {
    setForm(f => ({ ...f, [name]: value }))
    setErrors(e => ({ ...e, [name]: undefined }))
  }

  const validate = () => {
    const e = {}
    if (!form.ApplicantIncome || form.ApplicantIncome <= 0)
      e.ApplicantIncome = 'Required'
    if (form.CoapplicantIncome === '')
      e.CoapplicantIncome = 'Required (enter 0 if none)'
    if (!form.LoanAmount || form.LoanAmount <= 0)
      e.LoanAmount = 'Required'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setLoading(true)
    setResult(null)
    try {
      const data = await predictLoan(form)
      setResult({ ...data, ok: true })
    } catch (err) {
      const raw = err.response?.data?.detail
      // Pydantic returns detail as array of objects — must stringify
      const errorMsg = Array.isArray(raw)
        ? raw.map(e => `${e.loc?.slice(1).join('.')} — ${e.msg}`).join(', ')
        : (typeof raw === 'string' ? raw : JSON.stringify(raw)) || err.message
      setResult({ ok: false, error: errorMsg })
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setForm(INITIAL)
    setErrors({})
    setResult(null)
  }

  return (
    <form className="loan-form" onSubmit={handleSubmit} noValidate aria-label="Loan application form">
      <div className="form-header">
        <h2 className="form-title">Application Details</h2>
        <p className="form-subtitle">Fill in your financial profile for an instant prediction.</p>
      </div>

      {/* Personal */}
      <div className="section-divider">
        <span className="divider-label">Personal</span>
      </div>

      <div className="fields-row">
        <SegmentField
          label="Gender"
          name="Gender"
          value={form.Gender}
          onChange={set}
          options={[{ value: 'Male', label: 'Male' }, { value: 'Female', label: 'Female' }]}
        />
        <SegmentField
          label="Marital Status"
          name="Married"
          value={form.Married}
          onChange={set}
          options={[{ value: 'Yes', label: 'Married' }, { value: 'No', label: 'Single' }]}
        />
      </div>

      <div className="fields-row">
        <SegmentField
          label="Dependents"
          name="Dependents"
          value={form.Dependents}
          onChange={set}
          options={[
            { value: '0', label: '0' },
            { value: '1', label: '1' },
            { value: '2', label: '2' },
            { value: '3+', label: '3+' },
          ]}
        />
        <SegmentField
          label="Education"
          name="Education"
          value={form.Education}
          onChange={set}
          options={[
            { value: 'Graduate', label: 'Graduate' },
            { value: 'Not Graduate', label: 'Not Grad.' },
          ]}
        />
      </div>

      <div className="fields-row">
        <SegmentField
          label="Self Employed"
          name="Self_Employed"
          value={form.Self_Employed}
          onChange={set}
          options={[{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }]}
        />
        <SegmentField
          label="Property Area"
          name="Property_Area"
          value={form.Property_Area}
          onChange={set}
          options={[
            { value: 'Urban', label: 'Urban' },
            { value: 'Semiurban', label: 'Semi' },
            { value: 'Rural', label: 'Rural' },
          ]}
        />
      </div>

      {/* Financial */}
      <div className="section-divider">
        <span className="divider-label">Financial</span>
      </div>

      <div className="fields-row">
        <NumberField
          label="Applicant Income"
          name="ApplicantIncome"
          value={form.ApplicantIncome}
          onChange={set}
          placeholder="5000"
          prefix="$"
          suffix="/mo"
          hint={errors.ApplicantIncome}
          min={0}
        />
        <NumberField
          label="Co-applicant Income"
          name="CoapplicantIncome"
          value={form.CoapplicantIncome}
          onChange={set}
          placeholder="0"
          prefix="$"
          suffix="/mo"
          hint={errors.CoapplicantIncome}
          min={0}
        />
      </div>

      <div className="fields-row">
        <NumberField
          label="Loan Amount"
          name="LoanAmount"
          value={form.LoanAmount}
          onChange={set}
          placeholder="128"
          suffix="K"
          hint={errors.LoanAmount}
          min={1}
        />
        <SegmentField
          label="Loan Term"
          name="Loan_Amount_Term"
          value={form.Loan_Amount_Term}
          onChange={set}
          options={[
            { value: '120', label: '10Y' },
            { value: '180', label: '15Y' },
            { value: '240', label: '20Y' },
            { value: '360', label: '30Y' },
          ]}
        />
      </div>

      <SegmentField
        label="Credit History"
        name="Credit_History"
        value={form.Credit_History}
        onChange={set}
        hint="Your past loan repayment record"
        options={[
          { value: '1.0', label: '✓ Good — No defaults' },
          { value: '0.0', label: '✗ Bad — Has defaults' },
        ]}
      />

      {/* Actions */}
      <div className="form-actions">
        <button
          type="button"
          className="btn-ghost"
          onClick={handleReset}
          disabled={loading}
        >
          Reset
        </button>
        <button
          type="submit"
          className="btn-submit"
          disabled={loading}
          aria-busy={loading}
        >
          {loading ? (
            <>
              <span className="spinner" aria-hidden="true"/>
              Analyzing…
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M5.5 8l2 2 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Predict Eligibility
            </>
          )}
        </button>
      </div>
    </form>
  )
}
