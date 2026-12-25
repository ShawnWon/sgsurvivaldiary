const SOUND_MUTE_KEY = 'sg_survival_sound_muted_v1';

export type SoundEffect =
  | 'click'
  | 'cashIn'
  | 'cashOut'
  | 'travel'
  | 'work'
  | 'event'
  | 'happyEvent'
  | 'negEvent'
  | 'achievement'
  | 'warning';

let audioCtx: AudioContext | null = null;
let bgmGain: GainNode | null = null;
let sfxGain: GainNode | null = null;
let bgmTimer: number | null = null;
let bgmStep = 0;

function readInitialMute(): boolean {
  try {
    if (typeof localStorage === 'undefined') return false;
    return localStorage.getItem(SOUND_MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

let muted = readInitialMute();

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;

  if (!audioCtx) {
    audioCtx = new Ctor();
    bgmGain = audioCtx.createGain();
    bgmGain.gain.value = muted ? 0 : 0.14;
    bgmGain.connect(audioCtx.destination);

    sfxGain = audioCtx.createGain();
    sfxGain.gain.value = muted ? 0 : 0.28;
    sfxGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  target: GainNode,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  peakGain = 0.25
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(peakGain, now + Math.min(0.03, duration * 0.2));
  env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(env);
  env.connect(target);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

// Singapore Vibes BGM: Xinyao acoustic guitar fingerpicking + Nyonya/Guzheng pentatonic melody + subtle kompang groove
const SG_CHORDS: { bass: number; arpeggio: number[] }[] = [
  { bass: 98.0, arpeggio: [196.0, 246.94, 293.66, 392.0] }, // G (heartland warmth)
  { bass: 185.0, arpeggio: [220.0, 293.66, 369.99, 440.0] }, // D/F#
  { bass: 164.81, arpeggio: [196.0, 246.94, 329.63, 392.0] }, // Em7
  { bass: 130.81, arpeggio: [196.0, 261.63, 329.63, 392.0] }, // C
  { bass: 123.47, arpeggio: [196.0, 246.94, 293.66, 392.0] }, // G/B
  { bass: 110.0, arpeggio: [220.0, 261.63, 329.63, 392.0] }, // Am7
  { bass: 146.83, arpeggio: [220.0, 293.66, 369.99, 440.0] }, // D7
  { bass: 98.0, arpeggio: [196.0, 246.94, 293.66, 392.0] }, // G
];

// 32-step (8 bars x 4) Singapore Xinyao + Peranakan pentatonic melody
const SG_MELODY: { freq: number; slideFrom?: number; bell?: boolean }[] = [
  // Bar 1-2 (G -> D/F#): nostalgic island opening
  { freq: 392.0, slideFrom: 329.63 }, // G4
  { freq: 440.0 }, // A4
  { freq: 493.88, slideFrom: 440.0 }, // B4
  { freq: 587.33 }, // D5
  { freq: 587.33 }, // D5
  { freq: 493.88 }, // B4
  { freq: 440.0 }, // A4
  { freq: 0 },
  // Bar 3-4 (Em7 -> C): warm Marina Bay breeze
  { freq: 659.25, slideFrom: 587.33 }, // E5
  { freq: 587.33 }, // D5
  { freq: 493.88 }, // B4
  { freq: 392.0 }, // G4
  { freq: 440.0, slideFrom: 392.0 }, // A4
  { freq: 523.25 }, // C5
  { freq: 493.88 }, // B4
  { freq: 0 },
  // Bar 5-6 (G/B -> Am7): hopeful climb
  { freq: 587.33, slideFrom: 493.88 }, // D5
  { freq: 659.25 }, // E5
  { freq: 783.99, slideFrom: 659.25 }, // G5
  { freq: 659.25 }, // E5
  { freq: 587.33 }, // D5
  { freq: 523.25 }, // C5
  { freq: 440.0 }, // A4
  { freq: 0 },
  // Bar 7-8 (D7 -> G): MRT chime shimmer + resolution
  { freq: 587.33, bell: true }, // D5
  { freq: 493.88, bell: true }, // B4
  { freq: 392.0, bell: true }, // G4
  { freq: 440.0 }, // A4
  { freq: 392.0, slideFrom: 369.99 }, // G4
  { freq: 0 },
  { freq: 0 },
  { freq: 0 },
];

function playPluck(
  ctx: AudioContext,
  target: GainNode,
  freq: number,
  startOffset: number,
  duration: number,
  peakGain = 0.13,
  slideFrom?: number
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const env = ctx.createGain();

  osc.type = 'triangle';
  if (slideFrom) {
    osc.frequency.setValueAtTime(slideFrom, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.06);
  } else {
    osc.frequency.setValueAtTime(freq, now);
  }
  overtone.type = 'sine';
  overtone.frequency.setValueAtTime(freq * 2, now);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2200, now);
  filter.frequency.exponentialRampToValueAtTime(600, now + duration);

  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(peakGain, now + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(filter);
  overtone.connect(filter);
  filter.connect(env);
  env.connect(target);

  osc.start(now);
  overtone.start(now);
  osc.stop(now + duration + 0.02);
  overtone.stop(now + duration + 0.02);
}

function playRebanaTap(
  ctx: AudioContext,
  target: GainNode,
  freq: number,
  startOffset: number,
  peakGain = 0.13
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq * 1.4, now);
  osc.frequency.exponentialRampToValueAtTime(freq, now + 0.07);

  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(peakGain, now + 0.008);
  env.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

  osc.connect(env);
  env.connect(target);
  osc.start(now);
  osc.stop(now + 0.26);
}

let visibilityBound = false;

function bindVisibilityPause(): void {
  if (visibilityBound || typeof document === 'undefined') return;
  visibilityBound = true;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (audioCtx && audioCtx.state === 'running') {
        void audioCtx.suspend().catch(() => {});
      }
    } else if (!muted && audioCtx && audioCtx.state === 'suspended') {
      void audioCtx.resume().catch(() => {});
    }
  });
}

