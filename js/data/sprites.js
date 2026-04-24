window.SBTI = window.SBTI || {};

// 32-color GBA-style palette
SBTI.PALETTE = [
    '#1a1c2c', '#5d275d', '#b13e53', '#ef7d57',
    '#ffcd75', '#a7f070', '#38b764', '#257179',
    '#29366f', '#3b5dc9', '#41a6f6', '#73eff7',
    '#f4f4f4', '#94b0c2', '#566c86', '#333c57',
    '#2c2137', '#764462', '#d77355', '#f5b964',
    '#c4a65a', '#7daa52', '#2d7d42', '#1e5a6e',
    '#1e3a5f', '#3060a0', '#5cacee', '#a0d8ef',
    '#e8d4a0', '#c0a060', '#804020', '#602010'
];

SBTI.SPRITES = {};

// ---------------------------------------------------------------------------
// Helper: draw a single pixel at (x, y) using a palette index
// ---------------------------------------------------------------------------
SBTI.SPRITES._drawPixel = function (ctx, x, y, colorIdx) {
    ctx.fillStyle = SBTI.PALETTE[colorIdx];
    ctx.fillRect(x, y, 1, 1);
};

// ---------------------------------------------------------------------------
// Helper: create a canvas of given size
// ---------------------------------------------------------------------------
SBTI.SPRITES._createCanvas = function (w, h) {
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
};

// ---------------------------------------------------------------------------
// Helper: fill entire canvas with one palette color
// ---------------------------------------------------------------------------
SBTI.SPRITES._fillAll = function (ctx, w, h, colorIdx) {
    ctx.fillStyle = SBTI.PALETTE[colorIdx];
    ctx.fillRect(0, 0, w, h);
};

// ---------------------------------------------------------------------------
// Helper: draw a filled rectangle with a palette color
// ---------------------------------------------------------------------------
SBTI.SPRITES._fillRect = function (ctx, x, y, w, h, colorIdx) {
    ctx.fillStyle = SBTI.PALETTE[colorIdx];
    ctx.fillRect(x, y, w, h);
};

// ---------------------------------------------------------------------------
// Helper: draw a 1-pixel-wide outlined rectangle
// ---------------------------------------------------------------------------
SBTI.SPRITES._strokeRect = function (ctx, x, y, w, h, colorIdx) {
    ctx.strokeStyle = SBTI.PALETTE[colorIdx];
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
};

// ---------------------------------------------------------------------------
// Helper: draw a row of pixels from an array of palette indices (null = skip)
// ---------------------------------------------------------------------------
SBTI.SPRITES._drawRow = function (ctx, startX, y, indices) {
    for (var i = 0; i < indices.length; i++) {
        if (indices[i] !== null && indices[i] !== undefined) {
            SBTI.SPRITES._drawPixel(ctx, startX + i, y, indices[i]);
        }
    }
};

// ---------------------------------------------------------------------------
// Helper: mirror a row of indices horizontally (for symmetry)
// ---------------------------------------------------------------------------
SBTI.SPRITES._mirrorRow = function (indices) {
    var out = [];
    var len = indices.length;
    for (var i = 0; i < len; i++) {
        out[i] = indices[len - 1 - i];
    }
    return out;
};

