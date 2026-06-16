import React, { useState, useMemo } from 'react';
import styled from 'styled-components';
import shinigamiData from '../data/shinigami.json';

const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const IntroBanner = styled.div`
  background: linear-gradient(135deg, rgba(80, 0, 150, 0.2) 0%, rgba(9, 9, 11, 0.95) 100%);
  border: 1px solid rgba(160, 32, 240, 0.2);
  border-radius: 16px;
  padding: 40px;
  text-align: center;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(160, 32, 240, 0.1);
  margin-bottom: 50px;
  
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 50% 50%, rgba(160, 32, 240, 0.1) 0%, transparent 60%);
    pointer-events: none;
  }
`;

const KanjiHeader = styled.div`
  font-family: var(--font-display);
  font-size: 16px;
  color: #a020f0;
  letter-spacing: 4px;
  margin-bottom: 8px;
`;

const Title = styled.h2`
  font-family: var(--font-display);
  font-size: 42px;
  font-weight: 900;
  color: white;
  margin-bottom: 15px;
  letter-spacing: 2px;
  text-shadow: 0 0 20px rgba(160, 32, 240, 0.4);
`;

const Subtitle = styled.p`
  color: var(--text-secondary);
  font-size: 16px;
  max-width: 700px;
  margin: 0 auto 30px auto;
  line-height: 1.6;
`;

const HypnosisButton = styled.button`
  background: linear-gradient(135deg, #a020f0 0%, #6600cc 100%);
  border: 1px solid rgba(160, 32, 240, 0.5);
  color: white;
  padding: 16px 36px;
  border-radius: 30px;
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
  transition: var(--transition-smooth);
  box-shadow: 0 0 20px rgba(160, 32, 240, 0.3);
  position: relative;
  z-index: 2;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 0 30px rgba(160, 32, 240, 0.6);
  }

  &:active {
    transform: scale(0.98);
  }
`;

const HypnosisMessage = styled.div`
  margin-top: 25px;
  font-family: var(--font-display);
  font-size: 18px;
  color: #fff;
  letter-spacing: 1px;
  animation: glitch-text 0.3s infinite;
  
  span {
    color: #a020f0;
    font-weight: bold;
  }

  @keyframes glitch-text {
    0% { transform: translate(0) }
    20% { transform: translate(-2px, 2px) }
    40% { transform: translate(-2px, -2px) }
    60% { transform: translate(2px, 2px) }
    80% { transform: translate(2px, -2px) }
    100% { transform: translate(0) }
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  margin-bottom: 50px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.div`
  background: rgba(18, 18, 22, 0.6);
  border: 1px solid rgba(160, 32, 240, 0.15);
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
`;

const PanelTitle = styled.h3`
  font-family: var(--font-display);
  font-size: 22px;
  color: white;
  margin-bottom: 20px;
  border-bottom: 1px solid rgba(160, 32, 240, 0.2);
  padding-bottom: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  span {
    font-size: 12px;
    color: #a020f0;
    text-transform: uppercase;
    font-family: var(--font-sans);
  }
`;

const QuotesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const QuoteBubble = styled.div`
  background: rgba(255, 255, 255, 0.02);
  border-left: 3px solid #a020f0;
  padding: 15px;
  border-radius: 0 8px 8px 0;
  font-style: italic;
  font-size: 14px;
  line-height: 1.5;
  color: var(--text-primary);
  
  span {
    display: block;
    font-style: normal;
    font-size: 11px;
    color: var(--text-muted);
    margin-top: 6px;
    text-align: right;
  }
`;

const FusionSection = styled.div`
  margin-bottom: 50px;
  
  h3 {
    font-family: var(--font-display);
    font-size: 24px;
    color: white;
    margin-bottom: 25px;
    text-align: center;
  }
