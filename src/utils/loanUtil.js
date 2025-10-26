
export function estimateInterestRate(creditScore, loanType, loanPurpose) {
  // Interest rate ranges based on productOptions.json and credit scores
  //math formula for interest rate giving unrealistic results
  //interest rate = (minScore - creditScore) / (minScore - maxScore) * (maxRate - minRate) + minRate

  const saRates = {
    personal_loan: [
      { minScore: 760, rate: 0.105 },  
      { minScore: 700, rate: 0.124 },  
      { minScore: 640, rate: 0.124 }, 
      { minScore: 580, rate: 0.17 }, 
      { minScore: 0, rate: 0.185 },  
    ],
    vehicle_loan: [
      { minScore: 760, rate: 0.085 }, 
      { minScore: 700, rate: 0.10 },   
      { minScore: 640, rate: 0.12 },  
      { minScore: 580, rate: 0.14 },  
      { minScore: 0, rate: 0.15 }, 
    ],
  };

  // Custom logic for home_improvement under personal_loan
  if (loanType === 'personal_loan' && loanPurpose === 'home_improvement' && creditScore >= 640) {
    return 0.124; 
  }

  const table = saRates[loanType] || saRates.personal_loan;
  return table.find((entry) => creditScore >= entry.minScore)?.rate || 0.185;
}

// Monthly payment = Principal loan amount × [Monthly interest rate(1+Monthly interest rate)^Number of payments] / [(1+Monthly interest rate)^Number of payments - 1]
// P = Principal loan amount
// annualRate = Annual interest rate
// n = Number of payments
// r = Monthly interest rate
// r = annualRate / 12
export function calculateMonthlyPayment(P, annualRate, n) {
  const r = annualRate / 12; 
  if (r === 0) return P / n; // Handle zero interest rate
  return (P * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
}

export function generatePaymentSchedule(loanAmount, annualRate, loanTerm) {
  const monthlyRate = annualRate / 12;
  const monthlyPayment = calculateMonthlyPayment(loanAmount, annualRate, loanTerm);
  const schedule = [];
  let balance = loanAmount;

  for (let month = 1; month <= loanTerm; month++) {
    const interest = balance * monthlyRate;
    const principal = monthlyPayment - interest;
    balance = balance - principal;

    schedule.push({
      month,
      payment: parseFloat(monthlyPayment.toFixed(2)),
      principal: parseFloat(principal.toFixed(2)),
      interest: parseFloat(interest.toFixed(2)),
      balance: parseFloat(Math.max(0, balance).toFixed(2))
    });
  }

  return schedule;
}

// Disposable income = Monthly income - (Monthly expenses + Existing debt monthly payment)
export function calculateDisposableIncome(monthlyIncome, monthlyExpenses, existingDebtMonthlyPayment) {
  if (monthlyIncome - (monthlyExpenses + existingDebtMonthlyPayment) < 0) return 0;
  else return parseFloat((monthlyIncome - (monthlyExpenses + existingDebtMonthlyPayment)).toFixed(2));
}

// Debt to income ratio = (Existing debt monthly payment / Monthly income) * 100
export function calculateDebtToIncomeRatio(existingDebtMonthlyPayment, monthlyIncome) {
  if (monthlyIncome > 0) return (existingDebtMonthlyPayment / monthlyIncome) * 100;
  else return 0;
}

// Loan to income ratio = (Requested amount / Monthly income) * 10
export function calculateLoanToIncomeRatio(requestedAmount, monthlyIncome) {
  if (monthlyIncome > 0) return (requestedAmount / monthlyIncome) * 10;
  else return 0;
}

