import React from 'react';
import styled from 'styled-components';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import LoanInputForm from './components/LoanInputForm';
import LoanSummary from './components/LoanSummary';
import productOptions from './api/productOptions.json';
import ProductSelection from './components/ProductSelection';
import PersonalDetailsForm from './components/PersonalDetailsForm';
import { calculateMonthlyPayment, generatePaymentSchedule } from './utils/loanUtil';
import { LoanApplicationProvider, useLoanApplication } from './context/LoanApplicationContext';
import CustomerSpendingInsightsDashboard from './pages/CustomerSpendingInsightsDashboard';
import BranchLocatorMap from './pages/BranchLocatorMap';
import HelpCenter from './pages/HelpCenter';
import SaveAndInvest from './pages/SaveAndInvest';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const StyledApp = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  font-family: Arial, sans-serif;
  justify-content: space-between; /* Distribute space between items */
`;

const MainContent = styled.div`
  flex-grow: 1;
`;

const MainContainer = styled.main`
  display: flex;
  flex: 1;
  padding-top: 70px; /* Adjust based on header height */
  background-color: #f0f2f5;

  @media (max-width: 768px) {
    flex-direction: column;
    padding-top: 120px; /* Adjust for stacked header on mobile */
  }
`;

// const carouselImages = [...]; // Moved to Header.js

function App() {
  const navigate = useNavigate();
  
  // Use context for all loan-related state
  const {
    selectedProductId,
    setSelectedProductId,
    selectedProduct,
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
  } = useLoanApplication();

  const monthlyRepayment = calculateMonthlyPayment(Number(loanAmount), Number(interestRate), Number(loanTerm));
  const totalRepayment = monthlyRepayment * Number(loanTerm);
  const totalInterest = totalRepayment - Number(loanAmount);
  const paymentSchedule = generatePaymentSchedule(Number(loanAmount), Number(interestRate), Number(loanTerm));

  // Calculate first repayment date
  const today = new Date();
  const firstRepaymentDate = new Date(today.getFullYear(), today.getMonth() + 1, 1);
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  const formattedDate = firstRepaymentDate.toLocaleDateString('en-US', options);

  const handleSelectProduct = (productId) => {
    setSelectedProductId(productId);
    navigate('/loan-calculator');
  };

  const handleDoIQualifyClick = () => {
    navigate('/personal-details');
  };


  const AppContainer = styled.div`
  min-height: 100vh;
  background-color: ${({ theme }) => theme.colors.background};
`;

  return (
    <StyledApp>
      <ToastContainer
        position="top-center"
        colors='	#5cb85c'
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <Header />
      {/* <Carousel images={carouselImages} interval={5000} /> */}
      <MainContent>
        <Routes>
          <Route path="/" element={
            <ProductSelection
              products={productOptions.products}
              onSelectProduct={handleSelectProduct}
              selectedProductId={selectedProductId}
            />
          } />
          <Route path="/loan-calculator" element={
            <MainContainer>
              <LoanInputForm />
              <LoanSummary
                loanAmount={loanAmount}
                loanTerm={loanTerm}
                interestRate={interestRate}
                creditScore={creditScore}
                monthlyRepayment={monthlyRepayment}
                totalInterest={totalInterest}
                totalRepayment={totalRepayment}
                formattedDate={formattedDate}
                paymentSchedule={paymentSchedule}
                onDoIQualifyClick={handleDoIQualifyClick}
              />
            </MainContainer>
          } />
          <Route path="/personal-details" element={<PersonalDetailsForm />} />
          <Route path="/customer-spending-insights-dashboard" element={<CustomerSpendingInsightsDashboard/>} />
          <Route path="/branch-locator-map" element={<BranchLocatorMap/>} />
          <Route path="/save-and-invest" element={ <SaveAndInvest/>} />
          <Route path="/help-center" element={<HelpCenter/>} />
          
        </Routes>
      </MainContent>
    </StyledApp>
  );
}

export default function WrappedApp() {
  return (
    <Router>
      <LoanApplicationProvider>
        <App />
      </LoanApplicationProvider>
    </Router>
  );
}
