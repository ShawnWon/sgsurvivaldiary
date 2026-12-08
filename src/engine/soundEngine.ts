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

// Peranakan / Nyonya Joget-Kroncong BGM loop in G Major (warm accordion chords + plucked gambus/kroncong melody + soft rebana pulse)
const NYONYA_CHORDS: { bass: number; strum: number[] }[] = [
  { bass: 98.0, strum: [196.0, 246.94, 293.66, 392.0] }, // G
  { bass: 146.83, strum: [220.0, 293.66, 369.99, 440.0] }, // D7
  { bass: 164.81, strum: [196.0, 246.94, 329.63, 392.0] }, // Em
  { bass: 130.81, strum: [196.0, 261.63, 329.63, 392.0] }, // C
  { bass: 146.83, strum: [220.0, 293.66, 369.99, 440.0] }, // D7
  { bass: 98.0, strum: [196.0, 246.94, 293.66, 392.0] }, // G
];

// 24-step (6 bars x 4 beats) nostalgic Peranakan pentatonic melody with F# grace notes
const NYONYA_MELODY: { freq: number; grace?: number }[] = [
  { freq: 392.0, grace: 369.99 }, // G4 (F#4 grace)
  { freq: 493.88 }, // B4
  { freq: 587.33 }, // D5
  { freq: 659.25 }, // E5
  { freq: 587.33, grace: 659.25 }, // D5
  { freq: 493.88 }, // B4
  { freq: 440.0 }, // A4
  { freq: 0 },
  { freq: 493.88, grace: 440.0 }, // B4
  { freq: 587.33 }, // D5
  { freq: 659.25 }, // E5
  { freq: 783.99 }, // G5
  { freq: 659.25 }, // E5
  { freq: 587.33 }, // D5
  { freq: 493.88 }, // B4
  { freq: 0 },
  { freq: 440.0, grace: 392.0 }, // A4
  { freq: 493.88 }, // B4
  { freq: 587.33 }, // D5
  { freq: 440.0 }, // A4
  { freq: 392.0, grace: 369.99 }, // G4
  { freq: 493.88 }, // B4
  { freq: 392.0 }, // G4
  { freq: 0 },
];

function playPluck(
  ctx: AudioContext,
  target: GainNode,
  freq: number,
  startOffset: number,
  duration: number,
  peakGain = 0.13
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const env = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, now);
  overtone.type = 'sine';
  overtone.frequency.setValueAtTime(freq * 2, now);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2400, now);
  filter.frequency.exponentialRampToValueAtTime(650, now + duration);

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
  peakGain = 0.14
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq * 1.45, now);
  osc.frequency.exponentialRampToValueAtTime(freq, now + 0.07);

  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(peakGain, now + 0.008);
  env.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

  osc.connect(env);
  env.connect(target);
  osc.start(now);
  osc.stop(now + 0.24);
}

function scheduleBgmTick(): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx || !bgmGain || ctx.state !== 'running') return;

  const barIdx = Math.floor(bgmStep / 4) % NYONYA_CHORDS.length;
  const barStep = bgmStep % 4;
  const chord = NYONYA_CHORDS[barIdx];

  // Warm Joget rebana bass + kroncong ukulele/guitar strum
  if (barStep === 0) {
    playRebanaTap(ctx, bgmGain, chord.bass, 0, 0.16);
    chord.strum.forEach((f, idx) => {
      playTone(ctx, bgmGain!, f, idx * 0.025, 0.85, 'triangle', 0.048);
    });
  } else if (barStep === 1) {
    // Syncopated Joget offbeat strum
    chord.strum.slice(1).forEach((f, idx) => {
      playTone(ctx, bgmGain!, f, 0.12 + idx * 0.02, 0.32, 'sine', 0.036);
    });
  } else if (barStep === 2) {
    playRebanaTap(ctx, bgmGain, chord.bass * 1.5, 0, 0.11);
    playRebanaTap(ctx, bgmGain, chord.bass, 0.18, 0.12);
  } else if (barStep === 3) {
    chord.strum.slice(0, 3).forEach((f, idx) => {
      playTone(ctx, bgmGain!, f, idx * 0.02, 0.38, 'triangle', 0.038);
    });
  }

  const note = NYONYA_MELODY[bgmStep % NYONYA_MELODY.length];
  if (note.freq > 0) {
    if (note.grace) {
      playPluck(ctx, bgmGain, note.grace, 0, 0.09, 0.075);
      playPluck(ctx, bgmGain, note.freq, 0.06, 0.42, 0.125);
    } else {
      playPluck(ctx, bgmGain, note.freq, 0.02, 0.42, 0.12);
    }
  }

  bgmStep = (bgmStep + 1) % NYONYA_MELODY.length;
}

export function startBgm(): void {
  if (typeof window === 'undefined' || muted) return;
  getAudioContext();
  if (bgmTimer !== null) return;
  scheduleBgmTick();
  bgmTimer = window.setInterval(scheduleBgmTick, 390);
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
      playTone(ctx, sfxGain, 880, 0, 0.09, 'triangle', 0.22);
      playTone(ctx, sfxGain, 1174.66, 0.07, 0.16, 'triangle', 0.24);
      break;
    case 'cashOut':
      playTone(ctx, sfxGain, 523.25, 0, 0.08, 'sine', 0.18);
      playTone(ctx, sfxGain, 392.0, 0.06, 0.12, 'sine', 0.16);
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
