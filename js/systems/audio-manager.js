window.SBTI = window.SBTI || {};

SBTI.AudioManager = class {
    constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.bgmGain = null;
        this.currentBGM = null;
        this.initialized = false;
        this.muted = false;
    }

    init() {
        if (this.initialized) return;
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
            this.masterGain = this.ctx.createGain();
            this.masterGain.gain.value = 0.25;
            this.masterGain.connect(this.ctx.destination);
            this.bgmGain = this.ctx.createGain();
            this.bgmGain.gain.value = 0.4;
            this.bgmGain.connect(this.masterGain);
            this.initialized = true;
        } catch (e) {
            console.warn('Audio not available:', e);
        }
    }

    _playTone(freq, dur, type, target, vol) {
        if (!this.initialized || this.muted) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = type || 'square';
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(vol || 0.15, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.connect(g);
        g.connect(target || this.masterGain);
        osc.start(t);
        osc.stop(t + dur);
    }

    playBGM(name) {
        this.stopBGM();
        if (!this.initialized) return;
        const melodies = {
            title: {
                notes: [
                    523,587,659,784, 659,587,523,440,
                    523,659,784,880, 784,659,523,659,
                    440,523,587,659, 523,440,392,440,
                    523,659,784,659, 523,587,523,0
                ],
                tempo: 0.15, type: 'square'
            },
            town: {
                notes: [
                    330,392,440,392, 330,294,262,294,
                    330,392,440,523, 440,392,330,392,
                    294,330,392,330, 294,262,247,262,
                    294,330,392,440, 392,330,294,330
                ],
                tempo: 0.2, type: 'triangle'
            },
            dialogue: {
                notes: [
                    262,330,392,330, 262,0,262,330,
                    349,330,262,0, 294,349,440,349,
                    294,0,262,294, 330,262,0,0
                ],
                tempo: 0.3, type: 'sine'
            },
            result: {
                notes: [
                    523,523,587,659, 784,880,784,659,
                    880,988,880,784, 659,784,880,1047,
                    880,784,659,784, 880,1047,880,784,
                    1047,988,880,784, 659,784,880,1047
                ],
                tempo: 0.12, type: 'square'
            }
        };
        const m = melodies[name];
        if (!m) return;
        let idx = 0;
        const playNext = () => {
            if (this.currentBGM !== name) return;
            const freq = m.notes[idx % m.notes.length];
            if (freq > 0) this._playTone(freq, m.tempo * 0.9, m.type, this.bgmGain, 0.1);
            idx++;
            this.currentBGM = name;
            this._bgmTimer = setTimeout(playNext, m.tempo * 1000);
        };
        this.currentBGM = name;
        playNext();
    }

    stopBGM() {
        if (this._bgmTimer) { clearTimeout(this._bgmTimer); this._bgmTimer = null; }
        this.currentBGM = null;
    }

    playSFX(name) {
        if (!this.initialized) return;
        const now = this.ctx.currentTime;
        switch (name) {
            case 'select':
                this._playTone(660, 0.06, 'square', null, 0.15);
                break;
            case 'confirm':
                this._playTone(523, 0.07, 'square', null, 0.15);
                setTimeout(() => this._playTone(659, 0.07, 'square', null, 0.15), 70);
                setTimeout(() => this._playTone(784, 0.12, 'square', null, 0.15), 140);
                break;
            case 'step':
                this._playTone(80 + Math.random() * 40, 0.04, 'triangle', null, 0.05);
                break;
            case 'discover':
                this._playTone(440, 0.08, 'square', null, 0.12);
                setTimeout(() => this._playTone(660, 0.08, 'square', null, 0.12), 80);
                setTimeout(() => this._playTone(880, 0.15, 'square', null, 0.12), 160);
                break;
            case 'text':
                this._playTone(400 + Math.random() * 100, 0.03, 'square', null, 0.05);
                break;
            case 'fanfare':
                [523,659,784,1047].forEach((f, i) => {
                    setTimeout(() => this._playTone(f, 0.2, 'square', null, 0.15), i * 150);
                });
                break;
        }
    }

    toggleMute() {
        this.muted = !this.muted;
        if (this.masterGain) this.masterGain.gain.value = this.muted ? 0 : 0.25;
    }
};

SBTI.audio = new SBTI.AudioManager();
