import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useLoanApplication } from '../context/LoanApplicationContext';

const LeftPanel = styled.div`
  background-color: #ffffff;
  padding: 30px;
  margin: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  flex: 2;
  margin-right: 10px;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 768px) {
    margin: 10px auto;
    padding: 20px 15px;
    margin-right: 0;
    width: calc(100% - 20px);
  }

  h2 {
    color: #333;
    font-size: 24px;
    margin-bottom: 30px;
    text-align: left;

    @media (max-width: 768px) {
      font-size: 20px;
      text-align: center;
      margin-bottom: 20px;
    }
  }
`;

const InputGroup = styled.div`
  margin-bottom: 25px;
  text-align: left;

  label {
    display: block;
    margin-bottom: 10px;
    color: #666;
    font-weight: bold;
    font-size: 14px;

    @media (max-width: 768px) {
      font-size: 13px;
    }
  }
`;

const InputWithUnit = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #e0e0e0;
  border-radius: 5px;
  padding: 8px 12px;
  margin-bottom: 10px;
  background-color: #f9f9f9;
  width: 100%;
  box-sizing: border-box;

  span {
    color: #888;
    margin-right: 5px;
    font-size: 18px;

    @media (max-width: 768px) {
      font-size: 16px;
    }
  }

  input {
    border: none;
    outline: none;
    flex-grow: 1;
    font-size: 18px;
    padding: 0;
    background-color: transparent;
    width: 100%;

    @media (max-width: 768px) {
      font-size: 16px;
    }
  }
`;

const StyledSelect = styled.select`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 5px;
  background-color: #f9f9f9;
  font-size: 16px;
  color: #333;
  margin-bottom: 10px;
  appearance: none;
  background-image: url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23000000%22%20d%3D%22M287%20197.3l-11.2%2011.2-123.6-123.6-123.6%20123.6-11.2-11.2L145.4%2073.7z%22%2F%3E%3C%2Fsvg%3E');
  background-repeat: no-repeat;
  background-position: right 10px top 50%;
  background-size: 12px auto;
  cursor: pointer;
  box-sizing: border-box;

  @media (max-width: 768px) {
    font-size: 14px;
    padding: 12px 10px;
  }

  &:focus {
    border-color: #6f61c4;
    outline: none;
  }
`;

const Slider = styled.input.attrs({ type: 'range' })`
  width: 100%;
  height: 20px;
  outline: none;
  -webkit-appearance: none;
  appearance: none;
  cursor: pointer;
  border-radius: 5px;

  /* Webkit (Chrome, Safari, Edge) - Track */
  &::-webkit-slider-runnable-track {
    width: 100%;
    height: 8px;
    border-radius: 5px;
    background: inherit; /* Inherit the background from inline style */
  }

  /* Webkit - Thumb */
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #9b8dd8; /* Lighter purple */
    cursor: pointer;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    margin-top: -6px; /* Centers thumb on track: (20px thumb - 8px track) / 2 */
  }

  /* Firefox - Track */
  &::-moz-range-track {
    width: 100%;
    height: 8px;
    background: #e0e0e0;
    border-radius: 5px;
  }

  /* Firefox - Progress (filled portion) */
  &::-moz-range-progress {
    height: 8px;
    background: #6f61c4;
    border-radius: 5px 0 0 5px;
  }

  /* Firefox - Thumb */
  &::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #9b8dd8; /* Lighter purple */
    cursor: pointer;
    border: none;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  }
`;

const InfoIcon = styled.span`
  background-color: #6f61c4;
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  font-size: 12px;
  cursor: pointer;
  margin-left: 5px;
`;

const StepLabel = styled.p`
  color: #aaa;
  margin-top: 40px;
  margin-bottom: 15px;
  font-size: 14px;
`;

const CalculateButton = styled.button`
  background-color: #6f61c4;
  color: white;
  padding: 12px 25px;
  border: none;
  border-radius: 5px;
  font-size: 18px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  width: 100%;
  max-width: 250px;

  &:hover {
    background-color: #0056b3;
  }
`;

const ResetLink = styled.a`
  display: block;
  margin-top: 15px;
  color: #6f61c4;
  text-decoration: none;
  font-weight: bold;
  font-size: 14px;

  &:hover {
    text-decoration: underline;
  }
`;

const BackButton = styled.button`
  background-color: transparent;
  color: #6f61c4;
  padding: 10px 20px;
  border: 2px solid #6f61c4;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
  max-width: 250px;
  margin-top: 10px;

  @media (max-width: 768px) {
    font-size: 14px;
    padding: 10px 15px;
    max-width: 100%;
  }

  &:hover {
    background-color: #6f61c4;
    color: white;
  }