// ===========================================================================
// 1. PLAYER FRAME GENERATOR
// ===========================================================================
SBTI.SPRITES.generatePlayerFrame = function (direction, frame, colorScheme) {
    var P = SBTI.PALETTE;
    var dp = SBTI.SPRITES._drawPixel;
    var c = SBTI.SPRITES._createCanvas(16, 24);
    var ctx = c.getContext('2d');

    // Map named colors to palette indices
    var skin   = colorScheme.skin   !== undefined ? colorScheme.skin   : 12; // #f4f4f4
    var hair   = colorScheme.hair   !== undefined ? colorScheme.hair   : 8;  // #29366f
    var shirt  = colorScheme.shirt  !== undefined ? colorScheme.shirt  : 9;  // #3b5dc9
    var pants  = colorScheme.pants  !== undefined ? colorScheme.pants  : 15; // #333c57
    var shoes  = colorScheme.shoes  !== undefined ? colorScheme.shoes  : 30; // #804020
    var eyeCol = 0;   // darkest - eyes
    var skinSh = 13;  // skin shadow (#94b0c2)
    var hairSh = 16;  // hair shadow (#2c2137)

    // Animation offsets for legs based on frame
    // frame 0 = standing, 1 = walk1, 2 = standing, 3 = walk2
    var legOffsets;
    switch (frame) {
        case 1: legOffsets = { left: -1, right: 1 }; break;
        case 3: legOffsets = { left: 1, right: -1 }; break;
        default: legOffsets = { left: 0, right: 0 }; break;
    }

    if (direction === 'down') {
        // -- HEAD (rows 0-7) --
        // Hair top (rows 0-2): rounded
        // Row 0: hair dome
        dp(ctx, 6, 0, hair); dp(ctx, 7, 0, hair); dp(ctx, 8, 0, hair); dp(ctx, 9, 0, hair);
        // Row 1: wider hair
        for (var x = 5; x <= 10; x++) dp(ctx, x, 1, hair);
        // Row 2: hair with slight sideburns
        for (var x = 4; x <= 11; x++) dp(ctx, x, 2, hair);
        // Row 3: forehead - skin with hair on sides
        dp(ctx, 4, 3, hair);
        for (var x = 5; x <= 10; x++) dp(ctx, x, 3, skin);
        dp(ctx, 11, 3, hair);
        // Row 4: skin with eyes
        dp(ctx, 4, 4, hair);
        dp(ctx, 5, 4, skin);
        dp(ctx, 6, 4, eyeCol); dp(ctx, 7, 4, eyeCol); // left eye
        dp(ctx, 8, 4, skin);
        dp(ctx, 9, 4, eyeCol); dp(ctx, 10, 4, eyeCol); // right eye
        dp(ctx, 11, 4, hair);
        // Row 5: skin
        dp(ctx, 4, 5, hair);
        for (var x = 5; x <= 10; x++) dp(ctx, x, 5, skin);
        dp(ctx, 11, 5, hair);
        // Row 6: mouth area
        dp(ctx, 4, 6, hair);
        for (var x = 5; x <= 10; x++) dp(ctx, x, 6, skin);
        dp(ctx, 11, 6, hair);
        // Row 7: chin
        dp(ctx, 5, 7, hair);
        dp(ctx, 6, 7, skin); dp(ctx, 7, 7, skin); dp(ctx, 8, 7, skin); dp(ctx, 9, 7, skin);
        dp(ctx, 10, 7, hair);

        // -- BODY (rows 8-15) --
        // Row 8: neck + shoulder start
        dp(ctx, 7, 8, skin); dp(ctx, 8, 8, skin);
        for (var x = 5; x <= 10; x++) dp(ctx, x, 8, shirt);
        // Rows 9-12: torso
        for (var y = 9; y <= 12; y++) {
            for (var x = 5; x <= 10; x++) dp(ctx, x, y, shirt);
        }
        // Shirt detail - collar/center line
        dp(ctx, 7, 9, P[12]); dp(ctx, 8, 9, P[12]); // lighter collar
        // Row 13: belt/waist
        for (var x = 5; x <= 10; x++) dp(ctx, x, 13, pants);

        // -- LEGS (rows 14-19) --
        // Left leg
        var lxOff = legOffsets.left;
        for (var y = 14; y <= 18; y++) {
            dp(ctx, 6 + lxOff, y, pants);
            dp(ctx, 7 + lxOff, y, pants);
        }
        // Right leg
        var rxOff = legOffsets.right;
        for (var y = 14; y <= 18; y++) {
            dp(ctx, 8 + rxOff, y, pants);
            dp(ctx, 9 + rxOff, y, pants);
        }
        // Shoes (row 19)
        dp(ctx, 5 + lxOff, 19, shoes); dp(ctx, 6 + lxOff, 19, shoes);
        dp(ctx, 7 + lxOff, 19, shoes);
        dp(ctx, 8 + rxOff, 19, shoes);
        dp(ctx, 9 + rxOff, 19, shoes); dp(ctx, 10 + rxOff, 19, shoes);

        // -- FEET BASE (row 20-21) --
        dp(ctx, 5 + lxOff, 20, shoes); dp(ctx, 6 + lxOff, 20, shoes);
        dp(ctx, 7 + lxOff, 20, shoes);
        dp(ctx, 8 + rxOff, 20, shoes);
        dp(ctx, 9 + rxOff, 20, shoes); dp(ctx, 10 + rxOff, 20, shoes);

        // Shadow beneath feet (row 22-23)
        dp(ctx, 5, 23, 14); dp(ctx, 6, 23, 14); dp(ctx, 7, 23, 14);
        dp(ctx, 8, 23, 14); dp(ctx, 9, 23, 14); dp(ctx, 10, 23, 14);

    } else if (direction === 'up') {
        // -- HEAD (rows 0-7) -- back of head, more hair
        // Row 0: hair dome
        dp(ctx, 5, 0, hair); dp(ctx, 6, 0, hair); dp(ctx, 7, 0, hair);
        dp(ctx, 8, 0, hair); dp(ctx, 9, 0, hair); dp(ctx, 10, 0, hair);
        // Rows 1-3: hair fills wider
        for (var y = 1; y <= 3; y++) {
            for (var x = 4; x <= 11; x++) dp(ctx, x, y, hair);
        }
        // Rows 4-6: back of head - hair dominant, skin shadow edges
        for (var y = 4; y <= 6; y++) {
            dp(ctx, 4, y, hair); dp(ctx, 5, y, hair);
            for (var x = 6; x <= 9; x++) dp(ctx, x, y, hairSh);
            dp(ctx, 10, y, hair); dp(ctx, 11, y, hair);
        }
        // Row 7: chin (back - mostly hair)
        for (var x = 5; x <= 10; x++) dp(ctx, x, 7, hair);

        // -- BODY (rows 8-15) --
        // Neck
        dp(ctx, 7, 8, hair); dp(ctx, 8, 8, hair);
        for (var x = 5; x <= 10; x++) dp(ctx, x, 8, shirt);
        for (var y = 9; y <= 12; y++) {
            for (var x = 5; x <= 10; x++) dp(ctx, x, y, shirt);
        }
        // Back detail line
        dp(ctx, 7, 10, P[15]); dp(ctx, 8, 10, P[15]);
        dp(ctx, 7, 11, P[15]); dp(ctx, 8, 11, P[15]);
        // Waist
        for (var x = 5; x <= 10; x++) dp(ctx, x, 13, pants);

        // -- LEGS --
        var lxOff = legOffsets.left;
        var rxOff = legOffsets.right;
        for (var y = 14; y <= 18; y++) {
            dp(ctx, 6 + lxOff, y, pants);
            dp(ctx, 7 + lxOff, y, pants);
            dp(ctx, 8 + rxOff, y, pants);
            dp(ctx, 9 + rxOff, y, pants);
        }
        // Shoes
        dp(ctx, 5 + lxOff, 19, shoes); dp(ctx, 6 + lxOff, 19, shoes);
        dp(ctx, 7 + lxOff, 19, shoes);
        dp(ctx, 8 + rxOff, 19, shoes);
        dp(ctx, 9 + rxOff, 19, shoes); dp(ctx, 10 + rxOff, 19, shoes);
        dp(ctx, 5 + lxOff, 20, shoes); dp(ctx, 6 + lxOff, 20, shoes);
        dp(ctx, 7 + lxOff, 20, shoes);
        dp(ctx, 8 + rxOff, 20, shoes);
        dp(ctx, 9 + rxOff, 20, shoes); dp(ctx, 10 + rxOff, 20, shoes);
        // Shadow
        for (var x = 5; x <= 10; x++) dp(ctx, x, 23, 14);

    } else {
        // Side view (left or right - we draw right-facing then flip for left)
        var flip = (direction === 'left');

        // -- HEAD (rows 0-7) --
        // Row 0: hair top
        dp(ctx, 7, 0, hair); dp(ctx, 8, 0, hair); dp(ctx, 9, 0, hair);
        // Row 1-2: hair dome
        for (var y = 1; y <= 2; y++) {
            for (var x = 6; x <= 10; x++) dp(ctx, x, y, hair);
        }
        // Row 3: forehead
        dp(ctx, 6, 3, hair);
        dp(ctx, 7, 3, skin); dp(ctx, 8, 3, skin); dp(ctx, 9, 3, skin); dp(ctx, 10, 3, hair);
        // Row 4: eye (side - just one 2px eye)
        dp(ctx, 6, 4, hair);
        dp(ctx, 7, 4, skin);
        dp(ctx, 8, 4, eyeCol); dp(ctx, 9, 4, eyeCol);
        dp(ctx, 10, 4, hair);
        // Row 5: cheek
        dp(ctx, 6, 5, hair);
        dp(ctx, 7, 5, skin); dp(ctx, 8, 5, skin); dp(ctx, 9, 5, skin);
        dp(ctx, 10, 5, hair);
        // Row 6: mouth
        dp(ctx, 6, 6, hair);
        dp(ctx, 7, 6, skin); dp(ctx, 8, 6, skin); dp(ctx, 9, 6, skin);
        dp(ctx, 10, 6, hair);
        // Row 7: chin
        dp(ctx, 7, 7, skin); dp(ctx, 8, 7, skin); dp(ctx, 9, 7, skin);

        // -- BODY (rows 8-15) --
        // Neck
        dp(ctx, 7, 8, skin); dp(ctx, 8, 8, skin);
        // Torso (narrower from side)
        for (var y = 8; y <= 12; y++) {
            dp(ctx, 6, y, shirt);
            dp(ctx, 7, y, shirt); dp(ctx, 8, y, shirt); dp(ctx, 9, y, shirt);
        }
        // Arm (visible on one side)
        var armX = 10;
        dp(ctx, armX, 9, shirt);
        dp(ctx, armX, 10, shirt);
        dp(ctx, armX, 11, skin); // hand
        dp(ctx, armX, 12, skin); // hand
        // Waist
        dp(ctx, 6, 13, pants); dp(ctx, 7, 13, pants);
        dp(ctx, 8, 13, pants); dp(ctx, 9, 13, pants);

        // -- LEGS (side - two legs overlap but animate) --
        var frontLegOff = legOffsets.right;
        var backLegOff = legOffsets.left;
        // Back leg
        for (var y = 14; y <= 18; y++) {
            dp(ctx, 7 + backLegOff, y, P[15]); // darker pants for back leg
        }
        // Front leg
        for (var y = 14; y <= 18; y++) {
            dp(ctx, 8 + frontLegOff, y, pants);
        }
        // Shoes
        dp(ctx, 6 + backLegOff, 19, P[31]); dp(ctx, 7 + backLegOff, 19, P[31]); dp(ctx, 7 + backLegOff, 20, P[31]);
        dp(ctx, 8 + frontLegOff, 19, shoes); dp(ctx, 9 + frontLegOff, 19, shoes); dp(ctx, 9 + frontLegOff, 20, shoes);

        // Flip for left direction
        if (flip) {
            var imgData = ctx.getImageData(0, 0, 16, 24);
            var flipped = ctx.createImageData(16, 24);
            for (var y = 0; y < 24; y++) {
                for (var x = 0; x < 16; x++) {
                    var srcIdx = (y * 16 + x) * 4;
                    var dstIdx = (y * 16 + (15 - x)) * 4;
                    flipped.data[dstIdx]     = imgData.data[srcIdx];
                    flipped.data[dstIdx + 1] = imgData.data[srcIdx + 1];
                    flipped.data[dstIdx + 2] = imgData.data[srcIdx + 2];
                    flipped.data[dstIdx + 3] = imgData.data[srcIdx + 3];
                }
            }
            ctx.putImageData(flipped, 0, 0);
        }

        // Shadow
        for (var x = 6; x <= 9; x++) dp(ctx, x, 22, 14);
    }

    return c;
};

