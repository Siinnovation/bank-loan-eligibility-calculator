import React, { createContext, useContext, useState, useEffect } from 'react';
import { estimateInterestRate } from '../utils/loanUtil';
import productOptions from '../api/productOptions.json';

const LoanApplicationContext = createContext();

export function LoanApplicationProvider({ children }) {
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [loanAmount, setLoanAmount] = useState(80000);
  const [loanTerm, setLoanTerm] = useState(78);
  const [creditScore, setCreditScore] = useState(700);
  const [loanPurpose, setLoanPurpose] = useState('');
  const [interestRate, setInterestRate] = useState(0.124);

  // Find the selected product details
  const selectedProduct = productOptions.products.find(p => p.id === selectedProductId);

  useEffect(() => {
    if (selectedProduct) {
      setLoanAmount(selectedProduct.minAmount);
      setLoanTerm(selectedProduct.minTerm);
      const purpose = selectedProduct.purposes.length > 0 ? selectedProduct.purposes[0] : '';
      setLoanPurpose(purpose);
    }
  }, [selectedProduct]);

  useEffect(() => {
    if (selectedProduct) {
      setInterestRate(estimateInterestRate(creditScore, selectedProduct.id, loanPurpose));
    }
  }, [creditScore, loanPurpose, selectedProduct]);

  const value = {
    // Product selection
    selectedProductId,
    setSelectedProductId,
    selectedProduct,

    // Loan details
    loanAmount,
    setLoanAmount,
    loanTerm,
    setLoanTerm,
    creditScore,
    setCreditScore,
    interestRate,
    setInterestRate,
    loanPurpose,
    setLoanPurpose,
  };

  return (
    <LoanApplicationContext.Provider value={value}>
      {children}
    </LoanApplicationContext.Provider>
  );
}

export function useLoanApplication() {
  const context = useContext(LoanApplicationContext);
  if (!context) {
    throw new Error('useLoanApplication must be used within LoanApplicationProvider');
  }
  return context;
}