function scheduleBgmTick(): void {
  if (muted || (typeof document !== 'undefined' && document.hidden)) return;
  const ctx = getAudioContext();
  if (!ctx || !bgmGain || ctx.state !== 'running') return;

  const barIdx = Math.floor(bgmStep / 4) % SG_CHORDS.length;
  const barStep = bgmStep % 4;
  const chord = SG_CHORDS[barIdx];

  // Xinyao acoustic fingerpicking pattern + soft kompang heartbeat
  if (barStep === 0) {
    playRebanaTap(ctx, bgmGain, chord.bass, 0, 0.14);
    playTone(ctx, bgmGain, chord.arpeggio[0], 0.01, 0.75, 'triangle', 0.055);
  } else if (barStep === 1) {
    playTone(ctx, bgmGain, chord.arpeggio[1], 0.02, 0.45, 'triangle', 0.045);
    playTone(ctx, bgmGain, chord.arpeggio[2], 0.18, 0.4, 'sine', 0.04);
  } else if (barStep === 2) {
    playRebanaTap(ctx, bgmGain, chord.bass * 1.5, 0, 0.09);
    playTone(ctx, bgmGain, chord.arpeggio[3], 0.01, 0.55, 'triangle', 0.045);
  } else if (barStep === 3) {
    playRebanaTap(ctx, bgmGain, chord.bass, 0.18, 0.08);
    playTone(ctx, bgmGain, chord.arpeggio[2], 0.02, 0.4, 'sine', 0.04);
  }

  const note = SG_MELODY[bgmStep % SG_MELODY.length];
  if (note.freq > 0) {
    if (note.bell) {
      playTone(ctx, bgmGain, note.freq * 2, 0.01, 0.55, 'sine', 0.08);
      playPluck(ctx, bgmGain, note.freq, 0.01, 0.45, 0.1);
    } else {
      playPluck(ctx, bgmGain, note.freq, 0.02, 0.48, 0.115, note.slideFrom);
    }
  }

  bgmStep = (bgmStep + 1) % SG_MELODY.length;
}

export function startBgm(): void {
  if (typeof window === 'undefined' || muted) return;
  bindVisibilityPause();
  getAudioContext();
  if (bgmTimer !== null) return;
  scheduleBgmTick();
  bgmTimer = window.setInterval(scheduleBgmTick, 400);
}

export function stopBgm(): void {
  if (typeof window === 'undefined') return;
  if (bgmTimer !== null) {
    window.clearInterval(bgmTimer);
    bgmTimer = null;
  }
}

export function isSoundMuted(): boolean {
  return muted;
}

