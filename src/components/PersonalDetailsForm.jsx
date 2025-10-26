import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import useValidation from "../hooks/useValidation";
import { useLoanApplication } from "../context/LoanApplicationContext";
import {
  calculateMonthlyPayment,
  estimateInterestRate,
  calculateDisposableIncome,
  calculateDebtToIncomeRatio,
  calculateLoanToIncomeRatio,
} from "../utils/loanUtil";
import { toast } from 'react-toastify';

const FormContainer = styled.div`
  background-color: #ffffff;
  padding: 30px;
  margin: 20px auto;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  max-width: 700px;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 768px) {
    margin: 10px auto;
    padding: 20px 15px;
    width: calc(100% - 20px);
    margin-top: 220px;
  }

  h2 {
    color: #333;
    font-size: 28px;
    margin-top: 80px;
    text-align: center;
    margin-bottom: 30px;

    @media (max-width: 768px) {
      margin-top: 20px;
      font-size: 22px;
      margin-bottom: 20px;
    }
  }
`;

const UserDetailsForm = styled.form``;

const SectionTitle = styled.h3`
  color: #6f61c4;
  font-size: 20px;
  margin-top: 30px;
  margin-bottom: 20px;
  border-bottom: 2px solid #f0f2f5;
  padding-bottom: 10px;

  @media (max-width: 768px) {
    font-size: 18px;
    margin-top: 20px;
    margin-bottom: 15px;
  }
`;

const InputGroup = styled.div`
  margin-bottom: 20px;

  label {
    display: block;
    margin-bottom: 8px;
    color: #555;
    font-weight: bold;
    font-size: 14px;

    @media (max-width: 768px) {
      font-size: 13px;
    }
  }

  input,
  select {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #e0e0e0;
    border-radius: 5px;
    background-color: #f9f9f9;
    font-size: 16px;
    color: #333;
    box-sizing: border-box;

    @media (max-width: 768px) {
      font-size: 14px;
      padding: 12px 10px;
    }

    &:focus {
      border-color: #6f61c4;
      box-shadow: 0 0 0 3px rgba(111, 97, 196, 0.2);
      outline: none;
    }

    /* Remove default arrows for number inputs */
    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }

    &[type="number"] {
      -moz-appearance: textfield;
    }
  }

  select {
    appearance: none;
    background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%236f61c4%22%20d%3D%22M287%20197.3l-11.2%2011.2-123.6-123.6-123.6%20123.6-11.2-11.2L145.4%2073.7z%22%2F%3E%3C%2Fsvg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;
    background-size: 12px auto;
    padding-right: 30px;
  }
`;

const ErrorText = styled.p`
  color: red;
  font-size: 14px;
  margin-top: 5px;

  @media (max-width: 768px) {
    font-size: 12px;
  }
`;

const SubmitButton = styled.button`
  background-color: #6f61c4;
  color: white;
  padding: 12px 25px;
  border: none;
  border-radius: 5px;
  font-size: 18px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  width: 100%;
  margin-top: 20px;

  @media (max-width: 768px) {
    font-size: 16px;
    padding: 12px 20px;
  }

  &:hover {
    background-color: #5a4bbf;
  }
`;

const BackButton = styled.button`
  background-color: transparent;
  color: #6f61c4;
  padding: 12px 25px;
  border: 2px solid #6f61c4;
  border-radius: 5px;
  font-size: 18px;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
  margin-top: 10px;

  @media (max-width: 768px) {
    font-size: 16px;
    padding: 12px 20px;
  }

  &:hover {
    background-color: #6f61c4;
    color: white;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  width: 100%;

  @media (max-width: 768px) {
    gap: 8px;
  }
`;

