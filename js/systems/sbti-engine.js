window.SBTI = window.SBTI || {};

SBTI.SBTIEngine = class {
    constructor() {
        this.scores = {};
        this.drunkTriggered = false;
        Object.keys(SBTI.DIMENSIONS).forEach(dim => { this.scores[dim] = 0; });
    }

    applyChoice(effects) {
        for (const [dim, value] of Object.entries(effects)) {
            if (this.scores[dim] !== undefined) {
                this.scores[dim] += value;
            }
        }
    }

    getDimensionLevels() {
        const levels = {};
        for (const [dim, score] of Object.entries(this.scores)) {
            if (score <= -2) levels[dim] = 'L';
            else if (score >= 2) levels[dim] = 'H';
            else levels[dim] = 'M';
        }
        return levels;
    }

    calculateMatch(playerLevels, targetDimensions) {
        if (!targetDimensions) return 0;
        let matches = 0;
        const total = Object.keys(SBTI.DIMENSIONS).length;
        for (const dim of Object.keys(SBTI.DIMENSIONS)) {
            if (playerLevels[dim] === targetDimensions[dim]) matches++;
        }
        return Math.round((matches / total) * 100);
    }

    matchPersonality() {
        if (this.drunkTriggered) {
            const drunk = SBTI.PERSONALITIES.find(p => p.id === 'DRUNK');
            return { ...drunk, matchScore: 100 };
        }
        const levels = this.getDimensionLevels();
        let bestMatch = null;
        let bestScore = -1;
        for (const personality of SBTI.PERSONALITIES) {
            if (personality.id === 'HHHH' || personality.id === 'DRUNK') continue;
            const pct = this.calculateMatch(levels, personality.dimensions);
            if (pct > bestScore) { bestScore = pct; bestMatch = personality; }
        }
        if (bestScore < 60 || !bestMatch) {
            return { ...SBTI.PERSONALITIES.find(p => p.id === 'HHHH'), matchScore: bestScore };
        }
        return { ...bestMatch, matchScore: bestScore };
    }

    triggerDrunk() { this.drunkTriggered = true; }

    reset() {
        Object.keys(this.scores).forEach(dim => { this.scores[dim] = 0; });
        this.drunkTriggered = false;
    }

    getRadarData() {
        const levels = this.getDimensionLevels();
        return Object.entries(SBTI.DIMENSIONS).map(([dim, meta]) => ({
            label: meta.name, model: meta.model,
            value: levels[dim] === 'L' ? 1 : levels[dim] === 'M' ? 2 : 3,
            level: levels[dim]
        }));
    }
};
