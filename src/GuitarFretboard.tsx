import React from 'react';
import './GuitarFretboard.css';

interface GuitarFretboardProps {
  highlightedNote?: string;
}

const GuitarFretboard: React.FC<GuitarFretboardProps> = ({ highlightedNote = 'E4' }) => {
  // Standard guitar tuning (6th string to 1st string)
  const strings = ['E', 'A', 'D', 'G', 'B', 'E'];
  const frets = Array.from({ length: 13 }, (_, i) => i); // 0-12 frets

  // Note sequence for chromatic scale
  const noteSequence = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

  // Get note at specific string and fret
  const getNoteAtPosition = (stringNote: string, fret: number): string => {
    const startIndex = noteSequence.indexOf(stringNote);
    const noteIndex = (startIndex + fret) % 12;
    return noteSequence[noteIndex];
  };

  // Check if this position should be highlighted
  const shouldHighlight = (stringNote: string, fret: number): boolean => {
    const noteAtPosition = getNoteAtPosition(stringNote, fret);
    const targetNote = highlightedNote.replace(/[0-9]/g, ''); // Remove octave number
    return noteAtPosition === targetNote;
  };

  return (
    <div className="fretboard-container">
      <div className="fretboard">
        {/* Fret markers */}
        <div className="fret-markers">
          {frets.slice(1).map(fret => (
            <div key={fret} className="fret-marker">
              {[3, 5, 7, 9].includes(fret) && <div className="dot" />}
              {fret === 12 && <div className="double-dot" />}
            </div>
          ))}
        </div>

        {/* Strings */}
        {strings.map((stringNote, stringIndex) => (
          <div key={stringIndex} className="string">
            {frets.map(fret => (
              <div 
                key={`${stringIndex}-${fret}`}
                className={`fret ${shouldHighlight(stringNote, fret) ? 'highlighted' : ''}`}
                data-note={getNoteAtPosition(stringNote, fret)}
                data-string={stringIndex + 1}
                data-fret={fret}
              >
                <div className={`note-indicator ${shouldHighlight(stringNote, fret) ? 'highlighted' : ''}`}>
                  {getNoteAtPosition(stringNote, fret)}
                </div>
              </div>
            ))}
          </div>
        ))}

        {/* Fret numbers */}
        <div className="fret-numbers">
          {frets.slice(1).map(fret => (
            <div key={fret} className="fret-number">{fret}</div>
          ))}
        </div>

        {/* String labels */}
        <div className="string-labels">
          {strings.map((note, index) => (
            <div key={index} className="string-label">{note}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GuitarFretboard;