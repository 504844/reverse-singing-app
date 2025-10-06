import { Home, History, Settings } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export const Navigation = () => {
  const { currentPage, setCurrentPage } = useApp();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
      <div className="flex justify-around items-center h-20 max-w-md mx-auto">
        <button
          onClick={() => setCurrentPage('home')}
          className={`flex flex-col items-center justify-center space-y-1 px-6 py-2 ${
            currentPage === 'home' ? 'text-purple-600' : 'text-gray-400'
          }`}
        >
          <Home size={24} fill={currentPage === 'home' ? 'currentColor' : 'none'} />
          <span className="text-xs font-medium">Home</span>
        </button>

        <button
          onClick={() => setCurrentPage('history')}
          className={`flex flex-col items-center justify-center space-y-1 px-6 py-2 ${
            currentPage === 'history' ? 'text-purple-600' : 'text-gray-400'
          }`}
        >
          <History size={24} />
          <span className="text-xs font-medium">History</span>
        </button>

        <button
          onClick={() => setCurrentPage('settings')}
          className={`flex flex-col items-center justify-center space-y-1 px-6 py-2 ${
            currentPage === 'settings' ? 'text-purple-600' : 'text-gray-400'
          }`}
        >
          <Settings size={24} />
          <span className="text-xs font-medium">Settings</span>
        </button>
      </div>
    </nav>
  );
};