// ===========================================================================
// 2. NPC GENERATOR
// ===========================================================================
SBTI.SPRITES.generateNPC = function (area, index) {
    var P = SBTI.PALETTE;
    var dp = SBTI.SPRITES._drawPixel;
    var c = SBTI.SPRITES._createCanvas(16, 24);
    var ctx = c.getContext('2d');
    var idx = index || 0;

    // Color sets per area: { skin, hair, shirt, pants, shoes, accent }
    var themes = {
        mirror_house: [
            { skin: 28, hair: 10, shirt: 9,  pants: 15, shoes: 14, accent: 11 },
            { skin: 12, hair: 25, shirt: 7,  pants: 15, shoes: 14, accent: 10 },
            { skin: 28, hair: 11, shirt: 26, pants: 23, shoes: 14, accent: 27 }
        ],
        emotion_park: [
            { skin: 12, hair: 3,  shirt: 4,  pants: 19, shoes: 30, accent: 3  },
            { skin: 28, hair: 2,  shirt: 19, pants: 15, shoes: 31, accent: 4  },
            { skin: 12, hair: 17, shirt: 18, pants: 15, shoes: 30, accent: 18 }
        ],
        attitude_mall: [
            { skin: 12, hair: 9,  shirt: 2,  pants: 0,  shoes: 31, accent: 5  },
            { skin: 28, hair: 6,  shirt: 10, pants: 15, shoes: 30, accent: 1  },
            { skin: 12, hair: 3,  shirt: 6,  pants: 22, shoes: 30, accent: 18 }
        ],
        action_site: [
            { skin: 28, hair: 29, shirt: 21, pants: 14, shoes: 31, accent: 30 },
            { skin: 12, hair: 15, shirt: 6,  pants: 22, shoes: 30, accent: 29 },
            { skin: 28, hair: 30, shirt: 20, pants: 14, shoes: 31, accent: 15 }
        ],
        social_plaza: [
            { skin: 12, hair: 9,  shirt: 5,  pants: 15, shoes: 30, accent: 6  },
            { skin: 28, hair: 6,  shirt: 18, pants: 15, shoes: 31, accent: 10 },
            { skin: 12, hair: 18, shirt: 3,  pants: 15, shoes: 30, accent: 4  }
        ],
        tavern: [
            { skin: 28, hair: 29, shirt: 2,  pants: 15, shoes: 31, accent: 4  }
        ]
    };

    var t = (themes[area] && themes[area][idx]) || themes.social_plaza[0];

    // Draw NPC facing down (similar to player but with area-specific details)
    var skin = t.skin;
    var hair = t.hair;
    var shirt = t.shirt;
    var pants = t.pants;
    var shoes = t.shoes;
    var accent = t.accent;
    var eyeCol = 0;

    // -- HEAD --
    // Row 0: hair top
    dp(ctx, 6, 0, hair); dp(ctx, 7, 0, hair); dp(ctx, 8, 0, hair); dp(ctx, 9, 0, hair);
    // Row 1
    for (var x = 5; x <= 10; x++) dp(ctx, x, 1, hair);
    // Row 2
    for (var x = 4; x <= 11; x++) dp(ctx, x, 2, hair);
    // Row 3: forehead
    dp(ctx, 4, 3, hair);
    for (var x = 5; x <= 10; x++) dp(ctx, x, 3, skin);
    dp(ctx, 11, 3, hair);
    // Row 4: eyes
    dp(ctx, 4, 4, hair);
    dp(ctx, 5, 4, skin);
    dp(ctx, 6, 4, eyeCol); dp(ctx, 7, 4, eyeCol);
    dp(ctx, 8, 4, skin);
    dp(ctx, 9, 4, eyeCol); dp(ctx, 10, 4, eyeCol);
    dp(ctx, 11, 4, hair);
    // Row 5: nose area
    dp(ctx, 4, 5, hair);
    for (var x = 5; x <= 10; x++) dp(ctx, x, 5, skin);
    dp(ctx, 11, 5, hair);
    // Row 6: mouth
    dp(ctx, 4, 6, hair);
    for (var x = 5; x <= 10; x++) dp(ctx, x, 6, skin);
    dp(ctx, 11, 6, hair);
    // Row 7: chin
    dp(ctx, 5, 7, hair);
    for (var x = 6; x <= 9; x++) dp(ctx, x, 7, skin);
    dp(ctx, 10, 7, hair);

    // -- BODY --
    dp(ctx, 7, 8, skin); dp(ctx, 8, 8, skin);
    for (var x = 5; x <= 10; x++) dp(ctx, x, 8, shirt);
    for (var y = 9; y <= 12; y++) {
        for (var x = 5; x <= 10; x++) dp(ctx, x, y, shirt);
    }
    // Waist
    for (var x = 5; x <= 10; x++) dp(ctx, x, 13, pants);

    // -- LEGS --
    for (var y = 14; y <= 18; y++) {
        dp(ctx, 6, y, pants);
        dp(ctx, 7, y, pants);
        dp(ctx, 8, y, pants);
        dp(ctx, 9, y, pants);
    }
    // Shoes
    for (var x = 5; x <= 7; x++) dp(ctx, x, 19, shoes);
    for (var x = 8; x <= 10; x++) dp(ctx, x, 19, shoes);
    for (var x = 5; x <= 7; x++) dp(ctx, x, 20, shoes);
    for (var x = 8; x <= 10; x++) dp(ctx, x, 20, shoes);

    // Shadow
    for (var x = 5; x <= 10; x++) dp(ctx, x, 23, 14);

    // -- Area-specific decorations --
    if (area === 'mirror_house') {
        // Crystal sparkle on shirt
        dp(ctx, 7, 10, accent); dp(ctx, 8, 10, accent);
        dp(ctx, 7, 11, 12); dp(ctx, 8, 11, 12);
    } else if (area === 'emotion_park') {
        // Expressive large eyes (override with bigger eyes)
        // Already drawn, add cheek blush
        dp(ctx, 5, 6, 3); dp(ctx, 10, 6, 3);
    } else if (area === 'attitude_mall') {
        // Hat/hair accessory
        if (idx === 0) {
            // Glasses
            dp(ctx, 5, 4, 0); dp(ctx, 8, 4, 0); dp(ctx, 10, 4, 0);
        } else if (idx === 1) {
            // Hat brim
            for (var x = 3; x <= 12; x++) dp(ctx, x, 2, accent);
            dp(ctx, 3, 3, accent); dp(ctx, 12, 3, accent);
        } else {
            // Headband
            dp(ctx, 4, 3, accent); dp(ctx, 11, 3, accent);
            dp(ctx, 4, 4, accent); dp(ctx, 11, 4, accent);
        }
    } else if (area === 'action_site') {
        // Hard hat
        for (var x = 4; x <= 11; x++) dp(ctx, x, 1, accent);
        for (var x = 3; x <= 12; x++) dp(ctx, x, 2, accent);
        dp(ctx, 3, 3, accent); dp(ctx, 12, 3, accent);
    } else if (area === 'social_plaza') {
        // Big smile
        dp(ctx, 7, 6, 3); dp(ctx, 8, 6, 3);
    } else if (area === 'tavern') {
        // Messy hair + flushed cheeks
        dp(ctx, 4, 0, hair); dp(ctx, 11, 0, hair);
        dp(ctx, 3, 1, hair); dp(ctx, 12, 1, hair);
        dp(ctx, 5, 6, 3); dp(ctx, 10, 6, 3); // flushed cheeks
    }

    return c;
};

