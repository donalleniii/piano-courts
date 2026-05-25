const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const DISPLAY_NAMES = {
  "C#": "D flat",
  "D#": "E flat",
  "F#": "G flat",
  "G#": "A flat",
  "A#": "B flat"
};

const GENRES = [
  {
    name: "Pop",
    progression: "I V vi IV",
    chords: [
      { root: "C", quality: "major", intervals: [0, 4, 7] },
      { root: "G", quality: "major", intervals: [0, 4, 7] },
      { root: "A", quality: "minor", intervals: [0, 3, 7] },
      { root: "F", quality: "major", intervals: [0, 4, 7] }
    ]
  },
  {
    name: "Rock",
    progression: "I bVII IV I",
    chords: [
      { root: "C", quality: "5", intervals: [0, 7] },
      { root: "A#", quality: "major", intervals: [0, 4, 7] },
      { root: "F", quality: "5", intervals: [0, 7] },
      { root: "C", quality: "sus 4", intervals: [0, 5, 7] }
    ]
  },
  {
    name: "R&B",
    progression: "ii7 V9 Imaj7 vi7",
    chords: [
      { root: "D", quality: "minor 7", intervals: [0, 3, 7, 10] },
      { root: "G", quality: "9", intervals: [0, 4, 7, 10, 14] },
      { root: "C", quality: "major 7", intervals: [0, 4, 7, 11] },
      { root: "A", quality: "minor 7", intervals: [0, 3, 7, 10] }
    ]
  },
  {
    name: "Neo Soul",
    progression: "Imaj9 iii7 vi9 IVmaj7",
    chords: [
      { root: "C", quality: "major 9", intervals: [0, 4, 7, 11, 14] },
      { root: "E", quality: "minor 7", intervals: [0, 3, 7, 10] },
      { root: "A", quality: "minor 9", intervals: [0, 3, 7, 10, 14] },
      { root: "F", quality: "major 7", intervals: [0, 4, 7, 11] }
    ]
  },
  {
    name: "Jazz",
    progression: "ii V I VI",
    chords: [
      { root: "D", quality: "minor 7", intervals: [0, 3, 7, 10] },
      { root: "G", quality: "7", intervals: [0, 4, 7, 10] },
      { root: "C", quality: "major 7", intervals: [0, 4, 7, 11] },
      { root: "A", quality: "7", intervals: [0, 4, 7, 10] }
    ]
  },
  {
    name: "Funk",
    progression: "i7 IV9 bVII9 IV9",
    chords: [
      { root: "C", quality: "minor 7", intervals: [0, 3, 7, 10] },
      { root: "F", quality: "9", intervals: [0, 4, 7, 10, 14] },
      { root: "A#", quality: "9", intervals: [0, 4, 7, 10, 14] },
      { root: "F", quality: "9", intervals: [0, 4, 7, 10, 14] }
    ]
  },
  {
    name: "Blues",
    progression: "I7 IV7 V7",
    chords: [
      { root: "C", quality: "7", intervals: [0, 4, 7, 10] },
      { root: "F", quality: "7", intervals: [0, 4, 7, 10] },
      { root: "G", quality: "7", intervals: [0, 4, 7, 10] },
      { root: "F", quality: "7", intervals: [0, 4, 7, 10] }
    ]
  },
  {
    name: "Soul",
    progression: "Imaj7 vi7 IVmaj7 V7",
    chords: [
      { root: "C", quality: "major 7", intervals: [0, 4, 7, 11] },
      { root: "A", quality: "minor 7", intervals: [0, 3, 7, 10] },
      { root: "F", quality: "major 7", intervals: [0, 4, 7, 11] },
      { root: "G", quality: "7", intervals: [0, 4, 7, 10] }
    ]
  },
  {
    name: "House",
    progression: "i VI III VII",
    chords: [
      { root: "A", quality: "minor", intervals: [0, 3, 7] },
      { root: "F", quality: "major 7", intervals: [0, 4, 7, 11] },
      { root: "C", quality: "major", intervals: [0, 4, 7] },
      { root: "G", quality: "sus 4", intervals: [0, 5, 7] }
    ]
  },
  {
    name: "Trap",
    progression: "i bVI bVII v",
    chords: [
      { root: "C", quality: "minor", intervals: [0, 3, 7] },
      { root: "G#", quality: "major", intervals: [0, 4, 7] },
      { root: "A#", quality: "major", intervals: [0, 4, 7] },
      { root: "G", quality: "minor", intervals: [0, 3, 7] }
    ]
  },
  {
    name: "Lo-Fi",
    progression: "Imaj7 vii7 iii7 vi7",
    chords: [
      { root: "C", quality: "major 7", intervals: [0, 4, 7, 11] },
      { root: "B", quality: "minor 7", intervals: [0, 3, 7, 10] },
      { root: "E", quality: "minor 7", intervals: [0, 3, 7, 10] },
      { root: "A", quality: "minor 7", intervals: [0, 3, 7, 10] }
    ]
  },
  {
    name: "Country",
    progression: "I IV V vi",
    chords: [
      { root: "C", quality: "major", intervals: [0, 4, 7] },
      { root: "F", quality: "major", intervals: [0, 4, 7] },
      { root: "G", quality: "major", intervals: [0, 4, 7] },
      { root: "A", quality: "minor", intervals: [0, 3, 7] }
    ]
  },
  {
    name: "Reggae",
    progression: "I V vi IV",
    chords: [
      { root: "C", quality: "major", intervals: [0, 4, 7] },
      { root: "G", quality: "major", intervals: [0, 4, 7] },
      { root: "A", quality: "minor", intervals: [0, 3, 7] },
      { root: "F", quality: "major", intervals: [0, 4, 7] }
    ]
  },
  {
    name: "Latin",
    progression: "i iv V7 i",
    chords: [
      { root: "A", quality: "minor", intervals: [0, 3, 7] },
      { root: "D", quality: "minor", intervals: [0, 3, 7] },
      { root: "E", quality: "7", intervals: [0, 4, 7, 10] },
      { root: "A", quality: "minor", intervals: [0, 3, 7] }
    ]
  },
  {
    name: "EDM",
    progression: "vi IV I V",
    chords: [
      { root: "A", quality: "minor", intervals: [0, 3, 7] },
      { root: "F", quality: "major", intervals: [0, 4, 7] },
      { root: "C", quality: "major", intervals: [0, 4, 7] },
      { root: "G", quality: "major", intervals: [0, 4, 7] }
    ]
  },
  {
    name: "Ambient",
    progression: "Iadd9 vi7 IVmaj7 Vadd9",
    chords: [
      { root: "C", quality: "add 9", intervals: [0, 4, 7, 14] },
      { root: "A", quality: "minor 7", intervals: [0, 3, 7, 10] },
      { root: "F", quality: "major 7", intervals: [0, 4, 7, 11] },
      { root: "G", quality: "add 9", intervals: [0, 4, 7, 14] }
    ]
  },
  {
    name: "Gospel",
    progression: "I vi ii V",
    chords: [
      { root: "C", quality: "6", intervals: [0, 4, 7, 9] },
      { root: "A", quality: "minor 7", intervals: [0, 3, 7, 10] },
      { root: "D", quality: "minor 9", intervals: [0, 3, 7, 10, 14] },
      { root: "G", quality: "13", intervals: [0, 4, 7, 10, 21] }
    ]
  },
  {
    name: "Classical",
    progression: "I V vi iii IV ii V7 I",
    chords: [
      { root: "C", quality: "major", intervals: [0, 4, 7] },
      { root: "G", quality: "major", intervals: [0, 4, 7] },
      { root: "A", quality: "minor", intervals: [0, 3, 7] },
      { root: "E", quality: "minor", intervals: [0, 3, 7] },
      { root: "F", quality: "major", intervals: [0, 4, 7] },
      { root: "D", quality: "minor", intervals: [0, 3, 7] },
      { root: "G", quality: "7", intervals: [0, 4, 7, 10] },
      { root: "C", quality: "major 7", intervals: [0, 4, 7, 11] },
      { root: "B", quality: "diminished", intervals: [0, 3, 6] },
      { root: "E", quality: "7", intervals: [0, 4, 7, 10] },
      { root: "A", quality: "7", intervals: [0, 4, 7, 10] },
      { root: "D", quality: "7", intervals: [0, 4, 7, 10] },
      { root: "F", quality: "minor", intervals: [0, 3, 7] },
      { root: "C", quality: "sus 4", intervals: [0, 5, 7] },
      { root: "C", quality: "6", intervals: [0, 4, 7, 9] }
    ]
  }
];

