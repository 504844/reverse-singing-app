import { Globe, MessageSquare, ChevronRight, ChevronDown } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export const SettingsPage = () => {
  const { settings, updateSettings } = useApp();

  const handleToggle = (key: keyof typeof settings) => {
    updateSettings({ [key]: !settings[key] });
  };

  const handleSliderChange = (key: keyof typeof settings, value: number) => {
    updateSettings({ [key]: value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 pb-24">
      <div className="bg-gradient-to-br from-purple-600 to-purple-700 text-white px-6 pt-12 pb-8 rounded-b-[2rem] shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-2">Reverse Singing</h1>
        <p className="text-center text-purple-100 text-sm">
          Set everything here
        </p>
        <div className="flex justify-center mt-4">
          <ChevronDown size={24} className="animate-bounce" />
        </div>
      </div>

      <div className="px-6 -mt-4">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Sound Settings</h2>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-gray-700 font-medium">Loop Playback</span>
              <button
                onClick={() => handleToggle('loopPlayback')}
                className={`relative w-14 h-7 rounded-full transition-colors ${
                  settings.loopPlayback ? 'bg-purple-600' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-transform ${
                    settings.loopPlayback ? 'translate-x-7' : 'translate-x-0'
                  }`}
                ></div>
              </button>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-700 font-medium">Playback Rate</span>
                <span className="text-purple-600 font-bold">{settings.playbackRate.toFixed(1)}x</span>
              </div>
              <p className="text-xs text-gray-500 mb-2">Range: 0.5x to 2.0x</p>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={settings.playbackRate}
                onChange={(e) => handleSliderChange('playbackRate', parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                style={{
                  background: `linear-gradient(to right, #9333ea 0%, #9333ea ${((settings.playbackRate - 0.5) / 1.5) * 100}%, #e5e7eb ${((settings.playbackRate - 0.5) / 1.5) * 100}%, #e5e7eb 100%)`
                }}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-700 font-medium">Pitch Shift</span>
                <span className="text-purple-600 font-bold">{settings.pitchShift > 0 ? '+' : ''}{settings.pitchShift}</span>
              </div>
              <p className="text-xs text-gray-500 mb-2">Range: -12 octave to +12 octave</p>
              <input
                type="range"
                min="-12"
                max="12"
                step="1"
                value={settings.pitchShift}
                onChange={(e) => handleSliderChange('pitchShift', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                style={{
                  background: `linear-gradient(to right, #e5e7eb 0%, #e5e7eb ${((settings.pitchShift + 12) / 24) * 100}%, #9333ea ${((settings.pitchShift + 12) / 24) * 100}%, #9333ea 100%)`
                }}
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-700 font-medium">Echo Effect</span>
              <button
                onClick={() => handleToggle('echoEffect')}
                className={`relative w-14 h-7 rounded-full transition-colors ${
                  settings.echoEffect ? 'bg-purple-600' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-transform ${
                    settings.echoEffect ? 'translate-x-7' : 'translate-x-0'
                  }`}
                ></div>
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">General</h2>

          <div className="space-y-2">
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Globe size={20} className="text-purple-600" />
                </div>
                <span className="text-gray-700 font-medium">Language</span>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <MessageSquare size={20} className="text-purple-600" />
                </div>
                <span className="text-gray-700 font-medium">Feedback</span>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
