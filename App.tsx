import React, { useState, useEffect } from 'react';
import { ThemeProvider, useTheme } from './hooks/useTheme';
import AppLandingPage from './components/AppLandingPage';
import MainLayout from './components/MainLayout';

const AppContent: React.FC = () => {
  const [showLanding, setShowLanding] = useState(true);
  const { theme } = useTheme();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  if (showLanding) {
    return <AppLandingPage onEnter={() => setShowLanding(false)} />;
  }
  
  return <MainLayout />;
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
