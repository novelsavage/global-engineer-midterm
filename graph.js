/* ==========================================================================
   graph.js — Live Force-Directed Straight-Line Network Graph Engine
   Frames 03–06 (Steps 1–4) on a 1920 x 890 stage
   - 100% straight SVG <line> edges with exact rounded-box/circle clipping
   - Deterministic physics engine (Hooke springs + Coulomb repulsion +
     gentle sector guide + iterative AABB collision resolution)
   - Persistent DOM across Steps 1–4 (zero warp, zero detached lines)
   - Hover neighborhood spotlight & springy pointer drag interaction
   ========================================================================== */

(function (global) {
  'use strict';

  var t = global.DeckLanguage.t;

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var CANVAS_W = 1920;
  var CANVAS_H = 890;
  var CENTER_X = 960;
  var CENTER_Y = 440;

  /* ------------------------------------------------------------------------
     1. Exact Node Sizes (1:1 synchronized with deck.css)
     ------------------------------------------------------------------------ */

  var DIGITAL_WIDTHS = {
    normal: { sm: 148, md: 174, lg: 196, xl: 260 },
    compact: { sm: 128, md: 152, lg: 172, xl: 230 }
  };

  var STEP_STYLE = {
    1: {
      caption: t('自分のPCやクラウドに常駐し、24時間動き続けるパーソナルAI。', 'Personal AI agents run around the clock on my computer or in the cloud.'),
      captionWarn: false,
      showAllow: false,
      mutedLayers: [],
      newLayer: 'ai',
      meSize: 152,
      aiSize: 'lg',
      aiBox: { w: 320, h: 92, r: 24 },
      digitalMode: 'normal',
      digitalH: 50,
      wearSize: 'lg',
      wearBox: { w: 286, h: 78, r: 22 },
      otherBox: { w: 244, h: 74, r: 20, topExtra: 16 },
      padX: 20,
      padY: 18,
      scaleX: 1.0,
      scaleY: 1.0
    },
    2: {
      caption: t('これだけでも、めちゃくちゃ便利。', 'Even this much is incredibly useful.'),
      captionWarn: false,
      showAllow: false,
      mutedLayers: [],
      newLayer: 'digital',
      meSize: 112,
      aiSize: 'md',
      aiBox: { w: 248, h: 74, r: 22 },
      digitalMode: 'normal',
      digitalH: 50,
      wearSize: 'lg',
      wearBox: { w: 286, h: 78, r: 22 },
      otherBox: { w: 244, h: 74, r: 20, topExtra: 16 },
      padX: 16,
      padY: 14,
      scaleX: 1.0,
      scaleY: 1.0
    },
    3: {
      caption: t('飽き足らず、現実の会話も視界も全部渡したくなる。', 'Soon I want to share what I hear and see in real life too.'),
      captionWarn: false,
      showAllow: false,
      mutedLayers: [],
      newLayer: 'wearable',
      meSize: 104,
      aiSize: 'md',
      aiBox: { w: 248, h: 74, r: 22 },
      digitalMode: 'normal',
      digitalH: 50,
      wearSize: 'lg',
      wearBox: { w: 286, h: 78, r: 22, topExtra: 12 },
      otherBox: { w: 242, h: 72, r: 20, topExtra: 16 },
      padX: 16,
      padY: 14,
      scaleX: 1.0,
      scaleY: 1.0
    },
    4: {
      caption: t('自分は同意した。でも関わる他人は一言も同意していない', 'I clicked Allow. The people around me never agreed.'),
      captionWarn: true,
      showAllow: true,
      mutedLayers: ['ai', 'digital', 'wearable'],
      newLayer: 'other',
      meSize: 92,
      aiSize: 'sm',
      aiBox: { w: 210, h: 60, r: 18 },
      digitalMode: 'compact',
      digitalH: 44,
      wearSize: 'sm',
      wearBox: { w: 232, h: 60, r: 18, topExtra: 11 },
      otherBox: { w: 242, h: 72, r: 20, topExtra: 16 },
      padX: 12,
      padY: 11,
      scaleX: 0.78,
      scaleY: 0.77
    }
  };

  /* ------------------------------------------------------------------------
     2. Complete Real-World Topology (28 Nodes)
     ------------------------------------------------------------------------ */

  var NODES = [
    /* Center */
    {
      id: 'me',
      layer: 'me',
      minStep: 1,
      title: t('前田 守海', 'Moriumi Maeda'),
      avatar: 'assets/mori-icon.jpg',
      mass: 999,
      home: { x: 960, y: 440 }
    },

    /* AI Agent Layer (3 agents — all connected to me) */
    {
      id: 'muse',
      layer: 'ai',
      minStep: 1,
      title: 'Muse (μ)',
      sub: t('Meta製・現在人気沸騰中！', 'Made by Meta · Surging in popularity!'),
      icon: 'assets/icons/muse.png',
      mass: 3.4,
      home: { x: 665, y: 290 },
      homeStep1: { x: 615, y: 285 }
    },
    {
      id: 'dots',
      layer: 'ai',
      minStep: 1,
      title: 'OpenAI Dots',
      sub: t('OpenAI製・GPTモデルが使える', 'Made by OpenAI · Uses GPT models'),
      icon: 'assets/icons/dots.png',
      mass: 3.4,
      home: { x: 1265, y: 290 },
      homeStep1: { x: 1305, y: 285 }
    },
    {
      id: 'hermes',
      layer: 'ai',
      minStep: 1,
      title: 'Hermes',
      sub: t('ThinkPad X270 常駐', 'Runs on a ThinkPad X270'),
      icon: 'assets/icons/hermes.png',
      mass: 3.4,
      home: { x: 690, y: 595 },
      homeStep1: { x: 755, y: 635 }
    },

    /* Digital Context Layer (13 services — Step 2+)
       Home guides stay identical across Step 2 & Step 3 so existing nodes
       never jump quadrants when wearables enter the lower-right open zone */
    {
      id: 'github',
      layer: 'digital',
      minStep: 2,
      title: 'GitHub',
      icon: 'assets/icons/github.png',
      wClass: 'sm',
      mass: 1.0,
      home: { x: 740, y: 445 }
    },
    {
      id: 'slack',
      layer: 'digital',
      minStep: 2,
      title: 'Slack',
      icon: 'assets/icons/slack.png',
      wClass: 'sm',
      mass: 1.0,
      home: { x: 505, y: 130 }
    },
    {
      id: 'drive',
      layer: 'digital',
      minStep: 2,
      title: t('Gドライブ', 'Google Drive'),
      icon: 'assets/icons/drive.png',
      wClass: 'md',
      mass: 1.0,
      home: { x: 710, y: 165 }
    },
    {
      id: 'calendar',
      layer: 'digital',
      minStep: 2,
      title: t('Gカレンダー', 'Google Calendar'),
      icon: 'assets/icons/calendar.png',
      wClass: 'md',
      mass: 1.0,
      home: { x: 430, y: 232 }
    },
    {
      id: 'chrome',
      layer: 'digital',
      minStep: 2,
      title: 'Chrome',
      tag: t('ブラウザ操作', 'Browser'),
      icon: 'assets/icons/chrome.png',
      wClass: 'xl',
      mass: 1.0,
      home: { x: 1235, y: 472 }
    },
    {
      id: 'moneyforward',
      layer: 'digital',
      minStep: 2,
      title: t('マネーフォワード', 'Money Forward'),
      icon: 'assets/icons/moneyforward.png',
      wClass: 'lg',
      mass: 1.0,
      home: { x: 905, y: 120 }
    },
    {
      id: 'spotify',
      layer: 'digital',
      minStep: 2,
      title: 'Spotify',
      icon: 'assets/icons/spotify.png',
      wClass: 'sm',
      mass: 1.0,
      home: { x: 1115, y: 128 }
    },
    {
      id: 'tailscale',
      layer: 'digital',
      minStep: 2,
      title: 'Tailscale',
      icon: 'assets/icons/tailscale.png',
      wClass: 'md',
      mass: 1.0,
      home: { x: 375, y: 452 }
    },
    {
      id: 'health',
      layer: 'digital',
      minStep: 2,
      title: 'Google Health',
      icon: 'assets/icons/health.png',
      wClass: 'lg',
      mass: 1.0,
      home: { x: 415, y: 564 }
    },
    {
      id: 'instagram',
      layer: 'digital',
      minStep: 2,
      title: 'Instagram',
      icon: 'assets/icons/instagram.png',
      wClass: 'md',
      mass: 1.0,
      home: { x: 315, y: 336 }
    },
    {
      id: 'vercel',
      layer: 'digital',
      minStep: 2,
      title: 'Vercel',
      icon: 'assets/icons/vercel.png',
      wClass: 'sm',
      mass: 1.0,
      home: { x: 1545, y: 148 }
    },
    {
      id: 'cloudflare',
      layer: 'digital',
      minStep: 2,
      title: 'Cloudflare',
      icon: 'assets/icons/cloudflare.png',
      wClass: 'md',
      mass: 1.0,
      home: { x: 1595, y: 264 }
    },
    {
      id: 'supabase',
      layer: 'digital',
      minStep: 2,
      title: 'Supabase',
      icon: 'assets/icons/supabase.png',
      wClass: 'md',
      mass: 1.0,
      home: { x: 1535, y: 378 }
    },

    /* Physical Wearables Layer (3 devices — Step 3+, lower / lower-right zone) */
    {
      id: 'plaud',
      layer: 'wearable',
      minStep: 3,
      title: 'Plaud NotePin',
      sub: t('対面録音・声紋', 'In-person audio and voiceprints'),
      icon: 'assets/icons/plaud.png',
      mass: 1.7,
      home: { x: 735, y: 745 }
    },
    {
      id: 'charm',
      layer: 'wearable',
      minStep: 3,
      title: 'Muse Charm',
      sub: t('カメラ・マイク・5G', 'Camera, mic, and 5G'),
      icon: 'assets/icons/charm.png',
      mass: 1.7,
      home: { x: 1105, y: 742 }
    },
    {
      id: 'rayban',
      layer: 'wearable',
      minStep: 3,
      title: 'Ray-Ban Meta',
      sub: t('眼鏡カメラ・AI', 'Camera glasses with AI'),
      icon: 'assets/icons/rayban.png',
      mass: 1.7,
      home: { x: 1440, y: 622 }
    },

    /* Unconsented Third-Party Outer Ring (8 nodes — Step 4) */
    {
      id: 'other-class',
      layer: 'other',
      minStep: 4,
      title: t('今日のクラス4人', 'Four classmates'),
      sub: t('Slack・共有資料', 'Slack and shared files'),
      mass: 1.3,
      home: { x: 190, y: 114 }
    },
    {
      id: 'other-lab',
      layer: 'other',
      minStep: 4,
      title: t('ゼミ仲間・教員', 'Lab & faculty'),
      sub: t('Slack・Drive・GH', 'Slack, Drive, GitHub'),
      mass: 1.3,
      home: { x: 530, y: 78 }
    },
    {
      id: 'other-friends',
      layer: 'other',
      minStep: 4,
      title: t('友人・家族', 'Friends and family'),
      sub: t('予定・Instagram・DM', 'Calendar, Instagram, and DMs'),
      mass: 1.3,
      home: { x: 175, y: 320 }
    },
    {
      id: 'other-users',
      layer: 'other',
      minStep: 4,
      title: t('Web上の相手・顧客', 'Online contacts'),
      sub: t('Chrome・Vercel・DB', 'Chrome, Vercel, DB'),
      mass: 1.3,
      home: { x: 1745, y: 458 }
    },
    {
      id: 'other-train',
      layer: 'other',
      minStep: 4,
      title: t('電車の乗客', 'Train passengers'),
      sub: t('移動中の周囲映像', 'Footage from the commute'),
      mass: 1.3,
      home: { x: 1720, y: 650 }
    },
    {
      id: 'other-passer',
      layer: 'other',
      minStep: 4,
      title: t('大学のすれ違う人', 'Campus passersby'),
      sub: t('視界に映る顔・行動', 'Faces and actions in view'),
      mass: 1.3,
      home: { x: 1410, y: 814 }
    },
    {
      id: 'other-talk',
      layer: 'other',
      minStep: 4,
      title: t('目の前で話す友人', 'Friend I talk to'),
      sub: t('対面会話・声紋', 'Conversations and voiceprints'),
      mass: 1.3,
      home: { x: 920, y: 816 }
    },
    {
      id: 'other-cafe',
      layer: 'other',
      minStep: 4,
      title: t('カフェの隣席', 'Nearby café patrons'),
      sub: t('拾われる周囲の声', 'Voices picked up nearby'),
      mass: 1.3,
      home: { x: 410, y: 804 }
    }
  ];

  var NODE_MAP = {};
  NODES.forEach(function (n) {
    NODE_MAP[n.id] = n;
  });

  /* Exact Edge List:
     - me -> 3 AI (3)
     - muse -> 10 digital
     - dots -> 10 digital
     - hermes -> 7 digital  (total digital = 27)
     - AI -> 3 wearables (5)
     - inner -> 8 unconsented others (12) */
  var EDGES = [
    /* Step 1: Center -> AI (3) */
    { from: 'me', to: 'muse',   layer: 'ai', minStep: 1 },
    { from: 'me', to: 'dots',   layer: 'ai', minStep: 1 },
    { from: 'me', to: 'hermes', layer: 'ai', minStep: 1 },

    /* Step 2: Muse -> 10 Digital */
    { from: 'muse', to: 'github',       layer: 'digital', minStep: 2 },
    { from: 'muse', to: 'slack',        layer: 'digital', minStep: 2 },
    { from: 'muse', to: 'drive',        layer: 'digital', minStep: 2 },
    { from: 'muse', to: 'calendar',     layer: 'digital', minStep: 2 },
    { from: 'muse', to: 'moneyforward', layer: 'digital', minStep: 2 },
    { from: 'muse', to: 'spotify',      layer: 'digital', minStep: 2 },
    { from: 'muse', to: 'chrome',       layer: 'digital', minStep: 2 },
    { from: 'muse', to: 'instagram',    layer: 'digital', minStep: 2 },
    { from: 'muse', to: 'tailscale',    layer: 'digital', minStep: 2 },
    { from: 'muse', to: 'health',       layer: 'digital', minStep: 2 },

    /* Step 2: Dots -> 10 Digital */
    { from: 'dots', to: 'github',       layer: 'digital', minStep: 2 },
    { from: 'dots', to: 'slack',        layer: 'digital', minStep: 2 },
    { from: 'dots', to: 'drive',        layer: 'digital', minStep: 2 },
    { from: 'dots', to: 'calendar',     layer: 'digital', minStep: 2 },
    { from: 'dots', to: 'moneyforward', layer: 'digital', minStep: 2 },
    { from: 'dots', to: 'vercel',       layer: 'digital', minStep: 2 },
    { from: 'dots', to: 'cloudflare',   layer: 'digital', minStep: 2 },
    { from: 'dots', to: 'spotify',      layer: 'digital', minStep: 2 },
    { from: 'dots', to: 'chrome',       layer: 'digital', minStep: 2 },
    { from: 'dots', to: 'supabase',     layer: 'digital', minStep: 2 },

    /* Step 2: Hermes -> 7 Digital */
    { from: 'hermes', to: 'github',    layer: 'digital', minStep: 2 },
    { from: 'hermes', to: 'slack',     layer: 'digital', minStep: 2 },
    { from: 'hermes', to: 'drive',     layer: 'digital', minStep: 2 },
    { from: 'hermes', to: 'calendar',  layer: 'digital', minStep: 2 },
    { from: 'hermes', to: 'tailscale', layer: 'digital', minStep: 2 },
    { from: 'hermes', to: 'chrome',    layer: 'digital', minStep: 2 },
    { from: 'hermes', to: 'health',    layer: 'digital', minStep: 2 },

    /* Step 3: Physical Wearables (5) */
    { from: 'hermes', to: 'plaud',  layer: 'wearable', minStep: 3 },
    { from: 'muse',   to: 'plaud',  layer: 'wearable', minStep: 3 },
    { from: 'muse',   to: 'rayban', layer: 'wearable', minStep: 3 },
    { from: 'dots',   to: 'rayban', layer: 'wearable', minStep: 3 },
    { from: 'muse',   to: 'charm',  layer: 'wearable', minStep: 3 },

    /* Step 4: Unconsented Third Parties (12 red dashed straight lines) */
    { from: 'slack',     to: 'other-lab',     layer: 'other', minStep: 4 },
    { from: 'drive',     to: 'other-lab',     layer: 'other', minStep: 4 },
    { from: 'slack',     to: 'other-class',   layer: 'other', minStep: 4 },
    { from: 'calendar',  to: 'other-friends', layer: 'other', minStep: 4 },
    { from: 'instagram', to: 'other-friends', layer: 'other', minStep: 4 },
    { from: 'chrome',    to: 'other-users',   layer: 'other', minStep: 4 },
    { from: 'supabase',  to: 'other-users',   layer: 'other', minStep: 4 },
    { from: 'plaud',     to: 'other-talk',    layer: 'other', minStep: 4 },
    { from: 'charm',     to: 'other-talk',    layer: 'other', minStep: 4 },
    { from: 'plaud',     to: 'other-cafe',    layer: 'other', minStep: 4 },
    { from: 'rayban',    to: 'other-passer',  layer: 'other', minStep: 4 },
    { from: 'charm',     to: 'other-passer',  layer: 'other', minStep: 4 },
    { from: 'rayban',    to: 'other-train',   layer: 'other', minStep: 4 }
  ];

  /* Give each edge a stable key */
  EDGES.forEach(function (e) {
    e.key = e.from + '->' + e.to;
  });

  /* ------------------------------------------------------------------------
     3. Geometry Helpers (Box Dimensions & Exact Outer-Border Clipping)
     ------------------------------------------------------------------------ */

  function getNodeBox(id, stepNum) {
    var meta = NODE_MAP[id];
    var cfg = STEP_STYLE[stepNum] || STEP_STYLE[4];
    if (!meta) return { w: 120, h: 50, r: 16, topExtra: 0, bottomExtra: 0, shape: 'rect' };

    if (meta.layer === 'me') {
      var sz = cfg.meSize;
      var labelW = cfg.showAllow ? 256 : 138;
      return {
        w: Math.max(sz + 14, labelW),
        h: sz,
        circleR: sz / 2 + 4,
        r: sz / 2,
        topExtra: cfg.showAllow ? 48 : 8,
        bottomExtra: 44,
        shape: 'circle'
      };
    }

    if (meta.layer === 'ai') {
      return {
        w: cfg.aiBox.w,
        h: cfg.aiBox.h,
        r: cfg.aiBox.r,
        topExtra: 0,
        bottomExtra: 0,
        shape: 'rect'
      };
    }

    if (meta.layer === 'digital') {
      var wTable = DIGITAL_WIDTHS[cfg.digitalMode];
      var w = wTable[meta.wClass] || wTable.md;
      var h = cfg.digitalH;
      return {
        w: w,
        h: h,
        r: h / 2,
        topExtra: 0,
        bottomExtra: 0,
        shape: 'rect'
      };
    }

    if (meta.layer === 'wearable') {
      return {
        w: cfg.wearBox.w,
        h: cfg.wearBox.h,
        r: cfg.wearBox.r,
        topExtra: cfg.wearBox.topExtra || 0,
        bottomExtra: 0,
        shape: 'rect'
      };
    }

    /* other */
    return {
      w: cfg.otherBox.w,
      h: cfg.otherBox.h,
      r: cfg.otherBox.r,
      topExtra: cfg.otherBox.topExtra,
      bottomExtra: 0,
      shape: 'rect'
    };
  }

  /* Exact ray intersection with circle or rounded-rectangle outer boundary */
  function clipToBorder(pos, box, target, pad) {
    var dx = target.x - pos.x;
    var dy = target.y - pos.y;
    var dist = Math.hypot(dx, dy);
    if (dist < 0.001) return { x: pos.x, y: pos.y };

    var ux = dx / dist;
    var uy = dy / dist;
    var extra = pad || 0;

    if (box.shape === 'circle') {
      var cr = Math.min(box.circleR + extra, dist * 0.48);
      return { x: pos.x + ux * cr, y: pos.y + uy * cr };
    }

    var hw = box.w / 2 + extra;
    var hh = box.h / 2 + extra;
    var r = Math.min(box.r + extra, hw, hh);
    var ax = Math.abs(ux);
    var ay = Math.abs(uy);

    var tx = ax > 1e-6 ? hw / ax : 1e9;
    var ty = ay > 1e-6 ? hh / ay : 1e9;
    var t = Math.min(tx, ty);

    var px = ax * t;
    var py = ay * t;
    var ix = hw - r;
    var iy = hh - r;

    if (px > ix && py > iy && r > 0.5) {
      /* Intersect ray (ax*t, ay*t) with corner circle centered at (ix, iy), radius r */
      var b = -(ax * ix + ay * iy);
      var c = ix * ix + iy * iy - r * r;
      var disc = b * b - c;
      if (disc >= 0) {
        t = -b + Math.sqrt(disc);
      }
    }

    t = Math.min(t, dist * 0.48);
    return { x: pos.x + ux * t, y: pos.y + uy * t };
  }

  /* Compute guide target for a node at a given step */
  function getGuidePos(meta, stepNum) {
    var cfg = STEP_STYLE[stepNum];
    if (meta.layer === 'me') {
      return { x: CENTER_X, y: CENTER_Y };
    }
    if (meta.layer === 'other') {
      return { x: meta.home.x, y: meta.home.y };
    }
    if (stepNum === 1 && meta.homeStep1) {
      return { x: meta.homeStep1.x, y: meta.homeStep1.y };
    }
    return {
      x: CENTER_X + (meta.home.x - CENTER_X) * cfg.scaleX,
      y: CENTER_Y + (meta.home.y - CENTER_Y) * cfg.scaleY
    };
  }

  /* ------------------------------------------------------------------------
     4. Deterministic Force-Directed Physics Engine
     ------------------------------------------------------------------------ */

  function createSimulation() {
    var sim = {
      step: 1,
      stepTicks: 0,
      bodies: {},       /* id -> { id, x, y, vx, vy, active, dragged, isNew } */
      activeIds: [],
      activeEdges: [],
      alpha: 0
    };

    NODES.forEach(function (meta) {
      sim.bodies[meta.id] = {
        id: meta.id,
        x: CENTER_X,
        y: CENTER_Y,
        vx: 0,
        vy: 0,
        active: false,
        dragged: false,
        isNew: false
      };
    });

    return sim;
  }

  function findSpawnOrigin(sim, meta, stepNum) {
    /* Spawn newly-entering nodes from their connected parent(s), nudged outward toward their sector */
    var guide = getGuidePos(meta, stepNum);
    var parents = [];

    for (var i = 0; i < EDGES.length; i++) {
      var e = EDGES[i];
      if (e.minStep > stepNum) continue;
      if (e.to === meta.id && sim.bodies[e.from] && sim.bodies[e.from].active) {
        parents.push(sim.bodies[e.from]);
      } else if (e.from === meta.id && sim.bodies[e.to] && sim.bodies[e.to].active) {
        parents.push(sim.bodies[e.to]);
      }
    }

    if (parents.length > 0) {
      /* Pick the closest connected parent to the guide (keeps emergence visually natural and unblocked) */
      var best = parents[0];
      var bestDist = Math.hypot(guide.x - best.x, guide.y - best.y);
      var sumX = 0;
      var sumY = 0;
      for (var p = 0; p < parents.length; p++) {
        sumX += parents[p].x;
        sumY += parents[p].y;
        var pd = Math.hypot(guide.x - parents[p].x, guide.y - parents[p].y);
        if (pd < bestDist) {
          bestDist = pd;
          best = parents[p];
        }
      }
      var cx = sumX / parents.length;
      var cy = sumY / parents.length;

      /* Blend nearest parent (65%) and parent centroid (35%) */
      var ox = best.x * 0.65 + cx * 0.35;
      var oy = best.y * 0.65 + cy * 0.35;

      /* Start just outside the parent area along the direction toward equilibrium */
      var frac = meta.layer === 'ai' ? 0.30
               : meta.layer === 'other' ? 0.36
               : 0.38;
      return {
        x: ox + (guide.x - ox) * frac,
        y: oy + (guide.y - oy) * frac
      };
    }

    return {
      x: CENTER_X + (guide.x - CENTER_X) * 0.35,
      y: CENTER_Y + (guide.y - CENTER_Y) * 0.35
    };
  }

  function setSimulationStep(sim, stepNum, opts) {
    opts = opts || {};
    var prevStep = sim.step;
    var firstInit = Boolean(opts.firstInit);
    var spawnFromParents = opts.spawnFromParents !== false;

    sim.step = stepNum;
    sim.stepTicks = 0;
    var newlyActivated = [];

    NODES.forEach(function (meta) {
      var b = sim.bodies[meta.id];
      b.isNew = false;
      var shouldBeActive = meta.minStep <= stepNum;

      if (shouldBeActive && !b.active) {
        newlyActivated.push(meta);
      }
      if (!shouldBeActive) {
        b.active = false;
        b.vx = 0;
        b.vy = 0;
        b.dragged = false;
      }
    });

    /* Activate center first so Step 1 AI agents can spawn from me */
    newlyActivated.forEach(function (meta) {
      if (meta.id === 'me') {
        var b = sim.bodies.me;
        b.x = CENTER_X;
        b.y = CENTER_Y;
        b.vx = 0;
        b.vy = 0;
        b.active = true;
      }
    });

    /* Position newly-entering non-center nodes */
    newlyActivated.forEach(function (meta) {
      if (meta.id === 'me') return;
      var b = sim.bodies[meta.id];
      var pos;
      if (firstInit && !spawnFromParents) {
        pos = getGuidePos(meta, stepNum);
      } else {
        pos = findSpawnOrigin(sim, meta, stepNum);
      }
      b.x = pos.x;
      b.y = pos.y;
      b.vx = 0;
      b.vy = 0;
      b.active = true;
      b.isNew = true;
    });

    /* Rebuild active lists */
    sim.activeIds = [];
    NODES.forEach(function (meta) {
      if (sim.bodies[meta.id].active) sim.activeIds.push(meta.id);
    });

    sim.activeEdges = EDGES.filter(function (e) {
      return e.minStep <= stepNum && sim.bodies[e.from].active && sim.bodies[e.to].active;
    });

    /* Reheat simulation energy */
    sim.alpha = (prevStep !== stepNum || newlyActivated.length > 0 || firstInit) ? 1.0 : Math.max(sim.alpha, 0.35);

    return newlyActivated.map(function (m) { return m.id; });
  }

  /* Spring ideal rest length per edge layer & step */
  function getEdgeRestLen(edge, stepNum) {
    var scale = stepNum === 4 ? 0.80 : 1.0;
    if (edge.layer === 'ai') {
      return stepNum === 1 ? 355 : 325 * scale;
    }
    if (edge.layer === 'digital') {
      return 225 * scale;
    }
    if (edge.layer === 'wearable') {
      return 255 * scale;
    }
    /* other */
    return 215;
  }

  /* Clamp node strictly inside 1920 x 890 canvas bounds */
  function clampBodyToCanvas(b, box) {
    var marginX = 20;
    var marginTop = 16;
    var marginBottom = 14;
    var minX = marginX + box.w / 2;
    var maxX = CANVAS_W - marginX - box.w / 2;
    var minY = marginTop + box.h / 2 + (box.topExtra || 0);
    var maxY = CANVAS_H - marginBottom - box.h / 2 - (box.bottomExtra || 0);

    if (b.x < minX) { b.x = minX; if (b.vx < 0) b.vx *= -0.2; }
    if (b.x > maxX) { b.x = maxX; if (b.vx > 0) b.vx *= -0.2; }
    if (b.y < minY) { b.y = minY; if (b.vy < 0) b.vy *= -0.2; }
    if (b.y > maxY) { b.y = maxY; if (b.vy > 0) b.vy *= -0.2; }
  }

  /* Strict iterative AABB collision solver (guarantees zero overlap & zero overflow) */
  function resolveCollisions(sim, boxes, iterations, forceFull) {
    var cfg = STEP_STYLE[sim.step];
    var ids = sim.activeIds;
    var n = ids.length;
    var padX = cfg.padX;
    var padY = cfg.padY;
    /* Ramp collision stiffness for newly-spawned nodes over first 18 ticks so they emerge cleanly past parents */
    var newRamp = forceFull ? 1.0 : Math.min(1.0, Math.max(0.08, (sim.stepTicks - 4) / 16));

    for (var iter = 0; iter < iterations; iter++) {
      for (var i = 0; i < n; i++) {
        var idA = ids[i];
        var a = sim.bodies[idA];
        var boxA = boxes[idA];
        var metaA = NODE_MAP[idA];

        var aLeft = a.x - boxA.w / 2;
        var aRight = a.x + boxA.w / 2;
        var aTop = a.y - boxA.h / 2 - (boxA.topExtra || 0);
        var aBottom = a.y + boxA.h / 2 + (boxA.bottomExtra || 0);
        var aCx = (aLeft + aRight) / 2;
        var aCy = (aTop + aBottom) / 2;
        var aHw = (aRight - aLeft) / 2;
        var aHh = (aBottom - aTop) / 2;

        for (var j = i + 1; j < n; j++) {
          var idB = ids[j];
          var b = sim.bodies[idB];
          var boxB = boxes[idB];
          var metaB = NODE_MAP[idB];

          var bLeft = b.x - boxB.w / 2;
          var bRight = b.x + boxB.w / 2;
          var bTop = b.y - boxB.h / 2 - (boxB.topExtra || 0);
          var bBottom = b.y + boxB.h / 2 + (boxB.bottomExtra || 0);
          var bCx = (bLeft + bRight) / 2;
          var bCy = (bTop + bBottom) / 2;
          var bHw = (bRight - bLeft) / 2;
          var bHh = (bBottom - bTop) / 2;

          var dx = bCx - aCx;
          var dy = bCy - aCy;
          var reqX = aHw + bHw + padX;
          var reqY = aHh + bHh + padY;
          var penX = reqX - Math.abs(dx);
          var penY = reqY - Math.abs(dy);

          if (penX > 0 && penY > 0) {
            var invA = (a.dragged || idA === 'me') ? 0 : (1 / metaA.mass);
            var invB = (b.dragged || idB === 'me') ? 0 : (1 / metaB.mass);
            var invSum = invA + invB;
            if (invSum <= 0) continue;

            var ratioA = invA / invSum;
            var ratioB = invB / invSum;
            var stiff = (a.isNew || b.isNew) ? newRamp : 1.0;

            /* Separate along minimum penetration axis */
            if (penX < penY) {
              var sx = dx >= 0 ? 1 : -1;
              if (Math.abs(dx) < 0.01) sx = (i < j) ? 1 : -1;
              var moveX = sx * penX * stiff;
              a.x -= moveX * ratioA;
              b.x += moveX * ratioB;
              aCx -= moveX * ratioA;
              if (stiff > 0.7) {
                a.vx *= 0.85;
                b.vx *= 0.85;
              }
            } else {
              var sy = dy >= 0 ? 1 : -1;
              if (Math.abs(dy) < 0.01) sy = (i < j) ? 1 : -1;
              var moveY = sy * penY * stiff;
              a.y -= moveY * ratioA;
              b.y += moveY * ratioB;
              aCy -= moveY * ratioA;
              if (stiff > 0.7) {
                a.vy *= 0.85;
                b.vy *= 0.85;
              }
            }
          }
        }
      }

      /* Keep every node inside canvas bounds after each collision pass */
      for (var k = 0; k < n; k++) {
        var idK = ids[k];
        var bk = sim.bodies[idK];
        if (!bk.dragged && idK !== 'me') {
          clampBodyToCanvas(bk, boxes[idK]);
        }
      }
    }
  }

  /* Advance deterministic physics by 1 tick; returns max body displacement */
  function stepSimulation(sim) {
    sim.stepTicks += 1;
    var stepNum = sim.step;
    var ids = sim.activeIds;
    var n = ids.length;
    var boxes = {};
    var fx = {};
    var fy = {};

    for (var i = 0; i < n; i++) {
      var id = ids[i];
      boxes[id] = getNodeBox(id, stepNum);
      fx[id] = 0;
      fy[id] = 0;
    }

    /* 1) Hooke's Law edge springs */
    for (var eIdx = 0; eIdx < sim.activeEdges.length; eIdx++) {
      var edge = sim.activeEdges[eIdx];
      var ba = sim.bodies[edge.from];
      var bb = sim.bodies[edge.to];
      var dx = bb.x - ba.x;
      var dy = bb.y - ba.y;
      var dist = Math.hypot(dx, dy) || 0.01;
      var rest = getEdgeRestLen(edge, stepNum);

      /* Subtle spring stiffness — stronger for primary & wearable links, lighter for dense 27-edge digital mesh */
      var ks = edge.layer === 'ai' ? 0.022
             : edge.layer === 'wearable' ? 0.020
             : edge.layer === 'other' ? 0.022
             : 0.0085;

      var force = ks * (dist - rest);
      var ux = dx / dist;
      var uy = dy / dist;

      fx[edge.from] += ux * force;
      fy[edge.from] += uy * force;
      fx[edge.to]   -= ux * force;
      fy[edge.to]   -= uy * force;
    }

    /* 2) Box-aware Coulomb repulsion between all active node pairs */
    for (var i1 = 0; i1 < n; i1++) {
      var idA = ids[i1];
      var a = sim.bodies[idA];
      var boxA = boxes[idA];
      for (var j1 = i1 + 1; j1 < n; j1++) {
        var idB = ids[j1];
        var b = sim.bodies[idB];
        var boxB = boxes[idB];

        var rx = b.x - a.x;
        var ry = b.y - a.y;
        var d = Math.hypot(rx, ry) || 0.01;

        /* Skip far pairs for cleaner locality */
        if (d > 460) continue;

        var minSep = (boxA.w + boxB.w) * 0.25 + (boxA.h + boxB.h) * 0.25;
        var effD = Math.max(d - minSep * 0.45, 34);
        var rep = 5600 / (effD * effD);
        /* Cap maximum single-tick impulse for smooth stability */
        if (rep > 14) rep = 14;

        var rux = rx / d;
        var ruy = ry / d;
        fx[idA] -= rux * rep;
        fy[idA] -= ruy * rep;
        fx[idB] += rux * rep;
        fy[idB] += ruy * rep;
      }
    }

    /* 3) Gentle topological sector guide (prevents quadrant flips while staying springy & draggable) */
    for (var g = 0; g < n; g++) {
      var gid = ids[g];
      var gb = sim.bodies[gid];
      var gMeta = NODE_MAP[gid];
      if (gid === 'me') {
        /* Center node returns cleanly to (CENTER_X, CENTER_Y) when not dragged */
        fx[gid] = gb.dragged ? 0 : (CENTER_X - gb.x) * 0.24;
        fy[gid] = gb.dragged ? 0 : (CENTER_Y - gb.y) * 0.24;
        continue;
      }

      var guide = getGuidePos(gMeta, stepNum);
      /* Stronger anchor on AI & outer ring; gentler on digital so Hooke springs visibly shape clusters */
      var kg = gMeta.layer === 'ai' ? 0.14
             : gMeta.layer === 'other' ? 0.14
             : gMeta.layer === 'wearable' ? 0.11
             : 0.088;

      fx[gid] += (guide.x - gb.x) * kg * gMeta.mass;
      fy[gid] += (guide.y - gb.y) * kg * gMeta.mass;
    }

    /* 4) Semi-implicit Euler integration with damping */
    var damping = 0.78;
    var maxStep = 34;
    var maxMove = 0;

    for (var u = 0; u < n; u++) {
      var uid = ids[u];
      var ub = sim.bodies[uid];
      if (ub.dragged) {
        ub.vx = 0;
        ub.vy = 0;
        continue;
      }

      var metaU = NODE_MAP[uid];
      var invMass = uid === 'me' ? 1.0 : (1 / metaU.mass);
      ub.vx = (ub.vx + fx[uid] * invMass) * damping;
      ub.vy = (ub.vy + fy[uid] * invMass) * damping;

      var spd = Math.hypot(ub.vx, ub.vy);
      if (spd > maxStep) {
        ub.vx = (ub.vx / spd) * maxStep;
        ub.vy = (ub.vy / spd) * maxStep;
      }

      var ox = ub.x;
      var oy = ub.y;
      ub.x += ub.vx;
      ub.y += ub.vy;

      if (uid === 'me' && !ub.dragged) {
        /* Snap me cleanly when near center */
        if (Math.hypot(ub.x - CENTER_X, ub.y - CENTER_Y) < 0.4) {
          ub.x = CENTER_X;
          ub.y = CENTER_Y;
          ub.vx = 0;
          ub.vy = 0;
        }
      } else {
        clampBodyToCanvas(ub, boxes[uid]);
      }

      var mv = Math.hypot(ub.x - ox, ub.y - oy);
      if (mv > maxMove) maxMove = mv;
    }

    /* 5) Iterative AABB collision resolution */
    resolveCollisions(sim, boxes, 4);

    /* Decay simulation heat */
    sim.alpha = Math.max(0, sim.alpha * 0.975);
    return maxMove;
  }

  /* Run synchronous solver to full convergence (used for direct hash open, reduced motion & headless tests) */
  function solveToConvergence(sim, maxTicks) {
    var limit = maxTicks || 260;
    for (var t = 0; t < limit; t++) {
      var mv = stepSimulation(sim);
      if (t > 45 && mv < 0.04) break;
    }
    /* Final strict collision polish pass */
    var boxes = {};
    sim.activeIds.forEach(function (id) {
      boxes[id] = getNodeBox(id, sim.step);
    });
    resolveCollisions(sim, boxes, 10, true);
    sim.activeIds.forEach(function (id) {
      sim.bodies[id].vx = 0;
      sim.bodies[id].vy = 0;
    });
    sim.alpha = 0;
  }

  /* ------------------------------------------------------------------------
     5. Persistent DOM & Live SVG Renderer (Zero-Warp Across Steps 1–4)
     ------------------------------------------------------------------------ */

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function svgEl(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    return el;
  }

  function buildRingsMarkup(stepNum) {
    if (stepNum === 1) {
      return (
        '<circle class="g-ring" cx="' + CENTER_X + '" cy="' + CENTER_Y + '" r="250" />' +
        '<circle class="g-ring" cx="' + CENTER_X + '" cy="' + CENTER_Y + '" r="415" />'
      );
    }
    if (stepNum === 2) {
      return (
        '<circle class="g-ring" cx="' + CENTER_X + '" cy="' + CENTER_Y + '" r="275" />' +
        '<ellipse class="g-ring" cx="' + CENTER_X + '" cy="' + CENTER_Y + '" rx="665" ry="355" />'
      );
    }
    if (stepNum === 3) {
      return (
        '<circle class="g-ring" cx="' + CENTER_X + '" cy="' + CENTER_Y + '" r="265" />' +
        '<ellipse class="g-ring" cx="' + CENTER_X + '" cy="' + CENTER_Y + '" rx="685" ry="370" />'
      );
    }
    return (
      '<circle class="g-ring g-ring-allow" cx="' + CENTER_X + '" cy="' + CENTER_Y + '" r="66" />' +
      '<circle class="g-ring g-ring-allow-outer" cx="' + CENTER_X + '" cy="' + CENTER_Y + '" r="90" />' +
      '<ellipse class="g-ring g-ring-warn" cx="' + CENTER_X + '" cy="' + CENTER_Y + '" rx="800" ry="386" />'
    );
  }

  function buildNodeInnerHtml(meta) {
    if (meta.layer === 'ai') {
      return (
        '<div class="g-icon-plate">' +
          '<img class="g-node-icon" src="' + escapeHtml(meta.icon) + '" alt="' + escapeHtml(meta.title) + '" draggable="false">' +
        '</div>' +
        '<div class="g-node-body">' +
          '<div class="g-node-title">' + escapeHtml(meta.title) + '</div>' +
          '<div class="g-node-sub">' + escapeHtml(meta.sub) + '</div>' +
        '</div>'
      );
    }

    if (meta.layer === 'digital') {
      return (
        '<div class="g-icon-plate is-round">' +
          '<img class="g-node-icon" src="' + escapeHtml(meta.icon) + '" alt="' + escapeHtml(meta.title) + '" draggable="false">' +
        '</div>' +
        '<span class="g-node-title">' + escapeHtml(meta.title) + '</span>' +
        (meta.tag ? '<span class="g-node-tag">' + escapeHtml(meta.tag) + '</span>' : '')
      );
    }

    if (meta.layer === 'wearable') {
      return (
        '<span class="badge-uninstalled">' + t('未導入', 'Not connected') + '</span>' +
        '<div class="g-icon-plate">' +
          '<img class="g-node-icon" src="' + escapeHtml(meta.icon) + '" alt="' + escapeHtml(meta.title) + '" draggable="false">' +
        '</div>' +
        '<div class="g-node-body">' +
          '<div class="g-node-title">' + escapeHtml(meta.title) + '</div>' +
          '<div class="g-node-sub">' + escapeHtml(meta.sub) + '</div>' +
        '</div>'
      );
    }

    /* other */
    return (
      '<span class="badge-noconsent">' + t('同意なし', 'No consent') + '</span>' +
      '<div class="g-node-title">' + escapeHtml(meta.title) + '</div>' +
      '<div class="g-node-sub">' + escapeHtml(meta.sub) + '</div>'
    );
  }

  function mount(containerEl, initialStep, opts) {
    opts = opts || {};
    var animate = opts.animate !== false;
    var spawnFromParents = opts.spawnFromParents !== false;

    /* Root structure */
    containerEl.innerHTML =
      '<div class="frame-graph" data-step="' + initialStep + '">' +
        '<div class="graph-stage">' +
          '<svg class="graph-svg" viewBox="0 0 ' + CANVAS_W + ' ' + CANVAS_H + '" width="' + CANVAS_W + '" height="' + CANVAS_H + '" aria-hidden="true">' +
            '<g class="g-rings"></g>' +
            '<g class="g-edges"></g>' +
            '<g class="g-dots"></g>' +
          '</svg>' +
          '<div class="graph-nodes"></div>' +
        '</div>' +
        '<footer class="g-bottombar">' +
          '<p class="g-caption"></p>' +
        '</footer>' +
      '</div>';

    var rootEl = containerEl.querySelector('.frame-graph');
    var stageEl = containerEl.querySelector('.graph-stage');
    var ringsGroup = containerEl.querySelector('.g-rings');
    var edgesGroup = containerEl.querySelector('.g-edges');
    var dotsGroup = containerEl.querySelector('.g-dots');
    var nodesLayer = containerEl.querySelector('.graph-nodes');
    var captionEl = containerEl.querySelector('.g-caption');

    var sim = createSimulation();
    var nodeEls = {};     /* id -> { anchor, node, labelAnchor?, allowAnchor? } */
    var edgeEls = {};     /* key -> { line, dotStart, dotEnd, edge } */
    var rafId = null;
    var destroyed = false;
    var hoveredId = null;
    var activeDrag = null;

    /* Build persistent Me node + label + allow badge */
    function ensureNodeDom(id) {
      if (nodeEls[id]) return nodeEls[id];
      var meta = NODE_MAP[id];

      if (id === 'me') {
        var meAnchor = document.createElement('div');
        meAnchor.className = 'g-anchor g-anchor-me';
        meAnchor.innerHTML =
          '<div class="avatar-me g-me-circle" data-k="node-me" data-id="me">' +
            '<img src="' + escapeHtml(meta.avatar) + t('" alt="前田 守海" draggable="false">', '" alt="Moriumi Maeda" draggable="false">') +
          '</div>';

        var labelAnchor = document.createElement('div');
        labelAnchor.className = 'g-anchor g-anchor-melabel';
        labelAnchor.innerHTML = '<div class="g-me-label" data-k="node-me-label">' + t('前田 守海', 'Moriumi Maeda') + '</div>';

        var allowAnchor = document.createElement('div');
        allowAnchor.className = 'g-anchor g-anchor-allow';
        allowAnchor.innerHTML = '<div class="badge-allow">' + t('✓ 自分では「許可」を押した', '✓ I clicked Allow') + '</div>';
        allowAnchor.style.display = 'none';

        nodesLayer.appendChild(meAnchor);
        nodesLayer.appendChild(labelAnchor);
        nodesLayer.appendChild(allowAnchor);

        var circleEl = meAnchor.querySelector('.g-me-circle');
        bindNodeInteractions(circleEl, 'me');

        nodeEls.me = {
          anchor: meAnchor,
          node: circleEl,
          labelAnchor: labelAnchor,
          allowAnchor: allowAnchor
        };
        return nodeEls.me;
      }

      var anchor = document.createElement('div');
      anchor.className = 'g-anchor g-anchor-' + meta.layer;
      var card = document.createElement('div');
      card.setAttribute('data-id', id);
      card.setAttribute('data-k', 'g-' + id);
      card.innerHTML = buildNodeInnerHtml(meta);
      anchor.appendChild(card);
      nodesLayer.appendChild(anchor);

      bindNodeInteractions(card, id);

      nodeEls[id] = { anchor: anchor, node: card };
      return nodeEls[id];
    }

    function ensureEdgeDom(edge) {
      if (edgeEls[edge.key]) return edgeEls[edge.key];

      var line = svgEl('line', {
        'class': 'g-edge g-edge-' + edge.layer,
        'data-from': edge.from,
        'data-to': edge.to
      });
      edgesGroup.appendChild(line);

      var dotStart = null;
      if (edge.from === 'me') {
        dotStart = svgEl('circle', {
          'class': 'g-dot g-dot-' + edge.layer,
          'r': 3.8
        });
        dotsGroup.appendChild(dotStart);
      }

      var dotR = edge.layer === 'digital' ? 2.8 : 3.8;
      var dotEnd = svgEl('circle', {
        'class': 'g-dot g-dot-' + edge.layer,
        'r': dotR
      });
      dotsGroup.appendChild(dotEnd);

      edgeEls[edge.key] = {
        line: line,
        dotStart: dotStart,
        dotEnd: dotEnd,
        edge: edge
      };
      return edgeEls[edge.key];
    }

    /* Hover neighborhood spotlight */
    function applyHoverState() {
      var active = hoveredId && sim.bodies[hoveredId] && sim.bodies[hoveredId].active;
      rootEl.classList.toggle('has-hover', Boolean(active));

      var linkedNodes = {};
      if (active) {
        linkedNodes[hoveredId] = true;
        sim.activeEdges.forEach(function (e) {
          if (e.from === hoveredId) linkedNodes[e.to] = true;
          else if (e.to === hoveredId) linkedNodes[e.from] = true;
        });
      }

      Object.keys(nodeEls).forEach(function (id) {
        var entry = nodeEls[id];
        var isMain = active && id === hoveredId;
        var isLinked = active && Boolean(linkedNodes[id]);
        entry.node.classList.toggle('is-hovered', isMain);
        entry.node.classList.toggle('is-linked', isLinked);
        entry.anchor.classList.toggle('is-front', isMain || isLinked);
      });

      Object.keys(edgeEls).forEach(function (key) {
        var entry = edgeEls[key];
        var e = entry.edge;
        var isHl = active && (e.from === hoveredId || e.to === hoveredId);
        entry.line.classList.toggle('is-hl', isHl);
        if (entry.dotStart) entry.dotStart.classList.toggle('is-hl', isHl);
        entry.dotEnd.classList.toggle('is-hl', isHl);
      });
    }

    /* Pointer drag with live physics response */
    function clientToStage(clientX, clientY) {
      var rect = stageEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return { x: CENTER_X, y: CENTER_Y };
      return {
        x: (clientX - rect.left) * (CANVAS_W / rect.width),
        y: (clientY - rect.top) * (CANVAS_H / rect.height)
      };
    }

    function bindNodeInteractions(el, id) {
      el.addEventListener('mouseenter', function () {
        if (activeDrag) return;
        hoveredId = id;
        applyHoverState();
      });

      el.addEventListener('mouseleave', function () {
        if (activeDrag) return;
        if (hoveredId === id) {
          hoveredId = null;
          applyHoverState();
        }
      });

      el.addEventListener('pointerdown', function (e) {
        if (e.button !== 0) return;
        e.stopPropagation();
        e.preventDefault();

        var b = sim.bodies[id];
        if (!b || !b.active) return;

        var pt = clientToStage(e.clientX, e.clientY);
        activeDrag = {
          id: id,
          pointerId: e.pointerId,
          offsetX: b.x - pt.x,
          offsetY: b.y - pt.y,
          el: el
        };

        b.dragged = true;
        b.vx = 0;
        b.vy = 0;
        hoveredId = id;
        el.classList.add('is-dragging');
        applyHoverState();

        if (typeof el.setPointerCapture === 'function') {
          try { el.setPointerCapture(e.pointerId); } catch (_) {}
        }

        sim.alpha = Math.max(sim.alpha, 0.85);
        startLoop();
      });

      el.addEventListener('pointermove', function (e) {
        if (!activeDrag || activeDrag.id !== id || activeDrag.pointerId !== e.pointerId) return;
        e.stopPropagation();
        var b = sim.bodies[id];
        var pt = clientToStage(e.clientX, e.clientY);
        b.x = pt.x + activeDrag.offsetX;
        b.y = pt.y + activeDrag.offsetY;
        clampBodyToCanvas(b, getNodeBox(id, sim.step));
        b.vx = 0;
        b.vy = 0;
        sim.alpha = Math.max(sim.alpha, 0.65);
        startLoop();
      });

      function endDrag(e) {
        if (!activeDrag || activeDrag.id !== id) return;
        if (e && e.pointerId != null && activeDrag.pointerId !== e.pointerId) return;
        if (e) e.stopPropagation();

        var b = sim.bodies[id];
        if (b) b.dragged = false;
        el.classList.remove('is-dragging');

        if (e && typeof el.releasePointerCapture === 'function') {
          try { el.releasePointerCapture(e.pointerId); } catch (_) {}
        }

        activeDrag = null;
        sim.alpha = Math.max(sim.alpha, 0.9);
        startLoop();
      }

      el.addEventListener('pointerup', endDrag);
      el.addEventListener('pointercancel', endDrag);
      el.addEventListener('click', function (e) {
        e.stopPropagation();
      });
    }

    /* Apply class & size updates for current step */
    function syncVisualClasses(newlyAddedIds, animateCaption) {
      var stepNum = sim.step;
      var cfg = STEP_STYLE[stepNum];
      var addedSet = {};
      (newlyAddedIds || []).forEach(function (id) { addedSet[id] = true; });

      rootEl.setAttribute('data-step', String(stepNum));
      ringsGroup.innerHTML = buildRingsMarkup(stepNum);

      /* Caption update */
      var captionChanged = captionEl.textContent !== cfg.caption;
      captionEl.textContent = cfg.caption;
      captionEl.classList.toggle('is-warn', Boolean(cfg.captionWarn));
      if (animateCaption && captionChanged && typeof captionEl.animate === 'function') {
        captionEl.animate([
          { opacity: 0, transform: 'translateY(14px)' },
          { opacity: 1, transform: 'translateY(0px)' }
        ], {
          duration: 360,
          easing: 'cubic-bezier(.22, 1, .36, 1)'
        });
      }

      /* Nodes: show/hide, size classes, muted state */
      NODES.forEach(function (meta) {
        var b = sim.bodies[meta.id];
        if (!b.active) {
          if (nodeEls[meta.id]) {
            nodeEls[meta.id].anchor.style.display = 'none';
            if (nodeEls[meta.id].labelAnchor) nodeEls[meta.id].labelAnchor.style.display = 'none';
            if (nodeEls[meta.id].allowAnchor) nodeEls[meta.id].allowAnchor.style.display = 'none';
          }
          return;
        }

        var entry = ensureNodeDom(meta.id);
        entry.anchor.style.display = '';

        if (meta.id === 'me') {
          entry.node.style.width = cfg.meSize + 'px';
          entry.node.style.height = cfg.meSize + 'px';
          entry.node.classList.toggle('is-allow', Boolean(cfg.showAllow));
          entry.labelAnchor.style.display = '';
          var wasAllowShown = entry.allowAnchor.style.display !== 'none';
          entry.allowAnchor.style.display = cfg.showAllow ? '' : 'none';
          if (cfg.showAllow && !wasAllowShown && animateCaption && typeof entry.allowAnchor.firstChild.animate === 'function') {
            entry.allowAnchor.firstChild.animate([
              { opacity: 0, transform: 'scale(0.82)' },
              { opacity: 1, transform: 'scale(1)' }
            ], {
              duration: 380,
              delay: 80,
              easing: 'cubic-bezier(.22, 1, .36, 1)',
              fill: 'backwards'
            });
          }
          return;
        }

        var isMuted = cfg.mutedLayers.indexOf(meta.layer) !== -1;
        var cls = ['g-node', 'g-layer-' + meta.layer];

        if (meta.layer === 'ai') {
          cls.push('g-node-card', 'g-size-' + cfg.aiSize);
        } else if (meta.layer === 'digital') {
          cls.push('g-node-pill', 'g-mode-' + cfg.digitalMode, 'g-w-' + meta.wClass);
        } else if (meta.layer === 'wearable') {
          cls.push('g-node-card', 'g-size-' + cfg.wearSize);
        } else {
          cls.push('g-node-text', 'g-size-other');
        }

        if (isMuted) cls.push('is-muted');
        if (entry.node.classList.contains('is-dragging')) cls.push('is-dragging');
        entry.node.className = cls.join(' ');

        /* Smooth pop-in for newly spawned nodes */
        if (addedSet[meta.id] && animateCaption && typeof entry.node.animate === 'function') {
          entry.node.animate([
            { opacity: 0, transform: 'scale(0.76)' },
            { opacity: 1, transform: 'scale(1)' }
          ], {
            duration: 380,
            easing: 'cubic-bezier(.22, 1, .36, 1)'
          });
        }
      });

      /* Edges: show/hide, muted state */
      var activeEdgeKeys = {};
      sim.activeEdges.forEach(function (edge) {
        activeEdgeKeys[edge.key] = true;
        var entry = ensureEdgeDom(edge);
        var isMuted = cfg.mutedLayers.indexOf(edge.layer) !== -1;
        entry.line.style.display = '';
        entry.line.classList.toggle('is-muted', isMuted);
        entry.dotEnd.style.display = '';
        entry.dotEnd.classList.toggle('is-muted', isMuted);
        if (entry.dotStart) {
          entry.dotStart.style.display = '';
          entry.dotStart.classList.toggle('is-muted', isMuted);
        }
      });

      Object.keys(edgeEls).forEach(function (key) {
        if (!activeEdgeKeys[key]) {
          var entry = edgeEls[key];
          entry.line.style.display = 'none';
          entry.dotEnd.style.display = 'none';
          if (entry.dotStart) entry.dotStart.style.display = 'none';
        }
      });

      if (hoveredId && (!sim.bodies[hoveredId] || !sim.bodies[hoveredId].active)) {
        hoveredId = null;
      }
      applyHoverState();
    }

    /* Synchronize all DOM nodes & SVG straight <line> elements to latest physics coordinates */
    function renderFrame() {
      var stepNum = sim.step;
      var cfg = STEP_STYLE[stepNum];
      var boxes = {};

      for (var i = 0; i < sim.activeIds.length; i++) {
        var id = sim.activeIds[i];
        var b = sim.bodies[id];
        var entry = nodeEls[id];
        if (!entry) continue;

        boxes[id] = getNodeBox(id, stepNum);
        entry.anchor.style.transform = 'translate3d(' + b.x.toFixed(1) + 'px,' + b.y.toFixed(1) + 'px,0)';

        if (id === 'me') {
          var r = cfg.meSize / 2;
          entry.labelAnchor.style.transform =
            'translate3d(' + b.x.toFixed(1) + 'px,' + (b.y + r + 22).toFixed(1) + 'px,0)';
          if (cfg.showAllow) {
            entry.allowAnchor.style.transform =
              'translate3d(' + b.x.toFixed(1) + 'px,' + (b.y - r - 30).toFixed(1) + 'px,0)';
          }
        }
      }

      /* Straight-line edges & border-clipped terminal dots */
      for (var j = 0; j < sim.activeEdges.length; j++) {
        var edge = sim.activeEdges[j];
        var entryE = edgeEls[edge.key];
        if (!entryE) continue;

        var pA = sim.bodies[edge.from];
        var pB = sim.bodies[edge.to];
        var boxA = boxes[edge.from] || getNodeBox(edge.from, stepNum);
        var boxB = boxes[edge.to] || getNodeBox(edge.to, stepNum);

        var startPt = clipToBorder(pA, boxA, pB, 1.5);
        var endPt = clipToBorder(pB, boxB, pA, 1.5);

        entryE.line.setAttribute('x1', startPt.x.toFixed(1));
        entryE.line.setAttribute('y1', startPt.y.toFixed(1));
        entryE.line.setAttribute('x2', endPt.x.toFixed(1));
        entryE.line.setAttribute('y2', endPt.y.toFixed(1));

        if (entryE.dotStart) {
          entryE.dotStart.setAttribute('cx', startPt.x.toFixed(1));
          entryE.dotStart.setAttribute('cy', startPt.y.toFixed(1));
        }
        entryE.dotEnd.setAttribute('cx', endPt.x.toFixed(1));
        entryE.dotEnd.setAttribute('cy', endPt.y.toFixed(1));
      }
    }

    function tickLoop() {
      rafId = null;
      if (destroyed) return;

      /* Run 2 sub-steps per animation frame for crisp, springy convergence */
      var mv1 = stepSimulation(sim);
      var mv2 = stepSimulation(sim);
      renderFrame();

      var maxMv = Math.max(mv1, mv2);
      if (activeDrag || sim.alpha > 0.015 || maxMv > 0.09) {
        rafId = global.requestAnimationFrame(tickLoop);
      } else {
        /* Settle cleanly with a final collision polish */
        var boxes = {};
        sim.activeIds.forEach(function (id) {
          boxes[id] = getNodeBox(id, sim.step);
        });
        resolveCollisions(sim, boxes, 6, true);
        renderFrame();
      }
    }

    function startLoop() {
      if (destroyed || rafId != null) return;
      rafId = global.requestAnimationFrame(tickLoop);
    }

    function stopLoop() {
      if (rafId != null && typeof global.cancelAnimationFrame === 'function') {
        global.cancelAnimationFrame(rafId);
      }
      rafId = null;
    }

    function transitionTo(stepNum, tOpts) {
      if (destroyed) return;
      tOpts = tOpts || {};
      var doAnimate = tOpts.animate !== false;

      if (activeDrag) {
        var db = sim.bodies[activeDrag.id];
        if (db) db.dragged = false;
        activeDrag.el.classList.remove('is-dragging');
        activeDrag = null;
      }

      var added = setSimulationStep(sim, stepNum, {
        firstInit: Boolean(tOpts.firstInit),
        spawnFromParents: tOpts.spawnFromParents !== false
      });

      syncVisualClasses(added, doAnimate);

      if (!doAnimate) {
        stopLoop();
        solveToConvergence(sim, 260);
        renderFrame();
      } else {
        /* Perform 1 initial step so newly-spawned nodes have non-zero line lengths right away */
        stepSimulation(sim);
        renderFrame();
        startLoop();
      }
    }

    function destroy() {
      destroyed = true;
      stopLoop();
    }

    /* Initial mount */
    transitionTo(initialStep, {
      firstInit: true,
      animate: animate,
      spawnFromParents: animate && spawnFromParents
    });

    return {
      transitionTo: transitionTo,
      destroy: destroy,
      getStep: function () { return sim.step; },
      getSim: function () { return sim; }
    };
  }

  /* ------------------------------------------------------------------------
     6. Headless Verification Helpers (for Node.js automated geometry tests)
     ------------------------------------------------------------------------ */

  function inspectLayout(sim) {
    var stepNum = sim.step;
    var ids = sim.activeIds;
    var boxes = {};
    var rects = {};
    var overlaps = [];
    var overflows = [];
    var minMargin = Infinity;

    ids.forEach(function (id) {
      var b = sim.bodies[id];
      var box = getNodeBox(id, stepNum);
      boxes[id] = box;
      var r = {
        left: b.x - box.w / 2,
        right: b.x + box.w / 2,
        top: b.y - box.h / 2 - (box.topExtra || 0),
        bottom: b.y + box.h / 2 + (box.bottomExtra || 0)
      };
      rects[id] = r;

      var mL = r.left;
      var mR = CANVAS_W - r.right;
      var mT = r.top;
      var mB = CANVAS_H - r.bottom;
      minMargin = Math.min(minMargin, mL, mR, mT, mB);
      if (mL < 0 || mR < 0 || mT < 0 || mB < 0) {
        overflows.push({ id: id, left: mL, right: mR, top: mT, bottom: mB });
      }
    });

    var minGap = Infinity;
    for (var i = 0; i < ids.length; i++) {
      for (var j = i + 1; j < ids.length; j++) {
        var a = rects[ids[i]];
        var b2 = rects[ids[j]];
        var gapX = Math.max(a.left - b2.right, b2.left - a.right);
        var gapY = Math.max(a.top - b2.bottom, b2.top - a.bottom);
        if (gapX < 0 && gapY < 0) {
          overlaps.push({ a: ids[i], b: ids[j], ox: -gapX, oy: -gapY });
        } else {
          var gap = Math.max(gapX, gapY);
          if (gap < minGap) minGap = gap;
        }
      }
    }

    return {
      step: stepNum,
      nodeCount: ids.length,
      edgeCount: sim.activeEdges.length,
      overlaps: overlaps,
      overflows: overflows,
      minGap: minGap,
      minMargin: minMargin
    };
  }

  var api = {
    CANVAS_W: CANVAS_W,
    CANVAS_H: CANVAS_H,
    NODES: NODES,
    NODE_MAP: NODE_MAP,
    EDGES: EDGES,
    STEP_STYLE: STEP_STYLE,
    getNodeBox: getNodeBox,
    clipToBorder: clipToBorder,
    createSimulation: createSimulation,
    setSimulationStep: setSimulationStep,
    stepSimulation: stepSimulation,
    solveToConvergence: solveToConvergence,
    inspectLayout: inspectLayout,
    mount: mount
  };

  global.NetworkGraph = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