// ===========================================================================
// 3. TILE GENERATOR
// ===========================================================================
SBTI.SPRITES.generateTile = function (name) {
    var P = SBTI.PALETTE;
    var dp = SBTI.SPRITES._drawPixel;
    var fr = SBTI.SPRITES._fillRect;
    var c = SBTI.SPRITES._createCanvas(16, 16);
    var ctx = c.getContext('2d');

    switch (name) {

        // ---- GRASS ----
        case 'grass':
            // Base green
            SBTI.SPRITES._fillAll(ctx, 16, 16, 6);
            // Darker green dots for texture
            var grassDots = [
                [1,2],[4,1],[8,3],[12,2],[14,5],
                [2,6],[6,4],[10,7],[13,8],[0,9],
                [3,11],[7,10],[11,12],[15,10],[5,13],
                [9,14],[14,13],[1,14],[13,1],[0,4]
            ];
            for (var i = 0; i < grassDots.length; i++) {
                dp(ctx, grassDots[i][0], grassDots[i][1], 21);
            }
            // A few lighter dots
            dp(ctx, 3, 3, 5); dp(ctx, 9, 6, 5); dp(ctx, 12, 11, 5);
            dp(ctx, 6, 8, 5); dp(ctx, 1, 12, 5);
            break;

        // ---- ROAD ----
        case 'road':
            // Tan/brown base
            SBTI.SPRITES._fillAll(ctx, 16, 16, 28);
            // Subtle texture with slightly darker patches
            var roadTex = [
                [0,0],[3,2],[7,1],[11,3],[15,0],
                [1,5],[5,6],[9,4],[13,5],[2,8],
                [6,9],[10,8],[14,10],[0,12],[4,11],
                [8,13],[12,12],[3,15],[7,14],[15,14]
            ];
            for (var i = 0; i < roadTex.length; i++) {
                dp(ctx, roadTex[i][0], roadTex[i][1], 29);
            }
            // A few pebble-like spots
            dp(ctx, 4, 3, 14); dp(ctx, 10, 7, 14);
            dp(ctx, 2, 10, 14); dp(ctx, 12, 14, 14);
            break;

        // ---- STONE ----
        case 'stone':
            // Gray base
            SBTI.SPRITES._fillAll(ctx, 16, 16, 14);
            // Lighter gray patches
            fr(ctx, 1, 1, 6, 6, 13);
            fr(ctx, 9, 1, 6, 6, 13);
            fr(ctx, 1, 9, 6, 6, 13);
            fr(ctx, 9, 9, 6, 6, 13);
            // Cracks
            dp(ctx, 7, 0, 15); dp(ctx, 7, 1, 15); dp(ctx, 7, 2, 15);
            dp(ctx, 7, 3, 15); dp(ctx, 8, 4, 15); dp(ctx, 8, 5, 15);
            dp(ctx, 0, 7, 15); dp(ctx, 1, 7, 15); dp(ctx, 2, 7, 15);
            dp(ctx, 3, 8, 15); dp(ctx, 4, 8, 15); dp(ctx, 5, 8, 15);
            dp(ctx, 8, 8, 15); dp(ctx, 9, 8, 15);
            dp(ctx, 7, 8, 15); dp(ctx, 7, 9, 15); dp(ctx, 7, 10, 15);
            dp(ctx, 7, 13, 15); dp(ctx, 7, 14, 15); dp(ctx, 7, 15, 15);
            dp(ctx, 11, 8, 15); dp(ctx, 12, 8, 15);
            dp(ctx, 15, 8, 15);
            break;

        // ---- WOOD ----
        case 'wood':
            // Brown base
            SBTI.SPRITES._fillAll(ctx, 16, 16, 29);
            // Wood grain lines (horizontal)
            for (var y = 0; y < 16; y += 3) {
                for (var x = 0; x < 16; x++) {
                    dp(ctx, x, y, 30);
                }
            }
            // Grain detail
            for (var y = 1; y < 16; y += 4) {
                dp(ctx, 3, y, 19); dp(ctx, 7, y, 19); dp(ctx, 11, y, 19); dp(ctx, 15, y, 19);
            }
            // Knots
            dp(ctx, 5, 5, 30); dp(ctx, 6, 5, 30);
            dp(ctx, 5, 6, 30); dp(ctx, 6, 6, 30);
            dp(ctx, 12, 11, 30); dp(ctx, 13, 11, 30);
            dp(ctx, 12, 12, 30); dp(ctx, 13, 12, 30);
            break;

        // ---- WALL STONE ----
        case 'wall_stone':
            // Dark gray base
            SBTI.SPRITES._fillAll(ctx, 16, 16, 15);
            // Brick pattern
            for (var y = 0; y < 16; y += 4) {
                // Mortar line
                for (var x = 0; x < 16; x++) dp(ctx, x, y, 14);
                // Bricks (offset every other row)
                var off = (y % 8 === 0) ? 0 : 4;
                for (var bx = off; bx < 16; bx += 8) {
                    for (var dy = 1; dy <= 3; dy++) {
                        for (var dx = 0; dx < 7; dx++) {
                            if (bx + dx < 16) dp(ctx, bx + dx, y + dy, 13);
                        }
                    }
                    // Brick edges
                    for (var dy = 1; dy <= 3; dy++) {
                        if (bx + 7 < 16) dp(ctx, bx + 7, y + dy, 14);
                    }
                }
            }
            break;

        // ---- WALL WOOD ----
        case 'wall_wood':
            // Brown base
            SBTI.SPRITES._fillAll(ctx, 16, 16, 29);
            // Plank lines (vertical gaps)
            for (var x = 0; x < 16; x += 4) {
                for (var y = 0; y < 16; y++) {
                    dp(ctx, x, y, 30);
                }
            }
            // Wood grain within planks
            for (var y = 0; y < 16; y += 2) {
                for (var x = 1; x < 16; x += 4) {
                    if (x < 16) dp(ctx, x, y, 19);
                    if (x + 1 < 16) dp(ctx, x + 1, y, 28);
                }
            }
            // Horizontal nail lines
            for (var x = 1; x < 16; x += 4) {
                dp(ctx, x, 3, 15);
                dp(ctx, x, 7, 15);
                dp(ctx, x, 11, 15);
                dp(ctx, x, 15, 15);
            }
            break;

        // ---- DOOR ----
        case 'door':
            // Frame
            SBTI.SPRITES._fillAll(ctx, 16, 16, 30);
            // Door panel
            fr(ctx, 2, 1, 12, 14, 31);
            // Door inner panels
            fr(ctx, 3, 2, 5, 5, 30);  // top-left panel
            fr(ctx, 9, 2, 4, 5, 30);  // top-right panel
            fr(ctx, 3, 8, 5, 6, 30);  // bottom-left panel
            fr(ctx, 9, 8, 4, 6, 30);  // bottom-right panel
            // Door handle
            dp(ctx, 10, 9, 4); dp(ctx, 11, 9, 4);
            dp(ctx, 10, 10, 4); dp(ctx, 11, 10, 4);
            break;

        // ---- WINDOW ----
        case 'window':
            // Frame
            SBTI.SPRITES._fillAll(ctx, 16, 16, 30);
            // Glass pane area
            fr(ctx, 2, 2, 12, 12, 26);
            // Cross frame
            for (var x = 2; x <= 13; x++) dp(ctx, x, 7, 30); dp(ctx, 7, 8, 30);
            for (var y = 2; y <= 13; y++) dp(ctx, 7, y, 30);
            // Glass highlights
            dp(ctx, 3, 3, 27); dp(ctx, 4, 3, 27);
            dp(ctx, 3, 4, 27);
            dp(ctx, 9, 3, 27); dp(ctx, 10, 3, 27);
            dp(ctx, 9, 9, 27); dp(ctx, 10, 9, 27);
            // Frame corners
            dp(ctx, 1, 1, 29); dp(ctx, 14, 1, 29);
            dp(ctx, 1, 14, 29); dp(ctx, 14, 14, 29);
            break;

        // ---- TREE ----
        case 'tree':
            // Grass base
            SBTI.SPRITES._fillAll(ctx, 16, 16, 6);
            // Trunk
            fr(ctx, 6, 8, 4, 8, 30);
            // Trunk detail
            dp(ctx, 6, 9, 29); dp(ctx, 7, 10, 29); dp(ctx, 9, 11, 29);
            dp(ctx, 8, 13, 29);
            // Canopy - layered circles of green
            // Bottom layer (darkest)
            for (var x = 3; x <= 12; x++) {
                dp(ctx, x, 6, 22);
                dp(ctx, x, 7, 22);
            }
            // Middle layer
            for (var x = 2; x <= 13; x++) {
                dp(ctx, x, 4, 6);
                dp(ctx, x, 5, 6);
            }
            // Top layer
            for (var x = 3; x <= 12; x++) {
                dp(ctx, x, 2, 5);
                dp(ctx, x, 3, 6);
            }
            // Top dome
            for (var x = 4; x <= 11; x++) dp(ctx, x, 1, 5);
            for (var x = 6; x <= 9; x++) dp(ctx, x, 0, 5);
            // Canopy highlights
            dp(ctx, 4, 2, 5); dp(ctx, 5, 3, 5);
            dp(ctx, 10, 2, 5); dp(ctx, 9, 4, 5);
            // Canopy shadows
            dp(ctx, 3, 6, 22); dp(ctx, 12, 6, 22);
            dp(ctx, 3, 7, 22); dp(ctx, 12, 7, 22);
            break;

        // ---- BUSH ----
        case 'bush':
            // Grass base
            SBTI.SPRITES._fillAll(ctx, 16, 16, 6);
            // Bush body
            for (var x = 2; x <= 13; x++) {
                dp(ctx, x, 7, 6);
                dp(ctx, x, 8, 6);
                dp(ctx, x, 9, 6);
                dp(ctx, x, 10, 6);
            }
            for (var x = 3; x <= 12; x++) {
                dp(ctx, x, 5, 6);
                dp(ctx, x, 6, 6);
                dp(ctx, x, 11, 6);
                dp(ctx, x, 12, 6);
            }
            for (var x = 5; x <= 10; x++) {
                dp(ctx, x, 4, 6);
                dp(ctx, x, 13, 6);
            }
            // Highlights (lighter green)
            dp(ctx, 5, 5, 5); dp(ctx, 6, 5, 5);
            dp(ctx, 7, 6, 5); dp(ctx, 8, 6, 5);
            dp(ctx, 4, 7, 5); dp(ctx, 5, 8, 5);
            // Shadows (darker green)
            dp(ctx, 11, 9, 22); dp(ctx, 12, 10, 22);
            dp(ctx, 10, 11, 22); dp(ctx, 11, 12, 22);
            break;

        // ---- FLOWER ----
        case 'flower':
            // Grass base
            SBTI.SPRITES._fillAll(ctx, 16, 16, 6);
            // Grass texture
            dp(ctx, 1, 2, 21); dp(ctx, 8, 1, 21); dp(ctx, 14, 3, 21);
            dp(ctx, 3, 10, 21); dp(ctx, 11, 12, 21); dp(ctx, 6, 14, 21);
            // Flower stems
            dp(ctx, 4, 10, 22); dp(ctx, 4, 9, 22); dp(ctx, 4, 8, 22);
            dp(ctx, 10, 11, 22); dp(ctx, 10, 10, 22); dp(ctx, 10, 9, 22);
            dp(ctx, 7, 12, 22); dp(ctx, 7, 11, 22); dp(ctx, 7, 10, 22);
            // Flower petals
            dp(ctx, 3, 7, 3); dp(ctx, 4, 7, 4); dp(ctx, 5, 7, 3);
            dp(ctx, 4, 6, 3);
            dp(ctx, 4, 8, 4); // center
            dp(ctx, 9, 8, 2); dp(ctx, 10, 8, 4); dp(ctx, 11, 8, 2);
            dp(ctx, 10, 7, 2);
            dp(ctx, 10, 9, 4); // center
            dp(ctx, 6, 9, 18); dp(ctx, 7, 9, 4); dp(ctx, 8, 9, 18);
            dp(ctx, 7, 8, 18);
            dp(ctx, 7, 10, 4); // center
            // Extra small flowers
            dp(ctx, 1, 5, 3); dp(ctx, 13, 6, 18); dp(ctx, 2, 13, 2);
            break;

        // ---- LAMP ----
        case 'lamp':
            // Ground base (grass or stone)
            SBTI.SPRITES._fillAll(ctx, 16, 16, 6);
            // Pole
            for (var y = 5; y <= 15; y++) {
                dp(ctx, 7, y, 15);
                dp(ctx, 8, y, 15);
            }
            // Pole base
            dp(ctx, 6, 15, 15); dp(ctx, 9, 15, 15);
            // Lamp housing
            fr(ctx, 5, 3, 6, 2, 15);
            dp(ctx, 5, 5, 15); dp(ctx, 10, 5, 15);
            // Lamp glow (yellow)
            dp(ctx, 6, 4, 4); dp(ctx, 7, 4, 5); dp(ctx, 8, 4, 5); dp(ctx, 9, 4, 4);
            // Glow aura
            dp(ctx, 6, 2, 4); dp(ctx, 7, 2, 4); dp(ctx, 8, 2, 4); dp(ctx, 9, 2, 4);
            dp(ctx, 4, 3, 4); dp(ctx, 4, 4, 4);
            dp(ctx, 11, 3, 4); dp(ctx, 11, 4, 4);
            // Bright glow center
            dp(ctx, 7, 3, 12); dp(ctx, 8, 3, 12);
            dp(ctx, 7, 4, 12); dp(ctx, 8, 4, 12);
            // Ground glow reflection
            dp(ctx, 6, 14, 4); dp(ctx, 7, 14, 4); dp(ctx, 8, 14, 4); dp(ctx, 9, 14, 4);
            break;

        // ---- WATER ----
        case 'water':
            // Blue base
            SBTI.SPRITES._fillAll(ctx, 16, 16, 26);
            // Wave pattern - lighter blue lines
            // Wave row 1
            for (var x = 0; x < 16; x += 4) {
                dp(ctx, x, 2, 27);
                dp(ctx, x + 1, 2, 27);
            }
            // Wave row 2
            for (var x = 2; x < 16; x += 4) {
                dp(ctx, x, 5, 27);
                dp(ctx, x + 1, 5, 27);
            }
            // Wave row 3
            for (var x = 1; x < 16; x += 4) {
                dp(ctx, x, 8, 27);
                dp(ctx, x + 1, 8, 27);
            }
            // Wave row 4
            for (var x = 3; x < 16; x += 4) {
                dp(ctx, x, 11, 27);
                dp(ctx, x + 1, 11, 27);
            }
            // Wave row 5
            for (var x = 0; x < 16; x += 4) {
                dp(ctx, x, 14, 27);
                dp(ctx, x + 1, 14, 27);
            }
            // Sparkle highlights
            dp(ctx, 3, 1, 11); dp(ctx, 10, 4, 11);
            dp(ctx, 6, 7, 11); dp(ctx, 13, 10, 11);
            dp(ctx, 2, 13, 11); dp(ctx, 9, 15, 11);
            // Darker depth spots
            dp(ctx, 1, 3, 25); dp(ctx, 8, 6, 25);
            dp(ctx, 14, 9, 25); dp(ctx, 5, 12, 25);
            dp(ctx, 11, 14, 25);
            break;

        default:
            // Unknown tile - magenta checkerboard
            SBTI.SPRITES._fillAll(ctx, 16, 16, 2);
            for (var y = 0; y < 16; y++) {
                for (var x = 0; x < 16; x++) {
                    if ((x + y) % 2 === 0) dp(ctx, x, y, 1);
                }
            }
            break;
    }

    return c;
};

