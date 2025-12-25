import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { Editor } from './components/Editor';

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'editor'>('landing');

  return (
    <div className="size-full">
      {currentView === 'landing' ? (
        <LandingPage onStartEditing={() => setCurrentView('editor')} />
      ) : (
        <Editor onBackToHome={() => setCurrentView('landing')} />
      )}
    </div>
  );
}
