import React, { useState } from 'react';
import Header from './components/Header';
import LandingPage from './components/Landingpage';
import BattlePage from './components/BattlePage';
import { examples, mockPool } from './components/MockData';

const API_URL = 'http://localhost:3000/api/battle';

const App = () => {
  const [currentPrompt, setCurrentPrompt] = useState(null);
  const [battleData, setBattleData] = useState(null);
  const [isRerunning, setIsRerunning] = useState(false);

  const handleStartBattle = async (promptText) => {
    if (!promptText || !promptText.trim()) return;
    setCurrentPrompt(promptText);
    setIsRerunning(true);

    const startTime = performance.now();

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptText }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      const elapsed = ((performance.now() - startTime) / 1000).toFixed(1);

      if (!data.solution_1 || !data.solution_2) {
        throw new Error('Incomplete AI response');
      }

      setBattleData({
        left: data.solution_1,
        right: data.solution_2,
        leftScore: data.judge?.solution_1_score ?? 0,
        rightScore: data.judge?.solution_2_score ?? 0,
        leftTime: `${elapsed}s`,
        rightTime: `${elapsed}s`,
        reasonLeft: data.judge?.solution_1_reasoning ?? '',
        reasonRight: data.judge?.solution_2_reasoning ?? '',
      });
    } catch {
      // Fallback to mock data if the backend or a model fails
      setBattleData(mockPool[0]);
    } finally {
      setIsRerunning(false);
    }
  };

  const handleBack = () => {
    setCurrentPrompt(null);
    setBattleData(null);
  };

  return (
    <div className="min-h-screen">
      <Header
        onBrandClick={handleBack}
      />
      <main>
        {!currentPrompt ? (
          <LandingPage
            examples={examples}
            onStartBattle={handleStartBattle}
          />
        ) : (
          <BattlePage
            prompt={currentPrompt}
            mock={battleData}
            isRerunning={isRerunning}
            onBack={handleBack}
            onRerun={handleStartBattle}
          />
        )}
      </main>
    </div>
  );
};

export default App;