// ===========================================================================
// 4. AREA ENTRANCE GENERATOR
// ===========================================================================
SBTI.SPRITES.generateAreaEntrance = function (area) {
    var P = SBTI.PALETTE;
    var dp = SBTI.SPRITES._drawPixel;
    var fr = SBTI.SPRITES._fillRect;
    var c = SBTI.SPRITES._createCanvas(16, 16);
    var ctx = c.getContext('2d');

    // Area color themes for entrances
    var themes = {
        mirror_house:  { wall: 15, frame: 10, accent: 11, icon: 27 },
        emotion_park:  { wall: 15, frame: 3,  accent: 4,  icon: 2  },
        attitude_mall: { wall: 15, frame: 2,  accent: 5,  icon: 4  },
        action_site:   { wall: 15, frame: 21, accent: 29, icon: 30 },
        social_plaza:  { wall: 15, frame: 10, accent: 6,  icon: 5  },
        tavern:        { wall: 15, frame: 2,  accent: 4,  icon: 18 }
    };

    var t = themes[area] || themes.social_plaza;

    // Wall background
    SBTI.SPRITES._fillAll(ctx, 16, 16, t.wall);

    // Building wall
    fr(ctx, 0, 4, 16, 12, t.wall);

    // Arch/door shape
    // Door frame (arch outline)
    fr(ctx, 4, 6, 8, 10, t.frame);
    // Door interior (darker)
    fr(ctx, 5, 7, 6, 9, t.wall);
    // Arch top (rounded)
    for (var x = 5; x <= 10; x++) dp(ctx, x, 6, t.frame);
    dp(ctx, 5, 5, t.frame); dp(ctx, 10, 5, t.frame);
    dp(ctx, 6, 5, t.frame); dp(ctx, 7, 5, t.frame);
    dp(ctx, 8, 5, t.frame); dp(ctx, 9, 5, t.frame);

    // Roof / top decoration
    fr(ctx, 1, 3, 14, 1, t.frame);
    fr(ctx, 2, 2, 12, 1, t.frame);
    fr(ctx, 3, 1, 10, 1, t.frame);

    // Area-specific icon above the door
    if (area === 'mirror_house') {
        // Mirror icon - diamond shape
        dp(ctx, 7, 0, t.icon); dp(ctx, 8, 0, t.icon);
        dp(ctx, 6, 1, t.icon); dp(ctx, 9, 1, t.icon);
        dp(ctx, 7, 2, t.icon); dp(ctx, 8, 2, t.icon);
        // Reflection gleam
        dp(ctx, 7, 0, 12);
    } else if (area === 'emotion_park') {
        // Heart icon
        dp(ctx, 5, 0, t.icon); dp(ctx, 6, 0, t.icon);
        dp(ctx, 9, 0, t.icon); dp(ctx, 10, 0, t.icon);
        dp(ctx, 4, 1, t.icon); dp(ctx, 5, 1, t.icon); dp(ctx, 6, 1, t.icon);
        dp(ctx, 7, 1, t.icon); dp(ctx, 8, 1, t.icon); dp(ctx, 9, 1, t.icon); dp(ctx, 10, 1, t.icon);
        dp(ctx, 5, 2, t.icon); dp(ctx, 6, 2, t.icon);
        dp(ctx, 7, 2, t.icon); dp(ctx, 8, 2, t.icon);
        dp(ctx, 6, 3, t.icon); dp(ctx, 7, 3, t.icon);
    } else if (area === 'attitude_mall') {
        // Star icon
        dp(ctx, 7, 0, t.icon); dp(ctx, 8, 0, t.icon);
        dp(ctx, 6, 1, t.icon); dp(ctx, 9, 1, t.icon);
        dp(ctx, 5, 2, t.icon); dp(ctx, 6, 2, t.icon);
        dp(ctx, 7, 2, t.icon); dp(ctx, 8, 2, t.icon);
        dp(ctx, 9, 2, t.icon); dp(ctx, 10, 2, t.icon);
        dp(ctx, 6, 3, t.icon); dp(ctx, 9, 3, t.icon);
    } else if (area === 'action_site') {
        // Gear/tool icon (hammer shape)
        dp(ctx, 7, 0, t.icon); dp(ctx, 8, 0, t.icon);
        dp(ctx, 7, 1, t.icon); dp(ctx, 8, 1, t.icon);
        dp(ctx, 7, 2, t.icon); dp(ctx, 8, 2, t.icon);
        dp(ctx, 7, 3, 29); dp(ctx, 8, 3, 29); // handle
        // Hammer head
        dp(ctx, 5, 0, t.icon); dp(ctx, 6, 0, t.icon);
        dp(ctx, 9, 0, t.icon); dp(ctx, 10, 0, t.icon);
    } else if (area === 'social_plaza') {
        // Speech bubble icon
        dp(ctx, 6, 0, t.icon); dp(ctx, 7, 0, t.icon); dp(ctx, 8, 0, t.icon);
        dp(ctx, 9, 0, t.icon);
        dp(ctx, 5, 1, t.icon);
        dp(ctx, 10, 1, t.icon);
        dp(ctx, 5, 2, t.icon);
        dp(ctx, 10, 2, t.icon);
        dp(ctx, 6, 3, t.icon); dp(ctx, 7, 3, t.icon); dp(ctx, 8, 3, t.icon);
        dp(ctx, 9, 3, t.icon);
        dp(ctx, 5, 3, t.icon); // tail
    } else if (area === 'tavern') {
        // Beer mug icon
        fr(ctx, 6, 0, 4, 3, t.icon); // mug body
        dp(ctx, 10, 1, t.icon); dp(ctx, 10, 2, t.icon); // handle
        dp(ctx, 7, 0, 4); dp(ctx, 8, 0, 4); // foam
        dp(ctx, 6, 0, 12); dp(ctx, 9, 0, 12); // foam edges
    }

    // Accent border around entrance
    for (var y = 4; y <= 15; y++) {
        dp(ctx, 3, y, t.accent);
        dp(ctx, 12, y, t.accent);
    }

    return c;
};

