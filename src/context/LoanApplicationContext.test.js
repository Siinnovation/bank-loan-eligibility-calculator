import React from 'react';
import { renderHook, act } from '@testing-library/react';
import { LoanApplicationProvider, useLoanApplication } from './LoanApplicationContext';

const wrapper = ({ children }) => (
  <LoanApplicationProvider>{children}</LoanApplicationProvider>
);

describe('LoanApplicationContext', () => {
  test('should provide default values', () => {
    const { result } = renderHook(() => useLoanApplication(), { wrapper });

    expect(result.current.loanAmount).toBe(80000);
    expect(result.current.loanTerm).toBe(78);
    expect(result.current.creditScore).toBe(700);
    expect(result.current.interestRate).toBe(0.124);
    expect(result.current.selectedProductId).toBe(null);
  });

  test('should update loan amount', () => {
    const { result } = renderHook(() => useLoanApplication(), { wrapper });

    act(() => {
      result.current.setLoanAmount(200000);
    });

    expect(result.current.loanAmount).toBe(200000);
  });

  test('should update credit score', () => {
    const { result } = renderHook(() => useLoanApplication(), { wrapper });

    act(() => {
      result.current.setCreditScore(650);
    });

    expect(result.current.creditScore).toBe(650);
  });

  test('should update loan term', () => {
    const { result } = renderHook(() => useLoanApplication(), { wrapper });

    act(() => {
      result.current.setLoanTerm(36);
    });

    expect(result.current.loanTerm).toBe(36);
  });

  test('should throw error when used outside provider', () => {
    // Suppress console.error for this test
    const originalError = console.error;
    console.error = jest.fn();

    expect(() => {
      renderHook(() => useLoanApplication());
    }).toThrow('useLoanApplication must be used within LoanApplicationProvider');

    console.error = originalError;
  });
});

