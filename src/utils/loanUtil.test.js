import {
  estimateInterestRate,
  calculateMonthlyPayment,
  generatePaymentSchedule,
  calculateDisposableIncome,
  calculateDebtToIncomeRatio,
  calculateLoanToIncomeRatio,
  calculateLoanRate,
} from './loanUtil';

describe('loanUtil - Interest Rate Estimation', () => {
  test('should return 12.4% for personal_loan with credit score 650', () => {
    const rate = estimateInterestRate(650, 'personal_loan', '');
    expect(rate).toBe(0.124);
  });

  test('should return 12.4% for personal_loan with home_improvement and credit score 650', () => {
    const rate = estimateInterestRate(650, 'personal_loan', 'home_improvement');
    expect(rate).toBe(0.124);
  });

  test('should return 10.5% for personal_loan with credit score 800', () => {
    const rate = estimateInterestRate(800, 'personal_loan', '');
    expect(rate).toBe(0.105);
  });

  test('should return 18.5% for personal_loan with credit score 300', () => {
    const rate = estimateInterestRate(300, 'personal_loan', '');
    expect(rate).toBe(0.185);
  });

  test('should return 8.5% for vehicle_loan with credit score 800', () => {
    const rate = estimateInterestRate(800, 'vehicle_loan', '');
    expect(rate).toBe(0.085);
  });

  test('should default to personal_loan rates for unknown loan type', () => {
    const rate = estimateInterestRate(700, 'unknown_loan', '');
    expect(rate).toBe(0.124);
  });
});

describe('loanUtil - Monthly Payment Calculation', () => {
  test('should calculate correct monthly payment for 150000, 12.4%, 24 months', () => {
    const payment = calculateMonthlyPayment(150000, 0.124, 24);
    expect(payment).toBeCloseTo(7089.07, 2);
  });

  test('should handle zero interest rate', () => {
    const payment = calculateMonthlyPayment(120000, 0, 24);
    expect(payment).toBe(5000); // 120000 / 24
  });

  test('should calculate correct payment for vehicle loan', () => {
    const payment = calculateMonthlyPayment(500000, 0.10, 60);
    expect(payment).toBeCloseTo(10623.52, 1);
  });
});

describe('loanUtil - Payment Schedule Generation', () => {
  test('should generate correct payment schedule for 2 months', () => {
    const schedule = generatePaymentSchedule(150000, 0.124, 24);
    
    expect(schedule).toHaveLength(24);
    expect(schedule[0]).toHaveProperty('month', 1);
    expect(schedule[0]).toHaveProperty('payment');
    expect(schedule[0]).toHaveProperty('principal');
    expect(schedule[0]).toHaveProperty('interest');
    expect(schedule[0]).toHaveProperty('balance');
  });

  test('first month payment should match expected values', () => {
    const schedule = generatePaymentSchedule(150000, 0.124, 24);
    const firstMonth = schedule[0];
    
    expect(firstMonth.payment).toBeCloseTo(7089.10, 1);
    expect(firstMonth.balance).toBeLessThan(150000);
    expect(firstMonth.principal + firstMonth.interest).toBeCloseTo(firstMonth.payment, 1);
  });

  test('final balance should be approximately zero', () => {
    const schedule = generatePaymentSchedule(100000, 0.15, 12);
    const lastMonth = schedule[schedule.length - 1];
    
    expect(lastMonth.balance).toBeCloseTo(0, 0);
  });
});

describe('loanUtil - Affordability Calculations', () => {
  test('should calculate disposable income correctly', () => {
    const disposable = calculateDisposableIncome(25000, 15000, 5000);
    expect(disposable).toBe(5000);
  });

  test('should calculate debt-to-income ratio correctly', () => {
    const ratio = calculateDebtToIncomeRatio(5000, 25000);
    expect(ratio).toBe(20);
  });

  test('should return 0 for debt-to-income when income is 0', () => {
    const ratio = calculateDebtToIncomeRatio(5000, 0);
    expect(ratio).toBe(0);
  });

  test('should calculate loan-to-income ratio correctly', () => {
    const ratio = calculateLoanToIncomeRatio(150000, 25000);
    expect(ratio).toBe(60);
  });

  test('should return 0 for loan-to-income when income is 0', () => {
    const ratio = calculateLoanToIncomeRatio(150000, 0);
    expect(ratio).toBe(0);
  });
});

describe('loanUtil - Complete Loan Rate Calculation', () => {
  test('should return complete loan calculation object', () => {
    const result = calculateLoanRate(150000, 24, 650, 'personal_loan', 'home_improvement');
    
    expect(result).toHaveProperty('interestRate');
    expect(result).toHaveProperty('monthlyPayment');
    expect(result).toHaveProperty('totalInterest');
    expect(result).toHaveProperty('totalRepayment');
    expect(result).toHaveProperty('paymentSchedule');
    
    expect(result.interestRate).toBe(12.4);
    expect(result.monthlyPayment).toBeCloseTo(7089.07, 1);
    expect(result.paymentSchedule).toHaveLength(24);
  });

  test('should calculate total repayment correctly', () => {
    const result = calculateLoanRate(150000, 24, 650, 'personal_loan', 'home_improvement');
    const expectedTotal = result.monthlyPayment * 24;
    
    expect(result.totalRepayment).toBeCloseTo(expectedTotal, 0);
  });

  test('should calculate total interest correctly', () => {
    const result = calculateLoanRate(150000, 24, 650, 'personal_loan', 'home_improvement');
    const expectedInterest = result.totalRepayment - 150000;
    
    expect(result.totalInterest).toBeCloseTo(expectedInterest, 1);
  });
});

