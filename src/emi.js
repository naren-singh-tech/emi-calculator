const MAX_AMOUNT = 1000000000 // 100 crore
const MAX_MONTHS = 40 * 12

export function calculateEmi(amount, yearlyRate, months) {
  const rate = yearlyRate / 12 / 100
  const growth = (1 + rate) ** months

  // no interest, so just split the amount
  if (growth === 1) {
    return { emi: amount / months, totalInterest: 0 }
  }

  const emi = (amount * rate * growth) / (growth - 1)
  return { emi, totalInterest: emi * months - amount }
}

// allows "10,00,000" but not "1e5" or "-5"
function toNumber(text) {
  const cleaned = text.replace(/[,\s]/g, '')
  return /^(\d+\.?\d*|\.\d+)$/.test(cleaned) ? Number(cleaned) : NaN
}

export function validate(form) {
  const amount = toNumber(form.amount)
  const rate = toNumber(form.rate)
  const tenure = toNumber(form.tenure)
  const months = form.unit === 'years' ? tenure * 12 : tenure
  const errors = {}

  if (isNaN(amount) || amount < 1 || amount > MAX_AMOUNT) {
    errors.amount = 'Enter an amount from ₹1 to ₹100 crore.'
  }
  if (isNaN(rate) || rate > 100) {
    errors.rate = 'Enter a yearly rate from 0 to 100.'
  }
  if (!Number.isInteger(months) || months < 1 || months > MAX_MONTHS) {
    errors.tenure = 'Enter 1 month to 40 years, in whole months.'
  }

  return { errors, values: { amount, rate, months } }
}
