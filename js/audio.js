// Gentle To the Moon-inspired procedural piano lullaby & chimes (Web Audio API)

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.userWantsMusic = false;
    this.resumeTimer = null;
    this.timer = null;
    this.step = 0;

    // Melancholic, cozy arpeggio in D major / B minor (reminiscent of To the Moon's For River vibe)
    this.melody = [
      // Bar 1 (Dmaj7)
      { freq: 587.33, dur: 0.9 }, // D5
      { freq: 659.25, dur: 0.9 }, // E5
      { freq: 739.99, dur: 1.4 }, // F#5
      { freq: 554.37, dur: 0.9 }, // C#5
      // Bar 2 (Bm7)
      { freq: 493.88, dur: 0.9 }, // B4
      { freq: 587.33, dur: 0.9 }, // D5
      { freq: 659.25, dur: 1.4 }, // E5
      { freq: 440.00, dur: 0.9 }, // A4
      // Bar 3 (Gmaj7)
      { freq: 392.00, dur: 0.9 }, // G4
      { freq: 493.88, dur: 0.9 }, // B4
      { freq: 587.33, dur: 1.4 }, // D5
      { freq: 739.99, dur: 0.9 }, // F#5
      // Bar 4 (Asus4 -> A)
      { freq: 659.25, dur: 1.1 }, // E5
      { freq: 587.33, dur: 0.9 }, // D5
      { freq: 554.37, dur: 1.5 }, // C#5
      { freq: 440.00, dur: 1.1 }, // A4
    ];

    this.bass = [
      146.83, // D3
      123.47, // B2
      98.00,  // G2
      110.00, // A2
    ];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playPianoNote(freq, duration = 1.2, volume = 0.08, delay = 0) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.22, now);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  startMusic() {
    this.ensureContext();
    this.userWantsMusic = true;
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.scheduleNext();
  }

  scheduleNext() {
    if (!this.isPlaying) return;
    const note = this.melody[this.step % this.melody.length];
    this.playPianoNote(note.freq, note.dur * 1.4, 0.065);

    if (this.step % 4 === 0) {
      const barIndex = Math.floor((this.step % this.melody.length) / 4);
      this.playPianoNote(this.bass[barIndex], 2.8, 0.05);
    }

    this.step++;
    this.timer = window.setTimeout(() => this.scheduleNext(), 640);
  }

  stopMusic(keepPreference = false) {
    this.isPlaying = false;
    if (!keepPreference) {
      this.userWantsMusic = false;
    }
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  toggleMusic() {
    if (this.isPlaying || this.userWantsMusic) {
      if (this.resumeTimer) {
        clearTimeout(this.resumeTimer);
        this.resumeTimer = null;
      }
      this.stopMusic(false);
      return false;
    } else {
      this.startMusic();
      return true;
    }
  }

  pauseBackgroundTemporarily(ms = 2600) {
    if (this.resumeTimer) {
      clearTimeout(this.resumeTimer);
      this.resumeTimer = null;
    }
    const shouldResume = this.userWantsMusic;
    this.stopMusic(true);
    if (shouldResume) {
      this.resumeTimer = window.setTimeout(() => {
        this.resumeTimer = null;
        if (this.userWantsMusic && !this.isPlaying) {
          this.isPlaying = true;
          this.scheduleNext();
        }
      }, ms);
    }
  }

  playChime() {
    this.ensureContext();
    this.playPianoNote(739.99, 0.5, 0.07, 0);
    this.playPianoNote(880.00, 0.7, 0.07, 0.09);
  }

  playStarUnlocked() {
    this.ensureContext();
    this.playPianoNote(587.33, 0.8, 0.08, 0);
    this.playPianoNote(739.99, 0.9, 0.08, 0.12);
    this.playPianoNote(880.00, 1.0, 0.08, 0.24);
    this.playPianoNote(1174.66, 1.5, 0.09, 0.36);
  }

  playWrong() {
    this.ensureContext();
    this.playPianoNote(246.94, 0.35, 0.07, 0);
    this.playPianoNote(220.00, 0.45, 0.07, 0.1);
  }

  // Playful 8-bit chiptune rendition with the bouncy "Caribbean" chorus pulse of «Божья коровка»
  // Automatically pauses background piano while playing!
  playLadybugRiff() {
    this.ensureContext();
    this.pauseBackgroundTemporarily(2600);
    const now = this.ctx.currentTime;

    // Syncopated 8-bit "Caribbean" bass/kick pulse (dembow-ish bounce)
    const bassHits = [0.0, 0.36, 0.48, 0.72, 0.96, 1.32, 1.44, 1.68];
    for (const t of bassHits) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(110, now + t);
      osc.frequency.exponentialRampToValueAtTime(55, now + t + 0.12);
      gain.gain.setValueAtTime(0.0001, now + t);
      gain.gain.linearRampToValueAtTime(0.09, now + t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + t + 0.14);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.15);
    }

    // Catchy chorus hook cadence: "Ах, коровка божья, ах, коровка божья, расскажи мне, кто ж я..."
    const lead = [
      { f: 440.00, t: 0.00, d: 0.11 }, // А4
      { f: 493.88, t: 0.12, d: 0.11 }, // B4
      { f: 523.25, t: 0.24, d: 0.12 }, // C5
      { f: 493.88, t: 0.36, d: 0.11 }, // B4
      { f: 440.00, t: 0.48, d: 0.18 }, // A4
      { f: 440.00, t: 0.72, d: 0.11 }, // A4
      { f: 493.88, t: 0.84, d: 0.11 }, // B4
      { f: 523.25, t: 0.96, d: 0.12 }, // C5
      { f: 493.88, t: 1.08, d: 0.11 }, // B4
      { f: 440.00, t: 1.20, d: 0.18 }, // A4
      { f: 392.00, t: 1.44, d: 0.11 }, // G4
      { f: 440.00, t: 1.56, d: 0.11 }, // A4
      { f: 493.88, t: 1.68, d: 0.12 }, // B4
      { f: 440.00, t: 1.80, d: 0.28 }, // A4
    ];

    for (const n of lead) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.0001, now + n.t);
      gain.gain.linearRampToValueAtTime(0.04, now + n.t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.03);
    }
  }
}

export const sound = new SoundEngine();
