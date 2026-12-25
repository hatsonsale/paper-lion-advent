// Gentle To the Moon-inspired procedural piano lullaby & chimes (Web Audio API)

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.userWantsMusic = false;
    this.resumeTimer = null;
    this.timer = null;
    this.step = 0;
    this.activeRiffNodes = [];
    this.track = 'feliz'; // Joyful 8-bit Feliz Navidad (J. Feliciano) for Christmas!

    // 8-bit Feliz Navidad (Key of D Major, 8th-note steps at ~150 BPM = 200ms/step)
    const R = 0;
    const D4 = 293.66, E4 = 329.63, Fs4 = 369.99, G4 = 392.00, A4 = 440.00, B4 = 493.88;
    const Cs5 = 554.37, D5 = 587.33, E5 = 659.25, Fs5 = 739.99;
    const D2 = 73.42, G2 = 98.00, A2 = 110.00, D3 = 146.83, E3 = 164.81, G3 = 196.00;

    // 128 eighth-note steps (16 bars: Chorus "Feliz Navidad" x2 + "I wanna wish you a Merry Christmas"!)
    this.felizLead = [
      // Bar 1-2: "Fe-liz Na-vi-dad" (G -> A)
      A4, D5, Cs5, D5, B4, R, R, R,
      R, R, R, R, R, R, R, R,
      // Bar 3-4: "Fe-liz Na-vi-dad" (A -> D)
      A4, B4, A4, G4, Fs4, R, R, R,
      R, R, R, R, R, R, R, R,
      // Bar 5-6: "Fe-liz Na-vi-dad, prós-pe-ro a-ño y" (G -> A)
      A4, D5, Cs5, D5, B4, R, B4, B4,
      B4, A4, A4, G4, Fs4, E4, D4, R,
      // Bar 7-8: "fe-li-ci-dad!" (D)
      R, R, D4, E4, Fs4, A4, D5, R,
      R, R, R, R, R, R, R, R,
      // Bar 9-10: "I wan-na wish you a Mer-ry Christ-mas" (G)
      D5, D5, D5, Fs5, Fs5, E5, D5, B4,
      B4, R, R, R, R, R, R, R,
      // Bar 11-12: "I wan-na wish you a Mer-ry Christ-mas" (A -> D)
      Cs5, Cs5, Cs5, E5, E5, D5, Cs5, A4,
      A4, R, R, R, R, R, R, R,
      // Bar 13-14: "I wan-na wish you a Mer-ry Christ-mas" (G)
      D5, D5, D5, Fs5, Fs5, E5, D5, B4,
      B4, R, B4, B4, A4, A4, G4, Fs4,
      // Bar 15-16: "from the bot-tom of my heart!" (A -> D)
      E4, R, D4, R, R, R, D5, R,
      R, R, R, R, R, R, R, R,
    ];

    // Bouncy Latin bass pattern per bar (G -> A -> D -> D)
    const barChords = [
      G2, A2, D2, D2,
      G2, A2, D2, D2,
      G2, G2, A2, D2,
      G2, A2, D2, D2,
    ];
    this.felizBass = [];
    for (const root of barChords) {
      const fifth = root === G2 ? D3 : root === A2 ? E3 : A2;
      this.felizBass.push(root, R, R, fifth, R, R, root, fifth);
    }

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

  playChipNote(freq, duration = 0.16, type = 'square', volume = 0.045) {
    if (!this.ctx || !freq) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(type === 'square' ? 2100 : 900, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playMaraca(accent = false) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.03);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(5200, now);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(accent ? 0.028 : 0.014, now);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.03);
    src.connect(hp);
    hp.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
  }

  scheduleNext() {
    if (!this.isPlaying) return;

    if (this.track === 'feliz') {
      const idx = this.step % this.felizLead.length;
      const lead = this.felizLead[idx];
      const bass = this.felizBass[idx];
      if (lead) this.playChipNote(lead, 0.21, 'square', 0.036);
      if (bass) this.playChipNote(bass, 0.24, 'triangle', 0.065);
      if (idx % 2 === 1) this.playMaraca(idx % 4 === 3);
      this.step++;
      this.timer = window.setTimeout(() => this.scheduleNext(), 195);
      return;
    }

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

  stopLadybugRiff() {
    for (const node of this.activeRiffNodes) {
      try {
        node.stop();
      } catch {
        // already stopped
      }
    }
    this.activeRiffNodes = [];
  }

  // Full ~10-second 8-bit chiptune chorus of «Божья коровка»
  // (Caribbean dembow bounce + bass + choir pad + 4-phrase lead melody)
  // Automatically pauses background piano while playing!
  playLadybugRiff() {
    this.ensureContext();
    this.stopLadybugRiff();
    const totalDur = 9.8;
    this.pauseBackgroundTemporarily(Math.ceil((totalDur + 0.4) * 1000));

    const now = this.ctx.currentTime;
    const beat = 0.30; // ~100 BPM half-beat bounce (1 bar = 1.2s, 8 bars = 9.6s)

    // Helper to track oscillators so re-clicking never overlaps
    const track = (node) => {
      this.activeRiffNodes.push(node);
      return node;
    };

    // 1. Soft 8-bit choir pad chords (Am -> F -> Dm -> E7, x2)
    const chords = [
      { notes: [220.0, 261.63, 329.63], t: 0.0, d: 2.35 },  // Am
      { notes: [174.61, 220.0, 261.63], t: 2.4, d: 2.35 },  // F
      { notes: [146.83, 220.0, 293.66], t: 4.8, d: 2.35 },  // Dm
      { notes: [164.81, 207.65, 246.94], t: 7.2, d: 2.40 }, // E
    ];
    for (const ch of chords) {
      for (const freq of ch.notes) {
        const osc = track(this.ctx.createOscillator());
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + ch.t);
        gain.gain.setValueAtTime(0.0001, now + ch.t);
        gain.gain.linearRampToValueAtTime(0.022, now + ch.t + 0.12);
        gain.gain.setValueAtTime(0.02, now + ch.t + ch.d - 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0006, now + ch.t + ch.d);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + ch.t);
        osc.stop(now + ch.t + ch.d + 0.02);
      }
    }

    // 2. Bouncy Caribbean / dembow 8-bit drums + bassline across 8 bars (9.6s)
    const bassRoots = [110.0, 110.0, 87.31, 87.31, 73.42, 73.42, 82.41, 82.41];
    for (let bar = 0; bar < 8; bar++) {
      const barT = bar * 1.2;
      const root = bassRoots[bar];

      // Kick + bass hits (1, and-of-2, 3, and-of-4 -> classic bouncy groove)
      const groove = [
        { off: 0.00, f: root, kick: true },
        { off: 0.45, f: root * 1.5, kick: false },
        { off: 0.60, f: root, kick: true },
        { off: 0.90, f: root * 1.25, kick: false },
      ];
      for (const hit of groove) {
        const t = now + barT + hit.off;
        // Bass synth
        const bOsc = track(this.ctx.createOscillator());
        const bGain = this.ctx.createGain();
        bOsc.type = 'triangle';
        bOsc.frequency.setValueAtTime(hit.f, t);
        bGain.gain.setValueAtTime(0.0001, t);
        bGain.gain.linearRampToValueAtTime(0.075, t + 0.01);
        bGain.gain.exponentialRampToValueAtTime(0.0008, t + 0.18);
        bOsc.connect(bGain);
        bGain.connect(this.ctx.destination);
        bOsc.start(t);
        bOsc.stop(t + 0.2);

        // Kick thump
        if (hit.kick) {
          const kOsc = track(this.ctx.createOscillator());
          const kGain = this.ctx.createGain();
          kOsc.type = 'sine';
          kOsc.frequency.setValueAtTime(135, t);
          kOsc.frequency.exponentialRampToValueAtTime(42, t + 0.11);
          kGain.gain.setValueAtTime(0.09, t);
          kGain.gain.exponentialRampToValueAtTime(0.0008, t + 0.12);
          kOsc.connect(kGain);
          kGain.connect(this.ctx.destination);
          kOsc.start(t);
          kOsc.stop(t + 0.13);
        }
      }

      // Snare / rim click on the syncopated dembow beats (0.45s & 1.05s)
      for (const sOff of [0.45, 1.05]) {
        const t = now + barT + sOff;
        const sOsc = track(this.ctx.createOscillator());
        const sGain = this.ctx.createGain();
        sOsc.type = 'square';
        sOsc.frequency.setValueAtTime(320, t);
        sOsc.frequency.exponentialRampToValueAtTime(120, t + 0.06);
        sGain.gain.setValueAtTime(0.025, t);
        sGain.gain.exponentialRampToValueAtTime(0.0008, t + 0.07);
        sOsc.connect(sGain);
        sGain.connect(this.ctx.destination);
        sOsc.start(t);
        sOsc.stop(t + 0.08);
      }
    }

    // 3. Full 4-phrase catchy 8-bit chorus lead melody (9.6 seconds!)
    const lead = [
      // Phrase 1: "Ах, коровка божья, ах, коровка божья"
      { f: 440.00, t: 0.00, d: 0.14 }, { f: 493.88, t: 0.15, d: 0.14 },
      { f: 523.25, t: 0.30, d: 0.16 }, { f: 493.88, t: 0.48, d: 0.14 },
      { f: 440.00, t: 0.62, d: 0.28 }, { f: 392.00, t: 0.94, d: 0.18 },
      { f: 440.00, t: 1.20, d: 0.14 }, { f: 493.88, t: 1.35, d: 0.14 },
      { f: 523.25, t: 1.50, d: 0.16 }, { f: 493.88, t: 1.68, d: 0.14 },
      { f: 440.00, t: 1.82, d: 0.36 },

      // Phrase 2: "Расскажи мне, кто ж я, расскажи мне, кто же я"
      { f: 523.25, t: 2.40, d: 0.14 }, { f: 587.33, t: 2.55, d: 0.14 },
      { f: 659.25, t: 2.70, d: 0.18 }, { f: 587.33, t: 2.90, d: 0.14 },
      { f: 523.25, t: 3.06, d: 0.28 }, { f: 440.00, t: 3.36, d: 0.16 },
      { f: 523.25, t: 3.60, d: 0.14 }, { f: 587.33, t: 3.75, d: 0.14 },
      { f: 659.25, t: 3.90, d: 0.18 }, { f: 587.33, t: 4.10, d: 0.14 },
      { f: 523.25, t: 4.26, d: 0.36 },

      // Phrase 3: "Знаю, во мне искра, что не всем дарована"
      { f: 587.33, t: 4.80, d: 0.14 }, { f: 587.33, t: 4.96, d: 0.14 },
      { f: 659.25, t: 5.12, d: 0.16 }, { f: 587.33, t: 5.30, d: 0.14 },
      { f: 523.25, t: 5.46, d: 0.20 }, { f: 493.88, t: 5.70, d: 0.22 },
      { f: 440.00, t: 6.00, d: 0.14 }, { f: 493.88, t: 6.16, d: 0.14 },
      { f: 523.25, t: 6.32, d: 0.16 }, { f: 587.33, t: 6.50, d: 0.18 },
      { f: 523.25, t: 6.72, d: 0.34 },

      // Phrase 4: "Отчего же жизнь моя будто заколдована..."
      { f: 493.88, t: 7.20, d: 0.14 }, { f: 523.25, t: 7.36, d: 0.14 },
      { f: 587.33, t: 7.52, d: 0.16 }, { f: 523.25, t: 7.70, d: 0.14 },
      { f: 493.88, t: 7.86, d: 0.20 }, { f: 415.30, t: 8.10, d: 0.22 }, // G#4 dramatic minor turn!
      { f: 440.00, t: 8.40, d: 0.16 }, { f: 493.88, t: 8.58, d: 0.16 },
      { f: 523.25, t: 8.76, d: 0.18 }, { f: 493.88, t: 8.96, d: 0.18 },
      { f: 440.00, t: 9.16, d: 0.52 },
    ];

    for (const n of lead) {
      const osc = track(this.ctx.createOscillator());
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.0001, now + n.t);
      gain.gain.linearRampToValueAtTime(0.038, now + n.t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.03);
    }
  }
}

export const sound = new SoundEngine();
