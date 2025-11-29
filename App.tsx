import React, { useState } from 'react';
import { Layout } from './components/ui/Layout';
import { Onboarding } from './pages/Onboarding';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ViewState } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.ONBOARDING);

  const handleOnboardingComplete = () => {
    setCurrentView(ViewState.LOGIN);
  };

  const renderView = () => {
    switch (currentView) {
      case ViewState.ONBOARDING:
        return <Onboarding onComplete={handleOnboardingComplete} />;
      case ViewState.LOGIN:
        return <Login onNavigate={setCurrentView} />;
      case ViewState.REGISTER:
        return <Register onNavigate={setCurrentView} />;
      default:
        return <Login onNavigate={setCurrentView} />;
    }
  };

  return (
    <Layout size={currentView === ViewState.ONBOARDING ? 'xl' : 'md'}>
      {renderView()}
    </Layout>
  );
}

export default App;