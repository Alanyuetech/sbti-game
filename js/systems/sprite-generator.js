window.SBTI = window.SBTI || {};

SBTI.SpriteGenerator = {
    registerAll(scene) {
        this._registerPlayers(scene);
        this._registerNPCs(scene);
        this._registerTiles(scene);
        this._registerUI(scene);
        this._registerEntrances(scene);
    },

    _canvasToTexture(scene, key, canvas) {
        const scale = (window.SBTI && SBTI.SCALE) || 1;
        if (scale === 1) {
            scene.textures.addCanvas(key, canvas);
            return;
        }
        const scaled = document.createElement('canvas');
        scaled.width = canvas.width * scale;
        scaled.height = canvas.height * scale;
        const sctx = scaled.getContext('2d');
        sctx.imageSmoothingEnabled = false;
        sctx.mozImageSmoothingEnabled = false;
        sctx.webkitImageSmoothingEnabled = false;
        sctx.drawImage(canvas, 0, 0, scaled.width, scaled.height);
        scene.textures.addCanvas(key, scaled);
    },

    _registerPlayers(scene) {
        const colorSchemes = [
            { skin: 28, hair: 31, shirt: 2, pants: 1, shoes: 15 },
            { skin: 28, hair: 8,  shirt: 9, pants: 8, shoes: 0  },
            { skin: 28, hair: 22, shirt: 6, pants: 23, shoes: 23 },
            { skin: 28, hair: 1,  shirt: 17, pants: 16, shoes: 0 }
        ];
        const dirs = ['down','up','left','right'];
        for (let ci = 0; ci < 4; ci++) {
            for (let hi = 0; hi < 4; hi++) {
                const cs = { ...colorSchemes[ci] };
                // Vary hair color by style
                if (hi === 1) cs.hair = cs.hair; // keep
                if (hi === 3) cs.hair = -1; // bald = no hair
                dirs.forEach(dir => {
                    for (let f = 0; f < 4; f++) {
                        const key = `player_${ci}_${hi}_${dir}_${f}`;
                        const c = SBTI.SPRITES.generatePlayerFrame(dir, f, cs);
                        this._canvasToTexture(scene, key, c);
                    }
                });
            }
        }
    },

    _registerNPCs(scene) {
        const areas = SBTI.SPRITES.AREA_NAMES;
        areas.forEach(area => {
            const count = area === 'tavern' ? 1 : 3;
            for (let idx = 0; idx < count; idx++) {
                // Frame 0: normal
                const c0 = SBTI.SPRITES.generateNPC(area, idx);
                this._canvasToTexture(scene, `npc_${area}_${idx}_0`, c0);
                // Frame 1: bobbed (shift down 1px)
                const c1 = document.createElement('canvas');
                c1.width = 16; c1.height = 24;
                const ctx1 = c1.getContext('2d');
                ctx1.drawImage(c0, 0, 1);
                this._canvasToTexture(scene, `npc_${area}_${idx}_1`, c1);
            }
        });
    },

    _registerTiles(scene) {
        SBTI.SPRITES.TILE_NAMES.forEach(name => {
            const c = SBTI.SPRITES.generateTile(name);
            this._canvasToTexture(scene, `tile_${name}`, c);
        });
    },

    _registerEntrances(scene) {
        SBTI.SPRITES.AREA_NAMES.forEach(area => {
            const c = SBTI.SPRITES.generateAreaEntrance(area);
            this._canvasToTexture(scene, `entrance_${area}`, c);
        });
    },

    _registerUI(scene) {
        SBTI.SPRITES.UI_ELEMENT_NAMES.forEach(name => {
            const c = SBTI.SPRITES.generateUIElement(name);
            this._canvasToTexture(scene, `ui_${name}`, c);
        });
    }
};
