import React, { useState } from 'react';
import './App.css';
import SheetMusic from './SheetMusic';
import GuitarFretboard from './GuitarFretboard';
import AudioPitchDetector from './AudioPitchDetector';

function App() {
  const [currentNote, setCurrentNote] = useState<string>('E4');
  const [detectedNote, setDetectedNote] = useState<string>('');
  const [isListening, setIsListening] = useState<boolean>(false);
  const [noteMatch, setNoteMatch] = useState<boolean>(false);

  const handlePitchDetected = (frequency: number, note: string) => {
    setDetectedNote(note);
    // Check if the detected note matches the current target note
    const targetNoteBase = currentNote.replace(/[0-9]/g, '');
    const detectedNoteBase = note.replace(/[0-9]/g, '');
    setNoteMatch(targetNoteBase === detectedNoteBase);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Classical Guitar Learning</h1>
        <div className="controls">
          <button onClick={() => setCurrentNote('E4')}>E4</button>
          <button onClick={() => setCurrentNote('A4')}>A4</button>
          <button onClick={() => setCurrentNote('D4')}>D4</button>
          <button onClick={() => setCurrentNote('G4')}>G4</button>
          <button onClick={() => setCurrentNote('B4')}>B4</button>
          <button 
            onClick={() => setIsListening(!isListening)}
            className={`listen-button ${isListening ? 'listening' : ''}`}
          >
            {isListening ? '🔴 Stop' : '🎤 Listen'}
          </button>
        </div>
        <div className="audio-status">
          <AudioPitchDetector 
            onPitchDetected={handlePitchDetected} 
            isListening={isListening} 
          />
          {detectedNote && (
            <div className={`note-feedback ${noteMatch ? 'correct' : 'incorrect'}`}>
              Detected: {detectedNote} {noteMatch ? '✅' : '❌'}
            </div>
          )}
        </div>
      </header>
      <div className="App-content">
        <div className="fretboard-panel">
          <h2>Guitar Fretboard</h2>
          <div id="fretboard-container">
            <GuitarFretboard highlightedNote={detectedNote || currentNote} />
          </div>
        </div>
        <div className="sheet-music-panel">
          <h2>Sheet Music</h2>
          <div id="sheet-music-container">
            <SheetMusic currentNote={currentNote} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