// ===========================================================================
// 5. UI ELEMENT GENERATOR
// ===========================================================================
SBTI.SPRITES.generateUIElement = function (name) {
    var P = SBTI.PALETTE;
    var dp = SBTI.SPRITES._drawPixel;
    var fr = SBTI.SPRITES._fillRect;
    var c, ctx;

    switch (name) {

        // ---- DIALOG CORNER ----
        // A single 8x8 corner piece for dialog box borders
        case 'dialog_corner':
            c = SBTI.SPRITES._createCanvas(8, 8);
            ctx = c.getContext('2d');
            // White fill
            SBTI.SPRITES._fillAll(ctx, 8, 8, 12);
            // Border on two edges (top-left corner)
            for (var x = 0; x < 8; x++) dp(ctx, x, 0, 0);
            for (var y = 0; y < 8; y++) dp(ctx, 0, y, 0);
            // Inner highlight
            for (var x = 1; x < 7; x++) dp(ctx, x, 1, 12);
            for (var y = 1; y < 7; y++) dp(ctx, 1, y, 12);
            // Shadow on opposite edges
            for (var x = 1; x < 8; x++) dp(ctx, x, 7, 14);
            for (var y = 1; y < 8; y++) dp(ctx, 7, y, 14);
            break;

        // ---- DIALOG EDGE ----
        // A single 8x8 edge piece for dialog box borders (horizontal or vertical)
        case 'dialog_edge':
            c = SBTI.SPRITES._createCanvas(8, 8);
            ctx = c.getContext('2d');
            SBTI.SPRITES._fillAll(ctx, 8, 8, 12);
            // Top border
            for (var x = 0; x < 8; x++) dp(ctx, x, 0, 0);
            // Bottom shadow
            for (var x = 0; x < 8; x++) dp(ctx, x, 7, 14);
            // Inner highlight
            for (var x = 0; x < 8; x++) dp(ctx, x, 1, 12);
            break;

        // ---- CURSOR ----
        // A small animated-style pointing hand or arrow (8x8)
        case 'cursor':
            c = SBTI.SPRITES._createCanvas(8, 8);
            ctx = c.getContext('2d');
            // Arrow shape pointing right
            // Row 0
            dp(ctx, 0, 0, 0);
            // Row 1
            dp(ctx, 0, 1, 0); dp(ctx, 1, 1, 0);
            // Row 2
            dp(ctx, 0, 2, 0); dp(ctx, 1, 2, 12); dp(ctx, 2, 2, 0);
            // Row 3
            dp(ctx, 0, 3, 0); dp(ctx, 1, 3, 12); dp(ctx, 2, 3, 12); dp(ctx, 3, 3, 0);
            // Row 4
            dp(ctx, 0, 4, 0); dp(ctx, 1, 4, 12); dp(ctx, 2, 4, 12); dp(ctx, 3, 4, 12); dp(ctx, 4, 4, 0);
            // Row 5
            dp(ctx, 0, 5, 0); dp(ctx, 1, 5, 12); dp(ctx, 2, 5, 12); dp(ctx, 3, 5, 12); dp(ctx, 4, 5, 12); dp(ctx, 5, 5, 0);
            // Row 6
            dp(ctx, 0, 6, 0); dp(ctx, 1, 6, 0); dp(ctx, 2, 6, 0); dp(ctx, 3, 6, 0); dp(ctx, 4, 6, 0); dp(ctx, 5, 6, 0); dp(ctx, 6, 6, 0);
            // Row 7
            dp(ctx, 4, 7, 0); dp(ctx, 5, 7, 0); dp(ctx, 6, 7, 0);
            break;

        // ---- EXCLAMATION MARK ----
        // A floating exclamation for NPC interaction prompts (8x12)
        case 'exclamation':
            c = SBTI.SPRITES._createCanvas(8, 12);
            ctx = c.getContext('2d');
            // Yellow exclamation mark
            // Top bar
            dp(ctx, 3, 0, 4); dp(ctx, 4, 0, 4);
            dp(ctx, 3, 1, 4); dp(ctx, 4, 1, 4);
            dp(ctx, 3, 2, 4); dp(ctx, 4, 2, 4);
            dp(ctx, 3, 3, 4); dp(ctx, 4, 3, 4);
            dp(ctx, 3, 4, 4); dp(ctx, 4, 4, 4);
            dp(ctx, 3, 5, 4); dp(ctx, 4, 5, 4);
            dp(ctx, 3, 6, 4); dp(ctx, 4, 6, 4);
            // Dot
            dp(ctx, 3, 8, 4); dp(ctx, 4, 8, 4);
            dp(ctx, 3, 9, 4); dp(ctx, 4, 9, 4);
            // Outline for visibility
            dp(ctx, 2, 0, 0); dp(ctx, 5, 0, 0);
            dp(ctx, 2, 1, 0); dp(ctx, 5, 1, 0);
            dp(ctx, 2, 2, 0); dp(ctx, 5, 2, 0);
            dp(ctx, 2, 3, 0); dp(ctx, 5, 3, 0);
            dp(ctx, 2, 4, 0); dp(ctx, 5, 4, 0);
            dp(ctx, 2, 5, 0); dp(ctx, 5, 5, 0);
            dp(ctx, 2, 6, 0); dp(ctx, 5, 6, 0);
            dp(ctx, 3, 7, 0); dp(ctx, 4, 7, 0);
            dp(ctx, 2, 8, 0); dp(ctx, 5, 8, 0);
            dp(ctx, 2, 9, 0); dp(ctx, 5, 9, 0);
            dp(ctx, 3, 10, 0); dp(ctx, 4, 10, 0);
            break;

        // ---- STAR ----
        // A small star for ratings/rewards (8x8)
        case 'star':
            c = SBTI.SPRITES._createCanvas(8, 8);
            ctx = c.getContext('2d');
            // 5-pointed star shape in gold
            // Row 0: top point
            dp(ctx, 3, 0, 4); dp(ctx, 4, 0, 4);
            // Row 1: widening
            dp(ctx, 3, 1, 4); dp(ctx, 4, 1, 4);
            // Row 2: widest (arms extend)
            dp(ctx, 0, 2, 4); dp(ctx, 1, 2, 4);
            dp(ctx, 2, 2, 4); dp(ctx, 3, 2, 4); dp(ctx, 4, 2, 4); dp(ctx, 5, 2, 4);
            dp(ctx, 6, 2, 4); dp(ctx, 7, 2, 4);
            // Row 3: inner body
            dp(ctx, 2, 3, 4); dp(ctx, 3, 3, 5); dp(ctx, 4, 3, 5); dp(ctx, 5, 3, 4);
            // Row 4: lower body
            dp(ctx, 2, 4, 4); dp(ctx, 3, 4, 4); dp(ctx, 4, 4, 4); dp(ctx, 5, 4, 4);
            // Row 5: narrowing to bottom point
            dp(ctx, 1, 5, 4); dp(ctx, 2, 5, 4); dp(ctx, 5, 5, 4); dp(ctx, 6, 5, 4);
            // Row 6: bottom point spread
            dp(ctx, 3, 6, 4); dp(ctx, 4, 6, 4);
            // Row 7: bottom point tip
            dp(ctx, 3, 7, 4); dp(ctx, 4, 7, 4);
            // Outline for definition
            dp(ctx, 2, 0, 0); dp(ctx, 5, 0, 0);
            dp(ctx, 2, 1, 0); dp(ctx, 5, 1, 0);
            dp(ctx, 0, 3, 0); dp(ctx, 1, 3, 0); dp(ctx, 6, 3, 0); dp(ctx, 7, 3, 0);
            dp(ctx, 1, 4, 0); dp(ctx, 6, 4, 0);
            dp(ctx, 0, 5, 0); dp(ctx, 7, 5, 0);
            dp(ctx, 2, 6, 0); dp(ctx, 5, 6, 0);
            dp(ctx, 2, 7, 0); dp(ctx, 5, 7, 0);
            break;

        default:
            c = SBTI.SPRITES._createCanvas(8, 8);
            ctx = c.getContext('2d');
            SBTI.SPRITES._fillAll(ctx, 8, 8, 2);
            break;
    }

    return c;
};

