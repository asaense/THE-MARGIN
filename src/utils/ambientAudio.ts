import {AUDIO_TRACKS, type AudioMoodId} from '@/src/data/audioTracks';

export type AudioSourceMode = 'external_file' | 'procedural_synth' | 'standby' | 'muted';

export interface AudioStatusSnapshot {
  mood: AudioMoodId;
  enabled: boolean;
  volume: number;
  unlocked: boolean;
  playing: boolean;
  sourceMode: AudioSourceMode;
  probedExternalAvailable: boolean;
}

interface MoodHarmonicConfig {
  bpmMs: number;
  chords: number[][];
  padGain: number;
  melodyGain: number;
  arpeggioGain: number;
  shimmerGain: number;
  cutoffHz: number;
  melodyWave: OscillatorType;
  arpeggioWave: OscillatorType;
}

const MOOD_CONFIGS: Record<AudioMoodId, MoodHarmonicConfig> = {
  'grand-archive': {
    bpmMs: 2400,
    chords: [
      [146.83, 220.0, 277.18, 329.63, 369.99, 440.0, 554.37], // Dmaj9
      [123.47, 185.0, 220.0, 293.66, 329.63, 440.0, 587.33], // Bm11
      [196.0, 246.94, 293.66, 369.99, 440.0, 587.33], // Gmaj9
      [110.0, 164.81, 220.0, 277.18, 329.63, 493.88], // A6/9
    ],
    padGain: 0.22,
    melodyGain: 0.26,
    arpeggioGain: 0.16,
    shimmerGain: 0.11,
    cutoffHz: 1750,
    melodyWave: 'triangle',
    arpeggioWave: 'sine',
  },
  foundations: {
    bpmMs: 2600,
    chords: [
      [130.81, 196.0, 246.94, 329.63, 392.0, 493.88], // Cmaj7
      [110.0, 164.81, 246.94, 261.63, 329.63, 440.0], // Am9
      [174.61, 220.0, 261.63, 329.63, 392.0, 523.25], // Fmaj9
      [196.0, 246.94, 293.66, 329.63, 440.0, 587.33], // G6/9
    ],
    padGain: 0.14,
    melodyGain: 0.34,
    arpeggioGain: 0.18,
    shimmerGain: 0.04,
    cutoffHz: 1450,
    melodyWave: 'triangle',
    arpeggioWave: 'triangle',
  },
  connection: {
    bpmMs: 2100,
    chords: [
      [164.81, 246.94, 293.66, 369.99, 493.88, 659.25], // Em9
      [130.81, 196.0, 246.94, 329.63, 493.88, 587.33], // Cmaj9
      [196.0, 293.66, 369.99, 440.0, 587.33, 739.99], // Gmaj9
      [146.83, 220.0, 293.66, 369.99, 493.88, 659.25], // D6/9
    ],
    padGain: 0.14,
    melodyGain: 0.24,
    arpeggioGain: 0.25,
    shimmerGain: 0.18,
    cutoffHz: 2100,
    melodyWave: 'sine',
    arpeggioWave: 'sine',
  },
  'writers-challenge': {
    bpmMs: 2250,
    chords: [
      [146.83, 220.0, 261.63, 329.63, 349.23, 440.0], // Dm9
      [116.54, 174.61, 220.0, 293.66, 349.23, 523.25], // Bbmaj9
      [196.0, 233.08, 293.66, 349.23, 440.0, 587.33], // Gm9
      [110.0, 164.81, 220.0, 293.66, 329.63, 440.0], // A7sus4
    ],
    padGain: 0.3,
    melodyGain: 0.25,
    arpeggioGain: 0.18,
    shimmerGain: 0.06,
    cutoffHz: 1550,
    melodyWave: 'triangle',
    arpeggioWave: 'sine',
  },
  'scholars-journal': {
    bpmMs: 2850,
    chords: [
      [174.61, 220.0, 261.63, 329.63, 392.0, 523.25], // Fmaj9
      [146.83, 220.0, 261.63, 329.63, 440.0, 523.25], // Dm9
      [116.54, 174.61, 220.0, 293.66, 392.0, 466.16], // Bbmaj7#11 -> warm F6
      [130.81, 196.0, 261.63, 329.63, 440.0, 523.25], // C6
    ],
    padGain: 0.12,
    melodyGain: 0.36,
    arpeggioGain: 0.14,
    shimmerGain: 0.05,
    cutoffHz: 1380,
    melodyWave: 'triangle',
    arpeggioWave: 'sine',
  },
};