const GENRE_EXTENSIONS = {
  Pop: [
    { root: "D", quality: "minor", intervals: [0, 3, 7] },
    { root: "G", quality: "major", intervals: [0, 4, 7] },
    { root: "E", quality: "minor", intervals: [0, 3, 7] },
    { root: "F", quality: "major", intervals: [0, 4, 7] }
  ],
  Rock: [
    { root: "G", quality: "5", intervals: [0, 7] },
    { root: "A#", quality: "5", intervals: [0, 7] },
    { root: "F", quality: "sus 4", intervals: [0, 5, 7] },
    { root: "C", quality: "5", intervals: [0, 7] }
  ],
  "R&B": [
    { root: "F", quality: "major 7", intervals: [0, 4, 7, 11] },
    { root: "E", quality: "minor 7", intervals: [0, 3, 7, 10] },
    { root: "A", quality: "7", intervals: [0, 4, 7, 10] },
    { root: "D", quality: "minor 9", intervals: [0, 3, 7, 10, 14] }
  ],
  "Neo Soul": [
    { root: "D", quality: "minor 11", intervals: [0, 3, 7, 10, 17] },
    { root: "G", quality: "13", intervals: [0, 4, 7, 10, 21] },
    { root: "E", quality: "minor 9", intervals: [0, 3, 7, 10, 14] },
    { root: "A", quality: "minor 11", intervals: [0, 3, 7, 10, 17] }
  ],
  Jazz: [
    { root: "D", quality: "minor 9", intervals: [0, 3, 7, 10, 14] },
    { root: "G", quality: "13", intervals: [0, 4, 7, 10, 21] },
    { root: "C", quality: "6", intervals: [0, 4, 7, 9] },
    { root: "F", quality: "sharp 11", intervals: [0, 4, 7, 11, 18] }
  ],
  Funk: [
    { root: "C", quality: "9", intervals: [0, 4, 7, 10, 14] },
    { root: "F", quality: "13", intervals: [0, 4, 7, 10, 21] },
    { root: "G", quality: "minor 7", intervals: [0, 3, 7, 10] },
    { root: "A#", quality: "9", intervals: [0, 4, 7, 10, 14] }
  ],
  Blues: [
    { root: "C", quality: "9", intervals: [0, 4, 7, 10, 14] },
    { root: "F", quality: "9", intervals: [0, 4, 7, 10, 14] },
    { root: "C", quality: "7", intervals: [0, 4, 7, 10] },
    { root: "G", quality: "9", intervals: [0, 4, 7, 10, 14] }
  ],
  Soul: [
    { root: "D", quality: "minor 7", intervals: [0, 3, 7, 10] },
    { root: "G", quality: "9", intervals: [0, 4, 7, 10, 14] },
    { root: "E", quality: "minor 7", intervals: [0, 3, 7, 10] },
    { root: "A", quality: "7", intervals: [0, 4, 7, 10] }
  ],
  House: [
    { root: "D", quality: "minor 7", intervals: [0, 3, 7, 10] },
    { root: "F", quality: "major", intervals: [0, 4, 7] },
    { root: "G", quality: "major", intervals: [0, 4, 7] },
    { root: "E", quality: "minor", intervals: [0, 3, 7] }
  ],
  Trap: [
    { root: "F", quality: "minor", intervals: [0, 3, 7] },
    { root: "C", quality: "minor", intervals: [0, 3, 7] },
    { root: "D#", quality: "major", intervals: [0, 4, 7] },
    { root: "G", quality: "minor", intervals: [0, 3, 7] }
  ],
  "Lo-Fi": [
    { root: "F", quality: "major 7", intervals: [0, 4, 7, 11] },
    { root: "G", quality: "6", intervals: [0, 4, 7, 9] },
    { root: "E", quality: "minor 9", intervals: [0, 3, 7, 10, 14] },
    { root: "A", quality: "minor 9", intervals: [0, 3, 7, 10, 14] }
  ],
  Country: [
    { root: "D", quality: "minor", intervals: [0, 3, 7] },
    { root: "G", quality: "major", intervals: [0, 4, 7] },
    { root: "C", quality: "major", intervals: [0, 4, 7] },
    { root: "F", quality: "major", intervals: [0, 4, 7] }
  ],
  Reggae: [
    { root: "D", quality: "minor", intervals: [0, 3, 7] },
    { root: "F", quality: "major", intervals: [0, 4, 7] },
    { root: "C", quality: "major", intervals: [0, 4, 7] },
    { root: "G", quality: "major", intervals: [0, 4, 7] }
  ],
  Latin: [
    { root: "F", quality: "major", intervals: [0, 4, 7] },
    { root: "E", quality: "7", intervals: [0, 4, 7, 10] },
    { root: "D", quality: "minor", intervals: [0, 3, 7] },
    { root: "E", quality: "7", intervals: [0, 4, 7, 10] }
  ],
  EDM: [
    { root: "D", quality: "minor", intervals: [0, 3, 7] },
    { root: "F", quality: "major", intervals: [0, 4, 7] },
    { root: "C", quality: "major", intervals: [0, 4, 7] },
    { root: "G", quality: "sus 4", intervals: [0, 5, 7] }
  ],
  Ambient: [
    { root: "D", quality: "sus 2", intervals: [0, 2, 7] },
    { root: "F", quality: "major 9", intervals: [0, 4, 7, 11, 14] },
    { root: "A", quality: "minor 11", intervals: [0, 3, 7, 10, 17] },
    { root: "G", quality: "sus 4", intervals: [0, 5, 7] }
  ],
  Gospel: [
    { root: "E", quality: "minor 7", intervals: [0, 3, 7, 10] },
    { root: "A", quality: "7", intervals: [0, 4, 7, 10] },
    { root: "D", quality: "minor 7", intervals: [0, 3, 7, 10] },
    { root: "G", quality: "13", intervals: [0, 4, 7, 10, 21] }
  ]
};

