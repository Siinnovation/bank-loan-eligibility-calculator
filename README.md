# Bank Loan Eligibility Calculator

A modern React application that helps users calculate loan payments, check eligibility, and understand their affordability for different loan products.

## What It Does

This app helps users:
- Calculate monthly loan payments
- See a payment schedule breakdown
- Check if they qualify for a loan
- Understand their debt and affordability ratios

## Quick Start

```bash
# Install dependencies
npm install

# Run the app
npm start

# Run tests
npm test

# Check test coverage
npm run test:coverage
```

The app will open at http://localhost:3000

## Main Features

### 1. Product Selection
Choose between different loan types (Personal Loan, Vehicle Finance)

### 2. Loan Calculator
- Enter loan amount, term, and credit score
- See monthly payment instantly
- View payment breakdown for first 2 months
- Interest rate updates automatically based on credit score

### 3. Eligibility Check
- Fill in personal and financial details
- Get instant approval likelihood
- See recommended loan amount
- View affordability analysis

## How Interest Rates Work

Interest rates are calculated based on:
- **Credit Score**: Higher score = lower rate
- **Loan Type**: Personal loans, vehicle loans have different rates
- **Loan Purpose**: Home improvement gets special rates

**Personal Loan Rates:**
- Excellent (760+): 10.5%
- Good (700-759): 12.4%
- Fair (640-699): 12.4%
- Poor (580-639): 17.0%
- Very Poor (<580): 18.5%

## Example Calculation

**Input:**
- Loan Amount: R 150,000
- Loan Term: 24 months
- Credit Score: 650
- Loan Type: Personal Loan (Home Improvement)

**Output:**
- Interest Rate: 12.4%
- Monthly Payment: R 7,089.07
- Total Interest: R 20,137.68
- Total Repayment: R 170,137.68

## Project Structure

```
src/
├── components/       # UI components (forms, cards, etc.)
├── context/          # State management (LoanApplicationContext)
├── utils/            # Calculation functions
├── hooks/            # Custom React hooks
├── pages/            # Different pages (Dashboard, Help, etc.)
├── api/              # Configuration files (products, validation)
└── App.js            # Main app with routing
```

## Key Technologies

- **React 19** - UI framework
- **React Router** - Page navigation
- **Styled Components** - Styling
- **React Context** - State management
- **React Toastify** - Notifications

## Test Coverage

Current coverage: **27.85%**

Run `npm run test:coverage` to see full report.


**Version**: 1.0.0  
**Last Updated**: October 2025
