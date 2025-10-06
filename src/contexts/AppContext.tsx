import React, { createContext, useContext, useState, useEffect } from 'react';
import { Recording, AudioSettings } from '../types/recording';

interface AppContextType {
  recordings: Recording[];
  addRecording: (recording: Recording) => void;
  deleteRecording: (id: string) => void;
  clearAllRecordings: () => void;
  settings: AudioSettings;
  updateSettings: (settings: Partial<AudioSettings>) => void;
  hasSeenOnboarding: boolean;
  setHasSeenOnboarding: (value: boolean) => void;
  currentPage: 'home' | 'history' | 'settings';
  setCurrentPage: (page: 'home' | 'history' | 'settings') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

const base64ToBlob = (base64: string): Blob => {
  const [metadata, data] = base64.split(',');
  const mime = metadata.match(/:(.*?);/)?.[1] || 'audio/webm';
  const binary = atob(data);
  const array = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    array[i] = binary.charCodeAt(i);
  }
  return new Blob([array], { type: mime });
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [settings, setSettings] = useState<AudioSettings>({
    loopPlayback: false,
    playbackRate: 1.0,
    pitchShift: 0,
    echoEffect: false,
  });
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'history' | 'settings'>('home');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      const savedOnboarding = localStorage.getItem('hasSeenOnboarding');
      if (savedOnboarding) {
        setHasSeenOnboarding(true);
      }

      const savedSettings = localStorage.getItem('audioSettings');
      if (savedSettings) {
        try {
          setSettings(JSON.parse(savedSettings));
        } catch (e) {
          console.error('Failed to parse settings:', e);
        }
      }

      const savedRecordings = localStorage.getItem('recordings');
      if (savedRecordings) {
        try {
          const parsed = JSON.parse(savedRecordings);
          const recordingsWithBlobs = await Promise.all(
            parsed.map(async (r: any) => ({
              ...r,
              audioBlob: r.audioData ? base64ToBlob(r.audioData) : undefined,
              reversedAudioBlob: r.reversedAudioData ? base64ToBlob(r.reversedAudioData) : undefined,
            }))
          );
          setRecordings(recordingsWithBlobs);
        } catch (e) {
          console.error('Failed to parse recordings:', e);
        }
      }

      setIsLoaded(true);
    };

    loadData();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    const saveRecordings = async () => {
      try {
        const recordingsToSave = await Promise.all(
          recordings.map(async (r) => ({
            id: r.id,
            title: r.title,
            duration: r.duration,
            createdAt: r.createdAt,
            audioData: r.audioBlob ? await blobToBase64(r.audioBlob) : undefined,
            reversedAudioData: r.reversedAudioBlob ? await blobToBase64(r.reversedAudioBlob) : undefined,
          }))
        );
        localStorage.setItem('recordings', JSON.stringify(recordingsToSave));
      } catch (e) {
        console.error('Failed to save recordings:', e);
      }
    };

    saveRecordings();
  }, [recordings, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem('audioSettings', JSON.stringify(settings));
  }, [settings, isLoaded]);

  const addRecording = (recording: Recording) => {
    setRecordings(prev => [recording, ...prev]);
  };

  const deleteRecording = (id: string) => {
    setRecordings(prev => prev.filter(r => r.id !== id));
  };

  const clearAllRecordings = () => {
    setRecordings([]);
  };

  const updateSettings = (newSettings: Partial<AudioSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const handleSetHasSeenOnboarding = (value: boolean) => {
    setHasSeenOnboarding(value);
    if (value) {
      localStorage.setItem('hasSeenOnboarding', 'true');
    }
  };

  return (
    <AppContext.Provider
      value={{
        recordings,
        addRecording,
        deleteRecording,
        clearAllRecordings,
        settings,
        updateSettings,
        hasSeenOnboarding,
        setHasSeenOnboarding: handleSetHasSeenOnboarding,
        currentPage,
        setCurrentPage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
