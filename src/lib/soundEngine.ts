import { birthdayConfig } from "@/config/birthdayConfig";

/**
 * Procedural + Optional File-Based Magical Sound Engine.
 * Never autoplays before explicit user interaction.
 */
class MagicalSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambienceTimer: number | null = null;
  private ambienceAudio: HTMLAudioElement | null = null;
  private isMuted = true;
  private isInitialized = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.65;
      this.masterGain.connect(this.ctx.destination);
      this.isInitialized = true;
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : 0.65,
        this.ctx.currentTime,
        0.15
      );
    }

    if (this.ambienceAudio) {
      this.ambienceAudio.muted = muted;
      if (!muted && this.ambienceAudio.paused) {
        void this.ambienceAudio.play().catch(() => {});
      }
    }

    if (!muted) {
      this.ensureContext();
      this.startAmbienceLoop();
    } else {
      this.stopAmbienceLoop();
      this.stopSpeaking();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  private playCustomFile(path?: string, volume = 0.5): boolean {
    if (!path || this.isMuted || typeof window === "undefined") return false;
    try {
      const audio = new Audio(path);
      audio.volume = volume;
      void audio.play().catch(() => {});
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Soft Hogwarts-inspired celesta & warm pad ambient loop.
   */
  public startAmbienceLoop(): void {
    if (this.isMuted || typeof window === "undefined") return;

    const customAmbience = birthdayConfig.audio.customPaths.ambience;
    if (customAmbience) {
      if (!this.ambienceAudio) {
        this.ambienceAudio = new Audio(customAmbience);
        this.ambienceAudio.loop = true;
        this.ambienceAudio.volume = 0.7;
      }
      this.ambienceAudio.muted = false;
      void this.ambienceAudio.play().catch(() => {});
      return;
    }

    if (!birthdayConfig.audio.useSynthesizedAudio) return;
    if (this.ambienceTimer !== null) return;

    const ctx = this.ensureContext();
    if (!ctx) return;

    // Gentle Hedwig-like mysterious Lydian/minor celesta notes
    const motif = [
      329.63, // E4
      493.88, // B4
      466.16, // Bb4
      440.0,  // A4
      587.33, // D5
      523.25, // C5
      440.0,  // A4
      392.0,  // G4
    ];
    let step = 0;

    const triggerPulse = () => {
      if (this.isMuted || !this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const freq = motif[step % motif.length];
      step += 1;

      // Soft celesta bell tone
      const osc = this.ctx.createOscillator();
      const harm = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      harm.type = "triangle";
      harm.frequency.setValueAtTime(freq * 2, now);

      const harmGain = this.ctx.createGain();
      harmGain.gain.value = 0.14;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

      osc.connect(gain);
      harm.connect(harmGain);
      harmGain.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      harm.start(now);
      osc.stop(now + 2.7);
      harm.stop(now + 2.7);

      // Warm low pad every 4th note
      if (step % 4 === 1) {
        const pad = this.ctx.createOscillator();
        const padFilter = this.ctx.createBiquadFilter();
        const padGain = this.ctx.createGain();
        pad.type = "triangle";
        pad.frequency.setValueAtTime(freq / 2, now);
        padFilter.type = "lowpass";
        padFilter.frequency.setValueAtTime(340, now);

        padGain.gain.setValueAtTime(0.0001, now);
        padGain.gain.linearRampToValueAtTime(0.055, now + 0.9);
        padGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.8);

        pad.connect(padFilter);
        padFilter.connect(padGain);
        padGain.connect(this.masterGain);
        pad.start(now);
        pad.stop(now + 4.9);
      }
    };

    triggerPulse();
    this.ambienceTimer = window.setInterval(triggerPulse, 1450);
  }

  public stopAmbienceLoop(): void {
    if (this.ambienceTimer !== null && typeof window !== "undefined") {
      window.clearInterval(this.ambienceTimer);
      this.ambienceTimer = null;
    }
    if (this.ambienceAudio) {
      this.ambienceAudio.pause();
    }
  }

  public playChime(): void {
    if (this.isMuted) return;
    if (this.playCustomFile(birthdayConfig.audio.customPaths.chime, 0.5)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const notes = [587.33, 739.99, 880, 1174.66]; // D major 9 sparkle
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.0001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.09, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 1.4);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 1.45);
    });
  }

  public playSparkle(): void {
    if (this.isMuted) return;
    if (this.playCustomFile(birthdayConfig.audio.customPaths.sparkle, 0.45)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const freqs = [1046.5, 1318.5, 1567.98, 2093.0, 2637.02];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.045);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.045);
      gain.gain.linearRampToValueAtTime(0.06, now + idx * 0.045 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 0.7);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.75);
    });
  }

  public playPageTurn(): void {
    if (this.isMuted) return;
    if (this.playCustomFile(birthdayConfig.audio.customPaths.pageTurn, 0.45)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const bufferSize = ctx.sampleRate * 0.35;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1400, ctx.currentTime);
    filter.Q.setValueAtTime(1.8, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.14, ctx.currentTime + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.34);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start();
  }

  public playOwlHoot(): void {
    if (this.isMuted) return;
    if (this.playCustomFile(birthdayConfig.audio.customPaths.owl, 0.45)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const hoots = [
      { start: 0, dur: 0.28, f1: 540, f2: 495 },
      { start: 0.38, dur: 0.55, f1: 520, f2: 430 },
    ];

    hoots.forEach((h) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(h.f1, now + h.start);
      osc.frequency.exponentialRampToValueAtTime(h.f2, now + h.start + h.dur);
      gain.gain.setValueAtTime(0.0001, now + h.start);
      gain.gain.linearRampToValueAtTime(0.07, now + h.start + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + h.start + h.dur);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + h.start);
      osc.stop(now + h.start + h.dur + 0.05);
    });
  }

  public playUnlock(): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    // Mechanical click + ascending golden fanfare
    const now = ctx.currentTime;
    const chord = [440, 554.37, 659.25, 880, 1108.73, 1318.51];
    chord.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i < 2 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now + 0.1 + i * 0.07);
      gain.gain.setValueAtTime(0.0001, now + 0.1 + i * 0.07);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.1 + i * 0.07 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1 + i * 0.07 + 2.0);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + 0.1 + i * 0.07);
      osc.stop(now + 0.1 + i * 0.07 + 2.1);
    });
  }

  public playTrainWhistle(): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    // Rich two-blast Hogwarts Express steam whistle chord
    const tones = [
      { f: 392.0, start: 0, dur: 0.48, peak: 0.28 },
      { f: 493.88, start: 0, dur: 0.48, peak: 0.24 },
      { f: 587.33, start: 0, dur: 0.48, peak: 0.2 },
      { f: 392.0, start: 0.56, dur: 1.05, peak: 0.32 },
      { f: 493.88, start: 0.56, dur: 1.05, peak: 0.28 },
      { f: 587.33, start: 0.56, dur: 1.05, peak: 0.24 },
    ];

    tones.forEach((t) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(t.f * 0.985, now + t.start);
      osc.frequency.linearRampToValueAtTime(t.f, now + t.start + 0.08);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1850, now + t.start);

      const sustainEnd = now + t.start + t.dur * 0.65;
      gain.gain.setValueAtTime(0.0001, now + t.start);
      gain.gain.linearRampToValueAtTime(t.peak, now + t.start + 0.06);
      gain.gain.setValueAtTime(t.peak * 0.9, sustainEnd);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + t.start + t.dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + t.start);
      osc.stop(now + t.start + t.dur + 0.05);
    });
  }

  public preloadVoices(): void {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const synth = window.speechSynthesis;
      synth.getVoices();
      if ("onvoiceschanged" in synth) {
        synth.onvoiceschanged = () => {
          synth.getVoices();
        };
      }
    }
  }

  public setAmbienceDucked(ducked: boolean): void {
    if (this.ambienceAudio) {
      this.ambienceAudio.volume = ducked ? 0.15 : 0.7;
    }
  }

  public stopSpeaking(): void {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (this.ambienceAudio) {
      this.ambienceAudio.volume = 0.7;
    }
  }

  /**
   * Speaks a Hogwarts character's birthday greeting using Web Speech Synthesis,
   * assigning distinct voices, pitches, and speaking cadences per character,
   * and gently ducking background music while speaking.
   */
  public speakCharacterLine(
    characterId: "harry" | "ron" | "hermione" | "hagrid" | "dumbledore" | "dobby",
    text: string,
    onDone?: () => void
  ): void {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      onDone?.();
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();

    const cleanText = text.replace(/^"|"$/g, "");
    const utterance = new SpeechSynthesisUtterance(cleanText);

    type CharacterVoiceId =
      | "harry"
      | "ron"
      | "hermione"
      | "hagrid"
      | "dumbledore"
      | "dobby";

    const profiles: Record<
      CharacterVoiceId,
      {
        pitch: number;
        rate: number;
        group: "male" | "female" | "cute";
        matchers: RegExp[];
      }
    > = {
      hermione: {
        pitch: 1.12,
        rate: 1.0,
        group: "female",
        matchers: [
          /google uk english female|sonia|libby|hazel|kate|serena/i,
          /jenny|aria|samantha|victoria|zira|google us english/i,
        ],
      },
      hagrid: {
        pitch: 0.45,
        rate: 0.8,
        group: "male",
        matchers: [
          /microsoft david|microsoft george|microsoft brian/i,
          /david|george|daniel|mark/i,
        ],
      },
      dobby: {
        pitch: 1.9,
        rate: 1.12,
        group: "cute",
        matchers: [
          /maisie|ana/i,
          /microsoft zira|microsoft hazel|microsoft heera/i,
          /zira|hazel|heera|eva|michelle/i,
        ],
      },
      dumbledore: {
        pitch: 0.7,
        rate: 0.83,
        group: "male",
        matchers: [
          /google uk english male|microsoft george|daniel|arthur/i,
          /david|christopher|guy|mark/i,
        ],
      },
      harry: {
        pitch: 1.1,
        rate: 1.0,
        group: "male",
        matchers: [
          /microsoft ryan|google uk english male|alfie|thomas/i,
          /microsoft guy|microsoft mark|david/i,
        ],
      },
      ron: {
        pitch: 0.82,
        rate: 1.04,
        group: "male",
        matchers: [
          /microsoft mark|microsoft eric|microsoft steffan|microsoft christopher/i,
          /microsoft david|google uk english male|mark|david/i,
        ],
      },
    };

    const profile = profiles[characterId];
    utterance.pitch = profile.pitch;
    utterance.rate = profile.rate;
    utterance.volume = 1;

    const voices = synth.getVoices();
    if (voices.length > 0) {
      const englishVoices = voices.filter((v) =>
        v.lang.toLowerCase().startsWith("en")
      );
      const pool = englishVoices.length > 0 ? englishVoices : voices;

      // Strict male vs female/cute classification (including Google US English which is female)
      const knownMaleRegex =
        /\bmale\b|david|mark|george|daniel|ryan|guy|arthur|brian|oliver|eric|steffan|christopher|andrew|tony|liam|alfie|thomas|ravi|prabhat/i;
      const knownFemaleRegex =
        /female|google us english|zira|hazel|libby|sonia|samantha|victoria|aria|jenny|kate|serena|susan|heera|kalpana|eva|ana|maisie|michelle|neerja/i;

      const strictMale = pool.filter(
        (v) => knownMaleRegex.test(v.name) && !knownFemaleRegex.test(v.name)
      );
      const nonFemale = pool.filter((v) => !knownFemaleRegex.test(v.name));
      const malePool =
        strictMale.length > 0
          ? strictMale
          : nonFemale.length > 0
          ? nonFemale
          : pool;

      // For Dobby, prioritize real child voices (Maisie/Ana), otherwise local voices where pitch=1.9 works
      const childVoices = pool.filter((v) => /maisie|ana/i.test(v.name));
      const localFemale = pool.filter(
        (v) => v.localService && knownFemaleRegex.test(v.name)
      );
      const allFemale = pool.filter((v) => knownFemaleRegex.test(v.name));
      const femalePool = allFemale.length > 0 ? allFemale : pool;
      const cutePool =
        childVoices.length > 0
          ? childVoices
          : localFemale.length > 0
          ? localFemale
          : pool.filter((v) => v.localService).length > 0
          ? pool.filter((v) => v.localService)
          : femalePool;

      const allocationOrder: CharacterVoiceId[] = [
        "hermione",
        "dobby",
        "ron",
        "harry",
        "hagrid",
        "dumbledore",
      ];
      const usedURIs = new Set<string>();
      const assigned: Partial<Record<CharacterVoiceId, SpeechSynthesisVoice>> = {};

      for (const id of allocationOrder) {
        const groupPool =
          profiles[id].group === "male"
            ? malePool
            : profiles[id].group === "cute"
            ? cutePool
            : femalePool;
        const unusedInGroup = groupPool.filter(
          (v) => !usedURIs.has(v.voiceURI)
        );
        const searchPool =
          unusedInGroup.length > 0 ? unusedInGroup : groupPool;
        let picked: SpeechSynthesisVoice | undefined;

        for (const regex of profiles[id].matchers) {
          picked = searchPool.find((v) => regex.test(`${v.name} ${v.lang}`));
          if (picked) break;
        }

        if (!picked) {
          const fallbackIdx = allocationOrder.indexOf(id) % searchPool.length;
          picked = searchPool[fallbackIdx];
        }

        if (picked) {
          assigned[id] = picked;
          usedURIs.add(picked.voiceURI);
        }
      }

      if (assigned[characterId]) {
        utterance.voice = assigned[characterId];
        // Native child voices (Maisie/Ana) already sound like kids, so use lighter pitch lift
        if (
          characterId === "dobby" &&
          /maisie|ana/i.test(assigned[characterId]!.name)
        ) {
          utterance.pitch = 1.18;
          utterance.rate = 1.04;
        }
      }
    }

    if (this.ambienceAudio && !this.isMuted) {
      this.ambienceAudio.volume = 0.2;
    }

    const restore = () => {
      if (this.ambienceAudio) {
        this.ambienceAudio.volume = 0.7;
      }
      onDone?.();
    };

    utterance.onend = restore;
    utterance.onerror = restore;

    synth.speak(utterance);
  }

  public isAudioReady(): boolean {
    return this.isInitialized;
  }
}

export const soundEngine = new MagicalSoundEngine();
