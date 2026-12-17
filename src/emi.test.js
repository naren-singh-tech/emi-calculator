import assert from 'node:assert/strict'
import { test } from 'node:test'
import { calculateEmi, validate } from './emi.js'

const form = { amount: '10,00,000', rate: '8.5', tenure: '20', unit: 'years' }

function errorFields(changes) {
  return Object.keys(validate({ ...form, ...changes }).errors)
}

test('1 lakh at 12% for a year', () => {
  const { emi, totalInterest } = calculateEmi(100000, 12, 12)
  assert.equal(emi.toFixed(2), '8884.88')
  assert.equal(totalInterest.toFixed(2), '6618.55')
})

test('loan is fully paid off after the last EMI', () => {
  const { emi } = calculateEmi(1000000, 8.5, 240)
  let balance = 1000000
  for (let i = 0; i < 240; i++) {
    balance += (balance * 8.5) / 1200 - emi
  }
  assert.ok(Math.abs(balance) < 0.01)
})

test('zero interest', () => {
  assert.deepEqual(calculateEmi(12000, 0, 12), { emi: 1000, totalInterest: 0 })
  // so small that 1 + rate is still 1
  assert.equal(calculateEmi(12000, 1e-14, 12).emi, 1000)
})

test('reads commas and converts years to months', () => {
  assert.deepEqual(validate(form).values, { amount: 1000000, rate: 8.5, months: 240 })
  assert.equal(validate({ ...form, tenure: '1.5' }).values.months, 18)
  assert.equal(validate({ ...form, tenure: '18', unit: 'months' }).values.months, 18)
})

test('limits', () => {
  assert.deepEqual(errorFields({ amount: '1', rate: '0', tenure: '1', unit: 'months' }), [])
  assert.deepEqual(errorFields({ amount: '1000000000', rate: '100', tenure: '40' }), [])

  assert.deepEqual(errorFields({ amount: '0' }), ['amount'])
  assert.deepEqual(errorFields({ amount: '1000000001' }), ['amount'])
  assert.deepEqual(errorFields({ rate: '100.1' }), ['rate'])
  assert.deepEqual(errorFields({ tenure: '0' }), ['tenure'])
  assert.deepEqual(errorFields({ tenure: '41' }), ['tenure'])
  assert.deepEqual(errorFields({ tenure: '1.3' }), ['tenure'])
})

test('rejects anything that is not a plain number', () => {
  for (const text of ['', '  ', 'abc', '-5', '1e5', '1.2.3', '.', 'Infinity']) {
    const fields = errorFields({ amount: text, rate: text, tenure: text })
    assert.deepEqual(fields, ['amount', 'rate', 'tenure'], `"${text}"`)
  }
})
