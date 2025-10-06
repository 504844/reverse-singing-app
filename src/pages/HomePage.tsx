import { useState, useRef, useEffect } from 'react';
import { Mic, Play, SkipBack, ChevronDown } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { reverseAudio, formatDuration } from '../utils/audioUtils';
import { Recording } from '../types/recording';

export const HomePage = () => {
  const { addRecording, settings } = useApp();
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState<Blob | null>(null);
  const [reversedAudio, setReversedAudio] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [isPlayingOriginal, setIsPlayingOriginal] = useState(false);
  const [isPlayingReverse, setIsPlayingReverse] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const originalAudioRef = useRef<HTMLAudioElement | null>(null);
  const reversedAudioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setRecordedAudio(audioBlob);

        setIsProcessing(true);
        const reversed = await reverseAudio(audioBlob);
        setReversedAudio(reversed);
        setIsProcessing(false);

        stream.getTracks().forEach(track => track.stop());

        const recording: Recording = {
          id: crypto.randomUUID(),
          title: `reverse_singing_${new Date().toISOString().split('T')[0].replace(/-/g, '')}`,
          duration: recordingDuration,
          audioBlob: audioBlob,
          reversedAudioBlob: reversed,
          createdAt: new Date().toISOString(),
        };

        addRecording(recording);
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingDuration(0);

      timerRef.current = window.setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Please allow microphone access to record audio');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const playOriginal = () => {
    if (recordedAudio) {
      if (originalAudioRef.current) {
        originalAudioRef.current.pause();
        originalAudioRef.current = null;
        setIsPlayingOriginal(false);
        return;
      }

      const audio = new Audio(URL.createObjectURL(recordedAudio));
      originalAudioRef.current = audio;

      audio.playbackRate = settings.playbackRate;
      audio.loop = settings.loopPlayback;

      audio.onended = () => {
        if (!settings.loopPlayback) {
          setIsPlayingOriginal(false);
          originalAudioRef.current = null;
        }
      };

      audio.play();
      setIsPlayingOriginal(true);
    }
  };

  const playReverse = () => {
    if (reversedAudio) {
      if (reversedAudioRef.current) {
        reversedAudioRef.current.pause();
        reversedAudioRef.current = null;
        setIsPlayingReverse(false);
        return;
      }

      const audio = new Audio(URL.createObjectURL(reversedAudio));
      reversedAudioRef.current = audio;

      audio.playbackRate = settings.playbackRate;
      audio.loop = settings.loopPlayback;

      audio.onended = () => {
        if (!settings.loopPlayback) {
          setIsPlayingReverse(false);
          reversedAudioRef.current = null;
        }
      };

      audio.play();
      setIsPlayingReverse(true);
    }
  };

  const handleRecordingClick = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 pb-24">
      <div className="bg-gradient-to-br from-purple-600 to-purple-700 text-white px-6 pt-12 pb-8 rounded-b-[2rem] shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-2">Reverse Singing</h1>
        <p className="text-center text-purple-100 text-sm">
          Hello 👋, ready to start challenge?
        </p>
        <div className="flex justify-center mt-4">
          <ChevronDown size={24} className="animate-bounce" />
        </div>
      </div>

      <div className="px-6 -mt-8">
        <div className="bg-gradient-to-br from-red-400 to-red-500 rounded-3xl p-12 shadow-2xl flex flex-col items-center hover:shadow-3xl transition-all mb-6">
          <button
            onClick={handleRecordingClick}
            className="flex flex-col items-center"
            disabled={isProcessing}
          >
            <div className={`${isRecording ? 'animate-pulse' : ''}`}>
              <Mic size={48} className="text-white mb-3" />
            </div>
            <span className="text-white font-bold text-xl">
              {isRecording ? `Recording... ${formatDuration(recordingDuration)}` : 'Start Recording'}
            </span>
          </button>
        </div>

        {isProcessing && (
          <div className="text-center mb-6">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
            <p className="text-gray-600 mt-2">Processing audio...</p>
          </div>
        )}

        <div className="flex gap-4">
          <button
            onClick={playOriginal}
            disabled={!recordedAudio || isProcessing}
            className={`flex-1 bg-gradient-to-br from-green-400 to-green-500 rounded-3xl p-8 shadow-xl flex flex-col items-center transition-all ${
              !recordedAudio || isProcessing
                ? 'opacity-50 cursor-not-allowed'
                : 'hover:shadow-2xl hover:scale-105'
            } ${isPlayingOriginal ? 'ring-4 ring-green-300' : ''}`}
          >
            <Play size={32} className="text-white mb-2" fill={isPlayingOriginal ? 'white' : 'none'} />
            <span className="text-white font-bold text-center">Play Recorded</span>
          </button>

          <button
            onClick={playReverse}
            disabled={!reversedAudio || isProcessing}
            className={`flex-1 bg-gradient-to-br from-blue-400 to-blue-500 rounded-3xl p-8 shadow-xl flex flex-col items-center transition-all ${
              !reversedAudio || isProcessing
                ? 'opacity-50 cursor-not-allowed'
                : 'hover:shadow-2xl hover:scale-105'
            } ${isPlayingReverse ? 'ring-4 ring-blue-300' : ''}`}
          >
            <SkipBack size={32} className="text-white mb-2" fill={isPlayingReverse ? 'white' : 'none'} />
            <span className="text-white font-bold text-center">Play Reverse</span>
          </button>
        </div>

        {recordedAudio && (
          <div className="mt-8 text-center">
            <div className="bg-white rounded-2xl p-4 shadow-md">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
                <div className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full" style={{ width: '70%' }}></div>
              </div>
              <p className="text-gray-600 text-sm">
                Ready to record! 3 free tries before the next ad.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
