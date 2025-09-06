import React, { useEffect, useState, useRef } from 'react';
import PitchFinder from 'pitchfinder';

interface AudioPitchDetectorProps {
  onPitchDetected: (frequency: number, note: string) => void;
  isListening: boolean;
}

const AudioPitchDetector: React.FC<AudioPitchDetectorProps> = ({ onPitchDetected, isListening }) => {
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);


  // Convert frequency to note name
  const frequencyToNote = (frequency: number): string => {
    if (frequency <= 0) return '';
    
    // Calculate the number of semitones from A4 (440 Hz)
    const A4 = 440;
    const semitones = Math.round(12 * Math.log2(frequency / A4));
    const octave = Math.floor(semitones / 12) + 4;
    const noteIndex = ((semitones % 12) + 12) % 12;
    
    const notes = ['A', 'A#', 'B', 'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#'];
    const noteName = notes[noteIndex];
    
    return `${noteName}${octave}`;
  };

  const startListening = async () => {
    try {
      // Check if browser supports getUserMedia
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setIsSupported(false);
        setError('Your browser does not support microphone access');
        return;
      }

      // Get microphone access
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        }
      });
      
      streamRef.current = stream;

      // Create audio context and analyser
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      
      analyser.fftSize = 4096;
      analyser.smoothingTimeConstant = 0.8;
      source.connect(analyser);
      
      audioContextRef.current = audioContext;
      analyserRef.current = analyser;

      // Start pitch detection
      detectPitch();
      
    } catch (err) {
      setError('Failed to access microphone. Please allow microphone access and try again.');
      console.error('Error accessing microphone:', err);
    }
  };

  const stopListening = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    
    analyserRef.current = null;
  };

  const detectPitch = () => {
    if (!analyserRef.current || !audioContextRef.current) return;

    const analyser = analyserRef.current;
    const bufferLength = analyser.frequencyBinCount;
    const buffer = new Float32Array(bufferLength);
    
    const detect = () => {
      if (!analyser || !isListening) return;
      
      analyser.getFloatTimeDomainData(buffer);
      
      // Use autocorrelation for pitch detection
      const sampleRate = audioContextRef.current?.sampleRate || 44100;
      const detectPitch = PitchFinder.AMDF({ sampleRate });
      const frequency = detectPitch(buffer);
      
      if (frequency && frequency > 80 && frequency < 800) { // Filter reasonable guitar frequencies
        const note = frequencyToNote(frequency);
        onPitchDetected(frequency, note);
      }
      
      animationFrameRef.current = requestAnimationFrame(detect);
    };
    
    detect();
  };

  useEffect(() => {
    if (isListening && isSupported) {
      startListening();
    } else {
      stopListening();
    }

    return () => {
      stopListening();
    };
  }, [isListening]);

  if (!isSupported) {
    return (
      <div style={{ padding: '10px', color: 'red', fontSize: '14px' }}>
        ❌ Microphone not supported in this browser
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '10px', color: 'red', fontSize: '14px' }}>
        ❌ {error}
      </div>
    );
  }

  return (
    <div style={{ padding: '10px', fontSize: '14px' }}>
      {isListening ? (
        <span style={{ color: 'green' }}>🎤 Listening for guitar notes...</span>
      ) : (
        <span style={{ color: 'gray' }}>🔇 Not listening</span>
      )}
    </div>
  );
};

export default AudioPitchDetector;