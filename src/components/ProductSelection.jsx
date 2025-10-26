import React from "react";
import styled from "styled-components";

const ProductSelectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 70px);
  background-color: #f0f2f5;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 15px;
    min-height: calc(100vh - 120px);
  }

  h2 {
    color: #333;
    font-size: 28px;
    margin-bottom: 30px;
    text-align: center;
    margin-top: 20px;
    
    @media (max-width: 768px) {
      margin-top: 60px;
      font-size: 22px;
      margin-bottom: 20px;
    }
  }
`;

const ProductCardsContainer = styled.div`
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
  justify-content: center;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
    width: 100%;
    max-width: 350px;
  }
`;

const ProductCard = styled.div`
  background-color: #ffffff;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  padding: 30px;
  width: 300px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  box-sizing: border-box;

  @media (max-width: 768px) {
    width: 100%;
    padding: 20px;
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
  }

  &.selected {
    border-color: #6f61c4;
    box-shadow: 0 4px 12px rgba(111, 97, 196, 0.3);
  }

  h3 {
    color: #6f61c4;
    font-size: 24px;
    margin-bottom: 15px;

    @media (max-width: 768px) {
      font-size: 20px;
    }
  }

  p {
    color: #555;
    font-size: 16px;
    line-height: 1.5;

    @media (max-width: 768px) {
      font-size: 14px;
    }
  }
`;

function ProductSelection({ products, onSelectProduct, selectedProductId }) {
  return (
    <ProductSelectionContainer>
      <h2>Choose Your Loan Product</h2>
      <ProductCardsContainer>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            onClick={() => onSelectProduct(product.id)}
            className={selectedProductId === product.id ? "selected" : ""}
          >
            <h3>{product.name}</h3>
            <p>{product.description}</p>
          </ProductCard>
        ))}
      </ProductCardsContainer>
    </ProductSelectionContainer>
  );
}

export default ProductSelection;
