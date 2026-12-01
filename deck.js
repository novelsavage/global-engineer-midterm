/* ==========================================================================
   deck.js — 18-Frame Slide Engine, FLIP Morphing & Interactive Workshops
   Global Engineer Week 10 Mid-term Session
   ========================================================================== */

(function (global) {
  'use strict';

  var STORAGE_KEY = 'ge_w10_workshop_state_v1';
  var FLIP_DURATION = 520;
  var FLIP_EASING = 'cubic-bezier(.22, 1, .36, 1)';
  var LEAVE_DURATION = 160;

  var stageEl = document.getElementById('stage');
  var progressBarEl = document.getElementById('progress-bar');
  var hudCurEl = document.getElementById('hud-cur');
  var hudTotalEl = document.getElementById('hud-total');
  var btnPrev = document.getElementById('btn-prev');
  var btnNext = document.getElementById('btn-next');
  var btnCounter = document.getElementById('btn-counter');
  var btnNotes = document.getElementById('btn-notes');
  var btnOverview = document.getElementById('btn-overview');
  var btnFs = document.getElementById('btn-fs');

  var drawerEl = document.getElementById('notes-drawer');
  var drawerTagEl = document.getElementById('drawer-frame-tag');
  var drawerTitleEl = document.getElementById('drawer-frame-title');
  var drawerBodyEl = document.getElementById('drawer-body');
  var btnDrawerClose = document.getElementById('btn-drawer-close');

  var overviewEl = document.getElementById('overview');
  var overviewGridEl = document.getElementById('overview-grid');
  var btnOverviewClose = document.getElementById('btn-overview-close');

  var curIndex = -1;
  var currentScale = 1;
  var activeDrawerTab = 'note';
  var reducedMotionQuery = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)') : null;

  /* ========================================================================
     Interactive Workshop Data & Persistent State
     ======================================================================== */

  var SCENARIOS = [
    {
      id: 'S1',
      title: 'Slack 自動巡回',
      desc: 'ゼミやクラスのSlack発言を、メンバーの1人が個人AIに常時取り込んで記憶・要約する。'
    },
    {
      id: 'S2',
      title: 'メール・DM 自動記憶',
      desc: '就活先や友人とのGmail・DMのやり取りを、自分のAIの長期記憶へ自動同期する。'
    },
    {
      id: 'S3',
      title: 'カフェで録音ウェアラブル',
      desc: 'カフェで対面する友人が、Plaud NotePin / Muse Charm で会話を録音（個人メモ・非公開限定）。'
    },
    {
      id: 'S4',
      title: '電車・キャンパスで眼鏡カメラ',
      desc: '通学電車や大学キャンパスで、Ray-Ban Meta を常時着用する（小さなLED点灯のみ）。'
    },
    {
      id: 'S5',
      title: '障害・生活支援の常時AI',
      desc: '視覚・聴覚・記憶の障害支援のため、本人が常時カメラ・録音AIを生活で使用する。'
    }
  ];

  var LEVERS = [
    {
      id: 'L1',
      num: '01',
      title: '見える合図（Notice）',
      desc: 'Slackの「AI接続中」バッジ強制表示／シャッター音型の物理通知で、記録を不可視にしない。'
    },
    {
      id: 'L2',
      num: '02',
      title: 'ローカル最小化（Local Filter）',
      desc: 'クラウドへ送る前に、他人の声・名前・私的発言を端末側で自動マスク・破棄する。'
    },
    {
      id: 'L3',
      num: '03',
      title: '第三者 Opt-out（Appeal）',
      desc: '「俺の発言・顔はAI記憶に入れない」と周囲の他人が宣言・削除要求できる仕組み。'
    },
    {
      id: 'L4',
      num: '04',
      title: '法・組織ルール（Governance）',
      desc: '大学・職場ルールの明文化や、EU型の製品設計レベルでの事前規制・責任配分。'
    }
  ];

  function defaultWorkshopState() {
    var votes = {};
    SCENARIOS.forEach(function (s) {
      votes[s.id] = { ok: 0, cond: 0, ng: 0 };
    });
    var levers = {};
    LEVERS.forEach(function (l) {
      levers[l.id] = 0;
    });
    return {
      votes: votes,
      focusScenario: null,
      levers: levers,
      ideas: []
    };
  }

  function loadWorkshopState() {
    var base = defaultWorkshopState();
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      if (parsed && parsed.votes) {
        SCENARIOS.forEach(function (s) {
          var v = parsed.votes[s.id];
          if (v && typeof v === 'object') {
            base.votes[s.id] = {
              ok: Math.max(0, Number(v.ok) || 0),
              cond: Math.max(0, Number(v.cond) || 0),
              ng: Math.max(0, Number(v.ng) || 0)
            };
          }
        });
      }
      if (parsed && typeof parsed.focusScenario === 'string') {
        base.focusScenario = parsed.focusScenario;
      }
      if (parsed && parsed.levers) {
        LEVERS.forEach(function (l) {
          base.levers[l.id] = Math.max(0, Number(parsed.levers[l.id]) || 0);
        });
      }
      if (parsed && Array.isArray(parsed.ideas)) {
        base.ideas = parsed.ideas.filter(function (x) {
          return typeof x === 'string' && x.trim().length > 0;
        }).slice(0, 12);
      }
    } catch (_) {
      /* Ignore storage restrictions */
    }
    return base;
  }

  var wsState = loadWorkshopState();

  function saveWorkshopState() {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(wsState));
    } catch (_) {
      /* Ignore storage quota errors */
    }
  }

  /* ========================================================================
     Fallback Primary Sources & Notes Adapter (window.DECK_DATA)
     ======================================================================== */

  var FALLBACK_SOURCES = [
    {
      region: 'EU',
      year: '2026',
      org: 'HmbBfDI（ハンブルクデータ保護庁）',
      title: 'Smart Glasses / Ray-Ban Meta 検証・チェックリスト',
      url: 'https://datenschutz-hamburg.de/',
      summary: '公共空間での日常撮影はGDPR上の法的根拠が極めて乏しく、クラウドAI処理や公開で家庭内例外は適用外と指摘。'
    },
    {
      region: 'US',
      year: '2025–2026',
      org: 'Plaud Inc.',
      title: 'Plaud Terms of Service（同意取得責任のユーザー委譲）',
      url: 'https://www.plaud.ai/pages/terms-of-service',
      summary: '録音に伴う第三者からの同意取得および各地域法令の遵守をユーザー本人の責任として規定。'
    },
    {
      region: 'US',
      year: '現行法',
      org: 'U.S. Code / California / Illinois',
      title: '18 U.S.C. § 2511 · CA Penal Code § 632 · IL BIPA (740 ILCS 14)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=632.',
      summary: '連邦・多数州の一方同意と、CA・IL等の全当事者同意および生体情報（声紋）規制のねじれ。'
    },
    {
      region: 'Japan',
      year: '現行法',
      org: '個人情報保護委員会（PPC）',
      title: '個人情報の保護に関する法律（APPI）ガイドライン',
      url: 'https://www.ppc.go.jp/personalinfo/legal/',
      summary: 'APPIの主要義務は「事業の用に供する個人情報取扱事業者」が対象であり、個人の私的AI取り込みは法的空白になりやすい。'
    }
  ];

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getDeckData() {
    return (global.DECK_DATA && typeof global.DECK_DATA === 'object') ? global.DECK_DATA : null;
  }

  function getSourcesList() {
    var data = getDeckData();
    if (data && Array.isArray(data.sources) && data.sources.length > 0) {
      return data.sources;
    }
    return FALLBACK_SOURCES;
  }

  function getNoteForFrame(idx) {
    var data = getDeckData();
    if (!data || !data.notes) return null;
    var notes = data.notes;
    var frameNum = idx + 1;
    var padded = String(frameNum).padStart(2, '0');

    if (Array.isArray(notes)) {
      if (notes[idx] && (notes[idx].frame == null || Number(notes[idx].frame) === frameNum)) {
        return notes[idx];
      }
      for (var i = 0; i < notes.length; i++) {
        if (notes[i] && Number(notes[i].frame) === frameNum) return notes[i];
      }
      return notes[idx] || null;
    }

    if (typeof notes === 'object') {
      return notes[idx] || notes[frameNum] || notes[padded] || notes['f' + padded] || notes['frame' + frameNum] || null;
    }
    return null;
  }

  /* ========================================================================
     18 Frames Definition
     ======================================================================== */

  var FRAMES = [
    /* Frame 01 — Title */
    {
      id: 'f01',
      num: '01',
      phase: 'Intro',
      phaseCls: 'p-intro',
      title: '“My Context” Includes You',
      render: function () {
        return (
          '<div class="f01-wrap">' +
            '<div class="kicker" data-in="fade" data-delay="40">GLOBAL ENGINEER · WEEK 10 MID-TERM</div>' +
            '<div class="f01-hero">' +
              '<h1 class="f01-title" data-in="rise" data-delay="80">' +
                '<span class="line">&ldquo;My Context&rdquo;</span>' +
                '<span class="line">Includes <span class="ul-w">You</span></span>' +
              '</h1>' +
              '<p class="f01-sub" data-in="rise" data-delay="180">' +
                'Personal AI Agents, Wearables, and Unconsented Others' +
              '</p>' +
            '</div>' +
            '<div class="f01-byline" data-in="fade" data-delay="240">' +
              '<div class="f01-author">' +
                '<div class="avatar-me sz-56" data-k="node-me">' +
                  '<img src="assets/mori-icon.jpg" alt="Moriumi Maeda">' +
                '</div>' +
                '<div>' +
                  '<div class="f01-name">Moriumi Maeda</div>' +
                  '<div class="f01-role">Reitaku University · Faculty of Engineering</div>' +
                '</div>' +
              '</div>' +
              '<div class="f01-meta">' +
                'Global Engineer Mid-term · 2026.12.01<br>' +
                '30 min session (Intro 10 / Workshop 15 / Reflection 5)' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* Frame 02 — English Confession */
    {
      id: 'f02',
      num: '02',
      phase: 'Intro',
      phaseCls: 'p-intro',
      title: 'First, a confession.',
      render: function () {
        return (
          '<div class="frame-center f02-wrap">' +
            '<div class="f02-avatar-slot">' +
              '<div class="avatar-me sz-168" data-k="node-me">' +
                '<img src="assets/mori-icon.jpg" alt="Moriumi Maeda">' +
              '</div>' +
            '</div>' +
            '<p class="f02-lead" data-in="rise" data-delay="110">First, a confession.</p>' +
            '<h1 class="f02-main" data-in="rise" data-delay="190">' +
              'I want to give my AI <span class="hl hl-b">everything.</span>' +
            '</h1>' +
            '<p class="f02-ja" data-in="fade" data-delay="310">' +
              '最初に白状します。俺は、自分のAIに生活のすべてを渡したい。' +
            '</p>' +
          '</div>'
        );
      }
    },

    /* Frame 03 — Network Step 1: AI Agent Layer */
    {
      id: 'f03',
      num: '03',
      phase: 'Network 1',
      phaseCls: 'p-network',
      title: 'Step 1: 常駐AIエージェント層',
      render: function () {
        return global.NetworkGraph.renderStep(1);
      }
    },

    /* Frame 04 — Network Step 2: Digital Context Layer */
    {
      id: 'f04',
      num: '04',
      phase: 'Network 2',
      phaseCls: 'p-network',
      title: 'Step 2: デジタル全連携（めちゃくちゃ便利）',
      render: function () {
        return global.NetworkGraph.renderStep(2);
      }
    },

    /* Frame 05 — Network Step 3: Physical Wearables */
    {
      id: 'f05',
      num: '05',
      phase: 'Network 3',
      phaseCls: 'p-network',
      title: 'Step 3: 物理ウェアラブル層（2026）',
      render: function () {
        return global.NetworkGraph.renderStep(3);
      }
    },

    /* Frame 06 — Network Step 4: Red Inversion (Unconsented Others) */
    {
      id: 'f06',
      num: '06',
      phase: 'Inversion',
      phaseCls: 'p-warn',
      isWarn: true,
      title: 'Step 4: 赤い反転 — 巻き込まれる他人',
      render: function () {
        return global.NetworkGraph.renderStep(4);
      }
    },

    /* Frame 07 — Structural Shift */
    {
      id: 'f07',
      num: '07',
      phase: 'Structure',
      phaseCls: 'p-warn',
      title: '「個人データ」は個人だけのものじゃない',
      render: function () {
        return (
          '<div class="frame-pad">' +
            '<div class="kicker tone-w" data-in="fade" data-delay="40">THE STRUCTURAL SHIFT</div>' +
            '<div style="margin:auto 0;">' +
              '<h1 class="f07-headline" data-in="rise" data-delay="90">' +
                '「個人データ」は、<br>もう個人だけのものじゃない。' +
              '</h1>' +
              '<div class="f07-contrast">' +
                '<div class="f07-row" data-in="rise" data-delay="180">' +
                  '<div class="f07-label">従来 / BEFORE</div>' +
                  '<div>' +
                    '<div class="f07-stmt">1人の同意 ＝ 1人のデータ</div>' +
                    '<div class="f07-en">One person&rsquo;s consent covered one person&rsquo;s data.</div>' +
                  '</div>' +
                '</div>' +
                '<div class="f07-row is-now" data-in="rise" data-delay="280">' +
                  '<div class="f07-label">パーソナルAI / NOW</div>' +
                  '<div>' +
                    '<div class="f07-stmt">1人の <span class="hl hl-a">&ldquo;Allow&rdquo;</span> ＝ <span class="hl hl-w">周囲全員のデータ</span>を吸い込む</div>' +
                    '<div class="f07-en">One &ldquo;Allow&rdquo; click pulls every friend, classmate, and bystander into AI memory.</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="kicker" style="opacity:.65" data-in="fade" data-delay="340">CONSENT IS NO LONGER INDIVIDUAL</div>' +
          '</div>'
        );
      }
    },

    /* Frame 08 — Turning Point Question */
    {
      id: 'f08',
      num: '08',
      phase: 'Question',
      phaseCls: 'p-global',
      title: 'Who sets the rules—and who can appeal?',
      render: function () {
        return (
          '<div class="frame-center">' +
            '<div class="kicker tone-b" data-in="fade" data-delay="40">GLOBAL GOVERNANCE QUESTION</div>' +
            '<h1 class="f08-q" data-in="rise" data-delay="100">' +
              'Who sets the rules&mdash;<br>' +
              'and who can <span class="ul-w">appeal?</span>' +
            '</h1>' +
            '<p class="f08-ja" data-in="rise" data-delay="200">' +
              'じゃあ、ルールは誰が決めて、誰が止められる？' +
            '</p>' +
            '<div class="f08-foot" data-in="fade" data-delay="300">' +
              'US &middot; EU &middot; Japan &mdash; comparing structural backgrounds, not ranking &ldquo;good vs. bad.&rdquo;' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* Frame 09 — US */
    {
      id: 'f09',
      num: '09',
      phase: 'Global · US',
      phaseCls: 'p-global',
      title: 'US：製品を生む国のねじれ',
      render: function () {
        return (
          '<div class="frame-pad">' +
            '<header class="reg-head tone-b" data-in="rise" data-delay="40">' +
              '<div class="reg-title-group">' +
                '<div class="reg-code tone-b" data-k="reg-us">US</div>' +
                '<div>' +
                  '<div class="reg-sub-ja">製品を生む国の「ねじれ」</div>' +
                  '<div class="reg-sub-en">Where these products are built &mdash; fractured between federal and state law</div>' +
                '</div>' +
              '</div>' +
              '<div class="reg-badge">Market-first + Litigation</div>' +
            '</header>' +
            '<div class="reg-grid-2">' +
              '<section class="reg-col" data-in="rise" data-delay="140">' +
                '<div class="reg-num">01 / TERMS OF SERVICE</div>' +
                '<h2 class="reg-col-title">規約で同意責任を<span class="hl hl-b">ユーザー個人へ丸投げ</span></h2>' +
                '<p class="reg-body">Plaud Terms などの利用規約は、「周囲の同意取得や各地域の録音法遵守はユーザー本人の責任」と明記している。</p>' +
                '<p class="reg-body">メーカーはハードとAI体験を急展開し、現場の摩擦と法的リスクは装着者個人が背負う構図。</p>' +
                '<div class="reg-ref">Source: Plaud Terms of Service / Consumer Wearable ToS</div>' +
              '</section>' +
              '<section class="reg-col" data-in="rise" data-delay="240">' +
                '<div class="reg-num">02 / FEDERAL vs. STATE SPLIT</div>' +
                '<h2 class="reg-col-title">連邦は一方同意、でも<span class="hl hl-w">本拠地は全当事者同意</span></h2>' +
                '<p class="reg-body">連邦法および約35+州は「一方当事者同意（One-party）」で自分の会話を録音可能。</p>' +
                '<p class="reg-body">一方、Meta や OpenAI が拠点を置くカリフォルニア州やイリノイ州など約11〜13州は<strong>全当事者同意（All-party）</strong>が必須。さらに声紋はイリノイ州 <strong>BIPA</strong> の厳格規制対象。</p>' +
                '<div class="reg-ref">Law: 18 U.S.C. &sect; 2511 / CA Penal Code &sect; 632 / IL BIPA</div>' +
              '</section>' +
            '</div>' +
            '<footer class="reg-foot" data-in="fade" data-delay="320">' +
              '<span>背景：イノベーションを止めず、問題が起きたら州法・集団訴訟で事後争う構造。</span>' +
              '<span class="mono">01 / 03 REGIONS</span>' +
            '</footer>' +
          '</div>'
        );
      }
    },

    /* Frame 10 — EU */
    {
      id: 'f10',
      num: '10',
      phase: 'Global · EU',
      phaseCls: 'p-global',
      title: 'EU：権利で先に縛る（HmbBfDI 2026）',
      render: function () {
        return (
          '<div class="frame-pad">' +
            '<header class="reg-head tone-a" data-in="rise" data-delay="40">' +
              '<div class="reg-title-group">' +
                '<div class="reg-code tone-a" data-k="reg-eu">EU</div>' +
                '<div>' +
                  '<div class="reg-sub-ja">基本権と GDPR で「入口」から縛る</div>' +
                  '<div class="reg-sub-en">Rights-first governance before public normalization</div>' +
                '</div>' +
              '</div>' +
              '<div class="reg-badge tone-a">HmbBfDI · 2026年9月検証 / 11月チェックリスト</div>' +
            '</header>' +
            '<div class="reg-grid-3">' +
              '<section class="reg-col" data-in="rise" data-delay="130">' +
                '<div class="reg-num">01 / LEGAL BASIS</div>' +
                '<h2 class="reg-col-title">公共空間での法的根拠がほぼ無い</h2>' +
                '<p class="reg-body">ハンブルクデータ保護庁（HmbBfDI）は、公共空間での Ray-Ban Meta 日常利用について、GDPR 上の正当な法的根拠を満たすのは極めて困難と評価。</p>' +
                '<div class="reg-ref">GDPR Art. 6 (Lawfulness)</div>' +
              '</section>' +
              '<section class="reg-col" data-in="rise" data-delay="210">' +
                '<div class="reg-num">02 / CLOUD AI</div>' +
                '<h2 class="reg-col-title">クラウドAI処理で<span class="hl hl-w">家庭内例外が消滅</span></h2>' +
                '<p class="reg-body">私的な撮影であっても、クラウドAIへ送信・処理したりSNS等へ公開した時点で、GDPR の家庭内適用除外（Household Exemption）から外れる。</p>' +
                '<div class="reg-ref">GDPR Art. 2(2)(c) Exemption Limit</div>' +
              '</section>' +
              '<section class="reg-col" data-in="rise" data-delay="290">' +
                '<div class="reg-num">03 / CONTROLLER DUTY</div>' +
                '<h2 class="reg-col-title">小LEDは不十分、<br>装着者も <span class="hl hl-a">データ管理者</span></h2>' +
                '<p class="reg-body">眼鏡の小さな録画LEDは日光下で周囲から視認しにくく透明性要件を満たさない。装着する個人自身が GDPR 上のデータ管理者責任を負い得る。</p>' +
                '<div class="reg-ref">HmbBfDI Checklist (Nov 2026)</div>' +
              '</section>' +
            '</div>' +
            '<footer class="reg-foot" data-in="fade" data-delay="350">' +
              '<span>背景：データ保護を基本的人権と位置づけ、普及より先に透明性と権利保護を求める構造。</span>' +
              '<span class="mono">02 / 03 REGIONS</span>' +
            '</footer>' +
          '</div>'
        );
      }
    },

    /* Frame 11 — Japan */
    {
      id: 'f11',
      num: '11',
      phase: 'Global · JP',
      phaseCls: 'p-global',
      title: 'Japan：法は空白、「空気」が効かない',
      render: function () {
        return (
          '<div class="frame-pad">' +
            '<header class="reg-head tone-p" data-in="rise" data-delay="40">' +
              '<div class="reg-title-group">' +
                '<div class="reg-code tone-p" data-k="reg-jp">Japan</div>' +
                '<div>' +
                  '<div class="reg-sub-ja">法は空白、「空気」のブレーキが効かない</div>' +
                  '<div class="reg-sub-en">Legal blind spot meets social norms that cannot detect silent AI</div>' +
                '</div>' +
              '</div>' +
              '<div class="reg-badge">APPI Gap + Social Norm</div>' +
            '</header>' +
            '<div class="reg-grid-2">' +
              '<section class="reg-col" data-in="rise" data-delay="140">' +
                '<div class="reg-num">01 / LEGAL VACUUM</div>' +
                '<h2 class="reg-col-title">APPI は主に<span class="hl hl-p">「事業者」</span>が対象</h2>' +
                '<p class="reg-body">日本の個人情報保護法（APPI）は「事業の用に供する個人情報取扱事業者」を主な規制対象としており、個人が私的にAIへ他人の会話やチャットを取り込む行為は直接の規制が届きにくい。</p>' +
                '<p class="reg-body">会話当事者による秘密録音も直ちに刑事違法とはならず、問題化しても肖像権・プライバシー侵害として事後の民事判断に委ねられがち。</p>' +
                '<div class="reg-ref">Law: 個人情報保護法（APPI） / 民事プライバシー判例</div>' +
              '</section>' +
              '<section class="reg-col" data-in="rise" data-delay="240">' +
                '<div class="reg-num">02 / BROKEN NORM</div>' +
                '<h2 class="reg-col-title">強い社会的規範が<span class="hl hl-w">「見えない記録」に空振り</span></h2>' +
                '<p class="reg-body">日本には、スマホの強制シャッター音に象徴される強い社会的ブレーキ（「空気」・マナー・周囲の目）が存在する。</p>' +
                '<p class="reg-body">しかし <strong>Slack の裏側での自動巡回</strong> や、<strong>眼鏡・キーホルダー型AI</strong> のように音も視線も出ない記録の前では、その抑止力がまるごと機能しない。</p>' +
                '<div class="reg-ref">Context: 強制シャッター音規範 vs. 不可視センシング</div>' +
              '</section>' +
            '</div>' +
            '<footer class="reg-foot" data-in="fade" data-delay="320">' +
              '<span>背景：法規制の隙間を「周囲に配慮する空気」が埋めてきたが、常駐AIは空気をすり抜ける。</span>' +
              '<span class="mono">03 / 03 REGIONS</span>' +
            '</footer>' +
          '</div>'
        );
      }
    },

    /* Frame 12 — 3-Region Comparison Matrix */
    {
      id: 'f12',
      num: '12',
      phase: 'Comparison',
      phaseCls: 'p-global',
      title: '3地域比較マトリクス（US / EU / JP）',
      render: function () {
        return (
          '<div class="frame-pad">' +
            '<div>' +
              '<div class="kicker" data-in="fade" data-delay="40">GLOBAL COMPARISON MATRIX</div>' +
              '<h1 class="f12-title" data-in="rise" data-delay="80">3地域の構造のちがいと、共通の穴</h1>' +
            '</div>' +
            '<table class="matrix" data-in="rise" data-delay="150">' +
              '<thead>' +
                '<tr>' +
                  '<th>DIMENSION</th>' +
                  '<th class="th-us" data-k="reg-us">US</th>' +
                  '<th class="th-eu" data-k="reg-eu">EU</th>' +
                  '<th class="th-jp" data-k="reg-jp">Japan</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                '<tr>' +
                  '<th>法的ブレーキ</th>' +
                  '<td>連邦・35+州は一方同意。<br><strong>CA・IL等 11〜13州</strong>は全当事者同意＆声紋は BIPA 規制。</td>' +
                  '<td><strong>GDPR</strong> で公共撮影・クラウドAI処理に厳格な法的根拠と透明性を要求（HmbBfDI 2026）。</td>' +
                  '<td><strong>APPI は事業者中心</strong>。個人の私的AI取り込みは法的空白／秘密録音は事後の民事判断。</td>' +
                '</tr>' +
                '<tr>' +
                  '<th>責任の所在</th>' +
                  '<td>利用規約（ToS）で<strong>ユーザー個人へ委譲</strong>＋事後訴訟で調整。</td>' +
                  '<td>製品側に加え、<strong>装着する個人もデータ管理者</strong>になり得る。</td>' +
                  '<td>明確な事前ルール不在のまま、<strong>「マナー・空気」</strong>任せ。</td>' +
                '</tr>' +
                '<tr>' +
                  '<th>背景と特徴</th>' +
                  '<td>イノベーション優先の市場設計と、州ごとの規制ねじれ。</td>' +
                  '<td>基本的人権の事前保護モデル（ただし現場の執行は難題）。</td>' +
                  '<td>シャッター音型の強い社会規範が、<strong>見えない記録では空振り</strong>。</td>' +
                '</tr>' +
              '</tbody>' +
            '</table>' +
            '<div class="f12-hole" data-in="pop" data-delay="260">' +
              '<span class="f12-hole-tag">SHARED BLIND SPOT</span>' +
              '<div class="f12-hole-text">どの国でも、巻き込まれる第三者には「気づく手段」も「異議申し立て（Appeal）」もない。</div>' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* Frame 13 — Trade-off & Position */
    {
      id: 'f13',
      num: '13',
      phase: 'Position',
      phaseCls: 'p-warn',
      title: 'トレードオフと俺の立場（Bystander-Centered）',
      render: function () {
        return (
          '<div class="frame-pad">' +
            '<div class="kicker" data-in="fade" data-delay="40">TRADE-OFF &amp; MY POSITION</div>' +
            '<div class="f13-cols">' +
              '<section class="f13-box is-benefit" data-in="rise" data-delay="100">' +
                '<div class="f13-box-head"><span>●</span> Benefits（確かな恩恵）</div>' +
                '<ul class="f13-list">' +
                  '<li>記憶・整理・事務の認知負荷を大きく下げる</li>' +
                  '<li>視覚・聴覚・記憶の障害支援として切実な価値がある</li>' +
                '</ul>' +
              '</section>' +
              '<section class="f13-box is-overlooked" data-in="rise" data-delay="180">' +
                '<div class="f13-box-head"><span>●</span> Overlooked（見落とされる自由）</div>' +
                '<ul class="f13-list">' +
                  '<li>記録されずに雑談し、弱音や未完成の考えを言える自由</li>' +
                  '<li>巻き込まれる側が気づけず・断れない構造的な非対称</li>' +
                '</ul>' +
              '</section>' +
            '</div>' +
            '<div class="f13-position" data-in="rise" data-delay="280">' +
              '<p class="f13-pre">全面禁止は非現実的。マナー任せも必ず破綻する。</p>' +
              '<h2 class="f13-claim">' +
                '<span class="f13-strike">User-Centered</span>' +
                '<span class="f13-arrow">&rarr;</span>' +
                '<span class="hl hl-w">Bystander-Centered</span> の設計へ。' +
              '</h2>' +
              '<p class="f13-claim-sub">使う本人だけでなく、「巻き込まれる隣人」を中心に置いたプライバシー設計。</p>' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* Frame 14 — 15-min Workshop Intro */
    {
      id: 'f14',
      num: '14',
      phase: 'Workshop',
      phaseCls: 'p-workshop',
      title: 'Where do YOU draw the line?（15分ワーク）',
      render: function () {
        return (
          '<div class="frame-center">' +
            '<div class="kicker tone-a" data-in="fade" data-delay="40">PARTICIPATORY WORKSHOP &middot; 15 MIN</div>' +
            '<h1 class="f14-title" data-in="rise" data-delay="100">Where do YOU draw the line?</h1>' +
            '<p class="f14-sub" data-in="rise" data-delay="180">ここからは全員で「線」を引く</p>' +
            '<div class="f14-badges">' +
              '<div class="f14-badge is-ok" data-in="pop" data-delay="240">' +
                '<div class="f14-mark">○</div>' +
                '<div class="f14-btitle">OK</div>' +
                '<div class="f14-bdesc">そのまま使ってよい</div>' +
              '</div>' +
              '<div class="f14-badge is-cond" data-in="pop" data-delay="310">' +
                '<div class="f14-mark">△</div>' +
                '<div class="f14-btitle">条件つき</div>' +
                '<div class="f14-bdesc">合図・同意・制限があれば</div>' +
              '</div>' +
              '<div class="f14-badge is-ng" data-in="pop" data-delay="380">' +
                '<div class="f14-mark">×</div>' +
                '<div class="f14-btitle">NG</div>' +
                '<div class="f14-bdesc">巻き込まれるのは嫌・禁止</div>' +
              '</div>' +
            '</div>' +
            '<div class="f14-flow" data-in="fade" data-delay="460">' +
              'Part 1: 5つのリアル場面で投票（10 min） &rarr; Part 2: エンジニアとして1つ歯止めを足す（4 min）' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* Frame 15 — Interactive Voting Board (5 Real Scenarios) */
    {
      id: 'f15',
      num: '15',
      phase: 'Vote · 10m',
      phaseCls: 'p-workshop',
      interactive: true,
      title: '投票ボード：5つのリアル場面',
      render: function () {
        var cardsHtml = SCENARIOS.map(function (s, idx) {
          var v = wsState.votes[s.id];
          var total = v.ok + v.cond + v.ng;
          var pOk = total ? (v.ok / total * 100) : 0;
          var pCond = total ? (v.cond / total * 100) : 0;
          var pNg = total ? (v.ng / total * 100) : 0;
          var focused = wsState.focusScenario === s.id;

          return (
            '<article class="s-card' + (focused ? ' is-focused' : '') + '" data-slot="' + idx + '" data-sid="' + s.id + '" data-in="rise" data-delay="' + (60 + idx * 55) + '">' +
              '<div class="s-card-head" data-action="focus" data-sid="' + s.id + '" title="クリックで議論中フォーカス切替">' +
                '<div class="s-meta">' +
                  '<span class="s-id">' + s.id + '</span>' +
                  '<span class="s-focus-pill">' + (focused ? '● 議論中' : 'フォーカス') + '</span>' +
                '</div>' +
                '<h2 class="s-title">' + escapeHtml(s.title) + '</h2>' +
                '<p class="s-desc">' + escapeHtml(s.desc) + '</p>' +
              '</div>' +
              '<div class="s-controls">' +
                '<div class="s-btns">' +
                  '<button type="button" class="vote-btn v-ok" data-action="vote" data-sid="' + s.id + '" data-choice="ok" title="左クリック +1 / 右クリックまたはShift+クリック -1">' +
                    '<span class="v-sym">○</span><span class="v-cnt">' + v.ok + '</span>' +
                  '</button>' +
                  '<button type="button" class="vote-btn v-cond" data-action="vote" data-sid="' + s.id + '" data-choice="cond" title="左クリック +1 / 右クリックまたはShift+クリック -1">' +
                    '<span class="v-sym">△</span><span class="v-cnt">' + v.cond + '</span>' +
                  '</button>' +
                  '<button type="button" class="vote-btn v-ng" data-action="vote" data-sid="' + s.id + '" data-choice="ng" title="左クリック +1 / 右クリックまたはShift+クリック -1">' +
                    '<span class="v-sym">×</span><span class="v-cnt">' + v.ng + '</span>' +
                  '</button>' +
                '</div>' +
                '<div class="s-bar-wrap">' +
                  '<div class="s-bar" aria-label="投票比率">' +
                    '<div class="s-seg seg-ok" style="width:' + pOk.toFixed(1) + '%"></div>' +
                    '<div class="s-seg seg-cond" style="width:' + pCond.toFixed(1) + '%"></div>' +
                    '<div class="s-seg seg-ng" style="width:' + pNg.toFixed(1) + '%"></div>' +
                  '</div>' +
                  '<span class="s-total">Total ' + total + '</span>' +
                '</div>' +
              '</div>' +
            '</article>'
          );
        }).join('');

        return (
          '<div class="ws-pad">' +
            '<header class="ws-head">' +
              '<div>' +
                '<div class="kicker tone-a">WORKSHOP 1 / 2 &middot; 10 MIN</div>' +
                '<h1 class="ws-title">5つのリアル場面 &mdash; あなたの「線」はどこ？</h1>' +
              '</div>' +
              '<div class="ws-tools">' +
                '<span class="ws-hint">左クリック +1 · 右クリック / Shift -1 · カード上部でフォーカス</span>' +
                '<button type="button" class="ws-reset-btn" data-action="reset-votes">全リセット</button>' +
              '</div>' +
            '</header>' +
            '<div class="s-grid' + (wsState.focusScenario ? ' has-focus' : '') + '">' +
              cardsHtml +
            '</div>' +
          '</div>'
        );
      },
      mount: function (frameEl) {
        bindScenarioBoard(frameEl);
      }
    },

    /* Frame 16 — Interactive Design Board (4 Engineering Levers + Live Memo) */
    {
      id: 'f16',
      num: '16',
      phase: 'Design · 4m',
      phaseCls: 'p-workshop',
      interactive: true,
      title: '設計ボード：エンジニアとして足す1つの歯止め',
      render: function () {
        var maxCount = 0;
        var sumCount = 0;
        LEVERS.forEach(function (l) {
          var c = wsState.levers[l.id] || 0;
          sumCount += c;
          if (c > maxCount) maxCount = c;
        });

        var cardsHtml = LEVERS.map(function (l, idx) {
          var c = wsState.levers[l.id] || 0;
          var pct = sumCount > 0 ? (c / sumCount * 100) : 0;
          var isLeader = maxCount > 0 && c === maxCount;
          return (
            '<button type="button" class="d-card' + (isLeader ? ' is-leader' : '') + '" data-action="lever" data-lid="' + l.id + '" data-in="rise" data-delay="' + (60 + idx * 60) + '" title="左クリック +1 / 右クリックまたはShift+クリック -1">' +
              '<div class="d-top">' +
                '<div>' +
                  '<div class="d-num">' + l.num + '</div>' +
                  '<h2 class="d-title">' + escapeHtml(l.title) + '</h2>' +
                  '<p class="d-desc">' + escapeHtml(l.desc) + '</p>' +
                '</div>' +
                '<div class="d-count-pill">' + c + '</div>' +
              '</div>' +
              '<div class="d-bar-track">' +
                '<div class="d-bar-fill" style="width:' + pct.toFixed(1) + '%"></div>' +
              '</div>' +
            '</button>'
          );
        }).join('');

        var chipsHtml = wsState.ideas.length
          ? wsState.ideas.map(function (txt, idx) {
              return (
                '<button type="button" class="idea-chip" data-action="remove-idea" data-iidx="' + idx + '" title="クリックで削除">' +
                  '<span>' + escapeHtml(txt) + '</span><span aria-hidden="true">✕</span>' +
                '</button>'
              );
            }).join('')
          : '<span class="idea-empty">クラスで出た追加アイデアや条件をここに記録できます</span>';

        return (
          '<div class="ws-pad">' +
            '<header class="ws-head">' +
              '<div>' +
                '<div class="kicker tone-b">WORKSHOP 2 / 2 &middot; 4 MIN</div>' +
                '<h1 class="ws-title">エンジニアとして「1つだけ」歯止めを足すなら？</h1>' +
              '</div>' +
              '<div class="ws-tools">' +
                '<span class="ws-hint">カードクリックで投票 +1（右クリック / Shift -1）</span>' +
                '<button type="button" class="ws-reset-btn" data-action="reset-levers">リセット</button>' +
              '</div>' +
            '</header>' +
            '<div class="d-grid">' + cardsHtml + '</div>' +
            '<div class="idea-bar">' +
              '<form class="idea-form" data-action="idea-form">' +
                '<span class="idea-label">LIVE MEMO</span>' +
                '<input type="text" class="idea-input" maxlength="80" placeholder="クラスのアイデア・条件を1行メモ（Enterで追加）..." aria-label="クラスのアイデアメモ">' +
                '<button type="submit" class="idea-add-btn">追加</button>' +
              '</form>' +
              '<div class="idea-chips">' + chipsHtml + '</div>' +
            '</div>' +
          '</div>'
        );
      },
      mount: function (frameEl) {
        bindDesignBoard(frameEl);
      }
    },

    /* Frame 17 — Reflection (5 min) */
    {
      id: 'f17',
      num: '17',
      phase: 'Reflect',
      phaseCls: 'p-closing',
      title: '振り返り（5分）',
      render: function () {
        return (
          '<div class="f17-wrap">' +
            '<div class="kicker" data-in="fade" data-delay="40">REFLECTION &middot; 5 MIN</div>' +
            '<div class="f17-questions">' +
              '<div class="f17-item" data-in="rise" data-delay="120">' +
                '<div class="f17-num">01</div>' +
                '<div>' +
                  '<h2 class="f17-q">30分前と比べて、自分の「境界線」は動いた？</h2>' +
                  '<p class="f17-en">Did your personal boundary shift compared to 30 minutes ago?</p>' +
                '</div>' +
              '</div>' +
              '<div class="f17-item" data-in="rise" data-delay="240">' +
                '<div class="f17-num">02</div>' +
                '<div>' +
                  '<h2 class="f17-q">使わない隣人を守る設計は、何から始められる？</h2>' +
                  '<p class="f17-en">Where can we start designing for the bystander who never opted in?</p>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="kicker" style="opacity:.6" data-in="fade" data-delay="320">THANK YOU FOR JOINING THE DISCUSSION</div>' +
          '</div>'
        );
      }
    },

    /* Frame 18 — Closing & Verified Primary Sources */
    {
      id: 'f18',
      num: '18',
      phase: 'Closing',
      phaseCls: 'p-closing',
      title: '結び ＆ 検証済み一次出典',
      render: function () {
        var data = getDeckData();
        var sources = getSourcesList();
        var shown = sources.slice(0, 8);
        var extraCount = Math.max(0, sources.length - shown.length);
        var creditText = (data && data.meta && data.meta.imageCredit)
          ? data.meta.imageCredit
          : 'Image credit: assets/mori-icon.jpg (Self-owned portrait by Moriumi Maeda)';

        var cards = shown.map(function (src, idx) {
          var metaLeft = [src.region || src.category || src.tag || 'PRIMARY', src.year || src.date || '']
            .filter(Boolean).join(' · ');
          var org = src.org || src.publisher || src.author || '';
          var title = src.title || src.name || src.url || 'Source';
          var url = src.url || '#';
          return (
            '<a class="f18-src-card" href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer" data-in="rise" data-delay="' + (120 + idx * 40) + '">' +
              '<div class="f18-src-meta">' +
                '<span>' + escapeHtml(metaLeft) + '</span>' +
                (org ? '<span>' + escapeHtml(org) + '</span>' : '') +
              '</div>' +
              '<div class="f18-src-title">' + escapeHtml(title) + '</div>' +
              '<div class="f18-src-url">' + escapeHtml(url) + '</div>' +
            '</a>'
          );
        }).join('');

        return (
          '<div class="f18-wrap">' +
            '<div class="f18-closing">' +
              '<div class="avatar-me sz-72" data-k="node-me">' +
                '<img src="assets/mori-icon.jpg" alt="Moriumi Maeda">' +
              '</div>' +
              '<div>' +
                '<h1 class="f18-title" data-in="rise" data-delay="60">&ldquo;My Context&rdquo; is never only mine.</h1>' +
                '<p class="f18-next" data-in="fade" data-delay="150">' +
                  'Next（期末に向けて）: この非対称な体験を、触って体感できるインタラクティブ・インスタレーションへ。' +
                '</p>' +
              '</div>' +
            '</div>' +
            '<div class="f18-src-head" data-in="fade" data-delay="120">' +
              '<span class="kicker">VERIFIED PRIMARY SOURCES</span>' +
              '<span class="mono" style="font-size:16px;color:var(--sub);">' +
                '全 ' + sources.length + ' 件' + (extraCount > 0 ? '（残り ' + extraCount + ' 件はメモ N の出典タブ）' : '（クリックで一次資料を開く）') +
              '</span>' +
            '</div>' +
            '<div class="f18-src-grid">' + cards + '</div>' +
            '<div class="f18-credit" data-in="fade" data-delay="280">' +
              '<span>' + escapeHtml(creditText) + '</span>' +
              '<span>Press N for speaker notes &amp; full references</span>' +
            '</div>' +
          '</div>'
        );
      },
      mount: function (frameEl) {
        var links = frameEl.querySelectorAll('a');
        links.forEach(function (a) {
          a.addEventListener('click', function (e) { e.stopPropagation(); });
        });
      }
    }
  ];

  /* ========================================================================
     Interactive Workshop Binders (Frame 15 & Frame 16)
     ======================================================================== */

  function bindScenarioBoard(frameEl) {
    function updateCardUI(sid) {
      var card = frameEl.querySelector('.s-card[data-sid="' + sid + '"]');
      if (!card) return;
      var v = wsState.votes[sid];
      var total = v.ok + v.cond + v.ng;
      var pOk = total ? (v.ok / total * 100) : 0;
      var pCond = total ? (v.cond / total * 100) : 0;
      var pNg = total ? (v.ng / total * 100) : 0;

      var okEl = card.querySelector('.v-ok .v-cnt');
      var condEl = card.querySelector('.v-cond .v-cnt');
      var ngEl = card.querySelector('.v-ng .v-cnt');
      if (okEl) okEl.textContent = v.ok;
      if (condEl) condEl.textContent = v.cond;
      if (ngEl) ngEl.textContent = v.ng;

      var segOk = card.querySelector('.seg-ok');
      var segCond = card.querySelector('.seg-cond');
      var segNg = card.querySelector('.seg-ng');
      if (segOk) segOk.style.width = pOk.toFixed(1) + '%';
      if (segCond) segCond.style.width = pCond.toFixed(1) + '%';
      if (segNg) segNg.style.width = pNg.toFixed(1) + '%';

      var totalEl = card.querySelector('.s-total');
      if (totalEl) totalEl.textContent = 'Total ' + total;
    }

    function updateFocusUI() {
      var grid = frameEl.querySelector('.s-grid');
      if (grid) grid.classList.toggle('has-focus', Boolean(wsState.focusScenario));
      frameEl.querySelectorAll('.s-card').forEach(function (card) {
        var isF = card.getAttribute('data-sid') === wsState.focusScenario;
        card.classList.toggle('is-focused', isF);
        var pill = card.querySelector('.s-focus-pill');
        if (pill) pill.textContent = isF ? '● 議論中' : 'フォーカス';
      });
    }

    function changeVote(sid, choice, delta) {
      var v = wsState.votes[sid];
      if (!v || !(choice in v)) return;
      v[choice] = Math.max(0, v[choice] + delta);
      saveWorkshopState();
      updateCardUI(sid);
    }

    frameEl.querySelectorAll('[data-action="vote"]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var sid = btn.getAttribute('data-sid');
        var choice = btn.getAttribute('data-choice');
        changeVote(sid, choice, e.shiftKey ? -1 : 1);
      });
      btn.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var sid = btn.getAttribute('data-sid');
        var choice = btn.getAttribute('data-choice');
        changeVote(sid, choice, -1);
      });
    });

    frameEl.querySelectorAll('[data-action="focus"]').forEach(function (head) {
      head.addEventListener('click', function (e) {
        e.stopPropagation();
        var sid = head.getAttribute('data-sid');
        wsState.focusScenario = (wsState.focusScenario === sid) ? null : sid;
        saveWorkshopState();
        updateFocusUI();
      });
    });

    var resetBtn = frameEl.querySelector('[data-action="reset-votes"]');
    if (resetBtn) {
      resetBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        SCENARIOS.forEach(function (s) {
          wsState.votes[s.id] = { ok: 0, cond: 0, ng: 0 };
          updateCardUI(s.id);
        });
        wsState.focusScenario = null;
        saveWorkshopState();
        updateFocusUI();
      });
    }
  }

  function bindDesignBoard(frameEl) {
    function updateLeversUI() {
      var maxCount = 0;
      var sumCount = 0;
      LEVERS.forEach(function (l) {
        var c = wsState.levers[l.id] || 0;
        sumCount += c;
        if (c > maxCount) maxCount = c;
      });
      frameEl.querySelectorAll('[data-action="lever"]').forEach(function (card) {
        var lid = card.getAttribute('data-lid');
        var c = wsState.levers[lid] || 0;
        var pct = sumCount > 0 ? (c / sumCount * 100) : 0;
        card.classList.toggle('is-leader', maxCount > 0 && c === maxCount);
        var pill = card.querySelector('.d-count-pill');
        if (pill) pill.textContent = c;
        var fill = card.querySelector('.d-bar-fill');
        if (fill) fill.style.width = pct.toFixed(1) + '%';
      });
    }

    function renderIdeasUI() {
      var box = frameEl.querySelector('.idea-chips');
      if (!box) return;
      if (!wsState.ideas.length) {
        box.innerHTML = '<span class="idea-empty">クラスで出た追加アイデアや条件をここに記録できます</span>';
        return;
      }
      box.innerHTML = wsState.ideas.map(function (txt, idx) {
        return (
          '<button type="button" class="idea-chip" data-action="remove-idea" data-iidx="' + idx + '" title="クリックで削除">' +
            '<span>' + escapeHtml(txt) + '</span><span aria-hidden="true">✕</span>' +
          '</button>'
        );
      }).join('');

      box.querySelectorAll('[data-action="remove-idea"]').forEach(function (chip) {
        chip.addEventListener('click', function (e) {
          e.stopPropagation();
          var i = Number(chip.getAttribute('data-iidx'));
          if (!isNaN(i)) {
            wsState.ideas.splice(i, 1);
            saveWorkshopState();
            renderIdeasUI();
          }
        });
      });
    }

    frameEl.querySelectorAll('[data-action="lever"]').forEach(function (card) {
      card.addEventListener('click', function (e) {
        e.stopPropagation();
        var lid = card.getAttribute('data-lid');
        var delta = e.shiftKey ? -1 : 1;
        wsState.levers[lid] = Math.max(0, (wsState.levers[lid] || 0) + delta);
        saveWorkshopState();
        updateLeversUI();
      });
      card.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var lid = card.getAttribute('data-lid');
        wsState.levers[lid] = Math.max(0, (wsState.levers[lid] || 0) - 1);
        saveWorkshopState();
        updateLeversUI();
      });
    });

    var resetBtn = frameEl.querySelector('[data-action="reset-levers"]');
    if (resetBtn) {
      resetBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        LEVERS.forEach(function (l) { wsState.levers[l.id] = 0; });
        wsState.ideas = [];
        saveWorkshopState();
        updateLeversUI();
        renderIdeasUI();
      });
    }

    var form = frameEl.querySelector('[data-action="idea-form"]');
    var input = frameEl.querySelector('.idea-input');
    if (input) {
      input.addEventListener('click', function (e) { e.stopPropagation(); });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          input.blur();
          e.stopPropagation();
          return;
        }
        e.stopPropagation();
      });
    }
    if (form && input) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var text = input.value.trim();
        if (!text) return;
        wsState.ideas.push(text);
        if (wsState.ideas.length > 10) wsState.ideas.shift();
        input.value = '';
        saveWorkshopState();
        renderIdeasUI();
      });
    }

    renderIdeasUI();
  }

  /* ========================================================================
     1920 x 1080 Stage Fitting
     ======================================================================== */

  function fitStage() {
    var vw = global.innerWidth || 1920;
    var vh = global.innerHeight || 1080;
    currentScale = Math.min(vw / 1920, vh / 1080);
    stageEl.style.transform = 'translate(-50%, -50%) scale(' + currentScale.toFixed(6) + ')';
  }

  function isReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  /* ========================================================================
     FLIP Morphing & Staggered Entrance Engine
     ======================================================================== */

  function snapshotKeys(frameEl) {
    var map = new Map();
    if (!frameEl) return map;
    frameEl.querySelectorAll('[data-k]').forEach(function (el) {
      var key = el.getAttribute('data-k');
      if (!key) return;
      var rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return;
      var cs = global.getComputedStyle(el);
      map.set(key, {
        el: el,
        rect: rect,
        color: cs.color,
        backgroundColor: cs.backgroundColor,
        borderColor: cs.borderColor,
        opacity: cs.opacity
      });
    });
    return map;
  }

  function runEntrance(el) {
    var kind = el.getAttribute('data-in');
    var delay = Number(el.getAttribute('data-delay')) || 0;
    if (!kind || typeof el.animate !== 'function') return;

    var keyframes;
    var duration = 460;
    if (kind === 'rise') {
      keyframes = [
        { opacity: 0, transform: 'translateY(22px)' },
        { opacity: 1, transform: 'translateY(0px)' }
      ];
    } else if (kind === 'pop') {
      duration = 430;
      keyframes = [
        { opacity: 0, transform: 'scale(0.84)' },
        { opacity: 1, transform: 'scale(1)' }
      ];
    } else {
      duration = 380;
      keyframes = [
        { opacity: 0 },
        { opacity: 1 }
      ];
    }

    el.animate(keyframes, {
      duration: duration,
      delay: delay,
      easing: FLIP_EASING,
      fill: 'backwards'
    });
  }

  function goTo(nextIndex, opts) {
    opts = opts || {};
    var target = Math.max(0, Math.min(FRAMES.length - 1, nextIndex));
    if (target === curIndex && !opts.force) return;

    /* Clean up any previously fading frames immediately */
    stageEl.querySelectorAll('.frame.frame-leaving').forEach(function (el) {
      el.remove();
    });

    var oldFrame = stageEl.querySelector('.frame:not(.frame-leaving)');
    var oldSnap = snapshotKeys(oldFrame);
    var reduced = isReducedMotion() || Boolean(opts.instant);

    var frameSpec = FRAMES[target];
    var newFrame = document.createElement('section');
    newFrame.className = 'frame';
    newFrame.setAttribute('data-frame', frameSpec.id);
    newFrame.setAttribute('aria-label', 'Frame ' + frameSpec.num + ': ' + frameSpec.title);
    newFrame.innerHTML = frameSpec.render();

    if (typeof frameSpec.mount === 'function') {
      frameSpec.mount(newFrame);
    }

    stageEl.appendChild(newFrame);

    /* Measure & animate matching [data-k] elements via FLIP */
    var matchedKeys = new Set();
    var scale = currentScale || 1;

    newFrame.querySelectorAll('[data-k]').forEach(function (newEl) {
      var key = newEl.getAttribute('data-k');
      var prev = oldSnap.get(key);
      if (!prev) return;

      matchedKeys.add(key);
      prev.el.style.visibility = 'hidden';

      if (reduced || typeof newEl.animate !== 'function') return;

      var newRect = newEl.getBoundingClientRect();
      if (newRect.width <= 0 || newRect.height <= 0) return;

      var oldCx = prev.rect.left + prev.rect.width / 2;
      var oldCy = prev.rect.top + prev.rect.height / 2;
      var newCx = newRect.left + newRect.width / 2;
      var newCy = newRect.top + newRect.height / 2;

      var dx = (oldCx - newCx) / scale;
      var dy = (oldCy - newCy) / scale;
      var sx = prev.rect.width / newRect.width;
      var sy = prev.rect.height / newRect.height;

      var newCs = global.getComputedStyle(newEl);
      var moved = Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5 ||
                  Math.abs(sx - 1) > 0.01 || Math.abs(sy - 1) > 0.01;
      var colorChanged = prev.color !== newCs.color ||
                         prev.backgroundColor !== newCs.backgroundColor ||
                         prev.opacity !== newCs.opacity;

      if (!moved && !colorChanged) return;

      newEl.animate([
        {
          transform: 'translate(' + dx.toFixed(2) + 'px, ' + dy.toFixed(2) + 'px) scale(' + sx.toFixed(4) + ', ' + sy.toFixed(4) + ')',
          color: prev.color,
          backgroundColor: prev.backgroundColor,
          borderColor: prev.borderColor,
          opacity: prev.opacity
        },
        {
          transform: 'translate(0px, 0px) scale(1, 1)',
          color: newCs.color,
          backgroundColor: newCs.backgroundColor,
          borderColor: newCs.borderColor,
          opacity: newCs.opacity
        }
      ], {
        duration: FLIP_DURATION,
        easing: FLIP_EASING,
        fill: 'backwards'
      });
    });

    /* Staggered entrance for new elements not matched by FLIP */
    if (!reduced) {
      newFrame.querySelectorAll('[data-in]').forEach(function (el) {
        var key = el.getAttribute('data-k');
        if (key && matchedKeys.has(key)) return;
        runEntrance(el);
      });
    }

    /* Fade out & remove old frame */
    if (oldFrame) {
      if (reduced || typeof oldFrame.animate !== 'function') {
        oldFrame.remove();
      } else {
        oldFrame.classList.add('frame-leaving');
        var fadeAnim = oldFrame.animate([
          { opacity: 1 },
          { opacity: 0 }
        ], {
          duration: LEAVE_DURATION,
          easing: 'ease-out',
          fill: 'forwards'
        });
        fadeAnim.onfinish = function () {
          if (oldFrame.parentNode) oldFrame.remove();
        };
      }
    }

    curIndex = target;
    updateChrome();
    if (drawerEl.classList.contains('is-open')) {
      renderDrawer();
    }
    if (overviewEl.classList.contains('is-open')) {
      renderOverview();
    }
  }

  function updateChrome() {
    var spec = FRAMES[curIndex];
    if (!spec) return;

    hudCurEl.textContent = spec.num;
    hudTotalEl.textContent = String(FRAMES.length).padStart(2, '0');
    btnPrev.disabled = curIndex <= 0;
    btnNext.disabled = curIndex >= FRAMES.length - 1;

    var pct = ((curIndex + 1) / FRAMES.length) * 100;
    progressBarEl.style.width = pct.toFixed(2) + '%';
    progressBarEl.classList.toggle('is-warn', Boolean(spec.isWarn));

    var desiredHash = '#' + (curIndex + 1);
    if (global.location.hash !== desiredHash) {
      try {
        global.history.replaceState(null, '', desiredHash);
      } catch (_) {
        /* Ignore history restrictions on file:// */
      }
    }
  }

  /* ========================================================================
     Presenter Notes & Sources Drawer (N)
     ======================================================================== */

  function renderNoteTab() {
    var spec = FRAMES[curIndex];
    var note = getNoteForFrame(curIndex);
    var blocks = [];

    if (!note) {
      blocks.push(
        '<div class="dn-block">' +
          '<div class="dn-label">SLIDE SUMMARY</div>' +
          '<div><strong>Frame ' + spec.num + '</strong>: ' + escapeHtml(spec.title) + '</div>' +
          '<p style="margin:8px 0 0;color:var(--sub);font-size:13px;">data/sources-and-notes.js にこのフレームの詳細メモが定義されると自動で表示されます。</p>' +
        '</div>'
      );
      return blocks.join('');
    }

    if (typeof note === 'string') {
      blocks.push(
        '<div class="dn-block">' +
          '<div class="dn-label">SPEAKER NOTES</div>' +
          '<div style="white-space:pre-wrap;">' + escapeHtml(note) + '</div>' +
        '</div>'
      );
      return blocks.join('');
    }

    var timing = note.time || note.duration || note.timing || '';
    var phase = note.phase || note.section || '';
    var lang = note.lang || '';
    if (timing || phase || lang) {
      blocks.push(
        '<div class="dn-block">' +
          '<div class="dn-label">PACE &amp; SECTION</div>' +
          '<div class="mono" style="font-weight:700;">' +
            escapeHtml([phase, timing, lang].filter(Boolean).join(' · ')) +
          '</div>' +
        '</div>'
      );
    }

    if (note.cue) {
      blocks.push(
        '<div class="dn-block is-boundary">' +
          '<div class="dn-label">DELIVERY CUE</div>' +
          '<div style="white-space:pre-wrap;font-weight:700;">' + escapeHtml(note.cue) + '</div>' +
        '</div>'
      );
    }

    if (note.script) {
      var isEnPrimary = lang === 'EN';
      blocks.push(
        '<div class="dn-block' + (isEnPrimary ? ' is-en' : '') + '">' +
          '<div class="dn-label">' + (isEnPrimary ? 'ENGLISH SCRIPT &amp; SUMMARY' : 'SPEAKER SCRIPT') + '</div>' +
          '<div style="white-space:pre-wrap;">' + escapeHtml(note.script) + '</div>' +
        '</div>'
      );
    }

    var enText = note.en || note.english || note.scriptEn || note.englishScript || '';
    if (enText) {
      blocks.push(
        '<div class="dn-block is-en">' +
          '<div class="dn-label">ENGLISH SCRIPT</div>' +
          '<div style="white-space:pre-wrap;">' + escapeHtml(enText) + '</div>' +
        '</div>'
      );
    }

    var jaText = note.ja || note.japanese || note.scriptJa || note.talk || note.body || note.note || '';
    if (jaText) {
      blocks.push(
        '<div class="dn-block">' +
          '<div class="dn-label">TALKING SCRIPT (JA)</div>' +
          '<div style="white-space:pre-wrap;">' + escapeHtml(jaText) + '</div>' +
        '</div>'
      );
    }

    var bullets = note.points || note.bullets || note.cues || note.keyPoints || null;
    if (Array.isArray(bullets) && bullets.length) {
      blocks.push(
        '<div class="dn-block">' +
          '<div class="dn-label">KEY POINTS</div>' +
          '<ul class="dn-list">' +
            bullets.map(function (b) { return '<li>' + escapeHtml(b) + '</li>'; }).join('') +
          '</ul>' +
        '</div>'
      );
    }

    var boundary = note.factBoundary || note.boundary || note.caution || note.epistemic || '';
    if (boundary) {
      blocks.push(
        '<div class="dn-block is-boundary">' +
          '<div class="dn-label">FACT / OPINION BOUNDARY</div>' +
          '<div style="white-space:pre-wrap;">' + escapeHtml(boundary) + '</div>' +
        '</div>'
      );
    }

    return blocks.length ? blocks.join('') : '<div class="dn-block">メモが空です。</div>';
  }

  function renderScriptTab() {
    var data = getDeckData();
    var script = data && (data.openingScript || data.introScript || data.englishIntro);
    var blocks = [];

    if (script) {
      if (typeof script === 'string') {
        blocks.push(
          '<div class="dn-block is-en">' +
            '<div class="dn-label">OPENING ENGLISH SCRIPT</div>' +
            '<div style="white-space:pre-wrap;">' + escapeHtml(script) + '</div>' +
          '</div>'
        );
      } else if (Array.isArray(script)) {
        script.forEach(function (item, idx) {
          var label = (item && (item.cue || item.label || item.frame)) || ('PART ' + (idx + 1));
          var en = typeof item === 'string' ? item : (item.en || item.english || item.text || '');
          var ja = typeof item === 'object' && item ? (item.ja || item.japanese || '') : '';
          blocks.push(
            '<div class="dn-block is-en">' +
              '<div class="dn-label">' + escapeHtml(label) + '</div>' +
              '<div style="white-space:pre-wrap;font-weight:700;">' + escapeHtml(en) + '</div>' +
              (ja ? '<div style="margin-top:8px;color:var(--sub);white-space:pre-wrap;">' + escapeHtml(ja) + '</div>' : '') +
            '</div>'
          );
        });
      } else if (typeof script === 'object') {
        if (script.en || script.english) {
          blocks.push(
            '<div class="dn-block is-en">' +
              '<div class="dn-label">ENGLISH OPENING</div>' +
              '<div style="white-space:pre-wrap;">' + escapeHtml(script.en || script.english) + '</div>' +
            '</div>'
          );
        }
        if (script.ja || script.japanese) {
          blocks.push(
            '<div class="dn-block">' +
              '<div class="dn-label">日本語訳（確認用）</div>' +
              '<div style="white-space:pre-wrap;">' + escapeHtml(script.ja || script.japanese) + '</div>' +
            '</div>'
          );
        }
      }
      return blocks.join('');
    }

    /* Extract English-opening frames from DECK_DATA.notes (Frames 01–03, lang === 'EN') */
    var collected = [];
    for (var i = 0; i < 4; i++) {
      var n = getNoteForFrame(i);
      if (!n || typeof n !== 'object') continue;
      if (n.lang === 'EN' && n.script) {
        collected.push({
          label: 'FRAME 0' + (i + 1) + (n.time ? ' · ' + n.time : ''),
          en: n.script,
          ja: n.cue ? ('Cue: ' + n.cue) : ''
        });
      } else if (n.en || n.english || n.scriptEn) {
        collected.push({
          label: 'FRAME 0' + (i + 1),
          en: n.en || n.english || n.scriptEn,
          ja: n.ja || n.japanese || n.scriptJa || ''
        });
      }
    }

    if (collected.length) {
      return collected.map(function (c) {
        return (
          '<div class="dn-block is-en">' +
            '<div class="dn-label">' + escapeHtml(c.label) + '</div>' +
            '<div style="white-space:pre-wrap;">' + escapeHtml(c.en) + '</div>' +
            (c.ja ? '<div style="margin-top:8px;color:var(--sub);white-space:pre-wrap;font-size:13px;">' + escapeHtml(c.ja) + '</div>' : '') +
          '</div>'
        );
      }).join('');
    }

    return (
      '<div class="dn-block is-en">' +
        '<div class="dn-label">OPENING ENGLISH (FRAMES 01–03)</div>' +
        '<div style="white-space:pre-wrap;">' +
          'Hi everyone. Today I want to talk about &ldquo;My Context Includes You.&rdquo;\n\n' +
          'First, a confession: I want to give my AI everything.\n' +
          'Personal AI agents now run 24/7 in the background &mdash; reading our Slack, email, calendar, and soon our physical conversations and vision.\n\n' +
          'I clicked &ldquo;Allow.&rdquo; But the people around me never did.' +
        '</div>' +
      '</div>'
    );
  }

  function renderSourcesTab() {
    var data = getDeckData();
    var sources = getSourcesList();
    var html = [];

    if (data && data.meta && data.meta.boundaryNote) {
      html.push(
        '<div class="dn-block is-boundary">' +
          '<div class="dn-label">FACT / OPINION &amp; PRIVACY BOUNDARY</div>' +
          '<div style="font-size:13px;line-height:1.6;">' + escapeHtml(data.meta.boundaryNote) + '</div>' +
        '</div>'
      );
    }

    sources.forEach(function (src, idx) {
      var meta = [
        '#' + String(idx + 1).padStart(2, '0'),
        src.region || src.category || src.tag || '',
        src.org || src.publisher || '',
        src.year || src.date || ''
      ].filter(Boolean).join(' · ');
      var title = src.title || src.name || 'Reference';
      var summary = src.summary || src.note || src.description || '';
      var url = src.url || '#';
      html.push(
        '<a class="dn-src-item" href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">' +
          '<div class="dn-src-meta">' + escapeHtml(meta) + '</div>' +
          '<div class="dn-src-name">' + escapeHtml(title) + '</div>' +
          (summary ? '<div class="dn-src-summary">' + escapeHtml(summary) + '</div>' : '') +
          '<div class="dn-src-url">' + escapeHtml(url) + '</div>' +
        '</a>'
      );
    });

    return html.join('');
  }

  function renderDrawer() {
    var spec = FRAMES[curIndex] || FRAMES[0];
    drawerTagEl.textContent = 'FRAME ' + spec.num + ' / ' + String(FRAMES.length).padStart(2, '0');
    drawerTitleEl.textContent = spec.title;

    drawerEl.querySelectorAll('.drawer-tab').forEach(function (tab) {
      var active = tab.getAttribute('data-tab') === activeDrawerTab;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (activeDrawerTab === 'note') {
      drawerBodyEl.innerHTML = renderNoteTab();
    } else if (activeDrawerTab === 'script') {
      drawerBodyEl.innerHTML = renderScriptTab();
    } else {
      drawerBodyEl.innerHTML = renderSourcesTab();
    }
  }

  function toggleDrawer(forceOpen) {
    var open = forceOpen != null ? Boolean(forceOpen) : !drawerEl.classList.contains('is-open');
    drawerEl.classList.toggle('is-open', open);
    drawerEl.setAttribute('aria-hidden', open ? 'false' : 'true');
    btnNotes.classList.toggle('is-active', open);
    if (open) {
      toggleOverview(false);
      renderDrawer();
    }
  }

  /* ========================================================================
     18-Frame Overview Grid (O)
     ======================================================================== */

  function renderOverview() {
    overviewGridEl.innerHTML = FRAMES.map(function (f, idx) {
      var isCur = idx === curIndex;
      return (
        '<button type="button" class="ov-card' + (isCur ? ' is-current' : '') + '" data-jump="' + idx + '">' +
          '<div class="ov-top">' +
            '<span class="ov-num">' + f.num + '</span>' +
            '<span class="ov-phase ' + f.phaseCls + '">' + escapeHtml(f.phase) + '</span>' +
          '</div>' +
          '<div class="ov-title">' + escapeHtml(f.title) + '</div>' +
        '</button>'
      );
    }).join('');

    overviewGridEl.querySelectorAll('[data-jump]').forEach(function (card) {
      card.addEventListener('click', function () {
        var idx = Number(card.getAttribute('data-jump'));
        toggleOverview(false);
        goTo(idx);
      });
    });
  }

  function toggleOverview(forceOpen) {
    var open = forceOpen != null ? Boolean(forceOpen) : !overviewEl.classList.contains('is-open');
    overviewEl.classList.toggle('is-open', open);
    overviewEl.setAttribute('aria-hidden', open ? 'false' : 'true');
    btnOverview.classList.toggle('is-active', open);
    if (open) {
      toggleDrawer(false);
      renderOverview();
    }
  }

  /* ========================================================================
     Fullscreen, Keyboard, Touch & Query Handling
     ======================================================================== */

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      var root = document.documentElement;
      if (root.requestFullscreen) {
        root.requestFullscreen().catch(function () {});
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  }

  function isEditableTarget(target) {
    if (!target) return false;
    var tag = target.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
  }

  function onKeyDown(e) {
    if (isEditableTarget(e.target)) {
      if (e.key === 'Escape') e.target.blur();
      return;
    }

    if (e.metaKey || e.ctrlKey || e.altKey) return;

    var key = e.key;

    if (key === 'Escape') {
      if (overviewEl.classList.contains('is-open')) {
        toggleOverview(false);
        e.preventDefault();
      } else if (drawerEl.classList.contains('is-open')) {
        toggleDrawer(false);
        e.preventDefault();
      }
      return;
    }

    if (key === 'o' || key === 'O') {
      e.preventDefault();
      toggleOverview();
      return;
    }

    if (key === 'n' || key === 'N') {
      e.preventDefault();
      toggleDrawer();
      return;
    }

    if (key === 'f' || key === 'F') {
      e.preventDefault();
      toggleFullscreen();
      return;
    }

    if (overviewEl.classList.contains('is-open')) return;

    if (key === 'ArrowRight' || key === 'PageDown' || key === ' ') {
      if (key === ' ' && e.target && e.target.tagName === 'BUTTON') return;
      e.preventDefault();
      goTo(curIndex + 1);
    } else if (key === 'ArrowLeft' || key === 'PageUp' || key === 'Backspace') {
      e.preventDefault();
      goTo(curIndex - 1);
    } else if (key === 'Home') {
      e.preventDefault();
      goTo(0);
    } else if (key === 'End') {
      e.preventDefault();
      goTo(FRAMES.length - 1);
    }
  }

  /* Touch swipe navigation */
  var touchStartX = null;
  var touchStartY = null;
  var touchBlocked = false;

  document.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) return;
    var t = e.target;
    touchBlocked = Boolean(
      (t && t.closest && t.closest('button, a, input, textarea, #notes-drawer, #overview, #hud'))
    );
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchend', function (e) {
    if (touchBlocked || touchStartX == null || touchStartY == null) {
      touchStartX = null;
      touchStartY = null;
      return;
    }
    var touch = e.changedTouches[0];
    var dx = touch.clientX - touchStartX;
    var dy = touch.clientY - touchStartY;
    touchStartX = null;
    touchStartY = null;

    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goTo(curIndex + 1);
      else goTo(curIndex - 1);
    }
  }, { passive: true });

  /* ========================================================================
     Wiring & Boot
     ======================================================================== */

  function parseInitialIndex() {
    var h = (global.location.hash || '').replace(/^#/, '');
    var n = parseInt(h, 10);
    if (!isNaN(n) && n >= 1 && n <= FRAMES.length) return n - 1;
    return 0;
  }

  function init() {
    var params = new URLSearchParams(global.location.search || '');
    if (params.has('clean')) {
      document.body.classList.add('clean-mode');
    }

    fitStage();
    global.addEventListener('resize', fitStage);
    global.addEventListener('orientationchange', fitStage);
    document.addEventListener('fullscreenchange', function () {
      btnFs.classList.toggle('is-active', Boolean(document.fullscreenElement));
      fitStage();
    });

    document.addEventListener('keydown', onKeyDown);

    global.addEventListener('hashchange', function () {
      var idx = parseInitialIndex();
      if (idx !== curIndex) goTo(idx);
    });

    btnPrev.addEventListener('click', function () { goTo(curIndex - 1); });
    btnNext.addEventListener('click', function () { goTo(curIndex + 1); });
    btnCounter.addEventListener('click', function () { toggleOverview(); });
    btnNotes.addEventListener('click', function () { toggleDrawer(); });
    btnOverview.addEventListener('click', function () { toggleOverview(); });
    btnFs.addEventListener('click', function () { toggleFullscreen(); });
    btnDrawerClose.addEventListener('click', function () { toggleDrawer(false); });
    btnOverviewClose.addEventListener('click', function () { toggleOverview(false); });

    overviewEl.addEventListener('click', function (e) {
      if (e.target === overviewEl) toggleOverview(false);
    });

    drawerEl.querySelectorAll('.drawer-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        activeDrawerTab = tab.getAttribute('data-tab') || 'note';
        renderDrawer();
      });
    });

    goTo(parseInitialIndex(), { instant: true, force: true });
  }

  global.Deck = {
    goTo: goTo,
    next: function () { goTo(curIndex + 1); },
    prev: function () { goTo(curIndex - 1); },
    getCurrentIndex: function () { return curIndex; },
    total: FRAMES.length
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
