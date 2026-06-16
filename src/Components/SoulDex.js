import React, { useState, useMemo } from 'react';
import styled from 'styled-components';
import shinigamiData from '../data/shinigami.json';
import arrancarData from '../data/arrancar.json';
import humansData from '../data/humans.json';
import quincyData from '../data/quincy.json';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const ControlsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 40px;
`;

const SearchInputWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 16px 20px 16px 50px;
  background: rgba(18, 18, 24, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 30px;
  color: white;
  font-family: var(--font-sans);
  font-size: 16px;
  transition: var(--transition-smooth);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);

  &:focus {
    outline: none;
    border-color: #ff5500;
    box-shadow: 0 0 20px rgba(255, 85, 0, 0.25);
    background: rgba(26, 26, 32, 0.95);
  }
`;

const SearchIcon = styled.div`
  position: absolute;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  pointer-events: none;
`;

const FilterTabs = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 10px;
`;

const TabButton = styled.button`
  background: ${props => props.$active ? 'linear-gradient(135deg, #ff5500, #ff0055)' : 'rgba(255, 255, 255, 0.03)'};
  border: 1px solid ${props => props.$active ? '#ff5500' : 'rgba(255, 255, 255, 0.08)'};
  color: white;
  padding: 10px 20px;
  border-radius: 25px;
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition-smooth);
  box-shadow: ${props => props.$active ? '0 4px 15px rgba(255, 85, 0, 0.3)' : 'none'};

  &:hover {
    background: ${props => props.$active ? 'linear-gradient(135deg, #ff5500, #ff0055)' : 'rgba(255, 255, 255, 0.08)'};
    border-color: ${props => props.$active ? '#ff5500' : 'rgba(255, 255, 255, 0.2)'};
    transform: translateY(-2px);
  }
`;

const TagFilters = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
`;

const TagButton = styled.button`
  background: ${props => props.$active ? 'rgba(255, 85, 0, 0.15)' : 'none'};
  border: 1px solid ${props => props.$active ? '#ff5500' : 'rgba(255, 255, 255, 0.05)'};
  color: ${props => props.$active ? '#ff5500' : 'var(--text-secondary)'};
  padding: 6px 14px;
  border-radius: 6px;
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: var(--transition-smooth);

  &:hover {
    border-color: #ff5500;
    color: white;
  }
`;

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 25px;
  justify-items: center;
`;

const Card = styled.div`
  background: rgba(18, 18, 22, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  width: 100%;
  overflow: hidden;
  position: relative;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-8px) scale(1.02);
    border-color: ${props => props.$reiatsuColor || '#ff5500'};
    box-shadow: 0 10px 25px ${props => props.$reiatsuColor ? `${props.$reiatsuColor}26` : 'rgba(255, 85, 0, 0.15)'};

    img {
      transform: scale(1.08);
    }

    .reiatsu-line {
      width: 100%;
    }
  }
`;

const AvatarContainer = styled.div`
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  background: #000;
  position: relative;
`;

const Avatar = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: var(--transition-smooth);
`;

const CardContent = styled.div`
  padding: 15px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  position: relative;
`;

const KanjiText = styled.div`
  font-family: var(--font-display);
  font-size: 11px;
  color: ${props => props.$reiatsuColor || 'var(--text-muted)'};
  letter-spacing: 1px;
  margin-bottom: 2px;
  text-transform: uppercase;
`;

const CharacterName = styled.h3`
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 700;
  color: white;
  margin: 0 0 8px 0;
  line-height: 1.2;
`;

const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
`;

const RaceBadge = styled.span`
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: white;
  background: ${props => props.$bg};
  padding: 3px 8px;
  border-radius: 4px;
`;

const PositionLabel = styled.span`
  font-size: 11px;
  color: var(--text-muted);
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const ReiatsuLine = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 3px;
  background: ${props => props.$reiatsuColor || '#ff5500'};
  transition: var(--transition-smooth);
  box-shadow: 0 0 8px ${props => props.$reiatsuColor || '#ff5500'};
`;

const ResultsCount = styled.div`
  text-align: center;
  color: var(--text-muted);
  margin-bottom: 25px;
  font-size: 14px;
