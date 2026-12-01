/* ==========================================================================
   graph.js — 4-Step Personal AI Network Graph Engine (Frames 03–06)
   Canvas coordinate space: 1920 x 830 (strictly non-overlapping layout)
   ========================================================================== */

(function (global) {
  'use strict';

  var CANVAS_W = 1920;
  var CANVAS_H = 830;
  var renderSeq = 0;

  var NODE_META = {
    'ai-muse': {
      layer: 'ai',
      title: 'Muse (μ)',
      sub: '常駐AI・生活と予定',
      tag: 'AI'
    },
    'ai-dots': {
      layer: 'ai',
      title: 'OpenAI Dots',
      sub: '24h クラウドPC・2026.09〜',
      tag: 'AI'
    },
    'ai-hermes': {
      layer: 'ai',
      title: 'Hermes',
      sub: 'ThinkPad X270 常駐',
      tag: 'AI'
    },
    'ai-wiki': {
      layer: 'ai',
      title: 'LLM-Wiki',
      sub: '個人外部記憶',
      tag: 'AI'
    },

    'dig-slack': {
      layer: 'digital',
      title: 'Slack',
      sub: '研究室・クラス'
    },
    'dig-gmail': {
      layer: 'digital',
      title: 'Gmail',
      sub: '連絡・就活・私信'
    },
    'dig-cal': {
      layer: 'digital',
      title: 'Calendar',
      sub: '予定・同伴者'
    },
    'dig-drive': {
      layer: 'digital',
      title: 'Google Drive',
      sub: '共有資料・履歴'
    },
    'dig-github': {
      layer: 'digital',
      title: 'GitHub',
      sub: 'コード・開発ログ'
    },
    'dig-mf': {
      layer: 'digital',
      title: 'Money Forward',
      sub: '支出・行動履歴'
    },

    'phys-plaud': {
      layer: 'wearable',
      title: 'Plaud Note / NotePin',
      sub: '通話・対面録音＋声紋識別'
    },
    'phys-meta': {
      layer: 'wearable',
      title: 'Ray-Ban Meta',
      sub: '普通の眼鏡に見えるカメラ＋AI'
    },
    'phys-charm': {
      layer: 'wearable',
      title: 'Muse Charm',
      sub: '2026.12出荷・カメラ＋マイク＋5G'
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

  /* Step-by-step explicit coordinates in 1920 x 830 space */
  var STEPS = {
    1: {
      kicker: '01 / AI AGENT LAYER',
      kickerTone: 'ai',
      caption: 'Personal AI agents now run 24/7 in the background.',
      captionSub: '自分のPCやクラウドに常駐し、24時間動き続けるパーソナルAI。',
      captionWarn: false,
      meSize: 144,
      mePos: { x: 960, y: 415 },
      showAllow: false,
      mutedLayers: [],
      newLayer: 'ai',
      legend: [
        { cls: 'ai', label: 'AI エージェント層' }
      ],
      nodes: {
        'ai-muse':   { x: 600,  y: 235, size: 'lg' },
        'ai-dots':   { x: 1320, y: 235, size: 'lg' },
        'ai-hermes': { x: 600,  y: 595, size: 'lg' },
        'ai-wiki':   { x: 1320, y: 595, size: 'lg' }
      },
      edges: [
        { from: 'node-me', to: 'ai-muse',   layer: 'ai', bend: -18 },
        { from: 'node-me', to: 'ai-dots',   layer: 'ai', bend: 18 },
        { from: 'node-me', to: 'ai-hermes', layer: 'ai', bend: 18 },
        { from: 'node-me', to: 'ai-wiki',   layer: 'ai', bend: -18 }
      ]
    },

    2: {
      kicker: '02 / DIGITAL CONTEXT',
      kickerTone: 'digital',
      caption: 'これだけでも、めちゃくちゃ便利。',
      captionSub: 'Already insanely useful — chat, mail, schedule, docs, code, and finances in one memory.',
      captionWarn: false,
      meSize: 116,
      mePos: { x: 960, y: 415 },
      showAllow: false,
      mutedLayers: [],
      newLayer: 'digital',
      legend: [
        { cls: 'ai', label: 'AI エージェント' },
        { cls: 'digital', label: 'デジタル連携層' }
      ],
      nodes: {
        'ai-muse':   { x: 735,  y: 295, size: 'md' },
        'ai-dots':   { x: 1185, y: 295, size: 'md' },
        'ai-hermes': { x: 735,  y: 535, size: 'md' },
        'ai-wiki':   { x: 1185, y: 535, size: 'md' },

        'dig-slack':  { x: 400,  y: 170, size: 'md' },
        'dig-cal':    { x: 345,  y: 415, size: 'md' },
        'dig-github': { x: 400,  y: 660, size: 'md' },
        'dig-gmail':  { x: 1520, y: 170, size: 'md' },
        'dig-drive':  { x: 1575, y: 415, size: 'md' },
        'dig-mf':     { x: 1520, y: 660, size: 'md' }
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
      kicker: '03 / PHYSICAL WEARABLES · 2026',
      kickerTone: 'wearable',
      caption: '飽き足らず、現実の会話も視界も全部渡したくなる。',
      captionSub: 'Always-on microphones, smart glasses, and 5G camera charms bring offline life into the graph.',
      captionWarn: false,
      meSize: 104,
      mePos: { x: 960, y: 415 },
      showAllow: false,
      mutedLayers: [],
      newLayer: 'wearable',
      legend: [
        { cls: 'ai', label: 'AI エージェント' },
        { cls: 'digital', label: 'デジタル連携' },
        { cls: 'wearable', label: '物理ウェアラブル層' }
      ],
      nodes: {
        'ai-muse':   { x: 765,  y: 315, size: 'sm' },
        'ai-dots':   { x: 1155, y: 315, size: 'sm' },
        'ai-hermes': { x: 765,  y: 515, size: 'sm' },
        'ai-wiki':   { x: 1155, y: 515, size: 'sm' },

        'dig-slack':  { x: 495,  y: 178, size: 'sm' },
        'dig-cal':    { x: 745,  y: 122, size: 'sm' },
        'dig-github': { x: 430,  y: 345, size: 'sm' },
        'dig-gmail':  { x: 1425, y: 178, size: 'sm' },
        'dig-mf':     { x: 1175, y: 122, size: 'sm' },
        'dig-drive':  { x: 1490, y: 345, size: 'sm' },

        'phys-plaud': { x: 470,  y: 622, size: 'lg' },
        'phys-meta':  { x: 960,  y: 716, size: 'lg' },
        'phys-charm': { x: 1450, y: 622, size: 'lg' }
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
      kicker: '04 / THE HIDDEN RADIUS',
      kickerTone: 'other',
      caption: '俺は同意した。でも、関わる他人は一言も同意していない。',
      captionSub: 'I clicked “Allow.” Everyone pulled into my context never consented.',
      captionWarn: true,
      meSize: 100,
      mePos: { x: 960, y: 415 },
      showAllow: true,
      mutedLayers: ['ai', 'digital', 'wearable'],
      newLayer: 'other',
      legend: [
        { cls: 'allow', label: '✓ 本人のみ同意' },
        { cls: 'other', label: '✕ 無同意の第三者（8領域）' }
      ],
      nodes: {
        'ai-muse':   { x: 742,  y: 372, size: 'xs' },
        'ai-dots':   { x: 1178, y: 372, size: 'xs' },
        'ai-hermes': { x: 755,  y: 502, size: 'xs' },
        'ai-wiki':   { x: 1165, y: 502, size: 'xs' },

        'dig-slack':  { x: 570,  y: 204, size: 'xs' },
        'dig-cal':    { x: 810,  y: 204, size: 'xs' },
        'dig-github': { x: 532,  y: 368, size: 'xs' },
        'dig-gmail':  { x: 1350, y: 204, size: 'xs' },
        'dig-mf':     { x: 1110, y: 204, size: 'xs' },
        'dig-drive':  { x: 1388, y: 368, size: 'xs' },

        'phys-plaud': { x: 555,  y: 588, size: 'xs' },
        'phys-meta':  { x: 960,  y: 635, size: 'xs' },
        'phys-charm': { x: 1365, y: 588, size: 'xs' },

        /* Outer ring: 8 unconsented others */
        'oth-semi':   { x: 275,  y: 96,  size: 'other', delay: 120 },
        'oth-class':  { x: 180,  y: 255, size: 'other', delay: 170 },
        'oth-client': { x: 1645, y: 96,  size: 'other', delay: 220 },
        'oth-family': { x: 1740, y: 255, size: 'other', delay: 270 },
        'oth-friend': { x: 180,  y: 560, size: 'other', delay: 320 },
        'oth-cafe':   { x: 355,  y: 742, size: 'other', delay: 370 },
        'oth-campus': { x: 1565, y: 742, size: 'other', delay: 420 },
        'oth-train':  { x: 1740, y: 560, size: 'other', delay: 470 }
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

  function quadPath(p1, p2, bend) {
    var mx = (p1.x + p2.x) / 2;
    var my = (p1.y + p2.y) / 2;
    var dx = p2.x - p1.x;
    var dy = p2.y - p1.y;
    var len = Math.hypot(dx, dy) || 1;
    var nx = -dy / len;
    var ny = dx / len;
    var cx = mx + nx * (bend || 0);
    var cy = my + ny * (bend || 0);
    return 'M ' + p1.x.toFixed(1) + ' ' + p1.y.toFixed(1) +
           ' Q ' + cx.toFixed(1) + ' ' + cy.toFixed(1) +
           ' ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
  }

  function buildSvg(step, stepNum) {
    renderSeq += 1;
    var uid = 'g' + stepNum + '_' + renderSeq;
    var defs = [];
    var paths = [];

    /* Subtle architectural concentric guide rings */
    var rings = '';
    if (stepNum === 1) {
      rings = '<circle class="g-ring" cx="960" cy="415" r="260" />' +
              '<circle class="g-ring" cx="960" cy="415" r="410" />';
    } else if (stepNum === 2) {
      rings = '<circle class="g-ring" cx="960" cy="415" r="240" />' +
              '<circle class="g-ring" cx="960" cy="415" r="590" />';
    } else if (stepNum === 3) {
      rings = '<circle class="g-ring" cx="960" cy="415" r="220" />' +
              '<circle class="g-ring" cx="960" cy="415" r="460" />';
    } else if (stepNum === 4) {
      rings = '<circle class="g-ring g-ring-allow" cx="960" cy="415" r="82" />' +
              '<ellipse class="g-ring g-ring-warn" cx="960" cy="415" rx="790" ry="370" />';
    }

    step.edges.forEach(function (edge, idx) {
      var p1 = getPoint(step, edge.from);
      var p2 = getPoint(step, edge.to);
      if (!p1 || !p2) return;

      var d = quadPath(p1, p2, edge.bend);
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
    });

    return (
      '<svg class="graph-svg" viewBox="0 0 ' + CANVAS_W + ' ' + CANVAS_H + '" width="' + CANVAS_W + '" height="' + CANVAS_H + '" aria-hidden="true">' +
        (defs.length ? '<defs>' + defs.join('') + '</defs>' : '') +
        '<g class="g-rings">' + rings + '</g>' +
        '<g class="g-edges">' + paths.join('') + '</g>' +
      '</svg>'
    );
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
          '<img src="assets/mori-icon.jpg" alt="Moriumi Maeda">' +
        '</div>' +
      '</div>'
    );

    /* Center "Me" caption below avatar (sibling so circle aspect ratio never stretches) */
    html.push(
      '<div class="g-anchor g-anchor-melabel" style="left:' + me.x + 'px;top:' + (me.y + meRadius + 20) + 'px;">' +
        '<div class="g-me-label" data-k="node-me-label">Me (Moriumi)</div>' +
      '</div>'
    );

    /* Step 4 bright green "I clicked Allow" badge right above avatar */
    if (step.showAllow) {
      html.push(
        '<div class="g-anchor g-anchor-allow" style="left:' + me.x + 'px;top:' + (me.y - meRadius - 30) + 'px;">' +
          '<div class="badge-allow" data-in="pop" data-delay="90">✓ I clicked &ldquo;Allow&rdquo;</div>' +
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
      var classes = [
        'g-node',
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
        badgeHtml = '<span class="badge-noconsent">✕ NO CONSENT</span>';
      }

      html.push(
        '<div class="g-anchor" style="left:' + pos.x + 'px;top:' + pos.y + 'px;">' +
          '<div class="' + classes.join(' ') + '" data-k="' + id + '"' + inAttrs + '>' +
            badgeHtml +
            '<div class="g-node-title">' + escapeHtml(meta.title) + '</div>' +
            (meta.sub ? '<div class="g-node-sub">' + escapeHtml(meta.sub) + '</div>' : '') +
          '</div>' +
        '</div>'
      );
    });

    return html.join('');
  }

  function buildLegend(step) {
    return step.legend.map(function (item) {
      return (
        '<span class="g-leg-item g-leg-' + item.cls + '">' +
          '<i class="g-leg-dot" aria-hidden="true"></i>' +
          escapeHtml(item.label) +
        '</span>'
      );
    }).join('');
  }

  function renderStep(stepNum) {
    var step = STEPS[stepNum];
    if (!step) return '';

    return (
      '<div class="frame-graph" data-step="' + stepNum + '">' +
        '<header class="g-topbar">' +
          '<div class="g-kicker g-tone-' + step.kickerTone + '" data-k="graph-kicker">' +
            escapeHtml(step.kicker) +
          '</div>' +
          '<div class="g-legend" data-in="fade" data-delay="80">' +
            buildLegend(step) +
          '</div>' +
        '</header>' +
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
          (step.captionSub
            ? '<p class="g-caption-sub" data-in="fade" data-delay="200">' + escapeHtml(step.captionSub) + '</p>'
            : '') +
        '</footer>' +
      '</div>'
    );
  }

  global.NetworkGraph = {
    CANVAS_W: CANVAS_W,
    CANVAS_H: CANVAS_H,
    STEPS: STEPS,
    renderStep: renderStep
  };
})(window);
