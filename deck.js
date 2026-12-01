/* ==========================================================================
   deck.js — 17-Frame Slide Engine, Persistent Physics Graph & Workshop
   Global Engineer Week 10 Mid-term Session
   ========================================================================== */

(function (global) {
  'use strict';

  var t = global.DeckLanguage.t;

  var STORAGE_KEY = 'ge_w10_workshop_state_v2';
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
  var activeGraph = null;
  var activeGraphFrameEl = null;
  var reducedMotionQuery = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)') : null;

  /* ========================================================================
     Interactive Workshop Data & Persistent State
     ======================================================================== */

  var SCENARIOS = [
    {
      id: 'S1',
      num: '01',
      title: t('メールの自動巡回', 'Automatic email scanning'),
      shortTitle: t('メール自動巡回', 'Email scanning'),
      desc: t('友人や就活先とのメールを、自分のパーソナルAIが自動で読み込んで記憶・整理する。', 'Your AI automatically reads, remembers, and organizes emails with friends and prospective employers.')
    },
    {
      id: 'S2',
      num: '02',
      title: t('電車・キャンパスでのメガネカメラ', 'Camera glasses on trains and campus'),
      shortTitle: t('電車・キャンパスのメガネカメラ', 'Camera glasses in public'),
      desc: t('通学電車や大学の構内で、AIメガネを常時かけている（小さなLED点灯のみ）。', 'You wear AI glasses on your commute and on campus. A small LED is the only visible signal.')
    },
    {
      id: 'S3',
      num: '03',
      title: t('恋人とのデートで録音・メガネカメラ', 'Recording on a date'),
      shortTitle: t('恋人とのデートで録音・メガネカメラ', 'Recording on a date'),
      desc: t('恋人とのデートの会話や風景を、録音ウェアラブルやAIメガネで自分のAIに残す（非公開メモ限定）。', 'You use a recorder or AI glasses to save conversations and scenes from a date as private AI notes.')
    }
  ];

  function defaultWorkshopState() {
    var votes = {};
    SCENARIOS.forEach(function (s) {
      votes[s.id] = { ok: 0, cond: 0, ng: 0 };
    });
    return {
      votes: votes,
      focusScenario: null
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
        var valid = SCENARIOS.some(function (s) { return s.id === parsed.focusScenario; });
        base.focusScenario = valid ? parsed.focusScenario : null;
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
    var spec = FRAMES[idx];
    var frameNum = (spec && spec.noteFrame) || (idx + 1);
    var padded = String(frameNum).padStart(2, '0');

    if (Array.isArray(notes)) {
      for (var i = 0; i < notes.length; i++) {
        if (notes[i] && Number(notes[i].frame) === frameNum) return notes[i];
      }
      return notes[frameNum - 1] || notes[idx] || null;
    }

    if (typeof notes === 'object') {
      return notes[frameNum] || notes[padded] || notes['f' + padded] || notes['frame' + frameNum] || notes[idx] || null;
    }
    return null;
  }

  /* ========================================================================
     18 Frames Definition
     ======================================================================== */

  var FRAMES = [
    /* Frame 01 — Title (cp-20 centered editorial monument) */
    {
      id: 'f01',
      num: '01',
      phase: t('導入', 'Introduction'),
      phaseCls: 'p-intro',
      title: t('「俺のコンテキスト」に、あなたも入っている', '“My Context” Includes You'),
      render: function () {
        return (
          '<div class="frame-center f01-wrap">' +
            '<h1 class="f01-title" data-in="rise" data-delay="80">' +
              '<span class="line">' + t('「俺のコンテキスト」に、', '“My Context”') + '</span>' +
              '<span class="line"><span class="ul-w">' + t('あなたも入っている', 'Includes You') + '</span></span>' +
            '</h1>' +
            '<p class="f01-sub" data-in="rise" data-delay="170">' +
              t('パーソナルAI・ウェアラブルと「同意していない他人」', 'Personal AI, Wearables, and Bystander Consent') +
            '</p>' +
            '<div class="f01-byline" data-in="fade" data-delay="250">' +
              '<div class="avatar-me sz-52" data-k="node-me">' +
                '<img src="assets/mori-icon.jpg" alt="' + t('前田 守海', 'Moriumi Maeda') + '">' +
              '</div>' +
              '<span class="f01-name">' + t('前田 守海', 'Moriumi Maeda') + '</span>' +
              '<span class="f01-dot" aria-hidden="true">·</span>' +
              '<span class="f01-date">2026.12.01</span>' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* Frame 02 — Confession */
    {
      id: 'f02',
      num: '02',
      phase: t('導入', 'Introduction'),
      phaseCls: 'p-intro',
      title: t('できるなら、自分のAIに生活のすべてを渡したい', 'I want to give my AI my entire life'),
      render: function () {
        return (
          '<div class="frame-center f02-wrap">' +
            '<div class="f02-avatar-slot">' +
              '<div class="avatar-me sz-168" data-k="node-me">' +
                '<img src="assets/mori-icon.jpg" alt="' + t('前田 守海', 'Moriumi Maeda') + '">' +
              '</div>' +
            '</div>' +
            '<h1 class="f02-main" data-in="rise" data-delay="120">' +
              t('できるなら、<br>自分のAIに <span class="hl hl-b">生活のすべて</span> を渡したい', 'If I could,<br>I’d give my AI <span class="hl hl-b">my entire life</span>') +
            '</h1>' +
          '</div>'
        );
      }
    },

    /* Frame 03 — Network Step 1: AI Agent Layer */
    {
      id: 'f03',
      num: '03',
      phase: t('構造 1', 'Layer 1'),
      phaseCls: 'p-network',
      graphStep: 1,
      title: t('常駐AIエージェント層', 'Always-on AI agents'),
      render: function () { return ''; }
    },

    /* Frame 04 — Network Step 2: Digital Context Layer */
    {
      id: 'f04',
      num: '04',
      phase: t('構造 2', 'Layer 2'),
      phaseCls: 'p-network',
      graphStep: 2,
      title: t('デジタル全連携', 'Connected digital services'),
      render: function () { return ''; }
    },

    /* Frame 05 — Network Step 3: Physical Wearables */
    {
      id: 'f05',
      num: '05',
      phase: t('構造 3', 'Layer 3'),
      phaseCls: 'p-network',
      graphStep: 3,
      title: t('物理ウェアラブル層', 'Wearable devices'),
      render: function () { return ''; }
    },

    /* Frame 06 — Network Step 4: Red Inversion (Unconsented Others) */
    {
      id: 'f06',
      num: '06',
      phase: t('反転', 'Bystanders'),
      phaseCls: 'p-warn',
      isWarn: true,
      graphStep: 4,
      title: t('同意していない他人', 'People who never agreed'),
      render: function () { return ''; }
    },

    /* Frame 07 — Structural Shift */
    {
      id: 'f07',
      num: '07',
      phase: t('本質', 'The shift'),
      phaseCls: 'p-warn',
      title: t('「個人データ」はもう個人だけのものじゃない', 'Personal data is no longer just yours'),
      render: function () {
        return (
          '<div class="frame-pad f07-pad">' +
            '<div class="f07-inner">' +
              '<h1 class="f07-headline" data-in="rise" data-delay="80">' +
                t('「個人データ」は<br>もう個人だけのものじゃない。', 'Personal data<br>is no longer just yours.') +
              '</h1>' +
              '<div class="f07-contrast">' +
                '<div class="f07-row" data-in="rise" data-delay="180">' +
                  '<div class="f07-label">' + t('従来', 'Before') + '</div>' +
                  '<div class="f07-stmt">' + t('1人の同意 ＝ 1人のデータ', 'One person’s consent = their data') + '</div>' +
                '</div>' +
                '<div class="f07-row is-now" data-in="rise" data-delay="280">' +
                  '<div class="f07-label">' + t('いま', 'Now') + '</div>' +
                  '<div class="f07-stmt">' + t('1人の<span class="hl hl-a">「許可」</span> ＝ <span class="hl hl-w">周囲全員のデータ</span>を吸い込む', 'One person clicks <span class="hl hl-a">Allow</span> → <span class="hl hl-w">everyone’s data</span> gets collected') + '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* Frame 08 — Turning Point Question */
    {
      id: 'f08',
      num: '08',
      phase: t('問い', 'Question'),
      phaseCls: 'p-global',
      title: t('ルールは誰が決めて誰が止められる？', 'Who sets the rules, and who can say stop?'),
      render: function () {
        return (
          '<div class="frame-center">' +
            '<h1 class="f08-q" data-in="rise" data-delay="100">' +
              t('ルールは誰が決めて<br>', 'Who sets the rules?<br>') +
              '<span class="ul-w">' + t('誰が止められる？', 'Who can say stop?') + '</span>' +
            '</h1>' +
          '</div>'
        );
      }
    },

    /* Frame 09 — US */
    {
      id: 'f09',
      num: '09',
      phase: t('米国', 'US'),
      phaseCls: 'p-global',
      title: t('米国：製品を生む国のねじれ', 'US — A market with conflicting rules'),
      render: function () {
        return (
          '<div class="frame-pad reg-frame tone-b">' +
            '<header class="reg-head tone-b" data-in="rise" data-delay="40">' +
              '<div class="reg-title-group">' +
                '<div class="reg-code tone-b" data-k="reg-us">' + t('米国', 'US') + '</div>' +
                '<div class="reg-sub-ja">' + t('製品を生む国の「ねじれ」', 'A market with conflicting rules') + '</div>' +
              '</div>' +
              '<div class="reg-badge tone-b">' + t('市場優先 ＋ 事後訴訟', 'Market first, litigation later') + '</div>' +
            '</header>' +
            '<div class="reg-grid-2">' +
              '<section class="reg-col" data-in="rise" data-delay="140">' +
                '<div class="reg-num tone-b">01</div>' +
                '<h2 class="reg-col-title">' + t('規約で責任は<span class="hl hl-b">「使う本人」に丸投げ', 'Terms shift responsibility <span class="hl hl-b">to the user') + '</span></h2>' +
                '<p class="reg-body">' + t('「録音の許可を相手から取るのは使う本人の責任」と規約に明記。', 'The terms put the duty to get permission before recording on the person using the device.') + '</p>' +
                '<p class="reg-body">' + t('メーカーは便利な道具を先に広げ、現場のトラブルは個人の自己責任になる。', 'Manufacturers roll out convenient tools, while users are left to handle disputes.') + '</p>' +
                '<div class="reg-ref">' + t('Plaud 利用規約・ウェアラブル各社規約', 'Plaud and other wearable terms of service') + '</div>' +
              '</section>' +
              '<section class="reg-col" data-in="rise" data-delay="240">' +
                '<div class="reg-num tone-b">02</div>' +
                '<h2 class="reg-col-title">' + t('州によって<span class="hl hl-w">「OK」と「違法」</span>が真逆', 'What’s legal <span class="hl hl-w">depends on the state</span>') + '</h2>' +
                '<p class="reg-body">' + t('35以上の州では「自分が会話に入っていれば無断録音OK」。', 'In 35 or more states, one party’s consent generally suffices to record a conversation.') + '</p>' +
                '<p class="reg-body">' + t('でも OpenAI や Meta のあるカリフォルニア州など約11〜13州では<strong>「全員の同意がないと違法」</strong>。声の特徴（声紋）も州法（<strong>BIPA</strong>）で厳しく規制される。', 'Around 11–13 states, including California, require <strong>all-party consent</strong> in certain situations. Illinois’s <strong>BIPA</strong> also regulates voiceprints.') + '</p>' +
                '<div class="reg-ref">' + t('米国連邦法 18 U.S.C. &sect; 2511 / CA州刑法632条 / IL州 BIPA', '18 U.S.C. &sect; 2511 / California Penal Code &sect; 632 / Illinois BIPA') + '</div>' +
              '</section>' +
            '</div>' +
            '<footer class="reg-foot" data-in="fade" data-delay="320">' +
              '<span>' + t('背景：新しい技術を先に広め、問題が起きたら州法や裁判で後から決着をつける文化。', 'Context: New technologies spread first. State laws and courts address disputes as they arise.') + '</span>' +
            '</footer>' +
          '</div>'
        );
      }
    },

    /* Frame 10 — EU */
    {
      id: 'f10',
      num: '10',
      phase: 'EU',
      phaseCls: 'p-global',
      title: t('EU：権利で先に縛る', 'EU — Rights set limits up front'),
      render: function () {
        return (
          '<div class="frame-pad reg-frame tone-a">' +
            '<header class="reg-head tone-a" data-in="rise" data-delay="40">' +
              '<div class="reg-title-group">' +
                '<div class="reg-code tone-a" data-k="reg-eu">EU</div>' +
                '<div class="reg-sub-ja">' + t('基本権と GDPR で「入口」から縛る', 'Fundamental rights and GDPR set limits up front') + '</div>' +
              '</div>' +
              '<div class="reg-badge tone-a">' + t('HmbBfDI · 2026年9月検証 / 11月指針', 'HmbBfDI · Sept. 2026 review / Nov. guidance') + '</div>' +
            '</header>' +
            '<div class="reg-grid-3">' +
              '<section class="reg-col" data-in="rise" data-delay="130">' +
                '<div class="reg-num tone-a">01</div>' +
                '<h2 class="reg-col-title">' + t('街中での日常撮影は原則アウト', 'Casual filming in public is hard to justify') + '</h2>' +
                '<p class="reg-body">' + t('ドイツのデータ保護当局（HmbBfDI・2026年9月）は、公共の場で Ray-Ban Meta を普段使いする正当な理由は「ほぼ無い」と判断した。', 'Hamburg’s data protection authority found little justification for routine use of Ray-Ban Meta glasses in public.') + '</p>' +
                '<div class="reg-ref">' + t('GDPR 第6条（処理の適法性）', 'GDPR Article 6 (lawfulness of processing)') + '</div>' +
              '</section>' +
              '<section class="reg-col" data-in="rise" data-delay="210">' +
                '<div class="reg-num tone-a">02</div>' +
                '<h2 class="reg-col-title">' + t('クラウドAIに送ると<br><span class="hl hl-w">「私的メモ」扱いにならない', 'Cloud AI can take recordings <span class="hl hl-w">outside private use') + '</span></h2>' +
                '<p class="reg-body">' + t('家族や親しい友人だけの個人利用は規制が緩いが、他人が映ったデータをクラウドAIに送ったりSNSに出した瞬間に、その例外は消える。', 'The household exemption can cover use among family and close friends. Uploading footage of others to cloud AI or social media can take it outside that exemption.') + '</p>' +
                '<div class="reg-ref">' + t('GDPR 第2条2項(c)（家庭内例外の限界）', 'GDPR Article 2(2)(c) (household exemption)') + '</div>' +
              '</section>' +
              '<section class="reg-col" data-in="rise" data-delay="290">' +
                '<div class="reg-num tone-a">03</div>' +
                '<h2 class="reg-col-title">' + t('光るLEDだけでは不十分・<br><span class="hl hl-a">かける本人にも責任', 'An LED alone is insufficient. <span class="hl hl-a">Wearers have duties too.') + '</span></h2>' +
                '<p class="reg-body">' + t('眼鏡の小さなLEDランプは昼間だと気づかれない。EUではメーカーだけでなく、<strong>眼鏡をかけている個人自身にもデータ管理の責任</strong>がかかる。', 'A tiny LED is easy to miss in daylight. Under EU rules, <strong>wearers can also be responsible for the data they collect</strong>.') + '</p>' +
                '<div class="reg-ref">' + t('HmbBfDI チェックリスト（2026年11月）', 'HmbBfDI checklist (November 2026)') + '</div>' +
              '</section>' +
            '</div>' +
            '<footer class="reg-foot" data-in="fade" data-delay="350">' +
              '<span>' + t('背景：監視社会の歴史から、便利さより先に市民の権利を守るルールを置く文化。', 'Context: Europe’s history of surveillance informs rules that protect rights up front.') + '</span>' +
            '</footer>' +
          '</div>'
        );
      }
    },

    /* Frame 11 — Japan */
    {
      id: 'f11',
      num: '11',
      phase: t('日本', 'Japan'),
      phaseCls: 'p-global',
      title: t('日本：法は空白、「空気」が効かない', 'Japan — Legal gaps and the limits of etiquette'),
      render: function () {
        return (
          '<div class="frame-pad reg-frame tone-p">' +
            '<header class="reg-head tone-p" data-in="rise" data-delay="40">' +
              '<div class="reg-title-group">' +
                '<div class="reg-code tone-p" data-k="reg-jp">' + t('日本', 'Japan') + '</div>' +
                '<div class="reg-sub-ja">' + t('法は空白、「空気」のブレーキが効かない', 'Legal gaps and the limits of etiquette') + '</div>' +
              '</div>' +
              '<div class="reg-badge tone-p">' + t('法の空白 ＋ 空気の規範', 'Legal gaps and social norms') + '</div>' +
            '</header>' +
            '<div class="reg-grid-2">' +
              '<section class="reg-col" data-in="rise" data-delay="140">' +
                '<div class="reg-num tone-p">01</div>' +
                '<h2 class="reg-col-title">' + t('個人情報保護法は<span class="hl hl-p">「会社・お店」向け', 'The APPI mainly applies <span class="hl hl-p">to businesses') + '</span></h2>' +
                '<p class="reg-body">' + t('日本の個人情報保護法（APPI）が主に縛るのは会社などの事業者。個人が自分のAIに友人との会話やSlackを取り込む行為は、<strong>法律のすき間（グレーゾーン）</strong>になっている。', 'Japan’s Act on the Protection of Personal Information (APPI) mainly governs businesses. Feeding private conversations or Slack messages into personal AI can fall into a <strong>legal gray area</strong>.') + '</p>' +
                '<p class="reg-body">' + t('当事者間の秘密録音もそれだけで即犯罪にはなりにくく、後から民事トラブルになる構造。', 'Secretly recording a conversation you take part in can lead to a civil dispute later.') + '</p>' +
                '<div class="reg-ref">' + t('個人情報保護法（APPI） / 民事プライバシー判例', 'APPI / Civil privacy case law') + '</div>' +
              '</section>' +
              '<section class="reg-col" data-in="rise" data-delay="240">' +
                '<div class="reg-num tone-p">02</div>' +
                '<h2 class="reg-col-title">' + t('日本お得意の「空気」が<br><span class="hl hl-w">見えない記録に効かない', 'Social cues fail when <span class="hl hl-w">recording is invisible') + '</span></h2>' +
                '<p class="reg-body">' + t('スマホのシャッター音や「電車でカメラを向けない」など、日本は強いマナーがブレーキ役だった。', 'Shutter sounds and etiquette against pointing cameras at people on trains have discouraged intrusive recording.') + '</p>' +
                '<p class="reg-body">' + t('でも <strong>Slack の裏側の自動巡回や眼鏡・キーホルダー型AI</strong> には音も視線もないので、そのブレーキが空振りする。', 'Those cues are missing when <strong>AI scans Slack in the background or quietly records from glasses or a keychain</strong>.') + '</p>' +
                '<div class="reg-ref">' + t('強制シャッター音規範 vs. 見えない記録', 'Shutter sounds and invisible recording') + '</div>' +
              '</section>' +
            '</div>' +
            '<footer class="reg-foot" data-in="fade" data-delay="320">' +
              '<span>' + t('背景：法律のすき間を「周囲への気遣い」で埋めてきたが、外から見えない常駐AIには通じない。', 'Context: Consideration for others has helped fill gaps in the law. Always-on AI makes it harder to tell when to speak up.') + '</span>' +
            '</footer>' +
          '</div>'
        );
      }
    },

    /* Frame 12 — 3-Region Comparison Matrix */
    {
      id: 'f12',
      num: '12',
      phase: t('比較', 'Comparison'),
      phaseCls: 'p-global',
      title: t('3地域の構造のちがいと、共通の穴', 'Three approaches, one shared gap'),
      render: function () {
        return (
          '<div class="frame-pad">' +
            '<h1 class="f12-title" data-in="rise" data-delay="60">' + t('3地域の構造のちがいと、共通の穴', 'Three approaches, one shared gap') + '</h1>' +
            '<div class="matrix-card" data-in="rise" data-delay="140">' +
              '<table class="matrix">' +
                '<thead>' +
                  '<tr>' +
                    '<th>' + t('項目', 'Aspect') + '</th>' +
                    '<th class="th-us" data-k="reg-us">' + t('米国', 'US') + '</th>' +
                    '<th class="th-eu" data-k="reg-eu">EU</th>' +
                    '<th class="th-jp" data-k="reg-jp">' + t('日本', 'Japan') + '</th>' +
                  '</tr>' +
                '</thead>' +
                '<tbody>' +
                  '<tr>' +
                    '<th>' + t('法的ブレーキ', 'Legal limits') + '</th>' +
                    '<td>' + t('連邦・35以上の州は一方同意。<br><strong>CA・IL等 11〜13州</strong>は全当事者同意＆声紋は BIPA 規制。', 'Federal law and 35+ states generally allow one-party consent. <strong>About 11–13 states</strong> require all-party consent in certain cases. Illinois BIPA covers voiceprints.') + '</td>' +
                    '<td>' + t('<strong>GDPR</strong> で公共撮影・クラウドAI処理に厳格な法的根拠と透明性を要求（HmbBfDI 2026）。', 'The <strong>GDPR</strong> requires a lawful basis and transparency for public filming and cloud AI processing (HmbBfDI 2026).') + '</td>' +
                    '<td>' + t('<strong>APPI は事業者中心</strong>。個人の私的AI取り込みは法的空白／秘密録音は事後の民事判断。', 'The <strong>APPI focuses on businesses</strong>. Private AI use falls into a gray area. Covert recording can lead to civil claims.') + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<th>' + t('責任の所在', 'Who is responsible?') + '</th>' +
                    '<td>' + t('利用規約で<strong>ユーザー個人へ委譲</strong>＋事後訴訟で調整。', 'Terms shift duties to <strong>individual users</strong>. Disputes can go to court.') + '</td>' +
                    '<td>' + t('製品側に加え、<strong>装着する個人もデータ管理者</strong>になり得る。', 'Both manufacturers and <strong>individual wearers</strong> can be data controllers.') + '</td>' +
                    '<td>' + t('明確な事前ルール不在のまま、<strong>「マナー・空気」</strong>任せ。', 'With few clear rules up front, <strong>etiquette and social cues</strong> do much of the work.') + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<th>' + t('背景と特徴', 'Context') + '</th>' +
                    '<td>' + t('イノベーション優先の市場設計と、州ごとの規制ねじれ。', 'An innovation-first market with different state laws.') + '</td>' +
                    '<td>' + t('基本的人権の事前保護モデル（ただし現場の執行は難題）。', 'Rules protect fundamental rights up front. Enforcement remains difficult.') + '</td>' +
                    '<td>' + t('シャッター音型の強い社会規範が、<strong>見えない記録では空振り</strong>。', 'Social cues such as shutter sounds fail when <strong>recording is invisible</strong>.') + '</td>' +
                  '</tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="f12-hole" data-in="pop" data-delay="250">' +
              '<span class="f12-hole-tag">' + t('共通の穴', 'Shared gap') + '</span>' +
              '<div class="f12-hole-text">' + t('どの国でも、巻き込まれる第三者には「気づく手段」も「止める手段」もない。', 'Across all three regions, bystanders often have no practical way to notice or stop collection.') + '</div>' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* Frame 13 — Trade-off & Position */
    {
      id: 'f13',
      num: '13',
      phase: t('立場', 'Design'),
      phaseCls: 'p-warn',
      title: t('「巻き込まれる隣人」中心の設計へ', 'Designing for bystanders'),
      render: function () {
        return (
          '<div class="frame-pad f13-pad">' +
            '<div class="f13-cols">' +
              '<section class="f13-box is-benefit" data-in="rise" data-delay="80">' +
                '<div class="f13-box-pill">' + t('確かな恩恵', 'Real benefits') + '</div>' +
                '<ul class="f13-list">' +
                  '<li>' + t('記憶・整理・事務の認知負荷を大きく下げる', 'Less mental effort spent remembering, organizing, and doing admin') + '</li>' +
                  '<li>' + t('視覚・聴覚・記憶の障害支援として切実な価値がある', 'Accessibility support for people with vision, hearing, or memory disabilities') + '</li>' +
                '</ul>' +
              '</section>' +
              '<section class="f13-box is-overlooked" data-in="rise" data-delay="160">' +
                '<div class="f13-box-pill">' + t('見落とされる自由', 'Freedoms at risk') + '</div>' +
                '<ul class="f13-list">' +
                  '<li>' + t('記録されずに雑談し、弱音や未完成の考えを言える自由', 'Room to chat, be vulnerable, and think aloud without being recorded') + '</li>' +
                  '<li>' + t('巻き込まれる側が気づけず・断れない構造的な非対称', 'Bystanders may have no way to notice or refuse collection') + '</li>' +
                '</ul>' +
              '</section>' +
            '</div>' +
            '<div class="f13-position" data-in="rise" data-delay="260">' +
              '<p class="f13-pre">' + t('全面禁止は非現実的。マナー任せも必ず破綻する。', 'A blanket ban is impractical, and etiquette alone cannot carry the burden.') + '</p>' +
              '<h2 class="f13-claim">' +
                '<span class="f13-strike">' + t('「使う人」中心', 'User-centered') + '</span>' +
                '<span class="f13-arrow">&rarr;</span>' +
                '<span class="hl hl-w">' + t('「巻き込まれる隣人」中心</span> の設計へ。', 'Bystander-centered</span> design') +
              '</h2>' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* Frame 14 — 15-min Workshop Intro */
    {
      id: 'f14',
      num: '14',
      phase: t('ワーク', 'Workshop'),
      phaseCls: 'p-workshop',
      title: t('あなたの「線」はどこ？（15分）', 'Where do you draw the line? (15 min)'),
      render: function () {
        return (
          '<div class="frame-center">' +
            '<h1 class="f14-title" data-in="rise" data-delay="80">' + t('あなたの「線」はどこ？', 'Where do you draw the line?') + '</h1>' +
            '<p class="f14-sub" data-in="rise" data-delay="160">' + t('ここからは全員で線を引く（15分）', 'Let’s draw the line together (15 min)') + '</p>' +
            '<div class="f14-badges">' +
              '<div class="f14-badge is-ok" data-in="pop" data-delay="220">' +
                '<div class="f14-mark">○</div>' +
                '<div class="f14-btitle">OK</div>' +
                '<div class="f14-bdesc">' + t('そのまま使ってよい', 'Okay as it is') + '</div>' +
              '</div>' +
              '<div class="f14-badge is-cond" data-in="pop" data-delay="290">' +
                '<div class="f14-mark">△</div>' +
                '<div class="f14-btitle">' + t('条件つき', 'Conditional') + '</div>' +
                '<div class="f14-bdesc">' + t('合図・同意・制限があれば', 'With notice, consent, or limits') + '</div>' +
              '</div>' +
              '<div class="f14-badge is-ng" data-in="pop" data-delay="360">' +
                '<div class="f14-mark">×</div>' +
                '<div class="f14-btitle">NG</div>' +
                '<div class="f14-bdesc">' + t('巻き込まれるのは嫌・禁止', 'I would object to being included') + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="f14-flow" data-in="fade" data-delay="440">' +
              t('3つの場面で投票して議論しよう', 'Vote and discuss three scenarios') +
            '</div>' +
          '</div>'
        );
      }
    },

    /* Frame 15 — Interactive Voting Board (3 Real Scenarios) */
    {
      id: 'f15',
      num: '15',
      phase: t('投票', 'Vote'),
      phaseCls: 'p-workshop',
      interactive: true,
      title: t('3つのリアル場面', 'Three everyday scenarios'),
      render: function () {
        var cardsHtml = SCENARIOS.map(function (s, idx) {
          var v = wsState.votes[s.id];
          var total = v.ok + v.cond + v.ng;
          var pOk = total ? (v.ok / total * 100) : 0;
          var pCond = total ? (v.cond / total * 100) : 0;
          var pNg = total ? (v.ng / total * 100) : 0;
          var focused = wsState.focusScenario === s.id;

          return (
            '<article class="s-card' + (focused ? ' is-focused' : '') + '" data-slot="' + idx + '" data-sid="' + s.id + '" data-in="rise" data-delay="' + (60 + idx * 65) + '">' +
              '<div class="s-card-head" data-action="focus" data-sid="' + s.id + t('" title="クリックで議論中フォーカス切替">', '" title="Click to focus this discussion">') +
                '<div class="s-meta">' +
                  '<span class="s-id">' + s.num + '</span>' +
                  '<span class="s-focus-pill">' + (focused ? t('● 議論中', '● Discussing') : t('フォーカス', 'Focus')) + '</span>' +
                '</div>' +
                '<h2 class="s-title">' + escapeHtml(s.title) + '</h2>' +
                '<p class="s-desc">' + escapeHtml(s.desc) + '</p>' +
              '</div>' +
              '<div class="s-controls">' +
                '<div class="s-btns">' +
                  '<button type="button" class="vote-btn v-ok" data-action="vote" data-sid="' + s.id + t('" data-choice="ok" title="左クリック +1 / 右クリックまたはShift+クリック -1">', '" data-choice="ok" title="Click +1 / Right-click or Shift-click −1">') +
                    '<span class="v-sym">○</span><span class="v-cnt">' + v.ok + '</span>' +
                  '</button>' +
                  '<button type="button" class="vote-btn v-cond" data-action="vote" data-sid="' + s.id + t('" data-choice="cond" title="左クリック +1 / 右クリックまたはShift+クリック -1">', '" data-choice="cond" title="Click +1 / Right-click or Shift-click −1">') +
                    '<span class="v-sym">△</span><span class="v-cnt">' + v.cond + '</span>' +
                  '</button>' +
                  '<button type="button" class="vote-btn v-ng" data-action="vote" data-sid="' + s.id + t('" data-choice="ng" title="左クリック +1 / 右クリックまたはShift+クリック -1">', '" data-choice="ng" title="Click +1 / Right-click or Shift-click −1">') +
                    '<span class="v-sym">×</span><span class="v-cnt">' + v.ng + '</span>' +
                  '</button>' +
                '</div>' +
                '<div class="s-bar-wrap">' +
                  '<div class="s-bar" aria-label="' + t('投票比率', 'Vote distribution') + '">' +
                    '<div class="s-seg seg-ok" style="width:' + pOk.toFixed(1) + '%"></div>' +
                    '<div class="s-seg seg-cond" style="width:' + pCond.toFixed(1) + '%"></div>' +
                    '<div class="s-seg seg-ng" style="width:' + pNg.toFixed(1) + '%"></div>' +
                  '</div>' +
                  '<span class="s-total">' + t('計 ', 'Total ') + total + '</span>' +
                '</div>' +
              '</div>' +
            '</article>'
          );
        }).join('');

        return (
          '<div class="ws-pad">' +
            '<header class="ws-head">' +
              '<h1 class="ws-title">' + t('3つのリアル場面 &mdash; あなたの「線」はどこ？', 'Three everyday scenarios &mdash; Where do you draw the line?') + '</h1>' +
              '<div class="ws-tools">' +
                '<span class="ws-hint">' + t('左クリック +1 · 右クリック / Shift -1 · カード上部でフォーカス', 'Click +1 · Right-click or Shift-click −1 · Click card heading to focus') + '</span>' +
                '<button type="button" class="ws-reset-btn" data-action="reset-votes">' + t('全リセット', 'Reset all') + '</button>' +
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

    /* Frame 16 — Live Vote Summary + Reflection (2 Questions) */
    {
      id: 'f16',
      num: '16',
      phase: t('振り返り', 'Reflection'),
      phaseCls: 'p-closing',
      title: t('投票結果 ＆ 2つの問い', 'Vote results and two questions'),
      render: function () {
        var summaryHtml = SCENARIOS.map(function (s) {
          var v = wsState.votes[s.id] || { ok: 0, cond: 0, ng: 0 };
          var total = v.ok + v.cond + v.ng;
          var pOk = total ? (v.ok / total * 100) : 0;
          var pCond = total ? (v.cond / total * 100) : 0;
          var pNg = total ? (v.ng / total * 100) : 0;
          return (
            '<div class="f16-sum-card">' +
              '<div class="f16-sum-top">' +
                '<span class="f16-sum-num">' + s.num + '</span>' +
                '<span class="f16-sum-title">' + escapeHtml(s.shortTitle || s.title) + '</span>' +
              '</div>' +
              '<div class="f16-sum-counts">' +
                '<span class="f16-c is-ok">○ <strong>' + v.ok + '</strong></span>' +
                '<span class="f16-c is-cond">△ <strong>' + v.cond + '</strong></span>' +
                '<span class="f16-c is-ng">× <strong>' + v.ng + '</strong></span>' +
                '<span class="f16-c-total">' + t('計 ', 'Total ') + total + '</span>' +
              '</div>' +
              '<div class="f16-sum-bar" aria-label="' + t('投票比率', 'Vote distribution') + '">' +
                '<div class="s-seg seg-ok" style="width:' + pOk.toFixed(1) + '%"></div>' +
                '<div class="s-seg seg-cond" style="width:' + pCond.toFixed(1) + '%"></div>' +
                '<div class="s-seg seg-ng" style="width:' + pNg.toFixed(1) + '%"></div>' +
              '</div>' +
            '</div>'
          );
        }).join('');

        return (
          '<div class="f16-wrap">' +
            '<section class="f16-summary" data-in="rise" data-delay="60">' +
              '<div class="f16-sum-head">' +
                '<span class="f16-sum-pill">' + t('投票結果', 'Vote results') + '</span>' +
                '<span class="f16-sum-sub">' + t('今日のクラスの「境界線」', 'Where our class drew the line') + '</span>' +
              '</div>' +
              '<div class="f16-sum-grid">' + summaryHtml + '</div>' +
            '</section>' +
            '<div class="f16-questions">' +
              '<div class="f17-item" data-in="rise" data-delay="140">' +
                '<div class="f17-num">01</div>' +
                '<h2 class="f17-q">' + t('30分前と比べて、自分の「境界線」は動いた？', 'Has your line moved since we started?') + '</h2>' +
              '</div>' +
              '<div class="f17-item" data-in="rise" data-delay="220">' +
                '<div class="f17-num">02</div>' +
                '<h2 class="f17-q">' + t('使わない隣人を守る設計は、何から始められる？', 'What is one design change that could protect bystanders?') + '</h2>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }
    },

    /* Frame 17 — Closing & Verified Primary Sources */
    {
      id: 'f17',
      num: '17',
      phase: t('結び', 'Closing'),
      phaseCls: 'p-closing',
      title: t('結び ＆ 一次資料・出典一覧', 'Closing and references'),
      render: function () {
        var sources = getSourcesList();
        var shown = sources.slice(0, 8);
        var extraCount = Math.max(0, sources.length - shown.length);

        var cards = shown.map(function (src, idx) {
          var metaLeft = [src.region || src.category || src.tag || t('一次資料', 'Primary source'), src.year || src.date || '']
            .filter(Boolean).join(' · ');
          var org = src.org || src.publisher || src.author || '';
          var title = src.title || src.name || src.url || t('出典', 'Reference');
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
                '<img src="assets/mori-icon.jpg" alt="' + t('前田 守海', 'Moriumi Maeda') + '">' +
              '</div>' +
              '<div>' +
                '<h1 class="f18-title" data-in="rise" data-delay="60">' + t('「俺のコンテキスト」は、もう俺だけのものじゃない。', '“My context” is no longer mine alone.') + '</h1>' +
                '<p class="f18-next" data-in="fade" data-delay="150">' +
                  t('期末展示に向けて：この非対称な体験を、触って体感できる展示へ。', 'For the final exhibition, let visitors experience this imbalance for themselves.') +
                '</p>' +
              '</div>' +
            '</div>' +
            '<div class="f18-src-head" data-in="fade" data-delay="120">' +
              '<span class="f18-src-label">' + t('一次資料・出典一覧', 'Primary sources and references') + '</span>' +
              '<span class="f18-src-count">' +
                t('全 ', 'Showing ') + sources.length + t(' 件', ' sources') + (extraCount > 0 ? t('（残り ', ' (see the other ') + extraCount + t(' 件はメモ N の出典タブ）', ' in Notes → Sources)') : t('（クリックで一次資料を開く）', ' (click to open a source)')) +
              '</span>' +
            '</div>' +
            '<div class="f18-src-grid">' + cards + '</div>' +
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
      if (totalEl) totalEl.textContent = t('計 ', 'Total ') + total;
    }

    function updateFocusUI() {
      var grid = frameEl.querySelector('.s-grid');
      if (grid) grid.classList.toggle('has-focus', Boolean(wsState.focusScenario));
      frameEl.querySelectorAll('.s-card').forEach(function (card) {
        var isF = card.getAttribute('data-sid') === wsState.focusScenario;
        card.classList.toggle('is-focused', isF);
        var pill = card.querySelector('.s-focus-pill');
        if (pill) pill.textContent = isF ? t('● 議論中', '● Discussing') : t('フォーカス', 'Focus');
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

    var reduced = isReducedMotion() || Boolean(opts.instant);
    var prevSpec = curIndex >= 0 ? FRAMES[curIndex] : null;
    var frameSpec = FRAMES[target];

    /* Persistent live physics graph stage across Frames 03–06 (Steps 1–4):
       never destroy DOM or FLIP-warp nodes — evolve coordinates continuously */
    if (prevSpec && prevSpec.graphStep && frameSpec.graphStep && activeGraph && activeGraphFrameEl && activeGraphFrameEl.parentNode === stageEl) {
      activeGraphFrameEl.setAttribute('data-frame', frameSpec.id);
      activeGraphFrameEl.setAttribute('aria-label', 'Frame ' + frameSpec.num + ': ' + frameSpec.title);
      activeGraph.transitionTo(frameSpec.graphStep, { animate: !reduced });

      curIndex = target;
      updateChrome();
      if (drawerEl.classList.contains('is-open')) {
        renderDrawer();
      }
      if (overviewEl.classList.contains('is-open')) {
        renderOverview();
      }
      return;
    }

    /* Clean up any previously fading frames immediately */
    stageEl.querySelectorAll('.frame.frame-leaving').forEach(function (el) {
      el.remove();
    });

    var oldFrame = stageEl.querySelector('.frame:not(.frame-leaving)');
    var oldSnap = snapshotKeys(oldFrame);

    /* Tear down previous persistent graph loop if leaving graph sequence */
    if (activeGraph) {
      activeGraph.destroy();
      activeGraph = null;
      activeGraphFrameEl = null;
    }

    var newFrame = document.createElement('section');
    newFrame.className = 'frame';
    newFrame.setAttribute('data-frame', frameSpec.id);
    newFrame.setAttribute('aria-label', 'Frame ' + frameSpec.num + ': ' + frameSpec.title);

    if (frameSpec.graphStep && global.NetworkGraph && typeof global.NetworkGraph.mount === 'function') {
      stageEl.appendChild(newFrame);
      /* Animate outward emergence when entering Step 1 forward (e.g., Frame 02 -> 03);
         settle synchronously when jumping directly by hash or returning from Frame 07 */
      var animateEnter = !reduced && frameSpec.graphStep === 1 && curIndex >= 0 && curIndex < target;
      activeGraph = global.NetworkGraph.mount(newFrame, frameSpec.graphStep, {
        animate: animateEnter,
        spawnFromParents: animateEnter
      });
      activeGraphFrameEl = newFrame;
    } else {
      newFrame.innerHTML = frameSpec.render();
      if (typeof frameSpec.mount === 'function') {
        frameSpec.mount(newFrame);
      }
      stageEl.appendChild(newFrame);
    }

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
          '<p style="margin:8px 0 0;color:var(--sub);font-size:13px;">' + t('このフレームの詳細メモはありません。', 'No notes for this slide.') + '</p>' +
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

    return blocks.length ? blocks.join('') : '<div class="dn-block">' + t('メモが空です。', 'No notes for this slide.') + '</div>';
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
    drawerTagEl.textContent = spec.num + ' / ' + String(FRAMES.length).padStart(2, '0');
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
      (t && t.closest && t.closest('button, a, input, textarea, #notes-drawer, #overview, #hud, .g-node, .g-me-circle'))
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

    var ovTitle = overviewEl ? overviewEl.querySelector('.overview-title') : null;
    if (ovTitle) {
      ovTitle.textContent = t('全' + FRAMES.length + 'フレーム一覧', 'All ' + FRAMES.length + ' slides');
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
