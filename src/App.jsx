import React, { useState } from 'react';
import SettingsScreen from './components/SettingsScreen';
import PracticeScreen from './components/PracticeScreen';
import { majorProgressions, minorProgressions } from './chords';
import './App.css';

function App() {
  const [screen, setScreen] = useState('settings'); // 'settings' or 'practice'
  const [progressions, setProgressions] = useState([]);
  const [currentProgressionIndex, setCurrentProgressionIndex] = useState(0);

  const handleStart = ({ mode, order }) => {
    const selectedProgressions =
      mode === 'major' ? majorProgressions[order] : minorProgressions[order];
    setProgressions(selectedProgressions);
    setCurrentProgressionIndex(0);
    setScreen('practice');
  };

  const handleNext = () => {
    if (currentProgressionIndex < progressions.length - 1) {
      setCurrentProgressionIndex(currentProgressionIndex + 1);
    } else {
      // Last progression, button will change to "Finish"
      setCurrentProgressionIndex(currentProgressionIndex + 1);
    }
  };

  const handleFinish = () => {
    setScreen('settings');
  };

  return (
    <div className="App">
      {screen === 'settings' ? (
        <SettingsScreen onStart={handleStart} />
      ) : (
        <PracticeScreen
          progression={progressions[currentProgressionIndex]}
          current={currentProgressionIndex + 1}
          total={progressions.length}
          onNext={handleNext}
          onFinish={handleFinish}
        />
      )}
    </div>
  );
}

export default App;
