# Loan EMI calculator

Enter a loan amount, yearly interest rate and tenure to see the monthly EMI and total interest. Built with React and Vite.

## Run it

You need Node 22.12 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173. Run the tests with `npm test`.

## Formula

```
EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
Total interest = EMI * n - P
```

P is the loan amount, r is the monthly rate (yearly rate / 12 / 100) and n is the number of months. If the rate is 0, the EMI is just P / n.

₹10,00,000 at 8.5% for 20 years gives an EMI of ₹8,678.23 and total interest of ₹10,82,775.76.

## Validation

- Amount: ₹1 to ₹100 crore, commas allowed
- Rate: 0 to 100% per year
- Tenure: 1 month to 40 years. It has to come to whole months, so 1.5 years works but 1.3 doesn't.

## Notes

The EMI is shown with paise. Banks often round it to the nearest rupee, so their numbers can be slightly different. Processing fees and taxes aren't included.

The calculation and validation are in `src/emi.js`, and the component is `src/EmiCalculator.jsx`.