export function clampMusicVolume(val: number): number {
  if (!Number.isFinite(val)) return 0.25;
  return Math.min(1, Math.max(0, Math.round(val * 100) / 100));
}

interface ActiveProceduralLayer {
  mood: AudioMoodId;
  gain: GainNode;
  timerId: number | null;
  padOscs: OscillatorNode[];
  stopped: boolean;
}

class EnchantedAmbientAudioEngine {
  private mood: AudioMoodId = 'grand-archive';
  private enabled = true;
  private volume = 0.25;
  private unlocked = false;
  private transitionToken = 0;

  private ctx: AudioContext | null = null;
  private activeLayer: ActiveProceduralLayer | null = null;
  private activeAudioEl: HTMLAudioElement | null = null;
  private audioFadeTimer: number | null = null;

  private probeCache = new Map<AudioMoodId, boolean>();
  private sourceMode: AudioSourceMode = 'standby';
  private listeners = new Set<(snap: AudioStatusSnapshot) => void>();

  public subscribe(listener: (snap: AudioStatusSnapshot) => void): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getSnapshot(): AudioStatusSnapshot {
    const playing = Boolean(this.enabled && this.unlocked && (this.activeLayer || this.activeAudioEl));
    return {
      mood: this.mood,
      enabled: this.enabled,
      volume: this.volume,
      unlocked: this.unlocked,
      playing,
      sourceMode: this.enabled ? this.sourceMode : 'muted',
      probedExternalAvailable: Boolean(this.probeCache.get(this.mood)),
    };
  }

  private emit() {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  public unlockFromGesture() {
    const wasUnlocked = this.unlocked;
    this.unlocked = true;
    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume();
    }
    if (!wasUnlocked) {
      void this.reconcilePlayback(true);
    } else if (this.enabled && !this.activeLayer && !this.activeAudioEl) {
      void this.reconcilePlayback(true);
    } else {
      this.emit();
    }
  }

  public updateConfig(next: {mood?: AudioMoodId; enabled?: boolean; volume?: number}) {
    const prevMood = this.mood;
    const prevEnabled = this.enabled;
    const prevVolume = this.volume;

    if (next.mood) this.mood = next.mood;
    if (typeof next.enabled === 'boolean') this.enabled = next.enabled;
    if (typeof next.volume === 'number') this.volume = clampMusicVolume(next.volume);

    const moodChanged = prevMood !== this.mood;
    const enabledChanged = prevEnabled !== this.enabled;
    const volumeChanged = prevVolume !== this.volume;

    if (!moodChanged && !enabledChanged && !volumeChanged) {
      return;
    }

    if (!this.enabled) {
      this.fadeOutAllAndStop(500);
      this.sourceMode = 'muted';
      this.emit();
      return;
    }

    if (!this.unlocked) {
      this.sourceMode = 'standby';
      this.emit();
      return;
    }

    if (moodChanged || enabledChanged || (!this.activeLayer && !this.activeAudioEl)) {
      void this.reconcilePlayback(false);
    } else if (volumeChanged) {
      this.applyLiveVolume();
      this.emit();
    }
  }