function PersonalDetailsForm() {
  const navigate = useNavigate();
  // Use context to get loan data - no need for useLocation!
  const {
    creditScore: contextCreditScore,
    loanAmount,
    loanTerm,
    loanPurpose,
    selectedProduct,
  } = useLoanApplication();

  const initialState = {
    age: "",
    employmentStatus: "",
    employmentDuration: "",
    monthlyIncome: "",
    monthlyExpenses: "",
    existingDebt: "",
    creditScore: contextCreditScore || "", // Pull credit score from context
    loanTerm: loanTerm || "",
    requestedAmount: loanAmount || "",
  };

  const { values, handleChange, errors, validate } =
    useValidation(initialState);

  const [eligibilityResponse, setEligibilityResponse] = React.useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const isValid = validate();
    if (isValid) {
      const personalInfo = {
        age: Number(values.age),
        employmentStatus: values.employmentStatus,
        employmentDuration: Number(values.employmentDuration),
      };
      const financialInfo = {
        monthlyIncome: Number(values.monthlyIncome),
        monthlyExpenses: Number(values.monthlyExpenses),
        existingDebt: Number(values.existingDebt),
        creditScore: Number(values.creditScore),
      };

      // Helper to safely get numeric values, defaulting to 0
      const getNumericValue = (value) =>
        value === "" || value === undefined || value === null
          ? 0
          : Number(value);

      const monthlyIncome = getNumericValue(financialInfo.monthlyIncome);
      const monthlyExpenses = getNumericValue(financialInfo.monthlyExpenses);
      const existingDebtMonthlyPayment = getNumericValue(
        financialInfo.existingDebt
      ); 

      // Use values from the form field
      const requestedAmount = getNumericValue(values.requestedAmount);
      const loanTerm = getNumericValue(values.loanTerm);
      const creditScore = getNumericValue(financialInfo.creditScore);
      const age = getNumericValue(personalInfo.age);
      const employmentDuration = getNumericValue(
        personalInfo.employmentDuration
      );

      // Get from context
      const productType = selectedProduct?.id || "personal_loan"; 
      const monthlyPaymentEstimate = 0;

      // Calculate financial ratios using helper functions
      const disposableIncome = calculateDisposableIncome(
        monthlyIncome,
        monthlyExpenses,
        existingDebtMonthlyPayment
      );
      const debtToIncomeRatio = calculateDebtToIncomeRatio(
        existingDebtMonthlyPayment,
        monthlyIncome
      );
      const loanToIncomeRatio = calculateLoanToIncomeRatio(
        requestedAmount,
        monthlyIncome
      );

      // --- Eligibility Logic ---
      let isEligible = true;
      let approvalLikelihood = 50;
      let riskCategory = "medium";
      let decisionReason = "";

      // Basic eligibility checks
      if (age < 18 || employmentDuration < 6) {
        isEligible = false;
        decisionReason =
          "Applicant does not meet minimum age or employment duration requirements.";
      } else if (disposableIncome <= monthlyPaymentEstimate) {
        isEligible = false;
        decisionReason =
          "Insufficient disposable income to cover estimated monthly loan payment.";
      } else if (debtToIncomeRatio > 40) {
        isEligible = false;
        decisionReason = "High debt-to-income ratio.";
      } else if (creditScore < 580) {
        isEligible = false;
        decisionReason = "Low credit score.";
      }

      // Refined approval likelihood and risk assessment if eligible
      if (isEligible) {
        if (
          debtToIncomeRatio <= 20 &&
          loanToIncomeRatio <= 60 &&
          creditScore >= 640
        ) {
          approvalLikelihood = 85;
          riskCategory = "low";
          decisionReason =
            "Strong income-to-expense ratio and manageable existing debt";
        } else if (
          debtToIncomeRatio < 30 &&
          loanToIncomeRatio < 70 &&
          creditScore >= 640
        ) {
          approvalLikelihood = 75;
          riskCategory = "medium";
          decisionReason = "Good financial standing and credit score.";
        } else {
          approvalLikelihood = 60;
          riskCategory = "moderate";
          decisionReason =
            "Meets basic eligibility, further review may be required.";
        }
      } else {
        approvalLikelihood = 20; 
      }

      // --- Recommended Loan Calculations ---
      const annualRate = estimateInterestRate(
        creditScore,
        productType,
        loanPurpose
      );
      console.log("---------------annualRate--------------", annualRate);
      console.log("---------------requestedAmount--------------", requestedAmount);
      // Pass requestedAmount and loanTerm from current context
      const monthlyPayment = calculateMonthlyPayment(
        requestedAmount,
        annualRate,
        loanTerm
      );
      const totalRepayment = monthlyPayment * loanTerm;

      // Simple logic for max and recommended amount
      let maxAmount = disposableIncome * loanTerm * 0.75;
      if (maxAmount > 200000) maxAmount = 200000;
      let recommendedAmount = requestedAmount;
      if (requestedAmount > maxAmount) {
        recommendedAmount = maxAmount * 0.8;
      }
      if (recommendedAmount < 5000) recommendedAmount = 5000;

      const finalResponse = {
        eligibilityResult: {
          isEligible,
          approvalLikelihood: Math.round(approvalLikelihood),
          riskCategory,
          decisionReason,
        },
        recommendedLoan: {
          maxAmount: parseFloat(maxAmount.toFixed(2)),
          recommendedAmount: parseFloat(recommendedAmount.toFixed(2)),
          interestRate: parseFloat((annualRate * 100).toFixed(2)),
          monthlyPayment: parseFloat(monthlyPayment.toFixed(2)),
          totalRepayment: parseFloat(totalRepayment.toFixed(2)),
        },
        affordabilityAnalysis: {
          disposableIncome: parseFloat(disposableIncome.toFixed(2)),
          debtToIncomeRatio: parseFloat(debtToIncomeRatio.toFixed(2)),
          loanToIncomeRatio: parseFloat(loanToIncomeRatio.toFixed(2)),
          affordabilityScore: "good",
        },
      };

      setEligibilityResponse(finalResponse);

      console.log("Personal Info:", personalInfo);
      console.log("Financial Info:", financialInfo);
      console.log("Loan Details (from context):", {
        loanAmount,
        loanTerm,
        loanPurpose,
        productType,
      });
      console.log("Eligibility Response:", finalResponse);
      toast.success("Loan Application Submitted Successfully!");
    } else {
      console.log("Validation Errors:", errors);
      toast("Please correct the form errors.");
    }
  };

  return (
    <FormContainer>
      <h2>Enter Your Personal Details</h2>
      <UserDetailsForm onSubmit={handleSubmit}>
        <SectionTitle>Personal Information</SectionTitle>
        <InputGroup>
          <label htmlFor="age">Age</label>
          <input
            type="number"
            id="age"
            name="age"
            value={values.age}
            onChange={handleChange}
            required
          />
          {errors.age && <ErrorText>{errors.age}</ErrorText>}
        </InputGroup>

        <InputGroup>
          <label htmlFor="employmentStatus">Employment Status</label>
          <select
            id="employmentStatus"
            name="employmentStatus"
            value={values.employmentStatus}
            onChange={handleChange}
            required
          >
            <option value="">Select...</option>
            <option value="employed">Employed</option>
            <option value="self_employed">Self-Employed</option>
            <option value="unemployed">Unemployed</option>
            <option value="retired">Retired</option>
          </select>
          {errors.employmentStatus && (
            <ErrorText>{errors.employmentStatus}</ErrorText>
          )}
        </InputGroup>

        <InputGroup>
          <label htmlFor="employmentDuration">
            Employment Duration (Months)
          </label>
          <input
            type="number"
            id="employmentDuration"
            name="employmentDuration"
            value={values.employmentDuration}
            onChange={handleChange}
            required
          />
          {errors.employmentDuration && (
            <ErrorText>{errors.employmentDuration}</ErrorText>
          )}
        </InputGroup>

        <SectionTitle>Financial Information</SectionTitle>
        <InputGroup>
          <label htmlFor="monthlyIncome">Monthly Income (R)</label>
          <input
            type="number"
            id="monthlyIncome"
            name="monthlyIncome"
            value={values.monthlyIncome}
            onChange={handleChange}
            required
          />
          {errors.monthlyIncome && (
            <ErrorText>{errors.monthlyIncome}</ErrorText>
          )}
        </InputGroup>

        <InputGroup>
          <label htmlFor="monthlyExpenses">Monthly Expenses (R)</label>
          <input
            type="number"
            id="monthlyExpenses"
            name="monthlyExpenses"
            value={values.monthlyExpenses}
            onChange={handleChange}
            required
          />
          {errors.monthlyExpenses && (
            <ErrorText>{errors.monthlyExpenses}</ErrorText>
          )}
        </InputGroup>

        <InputGroup>
          <label htmlFor="existingDebt">Existing Debt (R)</label>
          <input
            type="number"
            id="existingDebt"
            name="existingDebt"
            value={values.existingDebt}
            onChange={handleChange}
            required
          />
          {errors.existingDebt && <ErrorText>{errors.existingDebt}</ErrorText>}
        </InputGroup>

        <InputGroup>
          <label htmlFor="creditScore">Credit Score</label>
          <input
            type="number"
            id="creditScore"
            name="creditScore"
            value={values.creditScore}
            onChange={handleChange}
            required
          />
          {errors.creditScore && <ErrorText>{errors.creditScore}</ErrorText>}
        </InputGroup>

        {/* Loan Details Section */}
        {/* <SectionTitle>Loan Details</SectionTitle>
        <InputGroup>
          <label htmlFor="requestedAmount">Requested Amount (R)</label>
          <input
            type="number"
            id="requestedAmount"
            name="requestedAmount"
            value={values.requestedAmount}
            onChange={handleChange}
            required
          />
          {errors.requestedAmount && (
            <ErrorText>{errors.requestedAmount}</ErrorText>
          )}
        </InputGroup>
        <InputGroup>
          <label htmlFor="loanTerm">Loan Term (Months)</label>
          <input
            type="number"
            id="loanTerm"
            name="loanTerm"
            value={values.loanTerm}
            onChange={handleChange}
            required
          />
          {errors.loanTerm && <ErrorText>{errors.loanTerm}</ErrorText>}
        </InputGroup> */}

        <ButtonGroup>
          <SubmitButton type="submit">Submit Details</SubmitButton>
          <BackButton type="button" onClick={() => navigate('/loan-calculator')}>
            Back to Calculator
          </BackButton>
        </ButtonGroup>
      </UserDetailsForm>

      {eligibilityResponse && (
        <ResultContainer>
          <SectionTitle>Recommended Loan</SectionTitle>
          {eligibilityResponse && eligibilityResponse.recommendedLoan && (
            <div>
              <h3>
                Max Amount :R{" "}
                {eligibilityResponse.recommendedLoan.maxAmount.toFixed(2)}{" "}
              </h3>

              <h3>
                Recommended Amount :R{" "}
                {eligibilityResponse.recommendedLoan.recommendedAmount.toFixed(
                  2
                )}{" "}
              </h3>
              <h3>
                Interest Rate :R{" "}
                {eligibilityResponse.recommendedLoan.interestRate.toFixed(2)}{" "}
              </h3>
              <h3>
                Total Repayment :R{" "}
                {eligibilityResponse.recommendedLoan.totalRepayment.toFixed(2)}{" "}
              </h3>
              <h3>
                Monthly Payment :R{" "}
                {eligibilityResponse.recommendedLoan.monthlyPayment.toFixed(2)}{" "}
              </h3>
            </div>
          )}

          <SectionTitle>Eligibility Result</SectionTitle>
          <p>
            Is Eligible:{" "}
            {eligibilityResponse.eligibilityResult.isEligible ? "Yes" : "No"}
          </p>
          <p>
            Approval Likelihood:{" "}
            {eligibilityResponse.eligibilityResult.approvalLikelihood}%
          </p>
          <p>
            Risk Category: {eligibilityResponse.eligibilityResult.riskCategory}
          </p>
          <p>
            Decision Reason:{" "}
            {eligibilityResponse.eligibilityResult.decisionReason}
          </p>

          <SectionTitle>Affordability Analysis</SectionTitle>
          <p>
            Disposable Income: R{" "}
            {eligibilityResponse.affordabilityAnalysis.disposableIncome.toFixed(
              2
            )}
          </p>
          <p>
            Debt To Income Ratio:{" "}
            {eligibilityResponse.affordabilityAnalysis.debtToIncomeRatio.toFixed(
              2
            )}
          </p>
          <p>
            Loan To Income Ratio:{" "}
            {eligibilityResponse.affordabilityAnalysis.loanToIncomeRatio.toFixed(
              2
            )}
          </p>
          <p>
            Affordability Score:{" "}
            {eligibilityResponse.affordabilityAnalysis.affordabilityScore}
          </p>
        </ResultContainer>
      )}
    </FormContainer>
  );
}

export default PersonalDetailsForm;

const ResultContainer = styled.div`
  background-color: #f0f2f5;
  padding: 20px;
  border-radius: 8px;
  margin-top: 30px;
  text-align: left;

  @media (max-width: 768px) {
    padding: 15px;
    margin-top: 20px;
  }

  h3 {
    @media (max-width: 768px) {
      font-size: 16px;
    }
  }

  p {
    @media (max-width: 768px) {
      font-size: 14px;
    }
  }

  pre {
    white-space: pre-wrap;
    word-wrap: break-word;
    font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, Courier,
      monospace;
    background-color: #e9ecef;
    padding: 15px;
    border-radius: 5px;
    border: 1px solid #ced4da;
    overflow-x: auto;

    @media (max-width: 768px) {
      font-size: 12px;
      padding: 10px;
    }
  }
`;
