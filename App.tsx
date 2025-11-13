
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { PersonaGenerator } from './components/PersonaGenerator';
import { UserFlowGenerator } from './components/UserFlowGenerator';
import { UICopywriter } from './components/UICopywriter';
import { AccessibilityChecker } from './components/AccessibilityChecker';
import { Feature } from './types';
import { FEATURES } from './constants';

const App: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<Feature>(FEATURES[0]);

  const renderActiveFeature = () => {
    switch (activeFeature.id) {
      case 'persona':
        return <PersonaGenerator />;
      case 'user-flow':
        return <UserFlowGenerator />;
      case 'copywriter':
        return <UICopywriter />;
      case 'accessibility':
        return <AccessibilityChecker />;
      default:
        return <PersonaGenerator />;
    }
  };

  return (
    <div className="flex h-screen bg-base-100 text-content-100 font-sans">
      <Sidebar activeFeature={activeFeature} setActiveFeature={setActiveFeature} />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-white tracking-tight">{activeFeature.name}</h1>
            <p className="text-content-200 mt-1">{activeFeature.description}</p>
          </header>
          {renderActiveFeature()}
        </div>
      </main>
    </div>
  );
};

export default App;