  public async probeAllSlots(): Promise<Record<AudioMoodId, boolean>> {
    const ids: AudioMoodId[] = [
      'grand-archive',
      'foundations',
      'connection',
      'writers-challenge',
      'scholars-journal',
    ];
    await Promise.all(ids.map((id) => this.checkExternalTrack(id)));
    this.emit();
    return {
      'grand-archive': Boolean(this.probeCache.get('grand-archive')),
      foundations: Boolean(this.probeCache.get('foundations')),
      connection: Boolean(this.probeCache.get('connection')),
      'writers-challenge': Boolean(this.probeCache.get('writers-challenge')),
      'scholars-journal': Boolean(this.probeCache.get('scholars-journal')),
    };
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.ctx) return this.ctx;
    const Ctx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
    if (!Ctx) return null;
    try {
      this.ctx = new Ctx();
      return this.ctx;
    } catch {
      return null;
    }
  }

  private async checkExternalTrack(mood: AudioMoodId): Promise<boolean> {
    if (this.probeCache.has(mood)) {
      return Boolean(this.probeCache.get(mood));
    }
    if (typeof window === 'undefined' || typeof fetch === 'undefined') {
      return false;
    }
    const track = AUDIO_TRACKS[mood];
    try {
      const res = await fetch(track.filePath, {method: 'HEAD'});
      const contentType = res.headers.get('content-type')?.toLowerCase() ?? '';
      const valid = res.ok && contentType.startsWith('audio/');
      this.probeCache.set(mood, valid);
      return valid;
    } catch {
      this.probeCache.set(mood, false);
      return false;
    }
  }

  private applyLiveVolume() {
    if (this.activeAudioEl) {
      this.activeAudioEl.volume = clampMusicVolume(this.volume);
    }
    if (this.activeLayer && this.ctx) {
      const targetGain = this.computeProceduralMasterGain();
      const now = this.ctx.currentTime;
      try {
        this.activeLayer.gain.gain.cancelScheduledValues(now);
        this.activeLayer.gain.gain.setValueAtTime(this.activeLayer.gain.gain.value, now);
        this.activeLayer.gain.gain.linearRampToValueAtTime(targetGain, now + 0.2);
      } catch {
        // Ignore ramp errors on closing context
      }
    }
  }

  private computeProceduralMasterGain(): number {
    // Keep procedural ambience soft and study-safe: 0.25 slider -> ~0.075 master WebAudio gain
    return clampMusicVolume(this.volume) * 0.3;
  }

  private async reconcilePlayback(immediateGesture: boolean) {
    if (!this.enabled || !this.unlocked) return;
    const token = ++this.transitionToken;
    const targetMood = this.mood;

    if (immediateGesture) {
      const ctx = this.ensureContext();
      if (ctx && ctx.state === 'suspended') {
        void ctx.resume();
      }
    }

    const hasExternal = await this.checkExternalTrack(targetMood);
    if (token !== this.transitionToken || !this.enabled || !this.unlocked) {
      return;
    }

    if (hasExternal) {
      const started = await this.startExternalTrack(targetMood, token);
      if (started || token !== this.transitionToken) return;
      this.probeCache.set(targetMood, false);
    }

    this.startProceduralTrack(targetMood);
  }

  private async startExternalTrack(mood: AudioMoodId, token: number): Promise<boolean> {
    if (typeof window === 'undefined') return false;
    const track = AUDIO_TRACKS[mood];
    const audio = new Audio(track.filePath);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;

    try {
      await audio.play();
    } catch {
      audio.pause();
      audio.src = '';
      return false;
    }

    if (token !== this.transitionToken || !this.enabled || !this.unlocked) {
      audio.pause();
      audio.src = '';
      return false;
    }

    // Fade out previous procedural or external track smoothly
    this.fadeOutProceduralLayer(this.activeLayer, 700);
    this.activeLayer = null;

    const oldAudio = this.activeAudioEl;
    if (oldAudio) {
      this.fadeOutHtmlAudio(oldAudio, 650);
    }

    this.activeAudioEl = audio;
    this.sourceMode = 'external_file';
    this.fadeInHtmlAudio(audio, clampMusicVolume(this.volume), 900);
    this.emit();
    return true;
  }

  private startProceduralTrack(mood: AudioMoodId) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    if (this.activeAudioEl) {
      this.fadeOutHtmlAudio(this.activeAudioEl, 650);
      this.activeAudioEl = null;
    }

    if (this.activeLayer && this.activeLayer.mood === mood && !this.activeLayer.stopped) {
      this.applyLiveVolume();
      this.sourceMode = 'procedural_synth';
      this.emit();
      return;
    }

    if (this.activeLayer) {
      this.fadeOutProceduralLayer(this.activeLayer, 800);
      this.activeLayer = null;
    }

    const cfg = MOOD_CONFIGS[mood];
    const now = ctx.currentTime;

    const layerGain = ctx.createGain();
    layerGain.gain.setValueAtTime(0.0001, now);
    layerGain.gain.linearRampToValueAtTime(Math.max(0.0001, this.computeProceduralMasterGain()), now + 1.25);

    const lowPass = ctx.createBiquadFilter();
    lowPass.type = 'lowpass';
    lowPass.frequency.setValueAtTime(cfg.cutoffHz, now);
    lowPass.Q.setValueAtTime(0.65, now);

    // Gentle Enchanted Archive wooden hall echo
    const delay = ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.42, now);
    const feedback = ctx.createGain();
    feedback.gain.setValueAtTime(0.24, now);
    const echoFilter = ctx.createBiquadFilter();
    echoFilter.type = 'lowpass';
    echoFilter.frequency.setValueAtTime(980, now);

    lowPass.connect(layerGain);
    lowPass.connect(delay);
    delay.connect(echoFilter);
    echoFilter.connect(feedback);
    feedback.connect(delay);
    echoFilter.connect(layerGain);
    layerGain.connect(ctx.destination);

    const padOscs: OscillatorNode[] = [];
    const initialChord = cfg.chords[0];

    // Two soft warm pad voices shifting gently across chords
    const padGainNode = ctx.createGain();
    padGainNode.gain.setValueAtTime(cfg.padGain, now);
    padGainNode.connect(lowPass);

    const padOsc1 = ctx.createOscillator();
    padOsc1.type = 'sine';
    padOsc1.frequency.setValueAtTime(initialChord[0], now);
    padOsc1.connect(padGainNode);
    padOsc1.start(now);
    padOscs.push(padOsc1);

    const padOsc2 = ctx.createOscillator();
    padOsc2.type = 'sine';
    padOsc2.frequency.setValueAtTime(initialChord[1], now);
    padOsc2.connect(padGainNode);
    padOsc2.start(now);
    padOscs.push(padOsc2);

    const layer: ActiveProceduralLayer = {
      mood,
      gain: layerGain,
      timerId: null,
      padOscs,
      stopped: false,
    };

    let stepIndex = 0;

    const scheduleStep = () => {
      if (layer.stopped || !this.ctx || !this.enabled) return;
      const t = this.ctx.currentTime;
      const chordIdx = Math.floor(stepIndex / 4) % cfg.chords.length;
      const subStep = stepIndex % 4;
      const chord = cfg.chords[chordIdx];

      // Smoothly glide warm pad to root + fifth of current chord
      if (subStep === 0) {
        padOsc1.frequency.setTargetAtTime(chord[0], t, 0.45);
        padOsc2.frequency.setTargetAtTime(chord[1], t, 0.45);
      }

      // Soft felt piano / harp primary note
      const mainFreq = chord[(subStep + chordIdx) % chord.length];
      this.triggerSoftNote(
        this.ctx,
        lowPass,
        mainFreq,
        cfg.melodyWave,
        cfg.melodyGain,
        t + 0.02,
        subStep === 0 ? 2.4 : 1.7
      );

      // Secondary delicate harp / celesta arpeggio figure
      const arpFreq = chord[(subStep * 2 + 2) % chord.length];
      this.triggerSoftNote(
        this.ctx,
        lowPass,
        arpFreq,
        cfg.arpeggioWave,
        cfg.arpeggioGain,
        t + (cfg.bpmMs / 1000) * 0.48,
        1.45
      );

      // Occasional high ethereal celesta harmonic on step 2
      if (subStep === 2 && cfg.shimmerGain > 0.05) {
        const highFreq = chord[chord.length - 1] * 2;
        this.triggerSoftNote(
          this.ctx,
          lowPass,
          highFreq,
          'sine',
          cfg.shimmerGain,
          t + (cfg.bpmMs / 1000) * 0.25,
          1.9
        );
      }

      stepIndex += 1;
    };

    scheduleStep();
    layer.timerId = window.setInterval(scheduleStep, cfg.bpmMs);

    this.activeLayer = layer;
    this.sourceMode = 'procedural_synth';
    this.emit();
  }

  private triggerSoftNote(
    ctx: AudioContext,
    dest: AudioNode,
    freq: number,
    wave: OscillatorType,
    peakGain: number,
    startTime: number,
    durationSec: number
  ) {
    try {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, startTime);

      env.gain.setValueAtTime(0.0001, startTime);
      env.gain.linearRampToValueAtTime(peakGain, startTime + 0.075);
      env.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

      osc.connect(env);
      env.connect(dest);
      osc.start(startTime);
      osc.stop(startTime + durationSec + 0.08);
    } catch {
      // Ignore Web Audio scheduling errors when context closes
    }
  }

  private fadeOutProceduralLayer(layer: ActiveProceduralLayer | null, fadeMs: number) {
    if (!layer || layer.stopped) return;
    layer.stopped = true;
    if (layer.timerId !== null) {
      window.clearInterval(layer.timerId);
      layer.timerId = null;
    }

    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const fadeSec = Math.max(0.15, fadeMs / 1000);
    try {
      layer.gain.gain.cancelScheduledValues(now);
      layer.gain.gain.setValueAtTime(Math.max(0.0001, layer.gain.gain.value), now);
      layer.gain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
    } catch {
      // Ignore gain ramp errors
    }

    window.setTimeout(() => {
      layer.padOscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Already stopped
        }
      });
      try {
        layer.gain.disconnect();
      } catch {
        // Already disconnected
      }
    }, fadeMs + 120);
  }

  private fadeInHtmlAudio(audio: HTMLAudioElement, targetVol: number, durationMs: number) {
    if (this.audioFadeTimer !== null) {
      window.clearInterval(this.audioFadeTimer);
    }
    const steps = 18;
    const stepMs = Math.max(20, Math.round(durationMs / steps));
    let currentStep = 0;
    this.audioFadeTimer = window.setInterval(() => {
      currentStep += 1;
      if (audio !== this.activeAudioEl || !this.enabled) {
        if (this.audioFadeTimer !== null) {
          window.clearInterval(this.audioFadeTimer);
          this.audioFadeTimer = null;
        }
        return;
      }
      const ratio = Math.min(1, currentStep / steps);
      audio.volume = clampMusicVolume(targetVol * ratio);
      if (currentStep >= steps && this.audioFadeTimer !== null) {
        window.clearInterval(this.audioFadeTimer);
        this.audioFadeTimer = null;
      }
    }, stepMs);
  }

  private fadeOutHtmlAudio(audio: HTMLAudioElement, durationMs: number) {
    const startVol = audio.volume;
    const steps = 14;
    const stepMs = Math.max(20, Math.round(durationMs / steps));
    let currentStep = 0;
    const timer = window.setInterval(() => {
      currentStep += 1;
      const ratio = Math.max(0, 1 - currentStep / steps);
      audio.volume = Math.max(0, Math.min(1, startVol * ratio));
      if (currentStep >= steps) {
        window.clearInterval(timer);
        audio.pause();
        audio.src = '';
      }
    }, stepMs);
  }

  private fadeOutAllAndStop(fadeMs: number) {
    this.transitionToken += 1;
    if (this.audioFadeTimer !== null) {
      window.clearInterval(this.audioFadeTimer);
      this.audioFadeTimer = null;
    }
    if (this.activeAudioEl) {
      this.fadeOutHtmlAudio(this.activeAudioEl, fadeMs);
      this.activeAudioEl = null;
    }
    if (this.activeLayer) {
      this.fadeOutProceduralLayer(this.activeLayer, fadeMs);
      this.activeLayer = null;
    }
  }
}

export const ambientAudio = new EnchantedAmbientAudioEngine();
