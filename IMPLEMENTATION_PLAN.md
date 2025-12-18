# Implementation Plan: "What Type of Delegate Are You?" Quiz Game

## Overview
Create a minimal, retro-styled interactive quiz game with pixel art cats as rewards.

## Tech Stack
- Pure HTML/CSS/JavaScript (no frameworks - fits the minimal retro aesthetic)
- Canvas API for pixel art rendering
- CSS custom properties for consistent theming

## File Structure
```
/
├── index.html          # Main HTML structure
├── styles.css          # All styling (terminal aesthetic)
├── game.js             # Game logic, state management, quiz flow
├── pixel-art.js        # Pixel art rendering for characters and cats
├── questions.js        # Quiz questions and scoring logic
└── IMPLEMENTATION_PLAN.md
```

## Implementation Steps

### Step 1: Create HTML Structure (index.html) ✅
- [x] Main container with fixed-width layout
- [x] Left panel for pixel art character display
- [x] Right panel for text/questions/UI
- [x] Bottom status bar
- [x] Download button area

### Step 2: Create CSS Styling (styles.css) ✅
- [x] CSS reset and base styles
- [x] Monospaced font (Courier, Monaco, or similar)
- [x] Grayscale color palette
- [x] Dotted/dashed borders
- [x] Hard edges, no border-radius
- [x] Terminal-like text styling
- [x] Button styles (text-based, high contrast)
- [x] Layout grid

### Step 3: Create Pixel Art System (pixel-art.js) ✅
- [x] Canvas-based pixel art renderer
- [x] Character pixel data (delegate figure)
- [x] Cat pixel art for each archetype:
  - The Strategist cat (glasses)
  - The Activist cat (alert pose)
  - The Lurker cat (half-closed eyes)
  - The Institutional cat (tie)
  - The Experimentalist cat (wild fur)
- [x] PNG export function

### Step 4: Create Questions Data (questions.js) ✅
- [x] 7 multiple-choice questions
- [x] Scoring system for each archetype
- [x] Answer weight calculations

### Step 5: Create Game Logic (game.js) ✅
- [x] State management (intro, quiz, result)
- [x] Question navigation
- [x] Score tracking
- [x] Result calculation
- [x] Screen transitions
- [x] Download functionality

### Step 6: Integration & Polish ✅
- [x] Connect all modules
- [x] Test quiz flow
- [x] Verify pixel art renders correctly
- [x] Test PNG download
- [x] Final visual polish

## Visual Reference Notes
From the provided images:
- Light gray background (#e5e5e5 or similar)
- Dark gray/black sidebar
- Dotted border boxes for character display
- Uppercase labels
- Clean separation between UI sections
- Pixel art at ~3-4x scale for visibility
- Analog clock element (aesthetic touch)
- Status bars with inventory-like displays

## Delegate Archetypes & Cat Designs
1. **The Strategist** - Cat with glasses, analytical pose
2. **The Activist** - Cat standing alert, energetic pose
3. **The Lurker** - Cat sitting, half-closed eyes
4. **The Institutional** - Cat with tie, formal pose
5. **The Experimentalist** - Cat with wild fur, curious pose