`;

// Helper selectors
const isMC = (char) => {
  const id = char.id || '';
  return ['ichigo_kurosaki', 'rukia_kuchiki', 'renji_abarai', 'yasutora_sado', 'orihime_inoue', 'uryū_ishida'].includes(id);
};

const isCaptain = (char) => {
  const position = char.stats?.['Professional Status']?.position || '';
  const occupation = char.stats?.['Professional Status']?.occupation || '';
  const prevPosition = char.stats?.['Professional Status']?.['previous position'] || '';
  const combined = (position + ' ' + occupation + ' ' + prevPosition).toLowerCase();
  return combined.includes('captain') && !combined.includes('lieutenant') && !combined.includes('vice-captain') && !combined.includes('vice captain');
};

const isLieutenant = (char) => {
  const position = char.stats?.['Professional Status']?.position || '';
  const occupation = char.stats?.['Professional Status']?.occupation || '';
  const prevPosition = char.stats?.['Professional Status']?.['previous position'] || '';
  const combined = (position + ' ' + occupation + ' ' + prevPosition).toLowerCase();
  return combined.includes('lieutenant') || combined.includes('vice-captain') || combined.includes('vice captain') || combined.includes(' 3rd seat') || combined.includes(' 4th seat') || combined.includes(' 5th seat') || combined.includes(' 6th seat');
};

const isEspada = (char) => {
  const occupation = char.stats?.['Professional Status']?.occupation || '';
  const prevOccupation = char.stats?.['Professional Status']?.['previous occupation'] || '';
  const combined = (occupation + ' ' + prevOccupation).toLowerCase();
  return combined.includes('espada') || combined.includes('octava') || combined.includes('sexta') || combined.includes('primera') || combined.includes('tres');
};

const isSternritter = (char) => {
  const occupation = char.stats?.['Professional Status']?.occupation || '';
  const team = char.stats?.['Professional Status']?.team || '';
  const combined = (occupation + ' ' + team).toLowerCase();
  return combined.includes('sternritter') || combined.includes('schutzstaffel');
};

const isVillain = (char) => {
  const id = char.id || '';
  if (['sōsuke_aizen', 'gin_ichimaru', 'kaname_tōsen', 'yhwach'].includes(id)) return true;
  if (char.stats?.race === 'Arrancar' && !id.includes('nelliel') && !id.includes('dondochakka') && !id.includes('pesche')) return true;
  if (char.stats?.race === 'Quincy' && !id.includes('ishida')) return true;
  return false;
};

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

const getCharacterPosition = (char) => {
  const status = char.stats?.['Professional Status'] || {};
  return status.position || status.occupation || status.profession || 'Gotei Resident';
};

function SoulDex({ onSelectCharacter }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRace, setActiveRace] = useState('All');
  const [activeTag, setActiveTag] = useState('All');

  // Merge datasets
  const allCharacters = useMemo(() => {
    // Add correct race label to items before merging
    const shinigami = shinigamiData.map(c => ({ ...c, stats: { ...c.stats, race: 'Shinigami' } }));
    const arrancar = arrancarData.map(c => ({ ...c, stats: { ...c.stats, race: 'Arrancar' } }));
    const humans = humansData.map(c => ({ ...c, stats: { ...c.stats, race: 'Human' } }));
    const quincy = quincyData.map(c => ({ ...c, stats: { ...c.stats, race: 'Quincy' } }));

    return [...shinigami, ...arrancar, ...humans, ...quincy];
  }, []);

  // Filter lists
  const filteredCharacters = useMemo(() => {
    return allCharacters.filter(char => {
      // Race filter
      if (activeRace !== 'All' && char.stats?.race !== activeRace) return false;

      // Special tag filter
      if (activeTag === 'MC' && !isMC(char)) return false;
      if (activeTag === 'Captain' && !isCaptain(char)) return false;
      if (activeTag === 'Lieutenant' && !isLieutenant(char)) return false;
      if (activeTag === 'Espada' && !isEspada(char)) return false;
      if (activeTag === 'Sternritter' && !isSternritter(char)) return false;
      if (activeTag === 'Villain' && !isVillain(char)) return false;

      // Search filter
      const nameMatch = (char.name?.english || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                        (char.name?.romaji || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                        (char.stats?.Zanpakutō?.shikai || '').toLowerCase().includes(searchQuery.toLowerCase());

      return nameMatch;
    });
  }, [allCharacters, searchQuery, activeRace, activeTag]);

  return (
    <Container>
      <ControlsWrapper>
        <SearchInputWrapper>
          <SearchIcon>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </SearchIcon>
          <SearchInput 
            type="text" 
            placeholder="Search characters by name, sword, or release..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </SearchInputWrapper>

        <FilterTabs>
          <TabButton $active={activeRace === 'All'} onClick={() => { setActiveRace('All'); setActiveTag('All'); }}>All Races</TabButton>
          <TabButton $active={activeRace === 'Shinigami'} onClick={() => { setActiveRace('Shinigami'); setActiveTag('All'); }}>Shinigami</TabButton>
          <TabButton $active={activeRace === 'Arrancar'} onClick={() => { setActiveRace('Arrancar'); setActiveTag('All'); }}>Arrancar</TabButton>
          <TabButton $active={activeRace === 'Quincy'} onClick={() => { setActiveRace('Quincy'); setActiveTag('All'); }}>Quincy</TabButton>
          <TabButton $active={activeRace === 'Human'} onClick={() => { setActiveRace('Human'); setActiveTag('All'); }}>Humans</TabButton>
        </FilterTabs>

        <TagFilters>
          <TagButton $active={activeTag === 'All'} onClick={() => setActiveTag('All')}>Show All</TagButton>
          <TagButton $active={activeTag === 'MC'} onClick={() => setActiveTag('MC')}>Main Cast</TagButton>
          
          {(activeRace === 'All' || activeRace === 'Shinigami') && (
            <>
              <TagButton $active={activeTag === 'Captain'} onClick={() => setActiveTag('Captain')}>Captains</TagButton>
              <TagButton $active={activeTag === 'Lieutenant'} onClick={() => setActiveTag('Lieutenant')}>Lieutenants</TagButton>
            </>
          )}
          
          {(activeRace === 'All' || activeRace === 'Arrancar') && (
            <TagButton $active={activeTag === 'Espada'} onClick={() => setActiveTag('Espada')}>Espada</TagButton>
          )}

          {(activeRace === 'All' || activeRace === 'Quincy') && (
            <TagButton $active={activeTag === 'Sternritter'} onClick={() => setActiveTag('Sternritter')}>Sternritter</TagButton>
          )}
          
          <TagButton $active={activeTag === 'Villain'} onClick={() => setActiveTag('Villain')}>Villains</TagButton>
        </TagFilters>
      </ControlsWrapper>

      <ResultsCount>
        Showing {filteredCharacters.length} spiritual entities
      </ResultsCount>

      <CardGrid>
        {filteredCharacters.map((char) => {
          const reiatsuColor = getReiatsuColor(char);
          const raceStyles = getRaceStyles(char.stats?.race);
          const avatarUrl = Array.isArray(char.avatar) ? char.avatar[0] : char.avatar;
          
          return (
            <Card 
              key={char.id} 
              $reiatsuColor={reiatsuColor}
              onClick={() => onSelectCharacter(char)}
            >
              <AvatarContainer>
                <Avatar 
                  src={avatarUrl || 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=300'} 
                  alt={char.name?.english} 
                  referrerPolicy="no-referrer"
                  onError={(e) => { 
                    e.target.onerror = null; 
                    e.target.src = 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=300'; 
                  }}
                />
              </AvatarContainer>

              <CardContent>
                <KanjiText $reiatsuColor={reiatsuColor}>
                  {char.name?.kanji || char.name?.romaji}
                </KanjiText>
                <CharacterName>{char.name?.english}</CharacterName>

                <CardFooter>
                  <RaceBadge $bg={raceStyles.bg}>{char.stats?.race}</RaceBadge>
                  <PositionLabel title={getCharacterPosition(char)}>
                    {getCharacterPosition(char)}
                  </PositionLabel>
                </CardFooter>
              </CardContent>

              <ReiatsuLine $reiatsuColor={reiatsuColor} className="reiatsu-line" />
            </Card>
          );
        })}
      </CardGrid>
    </Container>
  );
}

export default SoulDex;