const GENRE_ORDER = [
  "Blues",
  "Soul",
  "Pop",
  "Rock",
  "Neo Soul",
  "Latin",
  "Jazz",
  "Trap",
  "Gospel",
  "EDM",
  "R&B",
  "Country",
  "House",
  "Ambient",
  "Funk",
  "Classical",
  "Reggae",
  "Lo-Fi"
];

const GENRE_LIBRARY = GENRE_ORDER.map((name) => GENRES.find((genre) => genre.name === name)).filter(Boolean).map((genre) => ({
  ...genre,
  chords: [...genre.chords, ...(GENRE_EXTENSIONS[genre.name] ?? genre.chords)].slice(
    0,
    genre.name === "Classical" ? 15 : 8
  )
}));

const WHITE_KEY_COUNT = 21;
const WHITE_MIDI_OFFSETS = [0, 2, 4, 5, 7, 9, 11];

function createKeyboard(startMidi, count = WHITE_KEY_COUNT) {
  return Array.from({ length: count }, (_, index) => {
    const octaveOffset = Math.floor(index / 7) * 12;
    const noteOffset = WHITE_MIDI_OFFSETS[index % 7];
    const midi = startMidi + octaveOffset + noteOffset;
    const note = NOTE_NAMES[midi % 12];
    const octave = Math.floor(midi / 12) - 1;
    return { note, octave, midi };
  });
}

