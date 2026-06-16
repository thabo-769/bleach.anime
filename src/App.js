import React, { useState } from 'react';
import Header from './Components/Header';
import Hero from './Components/Hero';
import SoulDex from './Components/SoulDex';
import ZanpakutoDirectory from './Components/ZanpakutoDirectory';
import AizenLegacy from './Components/AizenLegacy';
import StorylineTimeline from './Components/StorylineTimeline';
import CharacterDetailModal from './Components/CharacterDetailModal';

function App() {
  const [activeTab, setActiveTab] = useState('dex');
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  const handleSelectCharacter = (char) => {
    setSelectedCharacter(char);
  };

  return (
    <div>
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {activeTab === 'dex' && (
        <>
          <Hero />
          <SoulDex onSelectCharacter={handleSelectCharacter} />
        </>
      )}

      {activeTab === 'swords' && (
        <ZanpakutoDirectory onSelectCharacter={handleSelectCharacter} />
      )}

      {activeTab === 'aizen' && (
        <AizenLegacy onSelectCharacter={handleSelectCharacter} />
      )}

      {activeTab === 'story' && (
        <StorylineTimeline />
      )}

      {selectedCharacter && (
        <CharacterDetailModal 
          character={selectedCharacter} 
          onClose={() => setSelectedCharacter(null)} 
        />
      )}
    </div>
  );
}

export default App;