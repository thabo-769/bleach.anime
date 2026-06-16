import React, { useState, useMemo } from 'react';
import styled from 'styled-components';
import shinigamiData from '../data/shinigami.json';
import arrancarData from '../data/arrancar.json';
import quincyData from '../data/quincy.json';

const findWeaponImage = (owner, weaponName, type) => {
  if (!owner || !owner.media || owner.media.length === 0) return null;
  const nameLower = (weaponName || '').toLowerCase();
  const typeLower = (type || '').toLowerCase();

  // Try to find matching alt text
  // 1. Check if alt text contains weaponName
  let match = owner.media.find(m => {
    const alt = (m.alt || '').toLowerCase();
    return alt.includes(nameLower) || nameLower.includes(alt);
  });
  if (match) return match.source;

  // 2. Check if alt text contains the type
  match = owner.media.find(m => {
    const alt = (m.alt || '').toLowerCase();
    return alt.includes(typeLower);
  });
  if (match) return match.source;

  // 3. Fallback to owner avatar
  const avatar = Array.isArray(owner.avatar) ? owner.avatar[0] : owner.avatar;
  return avatar || null;
};

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const IntroSection = styled.div`
  text-align: center;
  margin-bottom: 40px;
  
  h2 {
    font-family: var(--font-display);
    font-size: 32px;
    letter-spacing: 2px;
    color: white;
    margin-bottom: 10px;
  }

  p {
    color: var(--text-secondary);
    max-width: 600px;
    margin: 0 auto;
    font-size: 15px;
  }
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

  &:focus {
    outline: none;
    border-color: #ff5500;
    box-shadow: 0 0 20px rgba(255, 85, 0, 0.25);
  }
`;

const SearchIcon = styled.div`
  position: absolute;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
`;

