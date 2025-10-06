import { useState } from 'react';
import { Music, Play, SkipBack, Share2, MoreVertical, Trash2, ChevronDown } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { formatDuration, formatDate } from '../utils/audioUtils';

export const HistoryPage = () => {
  const { recordings, clearAllRecordings, deleteRecording, settings } = useApp();
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [playingType, setPlayingType] = useState<'original' | 'reversed' | null>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);

  const playAudio = (id: string, type: 'original' | 'reversed') => {
    if (audioElement) {
      audioElement.pause();
      setAudioElement(null);
    }

    if (playingId === id && playingType === type) {
      setPlayingId(null);
      setPlayingType(null);
      return;
    }

    const recording = recordings.find(r => r.id === id);
    if (!recording) return;

    const blob = type === 'original' ? recording.audioBlob : recording.reversedAudioBlob;
    if (!blob) return;

    const audio = new Audio(URL.createObjectURL(blob));

    audio.playbackRate = settings.playbackRate;
    audio.loop = settings.loopPlayback;

    audio.onended = () => {
      if (!settings.loopPlayback) {
        setPlayingId(null);
        setPlayingType(null);
        setAudioElement(null);
      }
    };

    audio.play();
    setAudioElement(audio);
    setPlayingId(id);
    setPlayingType(type);
  };

  const handleShare = (recording: any) => {
    if (navigator.share) {
      navigator.share({
        title: recording.title,
        text: 'Check out my reverse singing recording!',
      }).catch(() => {});
    }
    setActiveMenu(null);
  };

  const handleDelete = (id: string) => {
    if (audioElement) {
      audioElement.pause();
      setAudioElement(null);
    }
    deleteRecording(id);
    setActiveMenu(null);
    setPlayingId(null);
    setPlayingType(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 pb-24">
      <div className="bg-gradient-to-br from-purple-600 to-purple-700 text-white px-6 pt-12 pb-8 rounded-b-[2rem] shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-2">Reverse Singing</h1>
        <p className="text-center text-purple-100 text-sm">
          Dive into your sounds!
        </p>
        <div className="flex justify-center mt-4">
          <ChevronDown size={24} className="animate-bounce" />
        </div>
      </div>

      <div className="px-6 -mt-4">
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">Recent Records</h2>
            {recordings.length > 0 && (
              <button
                onClick={clearAllRecordings}
                className="text-red-500 text-sm font-medium flex items-center gap-1 hover:text-red-600"
              >
                <Trash2 size={16} />
                Clear All
              </button>
            )}
          </div>
        </div>

        {recordings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Music size={64} className="text-gray-300 mb-4" />
            <p className="text-gray-500 text-center">No recordings yet</p>
            <p className="text-gray-400 text-sm text-center mt-2">
              Start recording to see your history here
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {recordings.map((recording) => (
              <div
                key={recording.id}
                className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="bg-purple-100 rounded-xl p-3 flex-shrink-0">
                    <Music size={24} className="text-purple-600" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-800 truncate">
                      {recording.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {formatDuration(recording.duration)} {formatDate(recording.createdAt)}
                    </p>

                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => playAudio(recording.id, 'original')}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          playingId === recording.id && playingType === 'original'
                            ? 'bg-green-500 text-white'
                            : 'bg-green-100 text-green-700 hover:bg-green-200'
                        }`}
                      >
                        <Play size={14} fill={playingId === recording.id && playingType === 'original' ? 'white' : 'none'} />
                        Recorded
                      </button>

                      <button
                        onClick={() => playAudio(recording.id, 'reversed')}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          playingId === recording.id && playingType === 'reversed'
                            ? 'bg-blue-500 text-white'
                            : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                        }`}
                      >
                        <SkipBack size={14} fill={playingId === recording.id && playingType === 'reversed' ? 'white' : 'none'} />
                        Reverse
                      </button>

                      <button
                        onClick={() => handleShare(recording)}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
                      >
                        <Share2 size={14} />
                        Share
                      </button>
                    </div>
                  </div>

                  <div className="relative">
                    <button
                      onClick={() => setActiveMenu(activeMenu === recording.id ? null : recording.id)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <MoreVertical size={20} className="text-gray-600" />
                    </button>

                    {activeMenu === recording.id && (
                      <>
                        <div
                          className="fixed inset-0 z-10"
                          onClick={() => setActiveMenu(null)}
                        ></div>
                        <div className="absolute right-0 top-10 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-20 min-w-[120px]">
                          <button
                            onClick={() => handleDelete(recording.id)}
                            className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 flex items-center gap-2 text-sm"
                          >
                            <Trash2 size={14} />
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
