/* ==========================================================================
   graph.js — 4-Step Personal AI Network Graph Engine (Frames 03–06)
   Logo-first visual chips on an expanded 1920 x 890 canvas
   ========================================================================== */

(function (global) {
  'use strict';

  var CANVAS_W = 1920;
  var CANVAS_H = 890;
  var renderSeq = 0;

  /* Exact rendered bounding-box spec for layout verification (matches deck.css) */
  var NODE_BOX = {
    ai: {
      lg: { w: 344, h: 98 },
      md: { w: 286, h: 82 },
      sm: { w: 248, h: 70 },
      xs: { w: 214, h: 58 }
    },
    digital: {
      md: { w: 282, h: 82 },
      sm: { w: 244, h: 68 },
      xs: { w: 214, h: 56 }
    },
    wearable: {
      lg: { w: 360, h: 92 },
      xs: { w: 266, h: 60 }
    },
    other: {
      other: { w: 256, h: 78, topExtra: 14 }
    }
  };

  var NODE_META = {
    'ai-muse': {
      layer: 'ai',
      title: 'Muse (μ)',
      sub: '常駐AI・生活と予定',
      video: 'assets/muse-mu.mp4',
      poster: 'assets/icons/muse.png'
    },
    'ai-dots': {
      layer: 'ai',
      title: 'OpenAI Dots',
      sub: '24時間クラウドPC',
      icon: 'assets/icons/dots.png'
    },
    'ai-hermes': {
      layer: 'ai',
      title: 'Hermes',
      sub: 'ThinkPad X270 常駐',
      icon: 'assets/icons/hermes.png'
    },
    'ai-wiki': {
      layer: 'ai',
      title: 'LLM-Wiki',
      sub: '個人外部記憶',
      icon: 'assets/icons/wiki.png'
    },

    'dig-slack': {
      layer: 'digital',
      title: 'Slack',
      sub: '研究室・クラス',
      icon: 'assets/icons/slack.png'
    },
    'dig-gmail': {
      layer: 'digital',
      title: 'Gmail',
      sub: '連絡・就活・私信',
      icon: 'assets/icons/gmail.png'
    },
    'dig-cal': {
      layer: 'digital',
      title: 'Calendar',
      sub: '予定・同伴者',
      icon: 'assets/icons/calendar.png'
    },
    'dig-drive': {
      layer: 'digital',
      title: 'Google Drive',
      sub: '共有資料・履歴',
      icon: 'assets/icons/drive.png'
    },
    'dig-github': {
      layer: 'digital',
      title: 'GitHub',
      sub: 'コード・開発ログ',
      icon: 'assets/icons/github.png'
    },
    'dig-mf': {
      layer: 'digital',
      title: 'Money Forward',
      sub: '支出・行動履歴',
      icon: 'assets/icons/moneyforward.png'
    },

    'phys-plaud': {
      layer: 'wearable',
      title: 'Plaud Note / NotePin',
      sub: '対面録音＋声紋識別',
      icon: 'assets/icons/plaud.png'
    },
    'phys-meta': {
      layer: 'wearable',
      title: 'Ray-Ban Meta',
      sub: '眼鏡型カメラ＋AI',
      icon: 'assets/icons/rayban.png'
    },
    'phys-charm': {
      layer: 'wearable',
      title: 'Muse Charm',
      sub: 'カメラ＋マイク＋5G',
      icon: 'assets/icons/charm.png'
    },

    'oth-semi': {
      layer: 'other',
      title: 'ゼミ仲間・教員',
      sub: 'Slack の議論・研究ログ'
    },
    'oth-class': {
      layer: 'other',
      title: '今日のクラス4人',
      sub: '授業チャット・発言メモ'
    },
    'oth-client': {
      layer: 'other',
      title: '就活先・取引先',
      sub: 'メール本文・日程調整'
    },
    'oth-family': {
      layer: 'other',
      title: '友人・家族',
      sub: '私信・共有ファイル・予定'
    },
    'oth-friend': {
      layer: 'other',
      title: '目の前で話す友人',
      sub: '対面会話・声紋・弱音'
    },
    'oth-cafe': {
      layer: 'other',
      title: 'カフェの隣席',
      sub: '意図せず拾われる周囲の声'
    },
    'oth-campus': {
      layer: 'other',
      title: '大学のすれ違う人',
      sub: '視界に映り込む顔・行動'
    },
    'oth-train': {
      layer: 'other',
      title: '電車の乗客',
      sub: '日常移動中の周囲の映像'
    }
  };

  /* Step-by-step explicit coordinates in 1920 x 890 space */
  var STEPS = {
    1: {
      caption: '自分のPCやクラウドに常駐し、24時間動き続けるパーソナルAI。',
      captionWarn: false,
      meSize: 156,
      mePos: { x: 960, y: 445 },
      showAllow: false,
      mutedLayers: [],
      newLayer: 'ai',
      nodes: {
        'ai-muse':   { x: 560,  y: 240, size: 'lg' },
        'ai-dots':   { x: 1360, y: 240, size: 'lg' },
        'ai-hermes': { x: 560,  y: 650, size: 'lg' },
        'ai-wiki':   { x: 1360, y: 650, size: 'lg' }
      },
      edges: [
        { from: 'node-me', to: 'ai-muse',   layer: 'ai', bend: -18 },
        { from: 'node-me', to: 'ai-dots',   layer: 'ai', bend: 18 },
        { from: 'node-me', to: 'ai-hermes', layer: 'ai', bend: 18 },
        { from: 'node-me', to: 'ai-wiki',   layer: 'ai', bend: -18 }
      ]
    },

    2: {
      caption: 'これだけでも、めちゃくちゃ便利。',
      captionWarn: false,
      meSize: 128,
      mePos: { x: 960, y: 445 },
      showAllow: false,
      mutedLayers: [],
      newLayer: 'digital',
      nodes: {
        'ai-muse':   { x: 710,  y: 300, size: 'md' },
        'ai-dots':   { x: 1210, y: 300, size: 'md' },
        'ai-hermes': { x: 710,  y: 590, size: 'md' },
        'ai-wiki':   { x: 1210, y: 590, size: 'md' },

        'dig-slack':  { x: 340,  y: 175, size: 'md' },
        'dig-cal':    { x: 275,  y: 445, size: 'md' },
        'dig-github': { x: 340,  y: 715, size: 'md' },
        'dig-gmail':  { x: 1580, y: 175, size: 'md' },
        'dig-drive':  { x: 1645, y: 445, size: 'md' },
        'dig-mf':     { x: 1580, y: 715, size: 'md' }
      },
      edges: [
        { from: 'node-me', to: 'ai-muse',   layer: 'ai', bend: -10 },
        { from: 'node-me', to: 'ai-dots',   layer: 'ai', bend: 10 },
        { from: 'node-me', to: 'ai-hermes', layer: 'ai', bend: 10 },
        { from: 'node-me', to: 'ai-wiki',   layer: 'ai', bend: -10 },

        { from: 'ai-muse',   to: 'dig-slack',  layer: 'digital', bend: -16 },
        { from: 'ai-muse',   to: 'dig-cal',    layer: 'digital', bend: 14 },
        { from: 'ai-hermes', to: 'dig-cal',    layer: 'digital', bend: -14 },
        { from: 'ai-hermes', to: 'dig-github', layer: 'digital', bend: 16 },
        { from: 'ai-dots',   to: 'dig-gmail',  layer: 'digital', bend: 16 },
        { from: 'ai-dots',   to: 'dig-drive',  layer: 'digital', bend: -14 },
        { from: 'ai-wiki',   to: 'dig-drive',  layer: 'digital', bend: 14 },
        { from: 'ai-wiki',   to: 'dig-mf',     layer: 'digital', bend: -16 }
      ]
    },

    3: {
      caption: '飽き足らず、現実の会話も視界も全部渡したくなる。',
      captionWarn: false,
      meSize: 112,
      mePos: { x: 960, y: 445 },
      showAllow: false,
      mutedLayers: [],
      newLayer: 'wearable',
      nodes: {
        'ai-muse':   { x: 735,  y: 330, size: 'sm' },
        'ai-dots':   { x: 1185, y: 330, size: 'sm' },
        'ai-hermes': { x: 735,  y: 560, size: 'sm' },
        'ai-wiki':   { x: 1185, y: 560, size: 'sm' },

        'dig-slack':  { x: 460,  y: 175, size: 'sm' },
        'dig-cal':    { x: 755,  y: 115, size: 'sm' },
        'dig-github': { x: 360,  y: 355, size: 'sm' },
        'dig-gmail':  { x: 1460, y: 175, size: 'sm' },
        'dig-mf':     { x: 1165, y: 115, size: 'sm' },
        'dig-drive':  { x: 1560, y: 355, size: 'sm' },

        'phys-plaud': { x: 430,  y: 685, size: 'lg' },
        'phys-meta':  { x: 960,  y: 775, size: 'lg' },
        'phys-charm': { x: 1490, y: 685, size: 'lg' }
      },
      edges: [
        { from: 'node-me', to: 'ai-muse',   layer: 'ai', bend: -8 },
        { from: 'node-me', to: 'ai-dots',   layer: 'ai', bend: 8 },
        { from: 'node-me', to: 'ai-hermes', layer: 'ai', bend: 8 },
        { from: 'node-me', to: 'ai-wiki',   layer: 'ai', bend: -8 },

        { from: 'ai-muse', to: 'dig-slack',  layer: 'digital', bend: -14 },
        { from: 'ai-muse', to: 'dig-cal',    layer: 'digital', bend: 10 },
        { from: 'ai-muse', to: 'dig-github', layer: 'digital', bend: 12 },
        { from: 'ai-dots', to: 'dig-gmail',  layer: 'digital', bend: 14 },
        { from: 'ai-dots', to: 'dig-mf',     layer: 'digital', bend: -10 },
        { from: 'ai-dots', to: 'dig-drive',  layer: 'digital', bend: -12 },

        { from: 'ai-hermes', to: 'phys-plaud', layer: 'wearable', bend: 18 },
        { from: 'ai-hermes', to: 'phys-meta',  layer: 'wearable', bend: -14 },
        { from: 'ai-wiki',   to: 'phys-meta',  layer: 'wearable', bend: 14 },
        { from: 'ai-wiki',   to: 'phys-charm', layer: 'wearable', bend: -18 }
      ]
    },

    4: {
      caption: '俺は同意した。でも、関わる他人は一言も同意していない。',
      captionWarn: true,
      meSize: 104,
      mePos: { x: 960, y: 445 },
      showAllow: true,
      mutedLayers: ['ai', 'digital', 'wearable'],
      newLayer: 'other',
      nodes: {
        'ai-muse':   { x: 714,  y: 404, size: 'xs' },
        'ai-dots':   { x: 1206, y: 404, size: 'xs' },
        'ai-hermes': { x: 735,  y: 530, size: 'xs' },
        'ai-wiki':   { x: 1185, y: 530, size: 'xs' },

        'dig-slack':  { x: 565,  y: 225, size: 'xs' },
        'dig-cal':    { x: 810,  y: 215, size: 'xs' },
        'dig-github': { x: 465,  y: 392, size: 'xs' },
        'dig-gmail':  { x: 1355, y: 225, size: 'xs' },
        'dig-mf':     { x: 1110, y: 215, size: 'xs' },
        'dig-drive':  { x: 1455, y: 392, size: 'xs' },

        'phys-plaud': { x: 540,  y: 622, size: 'xs' },
        'phys-meta':  { x: 960,  y: 675, size: 'xs' },
        'phys-charm': { x: 1380, y: 622, size: 'xs' },

        /* Outer ring: 8 unconsented others */
        'oth-semi':   { x: 250,  y: 96,  size: 'other', delay: 120 },
        'oth-class':  { x: 190,  y: 265, size: 'other', delay: 170 },
        'oth-client': { x: 1670, y: 96,  size: 'other', delay: 220 },
        'oth-family': { x: 1730, y: 265, size: 'other', delay: 270 },
        'oth-friend': { x: 190,  y: 585, size: 'other', delay: 320 },
        'oth-cafe':   { x: 395,  y: 792, size: 'other', delay: 370 },
        'oth-campus': { x: 1525, y: 792, size: 'other', delay: 420 },
        'oth-train':  { x: 1730, y: 585, size: 'other', delay: 470 }
      },
      edges: [
        { from: 'node-me', to: 'ai-muse',   layer: 'ai', bend: -6 },
        { from: 'node-me', to: 'ai-dots',   layer: 'ai', bend: 6 },
        { from: 'node-me', to: 'ai-hermes', layer: 'ai', bend: 6 },
        { from: 'node-me', to: 'ai-wiki',   layer: 'ai', bend: -6 },

        { from: 'ai-muse', to: 'dig-slack',  layer: 'digital', bend: -10 },
        { from: 'ai-muse', to: 'dig-cal',    layer: 'digital', bend: 8 },
        { from: 'ai-muse', to: 'dig-github', layer: 'digital', bend: 8 },
        { from: 'ai-dots', to: 'dig-gmail',  layer: 'digital', bend: 10 },
        { from: 'ai-dots', to: 'dig-mf',     layer: 'digital', bend: -8 },
        { from: 'ai-dots', to: 'dig-drive',  layer: 'digital', bend: -8 },

        { from: 'ai-hermes', to: 'phys-plaud', layer: 'wearable', bend: 12 },
        { from: 'ai-hermes', to: 'phys-meta',  layer: 'wearable', bend: -10 },
        { from: 'ai-wiki',   to: 'phys-meta',  layer: 'wearable', bend: 10 },
        { from: 'ai-wiki',   to: 'phys-charm', layer: 'wearable', bend: -12 },

        /* Red dashed outer-ring edges */
        { from: 'dig-slack',  to: 'oth-semi',   layer: 'other', bend: -16, delay: 80 },
        { from: 'dig-slack',  to: 'oth-class',  layer: 'other', bend: 14,  delay: 130 },
        { from: 'dig-gmail',  to: 'oth-client', layer: 'other', bend: 16,  delay: 180 },
        { from: 'dig-gmail',  to: 'oth-family', layer: 'other', bend: -14, delay: 230 },
        { from: 'dig-drive',  to: 'oth-family', layer: 'other', bend: 14,  delay: 255 },
        { from: 'phys-plaud', to: 'oth-friend', layer: 'other', bend: -14, delay: 290 },
        { from: 'phys-plaud', to: 'oth-cafe',   layer: 'other', bend: 18,  delay: 340 },
        { from: 'phys-meta',  to: 'oth-campus', layer: 'other', bend: 44,  delay: 385 },
        { from: 'phys-charm', to: 'oth-campus', layer: 'other', bend: -18, delay: 405 },
        { from: 'phys-charm', to: 'oth-train',  layer: 'other', bend: 14,  delay: 445 }
      ]
    }
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getPoint(step, id) {
    if (id === 'node-me') return step.mePos;
    return step.nodes[id];
  }

  function quadControl(p1, p2, bend) {
    var mx = (p1.x + p2.x) / 2;
    var my = (p1.y + p2.y) / 2;
    var dx = p2.x - p1.x;
    var dy = p2.y - p1.y;
    var len = Math.hypot(dx, dy) || 1;
    var nx = -dy / len;
    var ny = dx / len;
    return {
      x: mx + nx * (bend || 0),
      y: my + ny * (bend || 0)
    };
  }

  function quadPath(p1, p2, c) {
    return 'M ' + p1.x.toFixed(1) + ' ' + p1.y.toFixed(1) +
           ' Q ' + c.x.toFixed(1) + ' ' + c.y.toFixed(1) +
           ' ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
  }

  /* Compute connector dot point right at the outer border of a node */
  function borderPoint(step, id, towards) {
    var p = getPoint(step, id);
    if (!p) return null;
    var vx = towards.x - p.x;
    var vy = towards.y - p.y;
    var len = Math.hypot(vx, vy) || 1;
    if (id === 'node-me') {
      var r = step.meSize / 2 + 6;
      return { x: p.x + (vx / len) * r, y: p.y + (vy / len) * r };
    }
    var meta = NODE_META[id];
    var box = meta && NODE_BOX[meta.layer] && NODE_BOX[meta.layer][p.size];
    if (!box) return p;
    var hw = box.w / 2 + 3;
    var hh = box.h / 2 + 3;
    var tx = Math.abs(vx) > 0.001 ? hw / Math.abs(vx) : 1e9;
    var ty = Math.abs(vy) > 0.001 ? hh / Math.abs(vy) : 1e9;
    var t = Math.min(tx, ty);
    return { x: p.x + vx * t, y: p.y + vy * t };
  }

  function buildSvg(step, stepNum) {
    renderSeq += 1;
    var uid = 'g' + stepNum + '_' + renderSeq;
    var defs = [];
    var paths = [];
    var dots = [];

    /* Subtle architectural concentric guide rings centered on (960, 445) */
    var rings = '';
    if (stepNum === 1) {
      rings = '<circle class="g-ring" cx="960" cy="445" r="270" />' +
              '<circle class="g-ring" cx="960" cy="445" r="450" />';
    } else if (stepNum === 2) {
      rings = '<circle class="g-ring" cx="960" cy="445" r="275" />' +
              '<circle class="g-ring" cx="960" cy="445" r="655" />';
    } else if (stepNum === 3) {
      rings = '<circle class="g-ring" cx="960" cy="445" r="245" />' +
              '<circle class="g-ring" cx="960" cy="445" r="510" />';
    } else if (stepNum === 4) {
      rings = '<circle class="g-ring g-ring-allow" cx="960" cy="445" r="76" />' +
              '<circle class="g-ring g-ring-allow-outer" cx="960" cy="445" r="102" />' +
              '<ellipse class="g-ring g-ring-warn" cx="960" cy="445" rx="805" ry="390" />';
    }

    step.edges.forEach(function (edge, idx) {
      var p1 = getPoint(step, edge.from);
      var p2 = getPoint(step, edge.to);
      if (!p1 || !p2) return;

      var ctrl = quadControl(p1, p2, edge.bend);
      var d = quadPath(p1, p2, ctrl);
      var isMuted = step.mutedLayers.indexOf(edge.layer) !== -1;
      var isNew = edge.layer === step.newLayer;
      var delayMs = edge.delay != null ? edge.delay : (idx % 6) * 55;

      if (edge.layer === 'other') {
        /* Masked dashed stroke so dashes stay crisp while the edge grows outward */
        var maskId = uid + '_m' + idx;
        defs.push(
          '<mask id="' + maskId + '" maskUnits="userSpaceOnUse" x="0" y="0" width="' + CANVAS_W + '" height="' + CANVAS_H + '">' +
            '<path class="g-mask-stroke" pathLength="100" d="' + d + '" style="--ed:' + delayMs + 'ms" />' +
          '</mask>'
        );
        paths.push(
          '<path class="g-edge g-edge-other" d="' + d + '" mask="url(#' + maskId + ')" />'
        );
      } else {
        var cls = 'g-edge g-edge-' + edge.layer;
        if (isMuted) cls += ' is-muted';
        if (isNew) cls += ' is-new';
        paths.push(
          '<path class="' + cls + '" pathLength="100" d="' + d + '"' +
            (isNew ? ' style="--ed:' + delayMs + 'ms"' : '') +
          ' />'
        );
      }

      /* Terminal connector dots at node outer borders */
      var dotCls = 'g-dot g-dot-' + edge.layer + (isMuted ? ' is-muted' : '') + (isNew ? ' is-new' : '');
      var dStart = borderPoint(step, edge.from, ctrl);
      var dEnd = borderPoint(step, edge.to, ctrl);
      if (dStart && edge.from === 'node-me') {
        dots.push(
          '<circle class="' + dotCls + '" cx="' + dStart.x.toFixed(1) + '" cy="' + dStart.y.toFixed(1) + '" r="4.2"' +
            (isNew ? ' style="--ed:' + delayMs + 'ms"' : '') +
          ' />'
        );
      }
      if (dEnd) {
        dots.push(
          '<circle class="' + dotCls + '" cx="' + dEnd.x.toFixed(1) + '" cy="' + dEnd.y.toFixed(1) + '" r="4.5"' +
            (isNew ? ' style="--ed:' + (delayMs + 220) + 'ms"' : '') +
          ' />'
        );
      }
    });

    return (
      '<svg class="graph-svg" viewBox="0 0 ' + CANVAS_W + ' ' + CANVAS_H + '" width="' + CANVAS_W + '" height="' + CANVAS_H + '" aria-hidden="true">' +
        (defs.length ? '<defs>' + defs.join('') + '</defs>' : '') +
        '<g class="g-rings">' + rings + '</g>' +
        '<g class="g-edges">' + paths.join('') + '</g>' +
        '<g class="g-dots">' + dots.join('') + '</g>' +
      '</svg>'
    );
  }

  function buildMedia(meta) {
    if (meta.video) {
      return (
        '<div class="g-icon-plate is-video">' +
          '<video class="g-node-video" src="' + escapeHtml(meta.video) + '"' +
            (meta.poster ? ' poster="' + escapeHtml(meta.poster) + '"' : '') +
            ' autoplay loop muted playsinline></video>' +
        '</div>'
      );
    }
    if (meta.icon) {
      return (
        '<div class="g-icon-plate">' +
          '<img class="g-node-icon" src="' + escapeHtml(meta.icon) + '" alt="' + escapeHtml(meta.title) + '">' +
        '</div>'
      );
    }
    return '';
  }

  function buildNodes(step) {
    var html = [];
    var me = step.mePos;
    var meRadius = step.meSize / 2;

    /* Center node: pure circle carries data-k="node-me" so FLIP keeps a perfect circle */
    html.push(
      '<div class="g-anchor g-anchor-me" style="left:' + me.x + 'px;top:' + me.y + 'px;">' +
        '<div class="avatar-me g-me-circle' + (step.showAllow ? ' is-allow' : '') + '" ' +
             'data-k="node-me" ' +
             'style="width:' + step.meSize + 'px;height:' + step.meSize + 'px;">' +
          '<img src="assets/mori-icon.jpg" alt="前田 守海">' +
        '</div>' +
      '</div>'
    );

    /* Center black pill below avatar (sibling so circle aspect ratio never stretches) */
    html.push(
      '<div class="g-anchor g-anchor-melabel" style="left:' + me.x + 'px;top:' + (me.y + meRadius + 24) + 'px;">' +
        '<div class="g-me-label" data-k="node-me-label">前田 守海</div>' +
      '</div>'
    );

    /* Step 4 bright green consent badge right above avatar */
    if (step.showAllow) {
      html.push(
        '<div class="g-anchor g-anchor-allow" style="left:' + me.x + 'px;top:' + (me.y - meRadius - 32) + 'px;">' +
          '<div class="badge-allow" data-in="pop" data-delay="90">✓ 俺は「許可」を押した</div>' +
        '</div>'
      );
    }

    /* All surrounding layer nodes */
    Object.keys(step.nodes).forEach(function (id, idx) {
      var pos = step.nodes[id];
      var meta = NODE_META[id];
      if (!meta) return;

      var isMuted = step.mutedLayers.indexOf(meta.layer) !== -1;
      var isNew = meta.layer === step.newLayer;
      var hasMedia = Boolean(meta.video || meta.icon);
      var classes = [
        'g-node',
        hasMedia ? 'g-node-chip' : 'g-node-text',
        'g-layer-' + meta.layer,
        'g-size-' + pos.size
      ];
      if (isMuted) classes.push('is-muted');

      var inAttrs = '';
      if (isNew) {
        var dly = pos.delay != null ? pos.delay : 80 + (idx % 6) * 55;
        inAttrs = ' data-in="pop" data-delay="' + dly + '"';
      }

      var badgeHtml = '';
      if (meta.layer === 'other') {
        badgeHtml = '<span class="badge-noconsent">同意なし</span>';
      }

      var innerHtml = hasMedia
        ? (
            buildMedia(meta) +
            '<div class="g-node-body">' +
              '<div class="g-node-title">' + escapeHtml(meta.title) + '</div>' +
              (meta.sub ? '<div class="g-node-sub">' + escapeHtml(meta.sub) + '</div>' : '') +
            '</div>'
          )
        : (
            badgeHtml +
            '<div class="g-node-title">' + escapeHtml(meta.title) + '</div>' +
            (meta.sub ? '<div class="g-node-sub">' + escapeHtml(meta.sub) + '</div>' : '')
          );

      html.push(
        '<div class="g-anchor" style="left:' + pos.x + 'px;top:' + pos.y + 'px;">' +
          '<div class="' + classes.join(' ') + '" data-k="' + id + '"' + inAttrs + '>' +
            innerHtml +
          '</div>' +
        '</div>'
      );
    });

    return html.join('');
  }

  function renderStep(stepNum) {
    var step = STEPS[stepNum];
    if (!step) return '';

    return (
      '<div class="frame-graph" data-step="' + stepNum + '">' +
        '<div class="graph-stage">' +
          buildSvg(step, stepNum) +
          '<div class="graph-nodes">' +
            buildNodes(step) +
          '</div>' +
        '</div>' +
        '<footer class="g-bottombar">' +
          '<p class="g-caption' + (step.captionWarn ? ' is-warn' : '') + '" data-in="rise" data-delay="120">' +
            escapeHtml(step.caption) +
          '</p>' +
        '</footer>' +
      '</div>'
    );
  }

  global.NetworkGraph = {
    CANVAS_W: CANVAS_W,
    CANVAS_H: CANVAS_H,
    NODE_BOX: NODE_BOX,
    NODE_META: NODE_META,
    STEPS: STEPS,
    renderStep: renderStep
  };
})(typeof window !== 'undefined' ? window : globalThis);