const FilterTabs = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
`;

const TabButton = styled.button`
  background: ${props => props.$active ? 'rgba(255, 85, 0, 0.15)' : 'rgba(255, 255, 255, 0.02)'};
  border: 1px solid ${props => props.$active ? '#ff5500' : 'rgba(255, 255, 255, 0.06)'};
  color: ${props => props.$active ? '#ff5500' : 'var(--text-secondary)'};
  padding: 8px 18px;
  border-radius: 20px;
  font-family: var(--font-sans);
  font-size: 13px;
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

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
`;

const WeaponCard = styled.div`
  background: rgba(18, 18, 22, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 24px;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: var(--transition-smooth);
  display: flex;
  flex-direction: column;
  gap: 15px;

  &:hover {
    transform: translateY(-5px);
    border-color: ${props => props.$themeColor};
    box-shadow: 0 8px 25px ${props => props.$themeColor}1f;

    .release-btn {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

const WeaponType = styled.span`
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: white;
  background: ${props => props.$bg};
  padding: 3px 8px;
  border-radius: 4px;
`;

const WeaponName = styled.h3`
  font-family: var(--font-display);
  font-size: 20px;
  color: white;
  margin: 8px 0 2px 0;
`;

const Translation = styled.div`
  font-size: 12px;
  color: var(--text-muted);
  font-style: italic;
`;

const ReleaseContainer = styled.div`
  background: rgba(255, 255, 255, 0.02);
  border-left: 2px solid ${props => props.$themeColor};
  padding: 10px 12px;
  border-radius: 0 6px 6px 0;
`;

const ReleaseLabel = styled.div`
  font-size: 10px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 2px;
`;

const ReleaseText = styled.div`
  font-size: 13px;
  color: var(--text-primary);
  font-weight: 500;
`;

const WeaponImageContainer = styled.div`
  width: 100%;
  height: 140px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.05);
  background: black;
  position: relative;
  margin-top: 5px;
`;

const WeaponImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: var(--transition-smooth);

  &:hover {
    transform: scale(1.05);
  }
`;

const OwnerContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: auto;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  padding-top: 12px;
`;

const OwnerAvatar = styled.img`
  width: 30px;
  height: 30px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const OwnerName = styled.div`
  font-size: 12px;
  color: var(--text-secondary);
  
  span {
    display: block;
    font-size: 10px;
    color: var(--text-muted);
  }
`;

const ReleaseAnimationOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: ${props => props.$themeColor};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: black;
  font-weight: 800;
  text-transform: uppercase;
  z-index: 5;
  animation: flashOut 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;

  .command {
    font-family: var(--font-display);
    font-size: 18px;
    letter-spacing: 1px;
    margin-bottom: 4px;
    text-align: center;
  }

  .name {
    font-family: var(--font-display);
    font-size: 24px;
    letter-spacing: 2px;
    text-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
  }

  @keyframes flashOut {
    0% { opacity: 0; transform: scale(1.1); }
    10% { opacity: 0.95; transform: scale(1); }
    85% { opacity: 0.95; }
    100% { opacity: 0; pointer-events: none; transform: scale(0.95); }
  }
`;

const getWeaponColor = (type) => {
  if (type === 'Shikai') return '#ff5500';
  if (type === 'Bankai') return '#ff0055';
  if (type === 'Resurrección') return '#ff00aa';
  if (type === 'Spirit Weapon') return '#0088ff';
  if (type === 'Vollständig') return '#00ccff';
  return '#e0e0e0';
};

const getWeaponBg = (type) => {
  const color = getWeaponColor(type);
  return `${color}22`;
};

// Release commands hardcoded as fallbacks or enrichments
const releaseCommands = {
  Zabimaru: "Roar",
  Senbonzakura: "Scatter",
  "Kyōka Suigetsu": "Shatter",
  Hōzukimaru: "Grow",
  Zangetsu: "Awaken",
  Hyōrinmaru: "Sit Upon the Frozen Heavens",
  "Nozarashi": "Drink",
  "Katen Kyōkotsu": "Flower Wind Rage and Flower God Roar, Heavenly Wind Rage and Heavenly Demon Sneer",
  "Sode no Shirayuki": "Dance",
  "Suzumebachi": "Sting all Enemies to Death",
  "Shinso": "Shoot 'em Dead",
  "Ashisogi Jizō": "Rip",
  "Wabisuke": "Raise Your Head",
  "Ryūjin Jakka": "Reduce All Creation to Ash",
  "Benihime": "Awaken",
  "Tensa Zangetsu": "Bankai Release",
  "Escolopendra": "Sting",
  "Santa Teresa": "Pray",
  "Glotonería": "Devour",
  "Giralda": "Storm",
  "Fornicarás": "Sip",
  "Murciélago": "Enclose",
  "Pantera": "Grind",
  "Tiburón": "Destroy",
  "Los Lobos": "Kick About",
  "Arrogante": "Rot",
  "Trepadora": "Cleanse"
};

function ZanpakutoDirectory({ onSelectCharacter }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeType, setActiveType] = useState('All');
  const [releasingWeapon, setReleasingWeapon] = useState(null);

  // Extract weapons list from character data
  const weapons = useMemo(() => {
    const list = [];
    
    // 1. Shinigami Shikai / Bankai
    shinigamiData.forEach(char => {
      if (char.stats?.Zanpakutō) {
        if (char.stats.Zanpakutō.shikai && char.stats.Zanpakutō.shikai !== 'Unknown') {
          list.push({
            id: `${char.id}_shikai`,
            name: char.stats.Zanpakutō.shikai,
            type: 'Shikai',
            translation: releaseCommands[char.stats.Zanpakutō.shikai] || 'Release Form',
            releaseCommand: `${releaseCommands[char.stats.Zanpakutō.shikai] || 'Awaken'}, ${char.stats.Zanpakutō.shikai}!`,
            owner: char,
            ownerRace: 'Shinigami',
            image: findWeaponImage(char, char.stats.Zanpakutō.shikai, 'Shikai')
          });
        }
        if (char.stats.Zanpakutō.bankai && char.stats.Zanpakutō.bankai !== 'Not Yet Achieved' && char.stats.Zanpakutō.bankai !== 'Unknown') {
          list.push({
            id: `${char.id}_bankai`,
            name: char.stats.Zanpakutō.bankai,
            type: 'Bankai',
            translation: 'Ultimate Bankai Form',
            releaseCommand: `Bankai... ${char.stats.Zanpakutō.bankai}!`,
            owner: char,
            ownerRace: 'Shinigami',
            image: findWeaponImage(char, char.stats.Zanpakutō.bankai, 'Bankai')
          });
        }
      }
    });

    // 2. Arrancar Resurrección
    arrancarData.forEach(char => {
      if (char.stats?.Zanpakutō?.resurrección) {
        list.push({
          id: `${char.id}_resurreccion`,
          name: char.stats.Zanpakutō.resurrección,
          type: 'Resurrección',
          translation: 'Hollow Release Form',
          releaseCommand: `${releaseCommands[char.stats.Zanpakutō.resurrección] || 'Release'}, ${char.stats.Zanpakutō.resurrección}!`,
          owner: char,
          ownerRace: 'Arrancar',
          image: findWeaponImage(char, char.stats.Zanpakutō.resurrección, 'resurrección')
        });
      }
    });

    // 3. Quincy Spirit Weapon / Vollständig
    quincyData.forEach(char => {
      if (char.stats?.['Primary Skills']) {
        const skills = char.stats['Primary Skills'];
        if (skills.spirit_weapon || skills['spirit weapon']) {
          const wName = skills.spirit_weapon || skills['spirit weapon'];
          list.push({
            id: `${char.id}_weapon`,
            name: wName,
            type: 'Spirit Weapon',
            translation: 'Quincy Reishi Armament',
            releaseCommand: `Form, ${wName}!`,
            owner: char,
            ownerRace: 'Quincy',
            image: findWeaponImage(char, wName, 'spirit weapon')
          });
        }
        if (skills.vollständig || skills['vollständig']) {
          const vName = skills.vollständig || skills['vollständig'];
          list.push({
            id: `${char.id}_vollstandig`,
            name: vName,
            type: 'Vollständig',
            translation: 'Quincy Holy Form',
            releaseCommand: `Quincy: Vollständig... ${vName}!`,
            owner: char,
            ownerRace: 'Quincy',
            image: findWeaponImage(char, vName, 'vollständig')
          });
        }
      }
    });

    return list;
  }, []);

  const filteredWeapons = useMemo(() => {
    return weapons.filter(w => {
      if (activeType !== 'All' && w.type !== activeType) return false;
      
      const match = w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    w.owner.name.english.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    w.type.toLowerCase().includes(searchQuery.toLowerCase());
      return match;
    });
  }, [weapons, searchQuery, activeType]);

  const handleCardClick = (w) => {
    // Trigger release flash
    setReleasingWeapon({
      id: w.id,
      command: w.releaseCommand.split(',')[0],
      name: w.name,
      color: getWeaponColor(w.type)
    });
    
    // Open owner details modal after animation starts
    setTimeout(() => {
      onSelectCharacter(w.owner);
    }, 1200);
  };

  return (
    <Container>
      <IntroSection>
        <h2>The Weapon Repository</h2>
        <p>Explore the diverse weapons, release commands, and ultimate powers of Soul Reapers, Arrancars, and Quincies. Click any card to unlock the wielder's profile and see their release command.</p>
      </IntroSection>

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
            placeholder="Search weapons by name or wielder..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </SearchInputWrapper>

        <FilterTabs>
          <TabButton $active={activeType === 'All'} onClick={() => setActiveType('All')}>All Powers</TabButton>
          <TabButton $active={activeType === 'Shikai'} onClick={() => setActiveType('Shikai')}>Shikai</TabButton>
          <TabButton $active={activeType === 'Bankai'} onClick={() => setActiveType('Bankai')}>Bankai</TabButton>
          <TabButton $active={activeType === 'Resurrección'} onClick={() => setActiveType('Resurrección')}>Resurrección</TabButton>
          <TabButton $active={activeType === 'Spirit Weapon'} onClick={() => setActiveType('Spirit Weapon')}>Spirit Weapon</TabButton>
          <TabButton $active={activeType === 'Vollständig'} onClick={() => setActiveType('Vollständig')}>Vollständig</TabButton>
        </FilterTabs>
      </ControlsWrapper>

      <Grid>
        {filteredWeapons.map((w) => {
          const themeColor = getWeaponColor(w.type);
          const typeBg = getWeaponBg(w.type);
          const avatarUrl = Array.isArray(w.owner.avatar) ? w.owner.avatar[0] : w.owner.avatar;
          
          return (
            <WeaponCard 
              key={w.id} 
              $themeColor={themeColor}
              onClick={() => handleCardClick(w)}
            >
              {releasingWeapon && releasingWeapon.id === w.id && (
                <ReleaseAnimationOverlay $themeColor={releasingWeapon.color}>
                  <div className="command">"{releasingWeapon.command}..."</div>
                  <div className="name">{releasingWeapon.name}</div>
                </ReleaseAnimationOverlay>
              )}

              <CardHeader>
                <WeaponType $bg={typeBg}>{w.type}</WeaponType>
              </CardHeader>

              {w.image && (
                <WeaponImageContainer>
                  <WeaponImage 
                    src={w.image} 
                    alt={w.name} 
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.style.display = 'none';
                    }}
                  />
                </WeaponImageContainer>
              )}

              <div>
                <WeaponName>{w.name}</WeaponName>
                <Translation>{w.translation}</Translation>
              </div>

              <ReleaseContainer $themeColor={themeColor}>
                <ReleaseLabel>Release Command / Activation</ReleaseLabel>
                <ReleaseText>"{w.releaseCommand}"</ReleaseText>
              </ReleaseContainer>

              <OwnerContainer>
                <OwnerAvatar 
                  src={avatarUrl} 
                  alt={w.owner.name.english} 
                  referrerPolicy="no-referrer"
                  onError={(e) => { 
                    e.target.onerror = null; 
                    e.target.src = 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=30'; 
                  }} 
                />
                <OwnerName>
                  {w.owner.name.english}
                  <span>{w.ownerRace}</span>
                </OwnerName>
              </OwnerContainer>
            </WeaponCard>
          );
        })}
      </Grid>
    </Container>
  );
}

export default ZanpakutoDirectory;
