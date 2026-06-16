import React, { useState } from 'react';
import styled from 'styled-components';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(5, 5, 8, 0.9);
  backdrop-filter: blur(8px);
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  overflow-y: auto;
`;

const ModalContainer = styled.div`
  background: rgba(18, 18, 24, 0.85);
  border: 1px solid ${props => props.$reiatsuColor || 'rgba(255, 255, 255, 0.1)'};
  box-shadow: 0 0 40px ${props => props.$reiatsuColor ? `${props.$reiatsuColor}33` : 'rgba(0, 0, 0, 0.5)'};
  border-radius: 16px;
  width: 100%;
  max-width: 950px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: modalEnter 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;

  @keyframes modalEnter {
    from { transform: scale(0.95); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
  }

  @media (max-width: 768px) {
    max-height: 95vh;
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

const ScrollableContent = styled.div`
  padding: 30px;
  overflow-y: auto;
  display: grid;
  grid-template-columns: 350px 1fr;
  gap: 30px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 20px;
  }
`;

const LeftCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const AvatarContainer = styled.div`
  width: 100%;
  aspect-ratio: 1;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid ${props => props.$reiatsuColor || 'rgba(255, 255, 255, 0.1)'};
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  background: #000;
`;

const AvatarImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const RightCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const KanjiName = styled.span`
  font-family: var(--font-display);
  font-size: 16px;
  color: #ff5500;
  letter-spacing: 2px;
  text-transform: uppercase;
`;

const Name = styled.h2`
  font-family: var(--font-display);
  font-size: 36px;
  font-weight: 900;
  color: white;
  margin: 2px 0 10px 0;
  letter-spacing: 1px;
`;

const RaceTag = styled.span`
  align-self: flex-start;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  background: ${props => props.$bg};
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const Description = styled.p`
  color: var(--text-secondary);
  line-height: 1.6;
  font-size: 15px;
`;

const TabNav = styled.div`
  display: flex;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  gap: 15px;
  margin-top: 10px;
`;

const TabButton = styled.button`
  background: none;
  border: none;
  color: ${props => props.$active ? '#ff5500' : 'var(--text-secondary)'};
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 600;
  padding: 10px 5px;
  cursor: pointer;
  transition: var(--transition-smooth);
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    right: 0;
    height: 2px;
    background: #ff5500;
    transform: scaleX(${props => props.$active ? 1 : 0});
    transition: var(--transition-smooth);
  }
`;

const TabContent = styled.div`
  padding: 15px 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
`;

const StatItem = styled.div`
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.04);
  padding: 12px;
  border-radius: 8px;
`;

const StatLabel = styled.div`
  font-size: 12px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 4px;
`;

const StatValue = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
`;

const QuoteCard = styled.div`
  background: linear-gradient(135deg, rgba(255, 85, 0, 0.08), rgba(255, 0, 85, 0.03));
  border-left: 3px solid #ff5500;
  padding: 15px;
  border-radius: 0 12px 12px 0;
  font-style: italic;
  color: #fff;
  font-size: 14px;
  line-height: 1.5;
  margin-top: 15px;
  position: relative;

  span {
    display: block;
    font-size: 11px;
    color: var(--text-muted);
    margin-top: 8px;
    text-align: right;
    font-style: normal;
  }
`;

const MediaSection = styled.div`
  padding: 0 30px 30px 30px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);

  h3 {
    font-family: var(--font-display);
    font-size: 16px;
    letter-spacing: 1.5px;
    margin: 20px 0 15px 0;
    color: var(--text-secondary);
  }

  @media (max-width: 768px) {
    padding: 0 20px 20px 20px;
  }
`;

const MediaScroll = styled.div`
  display: flex;
  gap: 15px;
  overflow-x: auto;
  padding-bottom: 10px;

  &::-webkit-scrollbar {
    height: 6px;
  }
`;

const MediaCard = styled.div`
  flex: 0 0 180px;
  height: 110px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #000;
  position: relative;
  cursor: pointer;
  transition: var(--transition-smooth);

  &:hover {
    border-color: #ff5500;
    transform: scale(1.03);
  }
`;

const MediaImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const getRaceStyles = (race) => {
  const normalized = (race || '').toLowerCase();
  if (normalized.includes('shinigami') || normalized === 'soul') return { color: '#e0e0e0', bg: 'rgba(255, 255, 255, 0.1)' };
  if (normalized.includes('arrancar')) return { color: '#ff0055', bg: 'rgba(255, 0, 85, 0.15)' };
  if (normalized.includes('quincy')) return { color: '#0088ff', bg: 'rgba(0, 136, 255, 0.15)' };
  if (normalized.includes('human')) return { color: '#00ffaa', bg: 'rgba(0, 255, 170, 0.15)' };
  return { color: '#ff5500', bg: 'rgba(255, 85, 0, 0.15)' };
};

const getReiatsuColor = (char) => {
  const id = char.id || '';
  if (id === 'sōsuke_aizen') return '#a020f0';
  if (id.includes('ichigo')) return '#ff5500';
  const race = char.stats?.race || '';
  return getRaceStyles(race).color;
};

function CharacterDetailModal({ character, onClose }) {
  const [activeTab, setActiveTab] = useState('profile');
  const [currentAvatarIdx, setCurrentAvatarIdx] = useState(0);

  if (!character) return null;

  const raceStyles = getRaceStyles(character.stats?.race);
  const reiatsuColor = getReiatsuColor(character);
  const avatarList = Array.isArray(character.avatar) ? character.avatar : [character.avatar];
  const activeAvatar = avatarList[currentAvatarIdx] || 'https://via.placeholder.com/300?text=No+Avatar';

  const formatList = (val) => {
    if (!val) return 'N/A';
    if (Array.isArray(val)) return val.join(', ');
    return String(val);
  };

  return (
    <Overlay onClick={onClose}>
      <ModalContainer $reiatsuColor={reiatsuColor} onClick={e => e.stopPropagation()}>
        <CloseButton onClick={onClose}>&times;</CloseButton>
        
        <ScrollableContent>
          <LeftCol>
            <AvatarContainer $reiatsuColor={reiatsuColor}>
              <AvatarImg 
                src={activeAvatar} 
                alt={character.name?.english} 
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=300';
                }}
              />
            </AvatarContainer>
            
            {avatarList.length > 1 && (
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                {avatarList.map((av, idx) => (
                  <button 
                    key={idx}
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      border: 'none',
                      background: idx === currentAvatarIdx ? reiatsuColor : 'rgba(255, 255, 255, 0.2)',
                      cursor: 'pointer'
                    }}
                    onClick={() => setCurrentAvatarIdx(idx)}
                  />
                ))}
              </div>
            )}

            {character.quotes && character.quotes.length > 0 && (
              <QuoteCard>
                "{character.quotes[0].quote}"
                <span>
                  - {character.quotes[0].to ? `to ${character.quotes[0].to}` : 'Reflection'} 
                  {character.quotes[0].reference ? `, ${character.quotes[0].reference}` : ''}
                </span>
              </QuoteCard>
            )}
          </LeftCol>

          <RightCol>
            <div>
              <KanjiName>{character.name?.kanji || character.name?.romaji}</KanjiName>
              <Name>{character.name?.english}</Name>
              <RaceTag $bg={raceStyles.bg}>{character.stats?.race || 'Unknown Race'}</RaceTag>
            </div>

            <Description>{character.description || "No description available."}</Description>

            <TabNav>
              <TabButton $active={activeTab === 'profile'} onClick={() => setActiveTab('profile')}>Profile</TabButton>
              <TabButton $active={activeTab === 'profession'} onClick={() => setActiveTab('profession')}>Affiliation</TabButton>
              <TabButton $active={activeTab === 'powers'} onClick={() => setActiveTab('powers')}>Powers</TabButton>
            </TabNav>

            <TabContent>
              {activeTab === 'profile' && (
                <StatsGrid>
                  <StatItem>
                    <StatLabel>Birthday</StatLabel>
                    <StatValue>{character.stats?.birthday || 'Unknown'}</StatValue>
                  </StatItem>
                  <StatItem>
                    <StatLabel>Gender</StatLabel>
                    <StatValue>{character.stats?.gender || 'Unknown'}</StatValue>
                  </StatItem>
                  <StatItem>
                    <StatLabel>Height</StatLabel>
                    <StatValue>{character.stats?.height || 'Unknown'}</StatValue>
                  </StatItem>
                  <StatItem>
                    <StatLabel>Weight</StatLabel>
                    <StatValue>{character.stats?.weight || 'Unknown'}</StatValue>
                  </StatItem>
                </StatsGrid>
              )}

              {activeTab === 'profession' && (
                <StatsGrid>
                  <StatItem>
                    <StatLabel>Affiliation</StatLabel>
                    <StatValue>{formatList(character.stats?.['Professional Status']?.affiliation || character.stats?.['Professional Status']?.['previous affiliation'] || character.stats?.['Professional Status']?.['affiliation'])}</StatValue>
                  </StatItem>
                  <StatItem>
                    <StatLabel>Occupation</StatLabel>
                    <StatValue>{formatList(character.stats?.['Professional Status']?.profession || character.stats?.['Professional Status']?.occupation || character.stats?.['Professional Status']?.['previous occupation'])}</StatValue>
                  </StatItem>
                  <StatItem>
                    <StatLabel>Base of Operations</StatLabel>
                    <StatValue>{formatList(character.stats?.['Professional Status']?.['base of operations'] || character.stats?.['Professional Status']?.['base_of_operations'])}</StatValue>
                  </StatItem>
                  <StatItem>
                    <StatLabel>First Appearance</StatLabel>
                    <StatValue>Anime: {character.stats?.['First Appearance']?.anime || 'Unknown'}, Manga: {character.stats?.['First Appearance']?.manga || 'Unknown'}</StatValue>
                  </StatItem>
                </StatsGrid>
              )}

              {activeTab === 'powers' && (
                <StatsGrid>
                  {character.stats?.Zanpakutō && (
                    <>
                      {character.stats.Zanpakutō.shikai && (
                        <StatItem>
                          <StatLabel>Zanpakutō Shikai</StatLabel>
                          <StatValue style={{color: '#ff5500'}}>{character.stats.Zanpakutō.shikai}</StatValue>
                        </StatItem>
                      )}
                      {character.stats.Zanpakutō.bankai && (
                        <StatItem>
                          <StatLabel>Zanpakutō Bankai</StatLabel>
                          <StatValue style={{color: '#ff0055', fontWeight: 'bold'}}>{character.stats.Zanpakutō.bankai}</StatValue>
                        </StatItem>
                      )}
                      {character.stats.Zanpakutō.resurrección && (
                        <StatItem>
                          <StatLabel>Resurrección</StatLabel>
                          <StatValue style={{color: '#ff0055'}}>{character.stats.Zanpakutō.resurrección}</StatValue>
                        </StatItem>
                      )}
                    </>
                  )}
                  {character.stats?.['Primary Skills'] && (
                    <>
                      {(character.stats['Primary Skills'].spirit_weapon || character.stats['Primary Skills']['spirit weapon']) && (
                        <StatItem>
                          <StatLabel>Spirit Weapon</StatLabel>
                          <StatValue style={{color: '#0088ff'}}>{character.stats['Primary Skills'].spirit_weapon || character.stats['Primary Skills']['spirit weapon']}</StatValue>
                        </StatItem>
                      )}
                      {(character.stats['Primary Skills'].vollständig || character.stats['Primary Skills']['vollständig']) && (
                        <StatItem>
                          <StatLabel>Quincy: vollständig</StatLabel>
                          <StatValue style={{color: '#00ccff', fontWeight: 'bold'}}>{character.stats['Primary Skills'].vollständig || character.stats['Primary Skills']['vollständig']}</StatValue>
                        </StatItem>
                      )}
                    </>
                  )}
                  {(!character.stats?.Zanpakutō && !character.stats?.['Primary Skills']) && (
                    <StatItem style={{gridColumn: 'span 2'}}>
                      <StatLabel>Special Powers</StatLabel>
                      <StatValue>Fullbring, Reiatsu perception, or specialized combat techniques.</StatValue>
                    </StatItem>
                  )}
                </StatsGrid>
              )}
            </TabContent>
          </RightCol>
        </ScrollableContent>

        {character.media && character.media.length > 0 && (
          <MediaSection>
            <h3>Visual Archives</h3>
            <MediaScroll>
              {character.media.map((med, idx) => (
                <MediaCard key={idx} onClick={() => {
                  // If we click an archive, set it as the avatar temporarily
                  // Let's create an action for this
                }}>
                  <MediaImg 
                    src={med.source} 
                    alt={med.alt || "Visual Archive"} 
                    referrerPolicy="no-referrer"
                    onError={(e) => { 
                      e.target.onerror = null;
                      e.target.src = activeAvatar; 
                    }} 
                  />
                </MediaCard>
              ))}
            </MediaScroll>
          </MediaSection>
        )}
      </ModalContainer>
    </Overlay>
  );
}

export default CharacterDetailModal;
