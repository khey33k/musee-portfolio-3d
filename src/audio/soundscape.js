/**
 * Paysage sonore subtil et micro-retours tactiles synthétisés via Web Audio API.
 * Aucun fichier audio externe requis — 100% procédural, discret et désactivable en un clic.
 */
export class MuseumSoundscape {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.masterGain = null;
    this.ambientNodes = null;
  }

  _ensureContext() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;
    this.masterGain.connect(this.ctx.destination);
  }

  toggle() {
    this.setEnabled(!this.enabled);
    return this.enabled;
  }

  setEnabled(flag) {
    this.enabled = flag;
    if (flag) {
      this._ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.32, now, 0.25);
      this._startAmbientPad();
      this.playTone(528, 0.18, 0.08);
    } else if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.18);
      this._stopAmbientPad();
    }
  }

  _startAmbientPad() {
    if (!this.ctx || this.ambientNodes) return;

    // Accord chaleureux très feutré (Re / La / Fa# très doux) évoquant l'acoustique d'une grande galerie
    const freqs = [146.83, 220.0, 293.66];
    const padGain = this.ctx.createGain();
    padGain.gain.value = 0.025;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.Q.value = 0.7;

    padGain.connect(filter);
    filter.connect(this.masterGain);

    const oscs = freqs.map((f, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f + idx * 0.25;
      osc.connect(padGain);
      osc.start();
      return osc;
    });

    this.ambientNodes = { oscs, padGain, filter };
  }

  _stopAmbientPad() {
    if (!this.ambientNodes) return;
    const { oscs } = this.ambientNodes;
    setTimeout(() => {
      oscs.forEach((o) => {
        try {
          o.stop();
          o.disconnect();
        } catch {}
      });
    }, 350);
    this.ambientNodes = null;
  }

  /**
   * Note douce cristalline (enveloppe organique type marimba / verre).
   */
  playTone(freq = 440, duration = 0.22, volume = 0.08) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  playStep() {
    this.playTone(260, 0.09, 0.04);
  }

  playRoomEnter() {
    if (!this.enabled) return;
    this.playTone(392, 0.28, 0.06);
    setTimeout(() => this.playTone(523.25, 0.34, 0.055), 85);
  }

  playExhibitOpen() {
    if (!this.enabled) return;
    this.playTone(440, 0.22, 0.06);
    setTimeout(() => this.playTone(659.25, 0.3, 0.05), 65);
  }

  playMoodSwitch() {
    if (!this.enabled) return;
    this.playTone(329.63, 0.3, 0.065);
    setTimeout(() => this.playTone(493.88, 0.36, 0.05), 90);
  }
}
