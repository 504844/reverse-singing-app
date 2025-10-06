export interface Recording {
  id: string;
  title: string;
  duration: number;
  audioBlob?: Blob;
  reversedAudioBlob?: Blob;
  createdAt: string;
}

export interface AudioSettings {
  loopPlayback: boolean;
  playbackRate: number;
  pitchShift: number;
  echoEffect: boolean;
}
