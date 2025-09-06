# Classical Guitar Learning App

A web-based interactive guitar learning application built with React and TypeScript that combines real-time audio pitch detection with visual learning aids.

## Overview

This app helps guitarists learn and practice by providing:
- **Real-time pitch detection** - Listen to your guitar and get instant feedback on which notes you're playing
- **Interactive guitar fretboard** - Visual representation of all fretboard positions with note names
- **Sheet music display** - Musical notation using VexFlow library
- **Note matching feedback** - Visual confirmation when you play the correct note

## Features

### 🎵 Audio Pitch Detection
- Uses Web Audio API and PitchFinder library for real-time audio analysis
- Detects guitar frequencies (80-800 Hz range optimized for guitar)
- Converts frequencies to musical note names with octave information
- Provides visual feedback for correct/incorrect note matches

### 🎸 Interactive Guitar Fretboard
- Displays standard 6-string guitar tuning (E-A-D-G-B-E)
- Shows all 13 fret positions (0-12 frets)
- All notes are visible on the fretboard at all times
- Highlights the currently selected or detected note
- Includes fret markers for position reference (dots at 3rd, 5th, 7th, 9th frets; double dots at 12th)
- String labels and fret numbers for easy navigation

### 🎼 Sheet Music Display
- Powered by VexFlow for professional music notation rendering
- Shows treble clef with 4/4 time signature
- Dynamically updates to display the current target note
- Fallback display when VexFlow encounters rendering issues

### 🎛️ User Controls
- Note selection buttons (E4, A4, D4, G4, B4) for practice targets
- Start/Stop listening button with visual recording indicator
- Real-time note feedback with success/error states

## Technical Architecture

### Core Technologies
- **React 19** - UI framework
- **TypeScript** - Type safety and better development experience
- **VexFlow** - Music notation rendering
- **PitchFinder** - Audio pitch detection algorithms
- **Web Audio API** - Real-time audio processing

### Component Structure

#### `App.tsx` (Main Component)
- Central state management for current note, detected note, and listening state
- Orchestrates communication between all child components
- Handles note matching logic and user interactions
- Layout: Header with controls → Fretboard (top, 200px height) → Sheet Music (bottom, flex-grow)

#### `AudioPitchDetector.tsx`
- Manages microphone access and audio stream
- Uses autocorrelation (AMDF algorithm) for pitch detection
- Converts frequencies to note names using mathematical formula
- Handles browser compatibility and error states
- Real-time audio processing with requestAnimationFrame

#### `GuitarFretboard.tsx`
- Renders interactive fretboard with all note positions
- Calculates note positions using chromatic scale mathematics
- Highlights current target notes and detected notes
- Shows all notes at all times for reference
- Responsive design that scales to container width

#### `SheetMusic.tsx`
- VexFlow integration for music notation
- Dynamic note rendering based on current selection
- Error handling with fallback display
- SVG-based rendering for crisp display

### State Management
- React hooks (useState) for component state
- Props drilling for parent-child communication
- Real-time updates via callback functions

### Styling
- CSS modules for component-specific styling
- Flexbox layouts for responsive design
- CSS animations for visual feedback
- Color coding for correct/incorrect note matching

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- Modern web browser with microphone access
- Microphone permission for pitch detection

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

### Development Server
- Runs on `http://localhost:3000`
- Hot reload enabled for development
- TypeScript compilation with error checking

## Usage

1. **Grant microphone access** when prompted by your browser
2. **Select a target note** using the note buttons (E4, A4, D4, G4, B4)
3. **Click "Listen"** to start pitch detection
4. **Play the note on your guitar** - the app will detect and display it
5. **Visual feedback** shows if you're playing the correct note:
   - ✅ Green with checkmark for correct notes
   - ❌ Red with X for incorrect notes
6. **Reference the fretboard** to see all possible positions for any note
7. **View sheet music** to see the musical notation

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

*Note: Microphone access required for pitch detection features*

## Known Limitations

- Optimized for guitar frequency range (80-800 Hz)
- Requires relatively quiet environment for best detection
- Single note detection (no chord recognition)
- Limited to treble clef notation

## Future Enhancement Ideas

- Multiple instrument support
- Chord detection and display  
- Practice exercises and lessons
- Recording and playback functionality
- MIDI integration
- Advanced music theory features
- Multiple clef support (bass clef)
- Metronome integration

## File Structure

```
src/
├── App.tsx                 # Main application component
├── App.css                 # Global styles and layout
├── AudioPitchDetector.tsx  # Real-time pitch detection
├── GuitarFretboard.tsx     # Interactive fretboard display
├── GuitarFretboard.css     # Fretboard styling
├── SheetMusic.tsx          # Music notation display
├── index.tsx               # React app entry point
├── index.css               # Base styles
└── setupTests.ts           # Testing configuration
```

## Contributing

This is a learning project. Feel free to fork and experiment with additional features or improvements.