// ===========================================================================
// BULK GENERATION UTILITIES
// ===========================================================================

// Pre-generate all tiles into a cache
SBTI.SPRITES._tileCache = {};
SBTI.SPRITES.getTile = function (name) {
    if (!SBTI.SPRITES._tileCache[name]) {
        SBTI.SPRITES._tileCache[name] = SBTI.SPRITES.generateTile(name);
    }
    return SBTI.SPRITES._tileCache[name];
};

// Pre-generate all UI elements into a cache
SBTI.SPRITES._uiCache = {};
SBTI.SPRITES.getUIElement = function (name) {
    if (!SBTI.SPRITES._uiCache[name]) {
        SBTI.SPRITES._uiCache[name] = SBTI.SPRITES.generateUIElement(name);
    }
    return SBTI.SPRITES._uiCache[name];
};

// Pre-generate all area entrances into a cache
SBTI.SPRITES._entranceCache = {};
SBTI.SPRITES.getAreaEntrance = function (area) {
    if (!SBTI.SPRITES._entranceCache[area]) {
        SBTI.SPRITES._entranceCache[area] = SBTI.SPRITES.generateAreaEntrance(area);
    }
    return SBTI.SPRITES._entranceCache[area];
};

// Player frame cache (keyed by direction + frame)
SBTI.SPRITES._playerCache = {};
SBTI.SPRITES.getPlayerFrame = function (direction, frame, colorScheme) {
    var key = direction + '_' + frame;
    if (!SBTI.SPRITES._playerCache[key]) {
        SBTI.SPRITES._playerCache[key] = SBTI.SPRITES.generatePlayerFrame(direction, frame, colorScheme);
    }
    return SBTI.SPRITES._playerCache[key];
};

