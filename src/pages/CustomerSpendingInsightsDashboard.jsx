import React from 'react'
import styled from 'styled-components'

const CenteredContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex-grow: 1;
  min-height: calc(100vh - 70px); /* Adjust for header height */
  width: 100%;

  @media (max-width: 768px) {
    min-height: calc(100vh - 120px); /* Adjust for stacked header on mobile */
  }


  h3 {
    color: #6f61c4;
    font-size: 24px;
    margin-bottom: 15px;
  }
`;

const CustomerSpendingInsightsDashboard = () => {
  return (
    <CenteredContainer>
      <h3>Customer Spending Insights Dashboard</h3>
    </CenteredContainer>
  )
}

export default CustomerSpendingInsightsDashboard