function createBlackKeys(keyboard) {
  return keyboard.flatMap((whiteKey, index) => {
    const hasSharp = ["C", "D", "F", "G", "A"].includes(whiteKey.note);
    if (!hasSharp || index === keyboard.length - 1) return [];

    const midi = whiteKey.midi + 1;
    const note = NOTE_NAMES[midi % 12];
    const octave = Math.floor(midi / 12) - 1;
    return [{ note, octave, midi, afterWhite: index }];
  });
}

const RIGHT_KEYBOARD = createKeyboard(48);
const LEFT_KEYBOARD = createKeyboard(24);
const RIGHT_BLACK_KEYS = createBlackKeys(RIGHT_KEYBOARD);
const LEFT_BLACK_KEYS = createBlackKeys(LEFT_KEYBOARD);
const elements = {
  app: document.querySelector("#app"),
  genre: document.querySelector("#genreTitle"),
  genreButton: document.querySelector("#genreButton"),
  progression: document.querySelector("#progressionName"),
  title: document.querySelector("#chordTitle"),
  count: document.querySelector("#chordCount"),
  total: document.querySelector("#chordTotal"),
  settingsButton: document.querySelector("#settingsButton"),
  settingsClose: document.querySelector("#settingsClose"),
  settingsPanel: document.querySelector("#settingsPanel"),
  arpValue: document.querySelector("#arpValue"),
  waveValue: document.querySelector("#waveValue"),
  handsValue: document.querySelector("#handsValue"),
  previous: document.querySelector("#previousChord"),
  next: document.querySelector("#nextChord"),
  keyboard: document.querySelector("#keyboard"),
  rightWhiteKeys: document.querySelector("#rightWhiteKeys"),
  rightBlackKeys: document.querySelector("#rightBlackKeys"),
  leftWhiteKeys: document.querySelector("#leftWhiteKeys"),
  leftBlackKeys: document.querySelector("#leftBlackKeys")
};

let genreIndex = 0;
let chordIndex = 0;
let pointerStart = null;
let audioContext = null;
let audioOutput = null;
let audioUnlocked = false;
let arpEnabled = false;
let waveformIndex = 1;
let handView = "both";
let settingsOpen = false;
let settingsOpening = false;
let settingIndex = 0;
let firstLaunchHints = true;
let animationToken = 0;
let animationTimers = [];
let idleTimer = null;
let dimTimer = null;
let firstLaunchTimer = null;
let settingsTransitionTimer = null;

const WAVEFORMS = ["sine", "triangle", "square", "sawtooth"];
const HAND_VIEWS = ["both", "right", "left"];
const SETTINGS = ["hands", "arp", "wave"];
const KEY_FLIP_MS = 620;
const KEY_FLIP_STAGGER_MS = 22;
const ROW_FLIP_STAGGER_MS = 180;
const KEY_FLIP_SETTLE_MS = 80;
const DESIGNER_CREDIT = "designed by @donalleniii";
const TEACHING_NOTE_STEP_MS = 240;
const TEACHING_HAND_PAUSE_MS = 620;
const TEACHING_CHORD_PAUSE_MS = 760;
const TEACHING_PRESS_RELEASE_MS = 900;

function midiToFrequency(midi) {
  return 440 * 2 ** ((midi - 69) / 12);
}

function chordDisplayName(chord) {
  const root = DISPLAY_NAMES[chord.root] ?? chord.root;
  return `${root} ${chord.quality}`;
}