`;

function LoanInputForm() {
  const navigate = useNavigate();
  
  // Use context instead of props
  const {
    loanAmount,
    setLoanAmount,
    loanTerm,
    setLoanTerm,
    interestRate,
    selectedProduct,
    loanPurpose,
    setLoanPurpose,
    creditScore,
    setCreditScore,
  } = useLoanApplication();

  const handleLoanAmountChange = (e) => {
    setLoanAmount(e.target.value);
  };

  const handleLoanTermChange = (e) => {
    setLoanTerm(e.target.value);
  };

  const handleLoanPurposeChange = (e) => {
    setLoanPurpose(e.target.value);
  };

  const handleCreditScoreChange = (e) => {
    setCreditScore(e.target.value);
  };

  // Helper function to calculate slider fill percentage
  const getSliderBackground = (value, min, max) => {
    const percentage = ((value - min) / (max - min)) * 100;
    return `linear-gradient(to right, #6f61c4 0%, #6f61c4 ${percentage}%, #e0e0e0 ${percentage}%, #e0e0e0 100%)`;
  };

  return (
    <LeftPanel>
      <h2>How much can I get?</h2>

      <InputGroup>
        <label htmlFor="loan-amount">Loan amount (Enter an amount between R{selectedProduct?.minAmount || 500} and R{selectedProduct?.maxAmount || 300000})</label>
        <InputWithUnit>
          <span>R</span>
          <input 
            type="number" 
            id="loan-amount" 
            value={loanAmount || ''} 
            onChange={handleLoanAmountChange} 
            min={selectedProduct?.minAmount || 500} 
            max={selectedProduct?.maxAmount || 300000} 
            placeholder="Enter loan amount"
          />
        </InputWithUnit>
        <Slider 
          min={selectedProduct?.minAmount || 500} 
          max={selectedProduct?.maxAmount || 300000} 
          value={loanAmount || 0} 
          id="loan-amount-slider" 
          onChange={handleLoanAmountChange}
          style={{ background: getSliderBackground(loanAmount || 0, selectedProduct?.minAmount || 500, selectedProduct?.maxAmount || 300000) }}
        />
      </InputGroup>

      <InputGroup>
        <label htmlFor="loan-term">Loan term in months</label>
        <InputWithUnit>
          <input 
            type="number" 
            id="loan-term" 
            value={loanTerm || ''} 
            onChange={handleLoanTermChange} 
            min={selectedProduct?.minTerm || 1} 
            max={selectedProduct?.maxTerm || 120}
            placeholder="Enter loan term"
          />
          <span>Months</span>
        </InputWithUnit>
        <Slider 
          min={selectedProduct?.minTerm || 1} 
          max={selectedProduct?.maxTerm || 120} 
          value={loanTerm || 0} 
          id="loan-term-slider" 
          onChange={handleLoanTermChange}
          style={{ background: getSliderBackground(loanTerm || 0, selectedProduct?.minTerm || 1, selectedProduct?.maxTerm || 120) }}
        />
      </InputGroup>

      <InputGroup>
        <label htmlFor="credit-score">Credit Score <InfoIcon>ℹ</InfoIcon></label>
        <InputWithUnit>
          <input 
            type="number" 
            id="credit-score" 
            value={creditScore || ''} 
            onChange={handleCreditScoreChange} 
            min={0} 
            max={850}
            placeholder="Enter credit score"
          />
        </InputWithUnit>
        <Slider 
          min={0} 
          max={850} 
          value={creditScore || 0} 
          id="credit-score-slider" 
          onChange={handleCreditScoreChange}
          style={{ background: getSliderBackground(creditScore || 0, 0, 850) }}
        />
      </InputGroup>

      <InputGroup>
        <label htmlFor="interest-rate">Variable interest rate <InfoIcon>ℹ</InfoIcon></label>
        <InputWithUnit>
          <input type="number" id="interest-rate" value={(interestRate * 100).toFixed(2)} readOnly />
          <span>%</span>
        </InputWithUnit>
        <Slider 
          min={selectedProduct?.interestRateRange?.min || 0} 
          max={selectedProduct?.interestRateRange?.max || 30} 
          value={interestRate * 100} 
          id="interest-rate-slider" 
          readOnly
          style={{ background: getSliderBackground(interestRate * 100, selectedProduct?.interestRateRange?.min || 0, selectedProduct?.interestRateRange?.max || 30) }}
        />
      </InputGroup>

      {selectedProduct?.purposes && selectedProduct.purposes.length > 0 && (
        <InputGroup>
          <label htmlFor="loan-purpose">Purpose of Loan</label>
          <StyledSelect id="loan-purpose" value={loanPurpose} onChange={handleLoanPurposeChange}>
            {selectedProduct.purposes.map(purpose => (
              <option key={purpose} value={purpose}>
                {purpose.replace(/_/g, ' ').charAt(0).toUpperCase() + purpose.replace(/_/g, ' ').slice(1)}
              </option>
            ))}
          </StyledSelect>
        </InputGroup>
      )}

      <BackButton onClick={() => navigate('/')}>
         Back to Products
      </BackButton>
    </LeftPanel>
  );
}

export default LoanInputForm;
