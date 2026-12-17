import { useState } from 'react'
import { calculateEmi, validate } from './emi.js'
import './EmiCalculator.css'

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })

function Field({ label, name, value, error, onChange, children }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <div className="field-row">
        <input
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          inputMode="decimal"
          autoComplete="off"
          aria-invalid={!!error}
          aria-describedby={`${name}-error`}
        />
        {children}
      </div>
      <p id={`${name}-error`} className="error" aria-live="polite">
        {error}
      </p>
    </div>
  )
}

export default function EmiCalculator() {
  const [form, setForm] = useState({
    amount: '10,00,000',
    rate: '8.5',
    tenure: '20',
    unit: 'years',
  })

  const { errors, values } = validate(form)
  const isValid = Object.keys(errors).length === 0
  const { emi, totalInterest } = calculateEmi(values.amount, values.rate, values.months)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <main className="calculator">
      <form onSubmit={(e) => e.preventDefault()}>
        <h1>Loan EMI calculator</h1>
        <Field
          label="Loan amount (₹)"
          name="amount"
          value={form.amount}
          error={errors.amount}
          onChange={handleChange}
        />
        <Field
          label="Interest rate (% per year)"
          name="rate"
          value={form.rate}
          error={errors.rate}
          onChange={handleChange}
        />
        <Field
          label="Tenure"
          name="tenure"
          value={form.tenure}
          error={errors.tenure}
          onChange={handleChange}
        >
          <select name="unit" aria-label="Tenure unit" value={form.unit} onChange={handleChange}>
            <option value="years">years</option>
            <option value="months">months</option>
          </select>
        </Field>
      </form>

      <section className="result" aria-label="Result" aria-live="polite">
        {isValid ? (
          <dl>
            <dt>Monthly EMI</dt>
            <dd className="emi">{rupees.format(emi)}</dd>
            <dt>Total interest</dt>
            <dd>{rupees.format(totalInterest)}</dd>
          </dl>
        ) : (
          <p>Correct the marked fields to see your EMI.</p>
        )}
      </section>
    </main>
  )
}
