import React, { useState } from 'react';
import styled from 'styled-components';
import { storyLines } from '../data/storylines';

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const Intro = styled.div`
  text-align: center;
  margin-bottom: 50px;

  h2 {
    font-family: var(--font-display);
    font-size: 32px;
    letter-spacing: 2px;
    color: white;
    margin-bottom: 10px;
  }

  p {
    color: var(--text-secondary);
    font-size: 15px;
    max-width: 550px;
    margin: 0 auto;
  }
`;

const TimelineTrack = styled.div`
  position: relative;
  border-left: 2px dashed rgba(255, 85, 0, 0.2);
  margin-left: 30px;
  padding-left: 35px;
  display: flex;
  flex-direction: column;
  gap: 40px;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: -2px;
    width: 2px;
    background: linear-gradient(to bottom, #ff5500, #ff0055, #0088ff, #a020f0);
    box-shadow: 0 0 10px rgba(255, 85, 0, 0.4);
  }
`;

const TimelineNode = styled.div`
  position: relative;
  background: rgba(18, 18, 22, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 25px;
  cursor: pointer;
  transition: var(--transition-smooth);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);

  &:hover {
    border-color: #ff5500;
    box-shadow: 0 8px 25px rgba(255, 85, 0, 0.12);
    transform: translateX(5px);
  }

  &::before {
    content: '${props => props.$icon || '⚡'}';
    position: absolute;
    left: -67px;
    top: 20px;
    width: 34px;
    height: 34px;
    background: #121216;
    border: 2px solid ${props => props.$active ? '#ff5500' : 'rgba(255, 255, 255, 0.1)'};
    box-shadow: ${props => props.$active ? '0 0 12px #ff5500' : 'none'};
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 16px;
    color: white;
    z-index: 5;
    transition: var(--transition-smooth);
  }
`;

const NodeHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }
`;

const ArcTitle = styled.h3`
  font-family: var(--font-display);
  font-size: 20px;
  color: white;
  margin: 0;
`;

const EpisodeTag = styled.span`
  background: rgba(255, 85, 0, 0.12);
  border: 1px solid rgba(255, 85, 0, 0.2);
  color: #ff5500;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.5px;
`;

const Description = styled.p`
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 15px;
`;

const ExpandedDetails = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  padding-top: 18px;
  margin-top: 15px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  animation: slideDown 0.3s ease-out;

  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const DetailBlock = styled.div`
  h4 {
    font-size: 11px;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.8px;
    margin-bottom: 8px;
  }

  span {
    display: inline-block;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.05);
    color: white;
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
  }

  .villain {
    color: #ff0055;
    background: rgba(255, 0, 85, 0.08);
    border-color: rgba(255, 0, 85, 0.15);
    font-weight: 700;
  }
`;

const BattlesList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;

  li {
    font-size: 12.5px;
    color: var(--text-secondary);
    display: flex;
    align-items: center;
    gap: 8px;

    &::before {
      content: '⚔️';
      font-size: 11px;
    }
  }
`;

function StorylineTimeline() {
  const [activeNode, setActiveNode] = useState(null);

  return (
    <Container>
      <Intro>
        <h2>The Chronological Saga</h2>
        <p>A retrospective timeline of Bleach's major story arcs, chronicling Ichigo's rise from human substitute to the savior of multi-dimensional realms.</p>
      </Intro>

      <TimelineTrack>
        {storyLines.map((arc, index) => {
          const isActive = activeNode === arc.id;
          
          return (
            <TimelineNode 
              key={arc.id} 
              $icon={arc.icon}
              $active={isActive}
              onClick={() => setActiveNode(isActive ? null : arc.id)}
            >
              <NodeHeader>
                <ArcTitle>{arc.title}</ArcTitle>
                <EpisodeTag>{arc.episodes}</EpisodeTag>
              </NodeHeader>

              <Description>{arc.description}</Description>

              {isActive && (
                <ExpandedDetails onClick={(e) => e.stopPropagation()}>
                  <DetailBlock>
                    <h4>Key Threat / Antagonist</h4>
                    <span className="villain">{arc.keyVillain}</span>
                  </DetailBlock>

                  <DetailBlock>
                    <h4>Key Clashes & Showdowns</h4>
                    <BattlesList>
                      {arc.keyBattles.map((battle, bIdx) => (
                        <li key={bIdx}>{battle}</li>
                      ))}
                    </BattlesList>
                  </DetailBlock>
                </ExpandedDetails>
              )}
            </TimelineNode>
          );
        })}
      </TimelineTrack>
    </Container>
  );
}

export default StorylineTimeline;