function activeGenre() {
  return GENRE_LIBRARY[genreIndex];
}

function activeChord() {
  return activeGenre().chords[chordIndex];
}

function wrapMidiToRange(midi, min, max) {
  let note = midi;

  while (note > max) {
    note -= 12;
  }

  while (note < min) {
    note += 12;
  }

  return note;
}

function uniqueNotes(notes) {
  return [...new Set(notes)].sort((a, b) => a - b);
}

function getChordVoicing(chord) {
  const rootClass = NOTE_NAMES.indexOf(chord.root);
  const leftMin = LEFT_KEYBOARD[0].midi;
  const leftMax = LEFT_KEYBOARD.at(-1).midi;
  const rightMin = RIGHT_KEYBOARD[0].midi;
  const rightMax = RIGHT_KEYBOARD.at(-1).midi;
  const leftRoot = wrapMidiToRange(24 + rootClass, leftMin, Math.min(leftMax, 48 + rootClass + 12));
  const leftHand = uniqueNotes([
    leftRoot,
    wrapMidiToRange(leftRoot + 7, leftMin, leftMax),
    wrapMidiToRange(leftRoot + 12, leftMin, leftMax)
  ]);
  const rightHand = uniqueNotes(chord.intervals.map((interval) => (
    wrapMidiToRange(60 + rootClass + interval, rightMin, rightMax)
  )));

  return { leftHand, rightHand };
}

function renderKeyboardRow(whiteElement, blackElement, rowName, keyboard, blackKeys) {
  whiteElement.innerHTML = keyboard.map((key, index) => (
    `<div class="whiteKey${key.midi === 60 ? " middleC" : ""}" data-hand="${rowName}" data-midi="${key.midi}" data-note="${key.note}" aria-label="${key.note} key" style="--flip-delay: ${index * KEY_FLIP_STAGGER_MS}ms"></div>`
  )).join("");

  blackElement.innerHTML = blackKeys.map((key) => (
    `<div class="blackKey" data-hand="${rowName}" data-midi="${key.midi}" data-note="${key.note}" aria-label="${key.note} key" style="--flip-delay: ${Math.round((key.afterWhite + 0.55) * KEY_FLIP_STAGGER_MS)}ms; left: calc(${((key.afterWhite + 1) / WHITE_KEY_COUNT) * 100}% - 2.1vw)"></div>`
  )).join("");
}

function renderKeyboard() {
  renderKeyboardRow(elements.rightWhiteKeys, elements.rightBlackKeys, "right", RIGHT_KEYBOARD, RIGHT_BLACK_KEYS);
  renderKeyboardRow(elements.leftWhiteKeys, elements.leftBlackKeys, "left", LEFT_KEYBOARD, LEFT_BLACK_KEYS);
}

function clearKeyState() {
  document.querySelectorAll("[data-midi]").forEach((key) => {
    key.classList.remove("selected", "leftHand", "rightHand", "preview", "active");
  });
}

function findKey(hand, midi) {
  return document.querySelector(`[data-hand="${hand}"][data-midi="${midi}"]`);
}

function applyVoicingSelection(voicing) {
  clearKeyState();
  voicing.leftHand.forEach((midi) => {
    findKey("left", midi)?.classList.add("selected", "leftHand");
  });
  voicing.rightHand.forEach((midi) => {
    findKey("right", midi)?.classList.add("selected", "rightHand");
  });
}

function renderChord({ animate = true } = {}) {
  showUi();
  const genre = activeGenre();
  const chord = activeChord();
  const voicing = getChordVoicing(chord);

  elements.genre.textContent = genre.name;
  elements.progression.textContent = DESIGNER_CREDIT;
  elements.title.textContent = chordDisplayName(chord);
  elements.title.classList.remove("titleBounce");
  void elements.title.offsetWidth;
  elements.title.classList.add("titleBounce");
  elements.count.textContent = chordIndex + 1;
  elements.total.textContent = genre.chords.length;

  if (animate) {
    animateCurrentChord({ withAudio: audioUnlocked });
  } else {
    applyVoicingSelection(voicing);
  }
}

function changeChord(direction) {
  showUi();
  const chordCount = activeGenre().chords.length;
  chordIndex = (chordIndex + direction + chordCount) % chordCount;
  renderChord();
}

function changeGenre(direction) {
  showUi();
  clearAnimationTimers();
  clearKeyState();
  elements.app.classList.remove("genreRolling");
  void elements.app.offsetWidth;
  elements.app.classList.add("genreRolling");
  genreIndex = (genreIndex + direction + GENRE_LIBRARY.length) % GENRE_LIBRARY.length;
  chordIndex = 0;
  renderChord({ animate: false });
  clearKeyState();

  const rollDuration = KEY_FLIP_MS
    + ((WHITE_KEY_COUNT - 1) * KEY_FLIP_STAGGER_MS)
    + (handView === "right" ? 0 : ROW_FLIP_STAGGER_MS);
  const rollTimer = window.setTimeout(() => {
    elements.app.classList.remove("genreRolling");
    animateCurrentChord({ withAudio: audioUnlocked });
  }, rollDuration + KEY_FLIP_SETTLE_MS);
  animationTimers.push(rollTimer);
}

