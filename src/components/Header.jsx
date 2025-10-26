import React from "react";
import styled from "styled-components";
import Carousel from "./Carousel";

const StyledHeader = styled.header`
  background-color: #ffffff;
  padding: 15px 0;
  border-bottom: 1px solid #e0e0e0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  position: fixed;
  width: 100%;
  top: 0;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 768px) {
    padding: 10px 0;
  }
`;

const NavContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  padding: 0 20px 10px 20px; /* Adjust padding to give space on sides */

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 10px 20px;
  }
`;

const Logo = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: #6f61c4;
  /* You can replace this with an actual image */
  span {
    color: #333;
  }
`;

const Nav = styled.nav`
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    justify-content: flex-end; /* Align to the right within its container */
    gap: 30px;

    @media (max-width: 768px) {
      flex-direction: column;
      gap: 10px;
      text-align: center;
      padding: 10px 0;
      width: 100%;
    }
  }

  li a {
    text-decoration: none;
    color: #555;
    font-weight: bold;
    padding: 5px 0;
    transition: color 0.3s ease;

    &:hover,
    &.active {
      color: #6f61c4;;
    }
  }
`;

const RightSideContent = styled.div`
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
  }
`;

const HeaderCarouselContainer = styled.div`
  width: 100%;
  max-width: 300px; /* Adjust as needed */
  margin-left: 20px;
  position: relative; /* Needed for absolute positioning of text */

  @media (max-width: 768px) {
    margin: 10px auto;
    max-width: 90%;
    margin-left: 0;
  }
`;

const CarouselText = styled.h4`
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  color: white;
  background-color: rgba(0, 0, 0, 0.5);
  padding: 5px 10px;
  border-radius: 5px;
  z-index: 10;
`;

function Header() {
  return (
    <StyledHeader>
      <NavContainer>
        <Logo>
         Loan <span>Assist</span>
        </Logo>
        <RightSideContent>
          <Nav>
            <ul>
            <li>
                <a href="/">Loan Application</a>
              </li>
              <li>
                <a href="save-and-invest">Save & Invest</a>
              </li>
              <li>
                <a href="customer-spending-insights-dashboard">Customer Spending Insights Dashboard</a>
              </li>
              <li>
                <a href="branch-locator-map">Branch Locator Map</a>
              </li>
              <li>
                <a href="help-center">Help Center</a>
              </li>
            </ul>
          </Nav>
          <HeaderCarouselContainer></HeaderCarouselContainer>
        </RightSideContent>
      </NavContainer>
    </StyledHeader>
  );
}

export default Header;
