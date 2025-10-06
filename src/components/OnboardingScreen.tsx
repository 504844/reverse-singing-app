import { Mic, Play, SkipBack } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export const OnboardingScreen = () => {
  const { setHasSeenOnboarding, setCurrentPage } = useApp();

  const handleGetStarted = () => {
    setHasSeenOnboarding(true);
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-between p-6 pb-12">
      <div className="flex-1 flex flex-col items-center justify-center max-w-md w-full">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center leading-relaxed">
          👋 Before jumping in, let's explore how to start Reverse Singing Challenge with us!
        </h2>

        <div className="w-full mb-12">
          <div className="relative mx-auto w-72 h-[500px] rounded-3xl overflow-hidden border-8 border-gray-900 bg-gradient-to-br from-purple-600 to-purple-700 shadow-2xl">
            <div className="absolute top-0 left-0 right-0 bg-purple-600 p-4 text-white text-center">
              <h3 className="font-bold text-xl">Reverse Singing</h3>
              <p className="text-sm opacity-90">Hello 👋, ready to start challenge?</p>
              <div className="mt-2">
                <div className="w-6 h-1 mx-auto bg-white rounded opacity-50"></div>
              </div>
            </div>

            <div className="absolute top-32 left-4 right-4 space-y-4">
              <div className="bg-gradient-to-br from-red-400 to-red-500 rounded-3xl p-8 shadow-lg flex flex-col items-center relative">
                <span className="absolute -left-3 top-8 bg-red-400 text-white text-xs px-2 py-1 rounded-full font-medium">
                  Record Audio
                </span>
                <Mic size={32} className="text-white mb-2" />
                <span className="text-white font-bold text-lg">Start Recording</span>
              </div>

              <div className="flex gap-3">
                <div className="flex-1 bg-gradient-to-br from-green-400 to-green-500 rounded-3xl p-6 shadow-lg flex flex-col items-center relative">
                  <span className="absolute -left-3 -top-3 bg-green-400 text-white text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap">
                    Hear Original
                  </span>
                  <Play size={24} className="text-white mb-2" />
                  <span className="text-white font-semibold text-sm">Play Recorded</span>
                </div>

                <div className="flex-1 bg-gradient-to-br from-blue-400 to-blue-500 rounded-3xl p-6 shadow-lg flex flex-col items-center relative">
                  <span className="absolute -right-3 -top-3 bg-blue-400 text-white text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap">
                    Reverse Audio
                  </span>
                  <SkipBack size={24} className="text-white mb-2" />
                  <span className="text-white font-semibold text-sm">Play Reverse</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full space-y-4 text-left">
          <div className="flex items-start">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold mr-3">
              1
            </div>
            <div className="flex-1">
              <p className="text-gray-700">Use mic or upload exist file</p>
            </div>
            <span className="text-gray-400 text-sm ml-2">Record</span>
          </div>

          <div className="flex items-start">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mr-3">
              2
            </div>
            <div className="flex-1">
              <p className="text-gray-700">Play Reverse: Tap to hear reversed audio</p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold mr-3">
              3
            </div>
            <div className="flex-1">
              <p className="text-gray-700">speat what you hear and record</p>
            </div>
            <span className="text-gray-400 text-sm ml-2">Match</span>
          </div>

          <div className="flex items-start">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold mr-3">
              4
            </div>
            <div className="flex-1">
              <p className="text-gray-700">ack and compare to the original</p>
            </div>
            <span className="text-gray-400 text-sm ml-2">Compare</span>
          </div>
        </div>
      </div>

      <button
        onClick={handleGetStarted}
        className="w-full max-w-md bg-gradient-to-r from-purple-600 to-purple-700 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
      >
        Get Started
      </button>
    </div>
  );
};
