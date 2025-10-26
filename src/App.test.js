import { 
  calculateMonthlyPayment, 
  estimateInterestRate,
  calculateDisposableIncome,
  calculateDebtToIncomeRatio,
  calculateLoanToIncomeRatio 
} from './utils/loanUtil';

describe('App - Loan Calculation Integration', () => {
  test('calculates monthly payment correctly for typical personal loan', () => {
    const loanAmount = 150000;
    const interestRate = 0.124;
    const loanTerm = 24;
    
    const payment = calculateMonthlyPayment(loanAmount, interestRate, loanTerm);
    
    expect(payment).toBeCloseTo(7089.07, 2);
  });

  test('estimates interest rate based on credit score and loan type', () => {
    const rate = estimateInterestRate(650, 'personal_loan', 'home_improvement');
    
    expect(rate).toBe(0.124);
  });

  test('calculates affordability metrics correctly', () => {
    const monthlyIncome = 25000;
    const monthlyExpenses = 15000;
    const existingDebt = 5000;
    const requestedAmount = 150000;
    
    const disposableIncome = calculateDisposableIncome(monthlyIncome, monthlyExpenses, existingDebt);
    const debtToIncome = calculateDebtToIncomeRatio(existingDebt, monthlyIncome);
    const loanToIncome = calculateLoanToIncomeRatio(requestedAmount, monthlyIncome);
    
    expect(disposableIncome).toBe(5000);
    expect(debtToIncome).toBe(20);
    expect(loanToIncome).toBe(60);
  });

  test('complete loan application scenario', () => {

    const creditScore = 650;
    const loanAmount = 150000;
    const loanTerm = 24;
    const monthlyIncome = 25000;
    const existingDebt = 5000;
    
    const interestRate = estimateInterestRate(creditScore, 'personal_loan', 'home_improvement');
    expect(interestRate).toBe(0.124);
    
    const monthlyPayment = calculateMonthlyPayment(loanAmount, interestRate, loanTerm);
    expect(monthlyPayment).toBeCloseTo(7089.07, 2);
    
    const debtToIncome = calculateDebtToIncomeRatio(existingDebt, monthlyIncome);
    expect(debtToIncome).toBeLessThanOrEqual(40); 
    
    const loanToIncome = calculateLoanToIncomeRatio(loanAmount, monthlyIncome);
    expect(loanToIncome).toBe(60); 
  });
});