// NPC cache (keyed by area + index)
SBTI.SPRITES._npcCache = {};
SBTI.SPRITES.getNPC = function (area, index) {
    var key = area + '_' + index;
    if (!SBTI.SPRITES._npcCache[key]) {
        SBTI.SPRITES._npcCache[key] = SBTI.SPRITES.generateNPC(area, index);
    }
    return SBTI.SPRITES._npcCache[key];
};

// Draw a sprite from a canvas onto another canvas context at position (x, y)
SBTI.SPRITES.drawSprite = function (ctx, spriteCanvas, x, y) {
    ctx.drawImage(spriteCanvas, x, y);
};

// Draw a sprite scaled up by a factor
SBTI.SPRITES.drawSpriteScaled = function (ctx, spriteCanvas, x, y, scale) {
    ctx.drawImage(
        spriteCanvas,
        x, y,
        spriteCanvas.width * scale,
        spriteCanvas.height * scale
    );
};

// List of all valid tile names
SBTI.SPRITES.TILE_NAMES = [
    'grass', 'road', 'stone', 'wood', 'wall_stone', 'wall_wood',
    'door', 'window', 'tree', 'bush', 'flower', 'lamp', 'water'
];

// List of all valid area names
SBTI.SPRITES.AREA_NAMES = [
    'mirror_house', 'emotion_park', 'attitude_mall',
    'action_site', 'social_plaza', 'tavern'
];

// List of all valid UI element names
SBTI.SPRITES.UI_ELEMENT_NAMES = [
    'dialog_corner', 'dialog_edge', 'cursor', 'exclamation', 'star'
];

// List of all valid player directions
SBTI.SPRITES.DIRECTIONS = ['down', 'up', 'left', 'right'];

// Number of walk frames per direction
SBTI.SPRITES.FRAME_COUNT = 4;

// Default player color scheme
SBTI.SPRITES.DEFAULT_PLAYER_COLORS = {
    skin: 12,
    hair: 8,
    shirt: 9,
    pants: 15,
    shoes: 30
};

// Color schemes for the 4 player colors
SBTI.SPRITES.playerColors = [
    { skin: 28, hair: 31, shirt: 2, pants: 1, shoes: 15 },
    { skin: 28, hair: 8,  shirt: 9, pants: 8, shoes: 0  },
    { skin: 28, hair: 22, shirt: 6, pants: 23, shoes: 23 },
    { skin: 28, hair: 1,  shirt: 17, pants: 16, shoes: 0 }
];

SBTI.SPRITES.colorNames = ['红', '蓝', '绿', '紫'];
SBTI.SPRITES.hairNames = ['短发', '长发', '双马尾', '光头'];
