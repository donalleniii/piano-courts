# Piano Courts

A swipe-first chord trainer for smart glasses and small wearable displays.

Piano Courts shows genre-based chord progressions as two rows of piano keys: right-hand chord tones and left-hand bass notes. It is designed for quick study on a black AR-style display with large touch/swipe targets, a simple synth, and low-overhead visuals.

Live app: https://piano-courts.vercel.app/

## Features

- Genre-based chord progressions
- Swipe left/right to move through chords
- Swipe up/down for genre and settings navigation
- Right-hand and left-hand piano voicing rows
- Built-in Web Audio synth with limiter
- Optional arpeggiation
- Triangle, sine, square, and sawtooth waveforms
- Smart-glasses friendly black UI
- Performance-minded visuals with simple on/off key states

## Files

- `index.html` - app shell and controls
- `src/app.js` - chord data, interaction logic, synth, and rendering
- `src/styles.css` - wearable-first interface styling
- `site.webmanifest` and icons - install/app shell assets
- `APP_BUILD_LEARNINGS.md` - reusable lessons from this build

## Deployment

This is a static app deployed on Vercel.