`;

const FusionTimeline = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const FusionCard = styled.div`
  background: rgba(18, 18, 22, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 10px;
  overflow: hidden;
  transition: var(--transition-smooth);

  &:hover {
    border-color: #a020f0;
    transform: translateY(-5px);
  }
`;

const FusionImgWrapper = styled.div`
  width: 100%;
  aspect-ratio: 1;
  background: black;
  overflow: hidden;
`;

const FusionImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: var(--transition-smooth);

  &:hover {
    transform: scale(1.06);
  }
`;

const FusionInfo = styled.div`
  padding: 12px;
  text-align: center;
  
  h4 {
    font-size: 14px;
    color: white;
    margin-bottom: 4px;
  }

  p {
    font-size: 11px;
    color: var(--text-secondary);
  }
`;

function AizenLegacy({ onSelectCharacter }) {
  const [hypnotized, setHypnotized] = useState(false);

  // Retrieve Aizen character details from shinigami.json
  const aizen = useMemo(() => {
    return shinigamiData.find(c => c.id === 'sōsuke_aizen');
  }, []);

  const triggerHypnosis = () => {
    setHypnotized(true);
    document.body.classList.add('hypnotized');
    
    setTimeout(() => {
      setHypnotized(false);
      document.body.classList.remove('hypnotized');
    }, 2500);
  };

  // Select fusions from media list
  const fusions = useMemo(() => {
    if (!aizen || !aizen.media) return [];
    
    // Custom mapping of Aizen's fusions based on his media objects
    const map = [
      {
        name: "Shinigami Captain",
        desc: "Captain of the 5th Division",
        src: "https://static.wikia.nocookie.net/bleach/images/c/c4/Ep46CaptainAizen.png/revision/latest?cb=20200415062732&path-prefix=en"
      },
      {
        name: "Chrysalis State",
        desc: "First Hōgyoku Fusion stage",
        src: "https://static.wikia.nocookie.net/bleach/images/5/5f/Ep300AizenSecondFusion.png/revision/latest?cb=20220916173647&path-prefix=en"
      },
      {
        name: "Final Fusion Form",
        desc: "God-like Hollow/Reaper form",
        src: "https://static.wikia.nocookie.net/bleach/images/4/49/Ep309AizenFinalFusion.png/revision/latest?cb=20221008232506&path-prefix=en"
      },
      {
        name: "Muken Imprisonment",
        desc: "Bound in the lowest prison levels",
        src: "https://static.wikia.nocookie.net/bleach/images/6/68/682Aizen_profile.png/revision/latest?cb=20190617062621&path-prefix=en"
      }
    ];

    return map;
  }, [aizen]);

  return (
    <Container>
      <IntroBanner>
        <KanjiHeader>藍染 惣右介</KanjiHeader>
        <Title>The Mastermind's Legacy</Title>
        <Subtitle>
          "No one stands on the top of the world from the beginning. Not you, not me, not even God. But the unbearable vacancy of the throne in the sky is over. From now on... I will stand in the heavens."
        </Subtitle>
        
        <HypnosisButton onClick={triggerHypnosis}>
          {hypnotized ? "Shattering Reality..." : "Release Kyōka Suigetsu"}
        </HypnosisButton>

        {hypnotized && (
          <HypnosisMessage>
            "Since when did you think... you weren't under <span>complete hypnosis</span>?"
          </HypnosisMessage>
        )}
      </IntroBanner>

      <Grid>
        <Panel>
          <PanelTitle>
            The Kyōka Suigetsu <span>Zanpakutō</span>
          </PanelTitle>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6', marginBottom: '20px' }}>
            Kyōka Suigetsu is a standard katana whose release command is <strong>"Shatter" (砕けろ, Kudakero)</strong>. Its special ability is <strong>Kanzen Saimin (完全催眠, Complete Hypnosis)</strong>. 
            It controls the five senses to the point where it can make the target misinterpret another person's form, shape, mass, feel, and smell to be an enemy, an object, or nothingness.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', background: '#000', padding: '10px', borderRadius: '8px', border: '1px solid rgba(160, 32, 240, 0.2)' }}>
            <img 
              src="https://static.wikia.nocookie.net/bleach/images/a/a9/KanzenSaimin.gif/revision/latest?cb=20180429230210&path-prefix=en" 
              alt="Complete Hypnosis Release" 
              referrerPolicy="no-referrer"
              style={{ width: '100%', maxWidth: '350px', height: 'auto', borderRadius: '4px' }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=350';
              }}
            />
          </div>
        </Panel>

        <Panel>
          <PanelTitle>
            Philosophical Projections <span>Mastermind Quotes</span>
          </PanelTitle>
          <QuotesList>
            {aizen?.quotes?.slice(0, 4).map((q, idx) => (
              <QuoteBubble key={idx}>
                "{q.quote}"
                <span>- {q.to ? `to ${q.to}` : 'Reflection'}{q.reference ? `, ${q.reference.split(';')[0]}` : ''}</span>
              </QuoteBubble>
            )) || (
              <>
                <QuoteBubble>"Admiration is the state furthest from understanding." <span>- to Tōshirō Hitsugaya</span></QuoteBubble>
                <QuoteBubble>"Reason exists for those who cannot live without clinging to it." <span>- to Ichigo Kurosaki</span></QuoteBubble>
                <QuoteBubble>"Fear is necessary for evolution. The fear that one could destroy oneself at any moment." <span>- to Kisuke Urahara</span></QuoteBubble>
              </>
            )}
          </QuotesList>
        </Panel>
      </Grid>

      <FusionSection>
        <h3>Evolution of Transcendent Reiatsu</h3>
        <FusionTimeline>
          {fusions.map((f, idx) => (
            <FusionCard key={idx}>
              <FusionImgWrapper>
                <FusionImg 
                  src={f.src} 
                  alt={f.name} 
                  referrerPolicy="no-referrer"
                  onError={(e) => { 
                    e.target.onerror = null; 
                    e.target.src = 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=200'; 
                  }} 
                />
              </FusionImgWrapper>
              <FusionInfo>
                <h4>{f.name}</h4>
                <p>{f.desc}</p>
              </FusionInfo>
            </FusionCard>
          ))}
        </FusionTimeline>
      </FusionSection>
      
      {aizen && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
          <button 
            style={{
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(160, 32, 240, 0.3)',
              padding: '12px 24px',
              borderRadius: '8px',
              color: '#a020f0',
              fontFamily: 'var(--font-sans)',
              fontWeight: '700',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)'
            }}
            onClick={() => onSelectCharacter(aizen)}
          >
            Access Full Mastermind Record
          </button>
        </div>
      )}
    </Container>
  );
}

export default AizenLegacy;
