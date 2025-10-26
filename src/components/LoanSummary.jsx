import React from 'react';
import styled from 'styled-components';

const RightPanel = styled.div`
  background-color: #ffffff;
  padding: 30px;
  margin: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  flex: 1;
  margin-left: 10px;
  display: flex;
  flex-direction: column;
  text-align: left;
  max-height: 90vh;
  overflow-y: auto;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 768px) {
    margin: 10px auto;
    padding: 20px 15px;
    margin-left: 0;
    max-height: none;
    width: calc(100% - 20px);
  }

  h3 {
    color: #555;
    font-size: 18px;
    margin-top: 20px;
    margin-bottom: 5px;

    @media (max-width: 768px) {
      font-size: 16px;
    }
  }
`;

const SectionTitle = styled.h2`
  color: #6f61c4;
  font-size: 24px;
  margin-bottom: 20px;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 20px;
    margin-bottom: 15px;
  }
`;

const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 30px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 15px;
    margin-bottom: 20px;
  }
`;

const SummaryCard = styled.div`
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #e0e0e0;

  h4 {
    color: #666;
    font-size: 14px;
    margin-bottom: 8px;
    font-weight: normal;

    @media (max-width: 768px) {
      font-size: 12px;
    }
  }

  p {
    color: #333;
    font-size: 20px;
    font-weight: bold;
    margin: 0;

    @media (max-width: 768px) {
      font-size: 18px;
    }
  }
`;

const HighlightCard = styled(SummaryCard)`
  background-color: #6f61c4;
  color: white;
  grid-column: span 2;

  @media (max-width: 768px) {
    grid-column: span 1;
  }

  h4 {
    color: rgba(255, 255, 255, 0.9);

    @media (max-width: 768px) {
      font-size: 13px;
    }
  }

  p {
    color: white;
    font-size: 32px;

    @media (max-width: 768px) {
      font-size: 26px;
    }
  }
`;

const ScheduleContainer = styled.div`
  margin-top: 30px;
`;

const ScheduleHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  flex-wrap: wrap;
  gap: 10px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }

  h3 {
    margin: 0;
    color: #6f61c4;
    font-size: 20px;

    @media (max-width: 768px) {
      font-size: 18px;
      text-align: center;
    }
  }
`;

const ToggleButton = styled.button`
  background-color: transparent;
  color: #6f61c4;
  border: 2px solid #6f61c4;
  padding: 8px 16px;
  border-radius: 5px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;

  @media (max-width: 768px) {
    font-size: 13px;
    padding: 10px 12px;
    width: 100%;
  }

  &:hover {
    background-color: #6f61c4;
    color: white;
  }
`;

const ScheduleTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
  font-size: 14px;
  overflow-x: auto;
  display: block;

  @media (max-width: 768px) {
    font-size: 12px;
  }

  thead, tbody, tr {
    display: table;
    width: 100%;
    table-layout: fixed;
  }

  th {
    background-color: #6f61c4;
    color: white;
    padding: 12px 8px;
    text-align: right;
    font-weight: bold;

    @media (max-width: 768px) {
      padding: 10px 4px;
      font-size: 11px;
    }
  }

  th:first-child {
    text-align: center;
  }

  td {
    padding: 10px 8px;
    text-align: right;
    border-bottom: 1px solid #e0e0e0;

    @media (max-width: 768px) {
      padding: 8px 4px;
      font-size: 11px;
    }
  }

  td:first-child {
    text-align: center;
    font-weight: bold;
    color: #6f61c4;
  }

  tr:hover {
    background-color: #f9f9f9;
  }
`;

const QualifyButton = styled.button`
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

function LoanSummary({ 
  interestRate,
  monthlyRepayment, 
  totalInterest,
  totalRepayment,
  formattedDate, 
  paymentSchedule,
  onDoIQualifyClick 
}) {
  
  // Always show only first 2 months
  const displaySchedule = paymentSchedule.slice(0, 2);

  return (
    <RightPanel>
      <SectionTitle>Loan Calculation Summary</SectionTitle>

      <SummaryGrid>
        <HighlightCard>
          <h4>Monthly Payment</h4>
          <p>R {Number(monthlyRepayment).toFixed(2)}</p>
        </HighlightCard>

        <SummaryCard>
          <h4>Interest Rate</h4>
          <p>{(Number(interestRate) * 100).toFixed(2)}%</p>
        </SummaryCard>

        <SummaryCard>
          <h4>Total Interest</h4>
          <p>R {totalInterest.toFixed(2)}</p>
        </SummaryCard>

        <SummaryCard>
          <h4>Total Repayment</h4>
          <p>R {totalRepayment.toFixed(2)}</p>
        </SummaryCard>

        <SummaryCard>
          <h4>First Payment Date</h4>
          <p style={{ fontSize: '16px' }}>{formattedDate}</p>
        </SummaryCard>
      </SummaryGrid>

      <ScheduleContainer>
        <SectionTitle>Payment Schedule (First 2 Months)</SectionTitle>

        <ScheduleTable>
          <thead>
            <tr>
              <th>Month</th>
              <th>Payment</th>
              <th>Principal</th>
              <th>Interest</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            {displaySchedule.map((item) => (
              <tr key={item.month}>
                <td>{item.month}</td>
                <td>R {item.payment.toFixed(2)}</td>
                <td>R {item.principal.toFixed(2)}</td>
                <td>R {item.interest.toFixed(2)}</td>
                <td>R {item.balance.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </ScheduleTable>
      </ScheduleContainer>

      <QualifyButton onClick={onDoIQualifyClick}>APPLY FOR LOAN!</QualifyButton>
    </RightPanel>
  );
}

export default LoanSummary;
