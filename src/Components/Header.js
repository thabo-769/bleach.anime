import React from 'react';
import styled from "styled-components";

const Container = styled.div`
  width: 100%;
  position: sticky;
  top: 0;
  z-index: 100;
`;

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 40px;
  background-color: rgba(9, 9, 11, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.3s ease;
`;

const Logo = styled.h1`
  margin: 0;
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 900;
  letter-spacing: 2px;
  background: linear-gradient(135deg, #ff5500 0%, #ff0055 50%, #ffffff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 30px rgba(255, 85, 0, 0.2);
  cursor: pointer;
  
  span {
    font-size: 14px;
    font-family: var(--font-sans);
    font-weight: 400;
    color: var(--text-secondary);
    letter-spacing: 1px;
    margin-left: 8px;
    border-left: 1px solid rgba(255, 255, 255, 0.2);
    padding-left: 8px;
  }
`;

const Nav = styled.ul`
  display: flex;
  list-style: none;
  gap: 30px;
  margin: 0;
  padding: 0;
`;

const NavItem = styled.li``;

const NavButton = styled.button`
  background: none;
  border: none;
  color: ${props => props.$active ? '#ff5500' : 'var(--text-secondary)'};
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: var(--transition-smooth);
  padding: 8px 12px;
  border-radius: 6px;
  position: relative;
  
  &:hover {
    color: #ffaa77;
    background: rgba(255, 255, 255, 0.03);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 12px;
    right: 12px;
    height: 2px;
    background: linear-gradient(90deg, #ff5500, #ff0055);
    transform: scaleX(${props => props.$active ? 1 : 0});
    transform-origin: left;
    transition: var(--transition-smooth);
  }
`;

const ActiveIndicators = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const ReiatsuMeter = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 85, 0, 0.1);
  padding: 6px 12px;
  border-radius: 20px;
  border: 1px solid rgba(255, 85, 0, 0.2);
  font-size: 12px;
  font-weight: 700;
  color: #ff5500;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 0 10px rgba(255, 85, 0, 0.15);

  &::before {
    content: '';
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #ff5500;
    box-shadow: 0 0 8px #ff5500;
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.3); opacity: 0.5; }
  }
`;

function Header({ activeTab, setActiveTab }) {
  return (
    <Container>
      <HeaderContainer>
        <Logo onClick={() => setActiveTab('dex')}>
          BLEACH<span>SOUL-DEX</span>
        </Logo>

        <Nav>
          <NavItem>
            <NavButton $active={activeTab === 'dex'} onClick={() => setActiveTab('dex')}>
              Soul-Dex
            </NavButton>
          </NavItem>

          <NavItem>
            <NavButton $active={activeTab === 'swords'} onClick={() => setActiveTab('swords')}>
              Zanpakutō & Powers
            </NavButton>
          </NavItem>

          <NavItem>
            <NavButton $active={activeTab === 'aizen'} onClick={() => setActiveTab('aizen')}>
              The Aizen Files
            </NavButton>
          </NavItem>

          <NavItem>
            <NavButton $active={activeTab === 'story'} onClick={() => setActiveTab('story')}>
              Storylines
            </NavButton>
          </NavItem>
        </Nav>

        <ActiveIndicators>
          <ReiatsuMeter>Reiatsu: Max</ReiatsuMeter>
        </ActiveIndicators>
      </HeaderContainer>
    </Container>
  );
}

export default Header;