export function setSoundMuted(nextMuted: boolean): void {
  muted = nextMuted;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SOUND_MUTE_KEY, nextMuted ? '1' : '0');
    }
  } catch {
    // ignore storage errors
  }

  if (audioCtx && bgmGain && sfxGain) {
    const now = audioCtx.currentTime;
    bgmGain.gain.setTargetAtTime(nextMuted ? 0 : 0.14, now, 0.04);
    sfxGain.gain.setTargetAtTime(nextMuted ? 0 : 0.28, now, 0.04);
  }
  if (nextMuted) {
    stopBgm();
  } else {
    startBgm();
  }
}

export function toggleSoundMute(): boolean {
  setSoundMuted(!muted);
  return muted;
}

export function playSfx(effect: SoundEffect): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx || !sfxGain) return;
  if (bgmTimer === null) startBgm();

  switch (effect) {
    case 'click':
      playTone(ctx, sfxGain, 660, 0, 0.05, 'sine', 0.12);
      break;
    case 'cashIn':
      // Vivid cash register "cha-ching!" + metallic coin shimmer
      playTone(ctx, sfxGain, 987.77, 0, 0.06, 'triangle', 0.24); // B5
      playTone(ctx, sfxGain, 1318.51, 0.055, 0.08, 'triangle', 0.26); // E6
      playTone(ctx, sfxGain, 1975.53, 0.11, 0.26, 'sine', 0.28); // B6 bell ring
      playTone(ctx, sfxGain, 2637.02, 0.125, 0.24, 'sine', 0.16); // E7 shimmer
      break;
    case 'cashOut':
      // Crisp card-tap / PayNow outgoing blip + downward coin drop
      playTone(ctx, sfxGain, 659.25, 0, 0.055, 'triangle', 0.2); // E5 tap
      playTone(ctx, sfxGain, 493.88, 0.055, 0.075, 'triangle', 0.2); // B4
      playTone(ctx, sfxGain, 329.63, 0.11, 0.14, 'sine', 0.18); // E4 settle
      break;
    case 'travel':
      // Classic Singapore MRT two-tone chime
      playTone(ctx, sfxGain, 659.25, 0, 0.18, 'sine', 0.24);
      playTone(ctx, sfxGain, 523.25, 0.16, 0.3, 'sine', 0.24);
      break;
    case 'work':
      playTone(ctx, sfxGain, 523.25, 0, 0.09, 'triangle', 0.2);
      playTone(ctx, sfxGain, 659.25, 0.08, 0.1, 'triangle', 0.22);
      playTone(ctx, sfxGain, 783.99, 0.16, 0.18, 'triangle', 0.24);
      break;
    case 'event':
      playTone(ctx, sfxGain, 587.33, 0, 0.12, 'triangle', 0.2);
      playTone(ctx, sfxGain, 880.0, 0.1, 0.22, 'sine', 0.22);
      break;
    case 'happyEvent':
      playTone(ctx, sfxGain, 523.25, 0, 0.09, 'triangle', 0.2);
      playTone(ctx, sfxGain, 659.25, 0.08, 0.1, 'triangle', 0.22);
      playTone(ctx, sfxGain, 783.99, 0.16, 0.12, 'sine', 0.24);
      playTone(ctx, sfxGain, 1046.5, 0.24, 0.24, 'sine', 0.22);
      break;
    case 'negEvent':
      playTone(ctx, sfxGain, 329.63, 0, 0.14, 'triangle', 0.22);
      playTone(ctx, sfxGain, 311.13, 0.12, 0.14, 'sawtooth', 0.12);
      playTone(ctx, sfxGain, 261.63, 0.24, 0.26, 'sawtooth', 0.12);
      break;
    case 'achievement':
      playTone(ctx, sfxGain, 523.25, 0, 0.1, 'triangle', 0.22);
      playTone(ctx, sfxGain, 659.25, 0.09, 0.1, 'triangle', 0.24);
      playTone(ctx, sfxGain, 783.99, 0.18, 0.12, 'triangle', 0.24);
      playTone(ctx, sfxGain, 1046.5, 0.28, 0.34, 'triangle', 0.28);
      break;
    case 'warning':
      playTone(ctx, sfxGain, 330.0, 0, 0.14, 'sawtooth', 0.11);
      playTone(ctx, sfxGain, 277.18, 0.13, 0.2, 'sawtooth', 0.11);
      break;
  }
}
