import { AppProvider, useApp } from './contexts/AppContext';
import { OnboardingScreen } from './components/OnboardingScreen';
import { Navigation } from './components/Navigation';
import { HomePage } from './pages/HomePage';
import { HistoryPage } from './pages/HistoryPage';
import { SettingsPage } from './pages/SettingsPage';

const AppContent = () => {
  const { hasSeenOnboarding, currentPage } = useApp();

  if (!hasSeenOnboarding) {
    return <OnboardingScreen />;
  }

  return (
    <div className="min-h-screen bg-white">
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'history' && <HistoryPage />}
      {currentPage === 'settings' && <SettingsPage />}
      <Navigation />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