function updateModeControls() {
  const waveform = WAVEFORMS[waveformIndex];
  elements.arpValue.textContent = arpEnabled ? "On" : "Off";
  elements.waveValue.textContent = waveform[0].toUpperCase() + waveform.slice(1);
  elements.handsValue.textContent = handView[0].toUpperCase() + handView.slice(1);
  elements.app.classList.toggle("settingsActive", settingsOpen || settingsOpening);
  elements.app.classList.toggle("settingsOpening", settingsOpening);
  elements.app.classList.toggle("firstLaunchHints", firstLaunchHints);
  elements.app.classList.add("staticKeys");
  elements.app.classList.toggle("handsRight", handView === "right");
  elements.app.classList.toggle("handsLeft", handView === "left");
  elements.settingsButton.classList.toggle("active", settingsOpen || settingsOpening);
  elements.settingsButton.setAttribute("aria-label", settingsOpen || settingsOpening ? "Settings open" : "Open settings");
  elements.settingsPanel.classList.toggle("open", settingsOpen);
  if (settingsOpen) {
    elements.settingsPanel.style.setProperty("opacity", "1", "important");
    elements.settingsPanel.style.setProperty("pointer-events", "auto", "important");
    elements.settingsPanel.style.setProperty("transition", "none", "important");
    elements.settingsPanel.style.setProperty("transform", "translateY(0)", "important");
  } else {
    elements.settingsPanel.style.setProperty("opacity", "0", "important");
    elements.settingsPanel.style.setProperty("pointer-events", "none", "important");
    elements.settingsPanel.style.setProperty("transition", "");
    elements.settingsPanel.style.setProperty("transform", "translateY(110vh)", "important");
  }
  if (settingsOpen || settingsOpening) {
    elements.settingsClose.style.setProperty("opacity", "1", "important");
    elements.settingsClose.style.setProperty("pointer-events", "auto", "important");
    elements.settingsClose.style.setProperty("transition", "none", "important");
    elements.settingsClose.style.setProperty("visibility", "visible", "important");
  } else {
    elements.settingsClose.style.setProperty("opacity", "0", "important");
    elements.settingsClose.style.setProperty("pointer-events", "none", "important");
    elements.settingsClose.style.setProperty("transition", "");
    elements.settingsClose.style.setProperty("visibility", "hidden", "important");
  }
  document.querySelectorAll(".settingItem").forEach((item, index) => {
    item.classList.toggle("active", settingsOpen && index === settingIndex);
  });
}

function openSettings() {
  if (settingsOpen || settingsOpening) return;
  window.clearTimeout(settingsTransitionTimer);
  clearAnimationTimers();
  clearKeyState();
  dismissFirstLaunchHints();
  settingsOpening = false;
  settingsOpen = true;
  updateModeControls();
  playMenuSfx("open");
  showUi();
}

function closeSettings() {
  window.clearTimeout(settingsTransitionTimer);
  if (!settingsOpen && !settingsOpening) return;
  settingsOpening = false;
  settingsOpen = false;
  updateModeControls();
  playMenuSfx("close");
  triggerRowsSlideIn();
  showUi();
}

function dismissFirstLaunchHints() {
  if (!firstLaunchHints) return;
  firstLaunchHints = false;
  window.clearTimeout(firstLaunchTimer);
  updateModeControls();
}

function expireFirstLaunchHints() {
  if (!firstLaunchHints) return;
  firstLaunchHints = false;
  updateModeControls();
  showUi();
}

function triggerRowsSlideIn() {
  elements.app.classList.remove("rowsEntering");
  void elements.app.offsetWidth;
  elements.app.classList.add("rowsEntering");
  window.setTimeout(() => elements.app.classList.remove("rowsEntering"), 760);
}

function moveSetting(direction) {
  showUi();
  if (direction < 0 && settingIndex === 0) {
    closeSettings();
    return;
  }

  settingIndex = (settingIndex + direction + SETTINGS.length) % SETTINGS.length;
  updateModeControls();
  playMenuSfx("move");
}

function changeSetting(direction) {
  showUi();
  const setting = SETTINGS[settingIndex];

  if (setting === "arp") {
    arpEnabled = !arpEnabled;
  }

  if (setting === "wave") {
    waveformIndex = (waveformIndex + direction + WAVEFORMS.length) % WAVEFORMS.length;
  }

  if (setting === "hands") {
    const current = HAND_VIEWS.indexOf(handView);
    handView = HAND_VIEWS[(current + direction + HAND_VIEWS.length) % HAND_VIEWS.length];
  }

  updateModeControls();
  playMenuSfx("change");
}

