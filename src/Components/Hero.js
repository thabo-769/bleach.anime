import React from 'react';
import styled from "styled-components";

const Container = styled.div`
  position: relative;
  height: 45vh;
  min-height: 350px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 2px solid rgba(255, 85, 0, 0.2);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
`;

const Video = styled.video`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.75;
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(9, 9, 11, 0.4) 0%, rgba(9, 9, 11, 0.95) 100%);
`;

const Content = styled.div`
  position: relative;
  z-index: 1;
  text-align: center;
  color: white;
  padding: 20px;
`;

const Title = styled.h2`
  font-family: var(--font-display);
  font-size: 56px;
  font-weight: 900;
  margin-bottom: 12px;
  letter-spacing: 4px;
  color: #fff;
  text-transform: uppercase;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.3), 0 0 20px rgba(255, 85, 0, 0.5);
  animation: glow 3s ease-in-out infinite alternate;

  @keyframes glow {
    from {
      text-shadow: 0 0 10px rgba(255, 255, 255, 0.2), 0 0 20px rgba(255, 85, 0, 0.4);
    }
    to {
      text-shadow: 0 0 20px rgba(255, 255, 255, 0.4), 0 0 35px rgba(255, 85, 0, 0.7), 0 0 50px rgba(255, 0, 85, 0.5);
    }
  }

  @media (max-width: 768px) {
    font-size: 38px;
  }
`;

const Subtitle = styled.p`
  font-size: 18px;
  font-weight: 400;
  letter-spacing: 2px;
  color: var(--text-secondary);
  text-transform: uppercase;
  max-width: 600px;
  margin: 0 auto;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 12px;
  display: inline-block;

  span {
    color: #ff5500;
    font-weight: 700;
  }
`;

function Hero() {
  return (
    <Container>
      <Video autoPlay muted loop playsInline>
        <source src="/assets/images/bleach.mp4" type="video/mp4" />
      </Video>

      <Overlay />

      <Content>
        <Title>The Gotei Archive</Title>
        <Subtitle>Interactive Database of <span>Souls</span>, <span>Zanpakutō</span>, & <span>Villains</span></Subtitle>
      </Content>
    </Container>
  );
}

export default Hero;
