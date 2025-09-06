import React, { useEffect, useRef } from 'react';
import * as VF from 'vexflow';

interface SheetMusicProps {
  currentNote?: string;
}

const SheetMusic: React.FC<SheetMusicProps> = ({ currentNote = 'E4' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear previous content
    containerRef.current.innerHTML = '';

    try {
      // Create VexFlow renderer
      const div = containerRef.current;
      const renderer = new VF.Renderer(div, VF.Renderer.Backends.SVG);
      renderer.resize(500, 200);
      const context = renderer.getContext();

      // Create a stave
      const stave = new VF.Stave(10, 40, 450);
      stave.addClef('treble').addTimeSignature('4/4');
      stave.setContext(context).draw();

      // Create some example notes - we'll make this dynamic later
      const notes = [
        new VF.StaveNote({
          clef: 'treble',
          keys: [currentNote.toLowerCase()],
          duration: 'q'
        }),
        new VF.StaveNote({
          clef: 'treble',
          keys: ['d/4'],
          duration: 'q'
        }),
        new VF.StaveNote({
          clef: 'treble',
          keys: ['b/4'],
          duration: 'qr'
        }),
        new VF.StaveNote({
          clef: 'treble',
          keys: ['c/4', 'e/4', 'g/4'],
          duration: 'q'
        })
      ];

      // Create a voice in 4/4 time and add notes  
      const voice = new VF.Voice({ numBeats: 4, beatValue: 4 });
      voice.addTickables(notes);

      // Format and justify the notes to fit the width
      new VF.Formatter().joinVoices([voice]).format([voice], 350);

      // Render voice
      voice.draw(context, stave);
    } catch (error) {
      console.error('VexFlow rendering error:', error);
      // Display a fallback message
      containerRef.current.innerHTML = '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #666;">Sheet music: ' + currentNote + '</div>';
    }

  }, [currentNote]);

  return (
    <div 
      ref={containerRef} 
      style={{ 
        width: '100%', 
        height: '100%', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center' 
      }}
    />
  );
};

export default SheetMusic;