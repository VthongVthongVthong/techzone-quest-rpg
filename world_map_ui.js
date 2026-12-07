// ============================================================================
// 16-BIT INTERACTIVE PIXEL WORLD MAP (POKÉMON TOWN MAP STYLE!)
// - Click any UNLOCKED region to teleport immediately!
// - LOCKED regions display a crisp pixel padlock + fog-of-war + unlock hint!
// - Shows your live hero pin, beaten-boss stars, & online teammates' locations!
// ============================================================================
(function () {
  'use strict';

  const W = 680, H = 350;

  // Hand-crafted 8-node TechZone Continent layout (pixel coordinates on 680x350)
  const NODE_LAYOUT = [
    { id: 0,  x: 68,  y: 236, r: 22, kind: 'home',   short: 'PHÒNG KTX',    biomeCol: '#4ade80' },
    { id: 90, x: 108, y: 304, r: 24, kind: 'myhome', short: '🏡 NHÀ TÔI',   biomeCol: '#84cc16' },
    { id: 89, x: 196, y: 304, r: 26, kind: 'city',   short: '🏙️ TP SGU',    biomeCol: '#0ea5e9' },
    { id: 86, x: 298, y: 310, r: 24, kind: 'snowpeak', short: '❄️ ĐỈNH TUYẾT', biomeCol: '#bae6fd' },
    { id: 1,  x: 158, y: 190, r: 28, kind: 'z1',     short: 'ZONE 1',       biomeCol: '#22c55e' },
    { id: 95, x: 264, y: 262, r: 26, kind: 'park',   short: '🎡 SGU LAND',  biomeCol: '#ec4899' },
    { id: 99, x: 112, y: 102, r: 24, kind: 'exam',   short: 'PHÒNG THI',    biomeCol: '#f59e0b' },
    { id: 2,  x: 266, y: 112, r: 28, kind: 'z2',     short: 'ZONE 2',       biomeCol: '#d97706' },
    { id: 3,  x: 382, y: 118, r: 28, kind: 'z3',     short: 'ZONE 3',       biomeCol: '#8b5cf6' },
    { id: 4,  x: 374, y: 242, r: 28, kind: 'z4',     short: 'ZONE 4',       biomeCol: '#ea580c' },
    { id: 5,  x: 514, y: 120, r: 28, kind: 'z5',     short: 'ZONE 5',       biomeCol: '#38bdf8' },
    { id: 6,  x: 576, y: 238, r: 30, kind: 'z6',     short: 'CHUNG KẾT',    biomeCol: '#e11d48' }
  ];

  const ROADS = [
    [0, 1], [1, 89], [95, 89], [89, 90], [89, 86], [95, 86], [1, 95], [1, 99], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]
  ];

  const FREE_ROAM_NODE_IDS = new Set([86, 89, 90, 95]);
  function isFreeRoamMapMode() {
    return typeof isNoBranchMode === 'function' && isNoBranchMode();
  }
  function getActiveMapNodes() {
    return isFreeRoamMapMode() ? NODE_LAYOUT.filter(n => FREE_ROAM_NODE_IDS.has(n.id)) : NODE_LAYOUT;
  }

  let _wmHoverId = null;
  let _wmRafId = null;
  let _wmTick = 0;
  let _wmBgCache = null;

  function getZonesSafe() {
    if (typeof getZones === 'function') return getZones();
    if (typeof ZONES !== 'undefined') return ZONES;
    return [];
  }

  const FREE_ROAM_ALL_ZONES = new Set([86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98]);

  function isZoneUnlockedOnMap(id) {
    if (isFreeRoamMapMode()) return FREE_ROAM_ALL_ZONES.has(id);
    if (id === 0 || id === 86 || id === 87 || id === 88 || id === 89 || id === 90 || id === 91 || id === 99 || id === 95 || id === 94 || id === 93 || id === 92 || id === 1) return true;
    const unl = (typeof save !== 'undefined' && save) ? (save.unlockedZone || 1) : 1;
    return id <= unl;
  }

  // Pre-bake the crisp 16-bit pixel continent terrain (ocean + island + 6 biome regions!)
  function getWorldMapBaseCanvas() {
    if (_wmBgCache) return _wmBgCache;
    const cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    g.imageSmoothingEnabled = false;

    const S = 4; // 4px pixel grid for crisp retro map art!
    // 1. Deep pixel ocean + subtle checkered wave shimmer
    for (let y = 0; y < H; y += S) {
      for (let x = 0; x < W; x += S) {
        const wave = ((x / S + y / S) % 7 === 0) ? '#1e40af' : (((x / S * 3 + y / S) % 13 === 0) ? '#1d4ed8' : '#0f295c');
        g.fillStyle = wave;
        g.fillRect(x, y, S, S);
      }
    }

    // 2. Continent silhouette mask (chunky pixel island)
    const blobs = [
      { cx: 120, cy: 236, rx: 88, ry: 74, col: '#22c55e', hi: '#4ade80' }, // Home + Z1 lush green
      { cx: 148, cy: 302, rx: 86, ry: 44, col: '#0284c7', hi: '#38bdf8' }, // SGU City & My Home Peninsula!
      { cx: 298, cy: 310, rx: 46, ry: 32, col: '#7dd3fc', hi: '#ffffff' }, // SGU Snow Peak Winter Island!
      { cx: 264, cy: 262, rx: 56, ry: 48, col: '#db2777', hi: '#f472b6' }, // SGU Land Park Island!
      { cx: 124, cy: 116, rx: 64, ry: 56, col: '#16a34a', hi: '#4ade80' }, // Exam Hill
      { cx: 264, cy: 122, rx: 84, ry: 68, col: '#b45309', hi: '#d97706' }, // Z2 Canyon/Cave
      { cx: 382, cy: 124, rx: 82, ry: 66, col: '#4c1d95', hi: '#6d28d9' }, // Z3 RBAC Fortress
      { cx: 368, cy: 240, rx: 92, ry: 68, col: '#c2410c', hi: '#ea580c' }, // Z4 Autumn City
      { cx: 516, cy: 122, rx: 86, ry: 68, col: '#0284c7', hi: '#7dd3fc' }, // Z5 Snow Peak
      { cx: 572, cy: 236, rx: 82, ry: 72, col: '#881337', hi: '#be123c' }  // Z6 Final Citadel
    ];

    // Beach & foam halo first
    for (let y = 0; y < H; y += S) {
      for (let x = 0; x < W; x += S) {
        let minD = 99;
        for (const b of blobs) {
          const d = Math.hypot((x - b.cx) / b.rx, (y - b.cy) / b.ry);
          if (d < minD) minD = d;
        }
        if (minD < 1.13 && minD >= 1.04) {
          g.fillStyle = '#38bdf8'; g.fillRect(x, y, S, S); // Shallow turquoise foam
        } else if (minD < 1.04 && minD >= 0.96) {
          g.fillStyle = '#fde68a'; g.fillRect(x, y, S, S); // Pixel sand shore
        } else if (minD < 0.96) {
          // Pick closest biome center
          let best = blobs[0], bestDist = 999999;
          for (const b of blobs) {
            const d2 = (x - b.cx) * (x - b.cx) + (y - b.cy) * (y - b.cy);
            if (d2 < bestDist) { bestDist = d2; best = b; }
          }
          const speckle = ((x * 7 + y * 13) % 19 === 0);
          g.fillStyle = speckle ? best.hi : best.col;
          g.fillRect(x, y, S, S);
        }
      }
    }

    // 3. Tiny decorative pixel trees, mountains, snow caps & compass rose
    const drawMiniTree = (tx, ty, c1, c2) => {
      g.fillStyle = '#451a03'; g.fillRect(tx + 4, ty + 8, 4, 4);
      g.fillStyle = c1; g.fillRect(tx, ty + 2, 12, 7); g.fillRect(tx + 2, ty, 8, 9);
      g.fillStyle = c2; g.fillRect(tx + 2, ty + 1, 5, 3);
    };
    const drawMiniPeak = (px, py, c1, c2) => {
      g.fillStyle = c1;
      g.fillRect(px, py + 12, 20, 4);
      g.fillRect(px + 3, py + 8, 14, 4);
      g.fillRect(px + 6, py + 4, 8, 4);
      g.fillStyle = c2;
      g.fillRect(px + 8, py, 4, 4);
      g.fillRect(px + 6, py + 4, 5, 2);
    };
    drawMiniTree(52, 212, '#15803d', '#4ade80');
    drawMiniTree(182, 246, '#15803d', '#4ade80');
    drawMiniTree(74, 140, '#166534', '#4ade80');
    drawMiniPeak(226, 70, '#78350f', '#fbbf24');
    drawMiniPeak(292, 140, '#78350f', '#f59e0b');
    drawMiniPeak(470, 74, '#0369a1', '#f8fafc');
    drawMiniPeak(550, 86, '#0284c7', '#ffffff');
    drawMiniTree(314, 256, '#9a3412', '#fb923c');
    drawMiniTree(422, 254, '#9a3412', '#fb923c');

    // Decorative pixel Compass Rose at bottom-left ocean
    g.fillStyle = 'rgba(15,23,42,0.75)'; g.fillRect(10, H - 44, 34, 34);
    g.strokeStyle = '#facc15'; g.lineWidth = 2; g.strokeRect(10, H - 44, 34, 34);
    g.fillStyle = '#ef4444'; g.fillRect(25, H - 39, 4, 11);
    g.fillStyle = '#e2e8f0'; g.fillRect(25, H - 28, 4, 11);
    g.fillStyle = '#94a3b8'; g.fillRect(16, H - 29, 22, 3);
    g.fillStyle = '#fef08a'; g.font = '900 8px Segoe UI'; g.textAlign = 'center';
    g.fillText('N', 27, H - 46);

    // Map Header Ribbon at top-left ocean
    g.fillStyle = 'rgba(15,23,42,0.88)'; g.fillRect(10, 10, 212, 24);
    g.strokeStyle = '#facc15'; g.lineWidth = 2; g.strokeRect(10, 10, 212, 24);
    g.fillStyle = '#fef08a'; g.font = '900 11px Segoe UI'; g.textAlign = 'left';
    g.fillText('🗺️ LỤC ĐỊA TECHZONE HRM', 18, 26);

    _wmBgCache = cv;
    return cv;
  }

  function drawPixelPadlock(g, cx, cy) {
    // Crisp 16-bit pixel padlock centered on locked region!
    g.fillStyle = '#020617';
    g.fillRect(cx - 11, cy - 4, 22, 18);
    g.fillRect(cx - 7, cy - 13, 14, 10);
    // Silver shackle arch
    g.fillStyle = '#cbd5e1';
    g.fillRect(cx - 5, cy - 11, 10, 8);
    g.fillStyle = '#0f172a';
    g.fillRect(cx - 3, cy - 9, 6, 6);
    // Golden/Amber lock body
    g.fillStyle = '#f59e0b';
    g.fillRect(cx - 9, cy - 2, 18, 14);
    g.fillStyle = '#fde047';
    g.fillRect(cx - 9, cy - 2, 18, 3);
    // Keyhole
    g.fillStyle = '#17152e';
    g.fillRect(cx - 2, cy + 2, 4, 4);
    g.fillRect(cx - 1, cy + 6, 2, 4);
  }

  function drawRegionLandmark(g, node, unlocked, beaten, isCur, isHover) {
    const { x, y, kind } = node;
    g.save();

    // Base circular pixel platform
    g.fillStyle = unlocked ? 'rgba(15, 23, 42, 0.85)' : 'rgba(2, 6, 23, 0.88)';
    g.beginPath(); g.arc(x, y, 22, 0, Math.PI * 2); g.fill();

    // Outer pixel ring
    g.lineWidth = isHover ? 4 : (isCur ? 3.5 : 2.5);
    g.strokeStyle = !unlocked ? '#64748b' : (isHover ? '#fef08a' : (isCur ? '#38bdf8' : (beaten ? '#4ade80' : '#facc15')));
    g.beginPath(); g.arc(x, y, 22, 0, Math.PI * 2); g.stroke();

    if (!unlocked) {
      // Dimmed fog + crisp pixel padlock
      drawPixelPadlock(g, x, y);
    } else {
      // Distinct 16-bit pixel landmark icon per zone!
      if (kind === 'home') {
        g.fillStyle = '#ef4444'; g.fillRect(x - 11, y - 9, 22, 7); g.fillRect(x - 8, y - 13, 16, 4);
        g.fillStyle = '#fef3c7'; g.fillRect(x - 9, y - 2, 18, 12);
        g.fillStyle = '#92400e'; g.fillRect(x - 3, y + 3, 6, 7);
        g.fillStyle = '#38bdf8'; g.fillRect(x + 4, y + 1, 4, 4);
      } else if (kind === 'myhome') {
        // Charming Garden Cottage + Golden Rice Field icon!
        g.fillStyle = '#84cc16'; g.fillRect(x - 12, y + 3, 24, 8);
        g.fillStyle = '#facc15'; g.fillRect(x - 11, y + 5, 8, 5);
        g.fillStyle = '#dc2626'; g.fillRect(x - 4, y - 10, 15, 6); g.fillRect(x - 1, y - 13, 9, 3);
        g.fillStyle = '#fef3c7'; g.fillRect(x - 2, y - 4, 11, 10);
        g.fillStyle = '#78350f'; g.fillRect(x + 2, y + 1, 4, 5);
      } else if (kind === 'city') {
        // SGU City Skyline icon!
        g.fillStyle = '#0284c7'; g.fillRect(x - 11, y - 8, 7, 18);
        g.fillStyle = '#38bdf8'; g.fillRect(x - 3, y - 12, 8, 22);
        g.fillStyle = '#6366f1'; g.fillRect(x + 6, y - 5, 6, 15);
        g.fillStyle = '#fef08a';
        g.fillRect(x - 9, y - 5, 3, 3); g.fillRect(x - 1, y - 9, 4, 3); g.fillRect(x - 1, y - 3, 4, 3); g.fillRect(x + 8, y - 2, 2, 3);
      } else if (kind === 'snowpeak') {
        // 16-bit Snow-Capped Alpine Peak + Pine!
        g.fillStyle = '#0284c7'; g.fillRect(x - 12, y + 3, 24, 7); g.fillRect(x - 8, y - 3, 16, 6); g.fillRect(x - 4, y - 9, 8, 6);
        g.fillStyle = '#ffffff'; g.fillRect(x - 5, y - 11, 10, 6); g.fillRect(x - 8, y - 5, 6, 3);
        g.fillStyle = '#0f766e'; g.fillRect(x + 5, y + 1, 6, 8);
        g.fillStyle = '#e0f2fe'; g.fillRect(x + 6, y - 1, 4, 3);
      } else if (kind === 'exam') {
        g.fillStyle = '#1d4ed8'; g.fillRect(x - 12, y - 10, 24, 6); g.fillRect(x - 8, y - 13, 16, 3);
        g.fillStyle = '#fffbeb'; g.fillRect(x - 10, y - 4, 20, 14);
        g.fillStyle = '#15803d'; g.fillRect(x - 7, y - 2, 14, 6);
        g.fillStyle = '#facc15'; g.fillRect(x - 2, y + 5, 4, 5);
      } else if (kind === 'park') {
        // Mini 16-bit Ferris Wheel icon!
        g.strokeStyle = '#facc15'; g.lineWidth = 2.5;
        g.beginPath(); g.arc(x, y - 2, 11, 0, Math.PI * 2); g.stroke();
        g.strokeStyle = '#e2e8f0'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(x, y - 2); g.lineTo(x - 8, y + 12); g.moveTo(x, y - 2); g.lineTo(x + 8, y + 12); g.stroke();
        g.fillStyle = '#ec4899'; g.fillRect(x - 3, y - 5, 6, 6);
        g.fillStyle = '#38bdf8'; g.fillRect(x - 13, y - 4, 4, 4); g.fillRect(x + 9, y - 4, 4, 4);
        g.fillStyle = '#4ade80'; g.fillRect(x - 2, y - 15, 4, 4);
      } else if (kind === 'z1') {
        g.fillStyle = '#16a34a'; g.fillRect(x - 10, y - 6, 20, 14);
        g.fillStyle = '#ef4444'; g.fillRect(x - 8, y - 10, 16, 5);
        g.fillStyle = '#fef08a'; g.fillRect(x - 6, y - 5, 12, 9);
        g.fillStyle = '#2563eb'; g.fillRect(x - 2, y - 2, 4, 6);
      } else if (kind === 'z2') {
        // Cave arch + crystal
        g.fillStyle = '#92400e'; g.fillRect(x - 12, y - 8, 24, 18);
        g.fillStyle = '#0f172a'; g.fillRect(x - 6, y - 2, 12, 12);
        g.fillStyle = '#38bdf8'; g.fillRect(x - 2, y - 12, 4, 7); g.fillRect(x + 5, y - 7, 3, 5);
      } else if (kind === 'z3') {
        // RBAC Fortress Castle
        g.fillStyle = '#a855f7'; g.fillRect(x - 11, y - 8, 22, 18);
        g.fillStyle = '#e9d5ff'; g.fillRect(x - 11, y - 11, 5, 4); g.fillRect(x - 2, y - 11, 5, 4); g.fillRect(x + 6, y - 11, 5, 4);
        g.fillStyle = '#facc15'; g.fillRect(x - 4, y - 2, 8, 10);
      } else if (kind === 'z4') {
        // City skyscrapers + golden key
        g.fillStyle = '#f97316'; g.fillRect(x - 11, y - 10, 8, 20);
        g.fillStyle = '#fb923c'; g.fillRect(x - 2, y - 6, 12, 16);
        g.fillStyle = '#fef08a'; g.fillRect(x - 9, y - 7, 4, 3); g.fillRect(x - 9, y - 2, 4, 3);
        g.fillRect(x + 1, y - 3, 3, 3); g.fillRect(x + 5, y - 3, 3, 3);
      } else if (kind === 'z5') {
        // Snowy Crystal Tower
        g.fillStyle = '#e0f2fe'; g.fillRect(x - 6, y - 12, 12, 22);
        g.fillStyle = '#38bdf8'; g.fillRect(x - 10, y - 2, 20, 12);
        g.fillStyle = '#facc15'; g.fillRect(x - 2, y - 14, 4, 4);
      } else if (kind === 'z6') {
        // Champion Crown Citadel
        g.fillStyle = '#be123c'; g.fillRect(x - 12, y - 6, 24, 16);
        g.fillStyle = '#facc15';
        g.fillRect(x - 10, y - 12, 4, 6); g.fillRect(x - 2, y - 14, 4, 8); g.fillRect(x + 6, y - 12, 4, 6);
        g.fillRect(x - 10, y - 7, 20, 3);
        g.fillStyle = '#fef08a'; g.fillRect(x - 3, y, 6, 10);
      }

      // Beaten Boss green check badge
      if (beaten) {
        g.fillStyle = '#16a34a'; g.fillRect(x + 11, y - 21, 14, 14);
        g.strokeStyle = '#020617'; g.lineWidth = 1.5; g.strokeRect(x + 11, y - 21, 14, 14);
        g.fillStyle = '#fff'; g.font = '900 10px Segoe UI'; g.textAlign = 'center';
        g.fillText('✓', x + 18, y - 10);
      }
    }

    // Crisp nameplate pill underneath node
    const lbl = unlocked ? node.short : `🔒 ${node.short}`;
    g.font = '900 9.5px Segoe UI, sans-serif';
    const tw = g.measureText(lbl).width + 12;
    const lx = Math.round(x - tw / 2), ly = y + 25;
    g.fillStyle = isHover && unlocked ? '#facc15' : (isCur ? '#1d4ed8' : 'rgba(15,23,42,0.92)');
    g.fillRect(lx, ly, Math.round(tw), 15);
    g.strokeStyle = !unlocked ? '#475569' : (isHover ? '#020617' : '#facc15');
    g.lineWidth = 1.5; g.strokeRect(lx, ly, Math.round(tw), 15);
    g.fillStyle = isHover && unlocked ? '#17152e' : (!unlocked ? '#94a3b8' : '#fef08a');
    g.textAlign = 'center';
    g.fillText(lbl, x, ly + 11);

    g.restore();
  }

  function renderWorldMapFrame() {
    const cv = document.getElementById('worldMapCanvas');
    if (!cv) return;
    const g = cv.getContext('2d');
    g.imageSmoothingEnabled = false;
    _wmTick++;

    // 1. Base continent pixel art
    g.drawImage(getWorldMapBaseCanvas(), 0, 0);

    const zones = getZonesSafe();
    const curZoneId = (typeof save !== 'undefined' && save) ? save.zoneId : 0;
    const badges = (typeof save !== 'undefined' && save && save.badges) ? save.badges : {};

    const activeNodes = getActiveMapNodes();
    const activeIdSet = new Set(activeNodes.map(n => n.id));

    // 2. Draw roads connecting visible nodes (lit golden dots if both ends unlocked, dark grey if locked)
    for (const [aId, bId] of ROADS) {
      if (!activeIdSet.has(aId) || !activeIdSet.has(bId)) continue;
      const a = activeNodes.find(n => n.id === aId);
      const b = activeNodes.find(n => n.id === bId);
      if (!a || !b) continue;
      const bothOpen = isZoneUnlockedOnMap(aId) && isZoneUnlockedOnMap(bId);
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      const steps = Math.max(4, Math.floor(dist / 10));
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const px = Math.round(a.x + (b.x - a.x) * t);
        const py = Math.round(a.y + (b.y - a.y) * t);
        g.fillStyle = '#020617';
        g.fillRect(px - 3, py - 3, 6, 6);
        g.fillStyle = bothOpen ? '#fde047' : '#475569';
        g.fillRect(px - 2, py - 2, 4, 4);
      }
    }

    // Helper: Map indoor shop & park/home sub-zones accurately to their real parent hub!
    const mapZoneToNodeId = (zid, isSelf = false, peerObj = null) => {
      if (zid === 98 || zid === 97 || zid === 96) {
        if (isSelf && typeof window !== 'undefined' && window._cityShopReturn && window._cityShopReturn.zoneId) {
          return window._cityShopReturn.zoneId;
        }
        if (peerObj && peerObj.shopOriginZone) return peerObj.shopOriginZone;
        if (isFreeRoamMapMode()) return 89;
        return zid === 98 ? 2 : (zid === 97 ? 3 : 4);
      }
      if (zid === 94 || zid === 93 || zid === 92) return 95;
      if (zid === 91) return 90;
      if (zid === 88 || zid === 87) return 89;
      return zid;
    };
    const drawMiniFacePin = (spr, cx, cy, borderCol, bgCol, sz, nameShort) => {
      const x0 = Math.round(cx - sz / 2), y0 = Math.round(cy - sz / 2);
      g.fillStyle = '#020617'; g.fillRect(x0 - 2, y0 - 2, sz + 4, sz + 4);
      g.fillStyle = borderCol; g.fillRect(x0 - 1, y0 - 1, sz + 2, sz + 2);
      g.fillStyle = bgCol; g.fillRect(x0, y0, sz, sz);
      if (spr) {
        g.drawImage(spr, 0, 0, spr.width, Math.floor(spr.height * 0.58), x0, y0, sz, sz);
      }
      if (nameShort) {
        g.font = '900 8px Segoe UI, sans-serif';
        const nw = Math.ceil(g.measureText(nameShort).width) + 6;
        g.fillStyle = 'rgba(2,6,23,0.88)';
        g.fillRect(Math.round(cx - nw / 2), y0 - 11, nw, 10);
        g.fillStyle = borderCol;
        g.textAlign = 'center';
        g.fillText(nameShort, Math.round(cx), y0 - 3);
      }
    };

    // 3. Draw visible region nodes + live mini pixel avatars of YOU & ALL Online teammates!
    const curNodeId = mapZoneToNodeId(curZoneId, true, null);
    const myActiveHomeHost = (typeof getActiveHomeOwnerHandle === 'function' ? String(getActiveHomeOwnerHandle() || '') : String((typeof profile !== 'undefined' && profile && profile.handle) || '')).toLowerCase();
    for (const node of activeNodes) {
      const unlocked = isZoneUnlockedOnMap(node.id);
      const beaten = Boolean(badges[node.id]);
      const isCur = curNodeId === node.id;
      const isHover = _wmHoverId === node.id;
      drawRegionLandmark(g, node, unlocked, beaten, isCur, isHover);

      // Draw crisp mini pixel avatars of Online Teammates currently in this zone!
      if (typeof remotePlayers !== 'undefined' && remotePlayers) {
        const friendsHere = Object.values(remotePlayers).filter(rp => {
          if (!rp || !(rp.inPresence || (Date.now() - rp.lastSeen < 180000))) return false;
          if (mapZoneToNodeId(rp.zoneId, false, rp) !== node.id) return false;
          // On My Home node (90), only show peers who are in the SAME home instance (visiting my home or same host)!
          if (node.id === 90) {
            const rpHost = String(rp.homeOwner || rp.handle || '').toLowerCase();
            if (myActiveHomeHost && rpHost && rpHost !== myActiveHomeHost) return false;
          }
          return true;
        });
        if (friendsHere.length > 0) {
          const maxShow = Math.min(4, friendsHere.length);
          const bobF = Math.round(Math.sin(_wmTick * 0.14 + node.id) * 2);
          for (let i = 0; i < maxShow; i++) {
            const rp = friendsHere[i];
            let pSpr = null;
            if (typeof getFramesForAvatar === 'function') {
              const pf = getFramesForAvatar(rp.avatarCfg, rp.preset);
              pSpr = pf && pf.down ? pf.down[0] : null;
            }
            const spreadX = (i - (maxShow - 1) / 2) * 20;
            const px = node.x + (isCur ? -24 - i * 18 : spreadX);
            const py = node.y - 24 + bobF;
            const shortNm = (rp.displayName || '').split(' ').slice(-1)[0];
            drawMiniFacePin(pSpr, px, py, '#4ade80', '#064e3b', 16, isHover ? shortNm : '');
          }
          if (friendsHere.length > maxShow) {
            const bx = node.x - 26, by = node.y - 10;
            g.fillStyle = '#15803d'; g.fillRect(bx - 6, by - 6, 20, 12);
            g.strokeStyle = '#86efac'; g.lineWidth = 1.5; g.strokeRect(bx - 6, by - 6, 20, 12);
            g.fillStyle = '#fff'; g.font = '900 8px Segoe UI'; g.textAlign = 'center';
            g.fillText(`+${friendsHere.length - maxShow}`, bx + 4, by + 3);
          }
        }
      }

      // Draw live bobbing Hero Avatar Pin on current location!
      if (isCur) {
        const bob = Math.round(Math.sin(_wmTick * 0.16) * 3);
        let heroSpr = null;
        if (typeof getMyHeroFrames === 'function') heroSpr = getMyHeroFrames().down[0];
        else if (typeof HERO_FRAMES !== 'undefined') heroSpr = HERO_FRAMES.down[0];
        drawMiniFacePin(heroSpr, node.x, node.y - 26 + bob, '#facc15', '#1e3a8a', 20, 'BẠN');
      }
    }

    // 4. Hover reticle animation on unlocked node
    if (_wmHoverId !== null) {
      const hn = NODE_LAYOUT.find(n => n.id === _wmHoverId);
      if (hn && isZoneUnlockedOnMap(hn.id)) {
        const pad = 25 + Math.round(Math.sin(_wmTick * 0.2) * 2);
        g.strokeStyle = '#fef08a'; g.lineWidth = 2.5;
        g.strokeRect(hn.x - pad, hn.y - pad, pad * 2, pad * 2);
      }
    }

    const modal = document.getElementById('modal-questmap');
    if (modal && modal.classList.contains('open')) {
      _wmRafId = requestAnimationFrame(renderWorldMapFrame);
    } else {
      _wmRafId = null;
    }
  }

  window.teleportToOnlinePeer = function (handle) {
    if (typeof remotePlayers === 'undefined' || !remotePlayers[handle]) return;
    const rp = remotePlayers[handle];
    const targetZoneId = rp.zoneId;
    const unlocked = targetZoneId === 98 ? isZoneUnlockedOnMap(2) : (targetZoneId === 97 ? isZoneUnlockedOnMap(3) : (targetZoneId === 96 ? isZoneUnlockedOnMap(4) : isZoneUnlockedOnMap(targetZoneId)));
    if (!unlocked) {
      if (typeof SFX !== 'undefined') SFX.wrong();
      if (typeof showZoneToast === 'function') showZoneToast(`🔒 ${rp.displayName} đang ở Zone ${targetZoneId} (chưa mở khóa)!`);
      return;
    }
    if (targetZoneId === 90 || targetZoneId === 91) {
      if (typeof visitPlayerHome === 'function') {
        if (typeof closeModal === 'function') closeModal('modal-questmap');
        visitPlayerHome(rp.homeOwner || rp.handle, rp.displayName);
        return;
      }
    }
    const zones = getZonesSafe();
    const z = zones.find(x => x.id === targetZoneId);
    if (!z) return;
    if (typeof closeModal === 'function') closeModal('modal-questmap');
    if (typeof warpToZone === 'function') {
      // Land right near the teammate if outdoors on valid tile, otherwise zone spawn!
      let tx = z.spawn.x, ty = z.spawn.y;
      const rx = Math.round(rp.rx), ry = Math.round(rp.ry);
      if (!z.isIndoor && z.map && z.map[ry] && z.map[ry][rx] && !['#', '-', 'L', 'T', 'G', '~', 'O'].includes(z.map[ry][rx])) {
        const blockedByStruct = typeof isStructureBlocking === 'function' ? isStructureBlocking(z, rx, ry) : false;
        if (!blockedByStruct) { tx = rx; ty = ry; }
      }
      warpToZone(z.id, tx, ty, z.isClassroom || z.isPetShopRoom ? 'up' : 'down');
    }
  };

  function updateWorldMapInfoBar(nodeId) {
    const bar = document.getElementById('world-map-info');
    if (!bar) return;
    const zones = getZonesSafe();
    const curId = (typeof save !== 'undefined' && save) ? save.zoneId : 0;
    const mappedCur = curId === 98 ? 2 : (curId === 91 ? 90 : (curId === 94 || curId === 93 || curId === 92 ? 95 : curId));
    const fallbackId = isFreeRoamMapMode() && !FREE_ROAM_NODE_IDS.has(mappedCur) ? 89 : mappedCur;
    const targetId = nodeId !== null ? nodeId : fallbackId;
    const z = zones.find(x => x.id === targetId);
    if (!z) return;
    const unlocked = isZoneUnlockedOnMap(targetId);

    const peersAll = (typeof remotePlayers !== 'undefined' && remotePlayers)
      ? Object.values(remotePlayers).filter(rp => (rp.inPresence || (Date.now() - rp.lastSeen < 180000)))
      : [];
    const peersHere = peersAll.filter(rp => (rp.zoneId === 98 ? 2 : rp.zoneId) === targetId);
    const peersHereHtml = peersHere.length
      ? ` • <span style="color:#4ade80;">👥 ${peersHere.map(p => (p.displayName || '').split(' ').slice(-1)[0] + (p.zoneId === 98 ? ' (🐾)' : '')).join(', ')}</span>`
      : '';

    const quickPeersHtml = peersAll.length > 0
      ? `<div style="margin-top:6px;padding-top:6px;border-top:1px dashed #334155;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span style="font-size:0.72rem;color:#94a3b8;font-weight:900;">🌀 Bay tới đồng đội:</span>
          ${peersAll.map(rp => {
            const zLbl = rp.zoneId === 0 ? 'KTX' : (rp.zoneId === 89 ? '🏙️ TP SGU' : (rp.zoneId === 90 ? '🏡 Vườn Nhà' : (rp.zoneId === 91 ? '🛋️ Trong Nhà' : (rp.zoneId === 99 ? 'Phòng Thi' : (rp.zoneId === 98 ? 'Pet Shop' : (rp.zoneId === 97 ? 'Hào Quang' : (rp.zoneId === 96 ? 'Tiệm Xe' : (rp.zoneId === 95 ? '🎡 SGU Land' : (rp.zoneId === 94 ? '👻 Nhà Ma' : (rp.zoneId === 93 ? '🪩 Bar Club' : (rp.zoneId === 92 ? '🎬 Rạp Phim' : 'Z' + rp.zoneId)))))))))));
            const ok = rp.zoneId === 98 ? isZoneUnlockedOnMap(2) : (rp.zoneId === 97 ? isZoneUnlockedOnMap(3) : (rp.zoneId === 96 ? isZoneUnlockedOnMap(4) : isZoneUnlockedOnMap(rp.zoneId)));
            const nm = (rp.displayName || '').split(' ').slice(-1)[0];
            return `<button type="button" class="c-btn sm ${ok ? 'mint' : 'white'}" style="padding:2px 8px;font-size:0.72rem;${ok ? '' : 'opacity:0.6;'}" onclick="teleportToOnlinePeer('${rp.handle}')">${ok ? '🟢' : '🔒'} ${nm} (${zLbl})</button>`;
          }).join('')}
        </div>`
      : '';

    if (!unlocked) {
      const prevZ = zones.find(x => x.id === targetId - 1);
      bar.innerHTML = `<div><span style="color:#fda4af;">🔒 <strong>${z.code} • ${z.name}</strong> đang bị khóa!</span>${peersHereHtml} — Hạ Boss <strong>${prevZ?.boss?.name || 'vòng trước'}</strong> ở <strong>${prevZ?.code || 'Zone trước'}</strong> để mở khóa.</div>${quickPeersHtml}`;
      return;
    }
    const isHere = (curId === 98 ? 2 : curId) === targetId;
    const bossTag = z.boss ? (save.badges?.[z.id] ? ` • ✅ Đã hạ ${z.boss.name}` : ` • ⚔️ Boss: ${z.boss.name}`) : '';
    bar.innerHTML = `<div><span style="color:#fef08a;">📍 <strong>${z.code} • ${z.name}</strong></span>${bossTag}${peersHereHtml} ${isHere ? '<span style="color:#4ade80;font-weight:900;">(Đang ở đây)</span>' : '<span style="color:#7dd3fc;font-weight:900;">— Click để dịch chuyển ngay! 🌀</span>'}</div>${quickPeersHtml}`;
  }

  function hitTestWorldMap(e) {
    const cv = document.getElementById('worldMapCanvas');
    if (!cv) return null;
    const r = cv.getBoundingClientRect();
    const mx = ((e.clientX - r.left) / r.width) * W;
    const my = ((e.clientY - r.top) / r.height) * H;
    for (const node of getActiveMapNodes()) {
      if (Math.hypot(mx - node.x, my - node.y) <= node.r + 6) return node;
    }
    return null;
  }

  function initWorldMapEvents() {
    const cv = document.getElementById('worldMapCanvas');
    if (!cv || cv._wmBound) return;
    cv._wmBound = true;

    cv.addEventListener('mousemove', e => {
      const hit = hitTestWorldMap(e);
      const newId = hit ? hit.id : null;
      if (newId !== _wmHoverId) {
        _wmHoverId = newId;
        cv.style.cursor = hit ? (isZoneUnlockedOnMap(hit.id) ? 'pointer' : 'not-allowed') : 'default';
        if (hit && isZoneUnlockedOnMap(hit.id) && typeof SFX !== 'undefined') SFX.blip(640);
        updateWorldMapInfoBar(newId);
      }
    });

    cv.addEventListener('mouseleave', () => {
      _wmHoverId = null;
      cv.style.cursor = 'default';
      updateWorldMapInfoBar(null);
    });

    cv.addEventListener('click', e => {
      const hit = hitTestWorldMap(e);
      if (!hit) return;
      const zones = getZonesSafe();
      const z = zones.find(x => x.id === hit.id);
      if (!z) return;

      if (!isZoneUnlockedOnMap(hit.id)) {
        if (typeof SFX !== 'undefined') SFX.wrong();
        const prevZ = zones.find(x => x.id === hit.id - 1);
        if (typeof showZoneToast === 'function') {
          showZoneToast(`🔒 ${z.code} chưa mở khóa! Hạ Boss ${prevZ?.boss?.name || ''} ở ${prevZ?.code || ''} trước nhé!`);
        }
        return;
      }

      if (hit.id === 90 || hit.id === 91) window.visitingHome = null;
      if (typeof closeModal === 'function') closeModal('modal-questmap');
      if (typeof warpToZone === 'function') {
        const dir = (z.isClassroom || z.isParkZone || z.isCityZone || z.isHomeGarden) ? 'up' : (z.isIndoor ? 'down' : 'right');
        warpToZone(z.id, z.spawn.x, z.spawn.y, dir);
      }
    });
  }

  window.openPixelWorldMap = function () {
    if (typeof openModal === 'function') openModal('modal-questmap');
    initWorldMapEvents();
    _wmHoverId = null;
    updateWorldMapInfoBar(null);
    if (_wmRafId) cancelAnimationFrame(_wmRafId);
    renderWorldMapFrame();
  };
})();