function clearAnimationTimers() {
  animationTimers.forEach((timer) => window.clearTimeout(timer));
  animationTimers = [];
  animationToken += 1;
}

function showUi() {
  elements.app.classList.remove("uiIdle");
  elements.app.classList.remove("keyboardDim");
  window.clearTimeout(idleTimer);
  window.clearTimeout(dimTimer);
  if (settingsOpen || settingsOpening) return;

  idleTimer = window.setTimeout(() => {
    if (!settingsOpen && !settingsOpening && !firstLaunchHints) {
      elements.app.classList.add("uiIdle");
    }
  }, 5000);

  dimTimer = window.setTimeout(() => {
    if (!settingsOpen && !settingsOpening) {
      elements.app.classList.add("keyboardDim");
    }
  }, 60000);
}

function ensureAudioContext() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;

  audioContext = audioContext || new AudioContext();
  if (!audioOutput) {
    const limiter = audioContext.createDynamicsCompressor();
    const master = audioContext.createGain();

    limiter.threshold.setValueAtTime(-10, audioContext.currentTime);
    limiter.knee.setValueAtTime(0, audioContext.currentTime);
    limiter.ratio.setValueAtTime(18, audioContext.currentTime);
    limiter.attack.setValueAtTime(0.003, audioContext.currentTime);
    limiter.release.setValueAtTime(0.16, audioContext.currentTime);
    master.gain.setValueAtTime(0.72, audioContext.currentTime);

    limiter.connect(master);
    master.connect(audioContext.destination);
    audioOutput = limiter;
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
  audioUnlocked = true;

  return audioContext;
}

function playMidi(midi, delay = 0, duration = 0.34, level = 0.18) {
  const context = audioContext;
  if (!context) return;

  const start = context.currentTime + delay;
  const oscillator = context.createOscillator();
  const toneGain = context.createGain();
  const filter = context.createBiquadFilter();

  oscillator.type = WAVEFORMS[waveformIndex];
  oscillator.frequency.setValueAtTime(midiToFrequency(midi), start);
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1500, start);
  toneGain.gain.setValueAtTime(0.0001, start);
  toneGain.gain.exponentialRampToValueAtTime(level, start + 0.02);
  toneGain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  oscillator.connect(filter);
  filter.connect(toneGain);
  toneGain.connect(audioOutput ?? context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.04);
}

function playChipTone(frequency, delay = 0, duration = 0.075, level = 0.028) {
  const context = audioContext;
  if (!context || context.state === "closed") return;

  const start = context.currentTime + delay;
  const oscillator = context.createOscillator();
  const toneGain = context.createGain();
  const filter = context.createBiquadFilter();

  oscillator.type = "square";
  oscillator.frequency.setValueAtTime(frequency, start);
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(2200, start);
  toneGain.gain.setValueAtTime(0.0001, start);
  toneGain.gain.exponentialRampToValueAtTime(level, start + 0.006);
  toneGain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  oscillator.connect(filter);
  filter.connect(toneGain);
  toneGain.connect(audioOutput ?? context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.03);
}

function playMenuSfx(kind = "move") {
  const patterns = {
    open: [[392, 0], [523.25, 0.055], [659.25, 0.11], [783.99, 0.17]],
    close: [[783.99, 0], [659.25, 0.055], [523.25, 0.11], [392, 0.17]],
    move: [[880, 0], [1174.66, 0.045]],
    change: [[659.25, 0], [987.77, 0.052], [1318.51, 0.104]]
  };
  const level = kind === "move" ? 0.018 : 0.024;
  (patterns[kind] ?? patterns.move).forEach(([frequency, delay]) => {
    playChipTone(frequency, delay, 0.06, level);
  });
}

function playChordTogether(voicing) {
  [...voicing.leftHand, ...voicing.rightHand].forEach((midi) => {
    playMidi(midi, 0, 1.75, 0.075);
  });
}

