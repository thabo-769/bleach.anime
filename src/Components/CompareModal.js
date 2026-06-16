import React from 'react';
import styled from 'styled-components';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(5, 5, 8, 0.95);
  backdrop-filter: blur(10px);
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  overflow-y: auto;
`;

const ModalContainer = styled.div`
  background: rgba(18, 18, 24, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 0 50px rgba(255, 85, 0, 0.15);
  border-radius: 16px;
  width: 100%;
  max-width: 950px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: compareEnter 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;

  @keyframes compareEnter {
    from { transform: translateY(30px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 20px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  z-index: 10;
  transition: var(--transition-smooth);

  &:hover {
    background: #ff5500;
    border-color: #ff5500;
    transform: rotate(90deg);
  }
`;

const Header = styled.div`
  text-align: center;
  padding: 25px 0 15px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);

  h2 {
    font-family: var(--font-display);
    font-size: 24px;
    letter-spacing: 2px;
    color: white;
  }

  p {
    font-size: 13px;
    color: var(--text-secondary);
    margin-top: 5px;
  }
`;

const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 60px 1fr;
  padding: 30px;
  overflow-y: auto;
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 15px;
  }
`;

const VersusSpacer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 900;
  color: #ff5500;
  text-shadow: 0 0 15px rgba(255, 85, 0, 0.4);
  position: relative;

  &::before, &::after {
    content: '';
    position: absolute;
    width: 1px;
    background: rgba(255, 255, 255, 0.08);
    left: 50%;
  }

  &::before {
    top: 0;
    bottom: 55%;
  }

  &::after {
    top: 55%;
    bottom: 0;
  }

  @media (max-width: 768px) {
    height: 40px;
    
    &::before, &::after {
      display: none;
    }
  }
`;

const CharColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: ${props => props.$align === 'right' ? 'flex-end' : 'flex-start'};
  text-align: ${props => props.$align === 'right' ? 'right' : 'left'};
  width: 100%;
`;

const AvatarFrame = styled.div`
  width: 180px;
  aspect-ratio: 1;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid ${props => props.$color || 'rgba(255, 255, 255, 0.1)'};
  box-shadow: 0 4px 25px rgba(0, 0, 0, 0.4);
  background: #000;
`;

const AvatarImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const CharName = styled.h3`
  font-family: var(--font-display);
  font-size: 24px;
  color: white;
  margin: 10px 0 2px 0;
`;

const RaceTag = styled.span`
  background: ${props => props.$bg};
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  color: white;
`;

const CompareGrid = styled.div`
  grid-column: span 3;
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  padding-top: 20px;

  @media (max-width: 768px) {
    grid-column: span 1;
  }
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 150px 1fr;
  align-items: center;
  text-align: center;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.02);

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 6px;
    padding: 15px 0;
  }
`;

const RowLabel = styled.div`
  font-size: 11px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 700;
`;

const ValueLeft = styled.div`
  text-align: left;
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 500;
  padding-right: 15px;

  @media (max-width: 600px) {
    text-align: center;
    padding-right: 0;
  }
`;

const ValueRight = styled.div`
  text-align: right;
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 500;
  padding-left: 15px;

  @media (max-width: 600px) {
    text-align: center;
    padding-left: 0;
  }
`;

const HeightBarContainer = styled.div`
  grid-column: span 3;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 15px;
  margin-top: 10px;

  h4 {
    font-size: 11px;
    color: var(--text-muted);
    text-transform: uppercase;
    text-align: center;
    margin-bottom: 10px;
  }

  @media (max-width: 768px) {
    grid-column: span 1;
  }
`;

const HeightComparison = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
`;

const HeightBar = styled.div`
  height: 8px;
  border-radius: 4px;
  background: ${props => props.$color || '#ff5500'};
  width: ${props => props.$pct || '50%'};
  transition: var(--transition-smooth);
  box-shadow: 0 0 10px ${props => props.$color || '#ff5500'}66;
`;

const HeightLabel = styled.div`
  font-size: 13px;
  color: white;
  width: 100px;
  text-align: ${props => props.$align || 'left'};
`;

const getRaceStyles = (race) => {
  const normalized = (race || '').toLowerCase();
  if (normalized.includes('shinigami') || normalized === 'soul') return { color: '#e0e0e0', bg: 'rgba(255, 255, 255, 0.1)' };
  if (normalized.includes('arrancar')) return { color: '#ff0055', bg: 'rgba(255, 0, 85, 0.15)' };
  if (normalized.includes('quincy')) return { color: '#0088ff', bg: 'rgba(0, 136, 255, 0.15)' };
  if (normalized.includes('human')) return { color: '#00ffaa', bg: 'rgba(0, 255, 170, 0.15)' };
  return { color: '#ff5500', bg: 'rgba(255, 85, 0, 0.15)' };
};

const parseHeight = (hStr) => {
  if (!hStr) return 0;
  const match = hStr.match(/(\d+)\s*cm/);
  return match ? parseInt(match[1]) : 0;
};

function CompareModal({ char1, char2, onClose }) {
  if (!char1 || !char2) return null;

  const r1Styles = getRaceStyles(char1.stats?.race);
  const r2Styles = getRaceStyles(char2.stats?.race);
  const av1 = Array.isArray(char1.avatar) ? char1.avatar[0] : char1.avatar;
  const av2 = Array.isArray(char2.avatar) ? char2.avatar[0] : char2.avatar;

  const h1 = parseHeight(char1.stats?.height);
  const h2 = parseHeight(char2.stats?.height);

  let pct1 = '50%';
  let pct2 = '50%';
  if (h1 && h2) {
    const total = h1 + h2;
    pct1 = `${(h1 / total) * 100}%`;
    pct2 = `${(h2 / total) * 100}%`;
  }

  const getWeaponLabel = (char) => {
    if (char.stats?.Zanpakutō) {
      if (char.stats.Zanpakutō.bankai && char.stats.Zanpakutō.bankai !== 'Not Yet Achieved' && char.stats.Zanpakutō.bankai !== 'Unknown') {
        return `Bankai: ${char.stats.Zanpakutō.bankai}`;
      }
      if (char.stats.Zanpakutō.shikai && char.stats.Zanpakutō.shikai !== 'Unknown') {
        return `Shikai: ${char.stats.Zanpakutō.shikai}`;
      }
      if (char.stats.Zanpakutō.resurrección) {
        return `Resurrección: ${char.stats.Zanpakutō.resurrección}`;
      }
    }
    if (char.stats?.['Primary Skills']) {
      const skills = char.stats['Primary Skills'];
      if (skills.vollständig || skills['vollständig']) {
        return `Vollständig: ${skills.vollständig || skills['vollständig']}`;
      }
      if (skills.spirit_weapon || skills['spirit weapon']) {
        return `Spirit Weapon: ${skills.spirit_weapon || skills['spirit weapon']}`;
      }
    }
    return 'Reiatsu manipulation';
  };

  const getPositionLabel = (char) => {
    const status = char.stats?.['Professional Status'] || {};
    return status.position || status.occupation || status.profession || 'Gotei Resident';
  };

  return (
    <Overlay onClick={onClose}>
      <ModalContainer onClick={e => e.stopPropagation()}>
        <CloseButton onClick={onClose}>&times;</CloseButton>
        <Header>
          <h2>Reiatsu Contrast</h2>
          <p>Comparing details and spiritual pressure profiles of Gotei entities</p>
        </Header>

        <Content>
          {/* Character 1 */}
          <CharColumn $align="left">
            <AvatarFrame $color={r1Styles.color}>
              <AvatarImg src={av1} alt={char1.name.english} referrerPolicy="no-referrer" />
            </AvatarFrame>
            <div>
              <CharName>{char1.name.english}</CharName>
              <RaceTag $bg={r1Styles.bg}>{char1.stats.race}</RaceTag>
            </div>
          </CharColumn>

          <VersusSpacer>VS</VersusSpacer>

          {/* Character 2 */}
          <CharColumn $align="right">
            <AvatarFrame $color={r2Styles.color}>
              <AvatarImg src={av2} alt={char2.name.english} referrerPolicy="no-referrer" />
            </AvatarFrame>
            <div>
              <CharName>{char2.name.english}</CharName>
              <RaceTag $bg={r2Styles.bg}>{char2.stats.race}</RaceTag>
            </div>
          </CharColumn>

          {/* Height comparison bar */}
          {h1 > 0 && h2 > 0 && (
            <HeightBarContainer>
              <h4>Height Proportions</h4>
              <HeightComparison>
                <HeightLabel $align="left">{h1} cm</HeightLabel>
                <div style={{ display: 'flex', flexGrow: 1, height: '8px', gap: '4px', background: 'rgba(255,255,255,0.02)', borderRadius: '4px', overflow: 'hidden' }}>
                  <HeightBar $color={r1Styles.color} $pct={pct1} />
                  <HeightBar $color={r2Styles.color} $pct={pct2} />
                </div>
                <HeightLabel $align="right">{h2} cm</HeightLabel>
              </HeightComparison>
            </HeightBarContainer>
          )}

          {/* Details grid comparison rows */}
          <CompareGrid>
            <Row>
              <ValueLeft>{char1.name.kanji || char1.name.romaji}</ValueLeft>
              <RowLabel>Kanji / Romaji</RowLabel>
              <ValueRight>{char2.name.kanji || char2.name.romaji}</ValueRight>
            </Row>

            <Row>
              <ValueLeft>{char1.stats.birthday || 'Unknown'}</ValueLeft>
              <RowLabel>Birthday</RowLabel>
              <ValueRight>{char2.stats.birthday || 'Unknown'}</ValueRight>
            </Row>

            <Row>
              <ValueLeft>{getPositionLabel(char1)}</ValueLeft>
              <RowLabel>Faction Position</RowLabel>
              <ValueRight>{getPositionLabel(char2)}</ValueRight>
            </Row>

            <Row>
              <ValueLeft style={{ color: r1Styles.color }}>{getWeaponLabel(char1)}</ValueLeft>
              <RowLabel>Primary Release</RowLabel>
              <ValueRight style={{ color: r2Styles.color }}>{getWeaponLabel(char2)}</ValueRight>
            </Row>

            <Row>
              <ValueLeft style={{ fontSize: '13px', fontStyle: 'italic' }}>
                {char1.quotes?.[0] ? `"${char1.quotes[0].quote.substring(0, 100)}..."` : 'N/A'}
              </ValueLeft>
              <RowLabel>Key Doctrine</RowLabel>
              <ValueRight style={{ fontSize: '13px', fontStyle: 'italic' }}>
                {char2.quotes?.[0] ? `"${char2.quotes[0].quote.substring(0, 100)}..."` : 'N/A'}
              </ValueRight>
            </Row>
          </CompareGrid>
        </Content>
      </ModalContainer>
    </Overlay>
  );
}

export default CompareModal;