function animateCurrentChord({ withAudio = false } = {}) {
  const voicing = getChordVoicing(activeChord());

  if (!arpEnabled) {
    clearAnimationTimers();
    applyVoicingSelection(voicing);
    if (withAudio) {
      playChordTogether(voicing);
    }
    return;
  }

  const token = animationToken + 1;
  const bassNotes = voicing.leftHand
    .slice()
    .sort((a, b) => a - b)
    .map((midi) => ({ hand: "left", handClass: "leftHand", midi }));
  const trebleNotes = voicing.rightHand
    .slice()
    .sort((a, b) => a - b)
    .map((midi) => ({ hand: "right", handClass: "rightHand", midi }));
  let delayMs = 0;

  clearAnimationTimers();
  animationToken = token;
  clearKeyState();

  const scheduleNotes = (notes) => {
    notes.forEach((note, index) => {
      const timer = window.setTimeout(() => {
        if (token !== animationToken) return;

        const key = findKey(note.hand, note.midi);
        key?.classList.add("selected", note.handClass, "preview", "active");
        if (withAudio) {
          playMidi(note.midi, 0, 0.48, note.hand === "left" ? 0.13 : 0.15);
        }
      }, delayMs + index * TEACHING_NOTE_STEP_MS);
      animationTimers.push(timer);
    });

    if (notes.length > 0) {
      delayMs += notes.length * TEACHING_NOTE_STEP_MS + TEACHING_HAND_PAUSE_MS;
    }
  };

  scheduleNotes(bassNotes);
  scheduleNotes(trebleNotes);
  delayMs += TEACHING_CHORD_PAUSE_MS;

  const settleTimer = window.setTimeout(() => {
    if (token !== animationToken) return;

    applyVoicingSelection(voicing);
    document.querySelectorAll(".selected").forEach((key) => key.classList.add("active"));
    if (withAudio) {
      playChordTogether(voicing);
    }
    const releaseTimer = window.setTimeout(() => {
      if (token !== animationToken) return;
      document.querySelectorAll(".selected").forEach((key) => key.classList.remove("active", "preview"));
    }, TEACHING_PRESS_RELEASE_MS);
    animationTimers.push(releaseTimer);
  }, delayMs);
  animationTimers.push(settleTimer);
}

function playChord() {
  if (!ensureAudioContext()) return;
  animateCurrentChord({ withAudio: true });
}

elements.genreButton.addEventListener("click", (event) => {
  event.stopPropagation();
  dismissFirstLaunchHints();
  showUi();
  ensureAudioContext();
  changeGenre(1);
});
elements.previous.addEventListener("click", (event) => {
  event.stopPropagation();
  dismissFirstLaunchHints();
  showUi();
  ensureAudioContext();
  changeChord(-1);
});
elements.next.addEventListener("click", (event) => {
  event.stopPropagation();
  dismissFirstLaunchHints();
  showUi();
  ensureAudioContext();
  changeChord(1);
});
elements.settingsButton.addEventListener("click", (event) => {
  event.stopPropagation();
  dismissFirstLaunchHints();
  showUi();
  ensureAudioContext();
  if (settingsOpen) closeSettings();
  else openSettings();
});
elements.settingsClose.addEventListener("click", (event) => {
  event.stopPropagation();
  dismissFirstLaunchHints();
  showUi();
  ensureAudioContext();
  closeSettings();
});

elements.app.addEventListener("pointerdown", (event) => {
  dismissFirstLaunchHints();
  showUi();
  pointerStart = { x: event.clientX, y: event.clientY, time: Date.now() };
});

elements.app.addEventListener("pointerup", (event) => {
  if (!pointerStart) return;

  const dx = event.clientX - pointerStart.x;
  const dy = event.clientY - pointerStart.y;
  const elapsed = Date.now() - pointerStart.time;
  pointerStart = null;

  if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy) && elapsed < 900) {
    ensureAudioContext();
    if (settingsOpen) {
      changeSetting(dx < 0 ? 1 : -1);
    } else {
      changeChord(dx < 0 ? 1 : -1);
    }
    return;
  }

  if (Math.abs(dy) > 38 && Math.abs(dy) > Math.abs(dx) && elapsed < 900) {
    ensureAudioContext();
    if (settingsOpen) {
      moveSetting(dy < 0 ? -1 : 1);
    } else if (dy > 0) {
      openSettings();
    } else {
      changeGenre(1);
    }
    return;
  }

  if (Math.abs(dx) < 14 && Math.abs(dy) < 14 && elapsed < 700) {
    if (settingsOpen) {
      ensureAudioContext();
      closeSettings();
      return;
    }
    playChord();
  }
});

window.addEventListener("keydown", (event) => {
  dismissFirstLaunchHints();
  if (event.key === "ArrowLeft") {
    ensureAudioContext();
    if (settingsOpen) changeSetting(-1);
    else changeChord(-1);
  }
  if (event.key === "ArrowRight") {
    ensureAudioContext();
    if (settingsOpen) changeSetting(1);
    else changeChord(1);
  }
  if (event.key === "ArrowUp") {
    ensureAudioContext();
    if (settingsOpen) moveSetting(-1);
    else changeGenre(1);
  }
  if (event.key === "ArrowDown") {
    ensureAudioContext();
    if (settingsOpen) moveSetting(1);
    else openSettings();
  }
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    ensureAudioContext();
    if (settingsOpen) closeSettings();
    else playChord();
  }
});

renderKeyboard();
triggerRowsSlideIn();
renderChord({ animate: false });
clearKeyState();
updateModeControls();
const initialAnimationTimer = window.setTimeout(() => animateCurrentChord({ withAudio: false }), 860);
animationTimers.push(initialAnimationTimer);
firstLaunchTimer = window.setTimeout(expireFirstLaunchHints, 18000);
showUi();
