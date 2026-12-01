/* ==========================================================================
   data/sources-and-notes.js
   Global Engineer Week 10 Mid-term Session
   Verified Primary Sources (HTTP 200 checked 2026-12-01) & 18-Frame Script
   ========================================================================== */

window.DECK_DATA = {
  meta: {
    titleEn: '“My Context” Includes You',
    titleJa: '「俺のコンテキスト」に、お前が入っている — パーソナルAI・ウェアラブルと無同意の第三者',
    subtitleEn: 'Personal AI Agents, Wearables, and Unconsented Others',
    presenter: 'Moriumi Maeda (前田森海)',
    course: 'Reitaku University · Global Engineer (Week 10 Mid-term)',
    date: '2026-12-01',
    duration: '30 min (Intro 10m / Workshop 15m / Reflection 5m)',
    publicUrl: 'https://novelsavage.github.io/global-engineer-midterm/',
    participants: ['Renya', 'Kairu', 'Aoi', 'Shizuma', 'Yoh-sensei'],
    imageCredit: 'Image credit: assets/mori-icon.jpg — GitHub @novelsavage (self-owned icon by Moriumi Maeda)',
    boundaryNote: '一次資料に基づく確定事実と、本授業での構造比較・発表者の見解・ワーク用仮想シナリオを区別しています。法的助言（Legal Advice）ではありません。また、実際のSlack/メール本文、第三者の実名・連絡先・顔写真などの機微情報は一切含めていません。'
  },

  openingScript: [
    {
      frame: 'FRAME 01 · 00:00–00:35',
      en: [
        'Good afternoon, everyone. Thanks for being here today.',
        'For the next 30 minutes, I want to talk about personal AI agents, wearables, and a quiet problem hiding inside them.',
        'Look at the title: “My Context” Includes You.',
        'Usually, when we talk about AI and privacy, we worry about our own data leaking to big tech companies.',
        'That matters, of course. But today I want to flip the question:',
        'What happens when *my* personal AI pulls *your* voice, *your* messages, and *your* face into *my* memory — without ever asking you?'
      ].join('\n'),
      ja: '通常のAIプライバシー議論は「自分のデータが企業に抜かれる怖さ」が中心。今日は視点を反転させ、「俺のパーソナルAIが、同意していないお前の声・メッセージ・顔を“俺の記憶”へ吸い込む問題」を30分で考える。'
    },
    {
      frame: 'FRAME 02 · 00:35–01:40',
      en: [
        'First, a confession.',
        'I am not standing here to say, “AI is scary, so let’s ban it.”',
        'Honestly, I want to give my AI everything.',
        'I am probably the heaviest AI user in this room. I love building and running personal tools that track my classes, coding, notes, schedules, and messages.',
        'Once you get used to an AI that remembers everything for you, it feels amazing. You forget less and move faster.',
        'So I am not judging from the outside. I am talking as a user who keeps wanting to connect one more app, one more mic, one more camera.',
        'And that is why I stopped and felt uncomfortable.',
        'Every time I click “Allow” on my screen, I think I am only sharing my own life. Wait — is it really just my life?'
      ].join('\n'),
      ja: '先に白状すると、自分は「AI反対派」ではなく、むしろ自分のAIに生活のすべてを渡したいヘビーユーザー。便利さにハマっている当事者だからこそ、「Allow（許可）」を押すたびに感じた違和感から話を始める。'
    },
    {
      frame: 'FRAME 03 · 01:40–02:30',
      en: [
        'Let’s trace how this happens, step by step.',
        'In 2026, personal AI is no longer just a chat box you open once in a while.',
        'Here I am in the center, surrounded by always-on agents: tools like Muse, OpenAI’s Dots running 24/7 in its own cloud computer since September, my own local agent Hermes on my ThinkPad X270, and an external memory wiki.',
        'They stay awake while I sleep. They track my work and learn how I think.',
        'At this first layer, everything still looks completely personal — just me and my tools.',
        'Now, let me switch to Japanese and show you what happens when we add the next three layers.'
      ].join('\n'),
      ja: '2026年のパーソナルAIは24時間常駐するエージェント層（Muse、9月発表のOpenAI Dots、ThinkPad X270常駐のHermes、外部記憶LLM-Wiki）。第1段階だけなら完全に「自分だけの話」に見える。ここから日本語に切り替える。'
    }
  ],

  sources: [
    {
      id: 'hmbbfdi-report',
      region: 'EU (Germany)',
      org: 'HmbBfDI',
      year: '2026-09',
      title: 'Final Report on the Technical and Data Protection Review of the Ray-Ban Meta AI Glasses (EN PDF)',
      url: 'https://datenschutz-hamburg.de/fileadmin/user_upload/HmbBfDI/Datenschutz/Informationen/260910_HmbBfDI_Abschlussbericht_Ray_Ban_Meta_AI_Glasses_EN.pdf',
      summary: 'ハンブルク州データ保護監督官（HmbBfDI）が2026年9月10日に公表した最終報告書。個人利用でも家族・親しい友人の範囲を超えればGDPR対象となり、AI学習をオプトアウトしない場合は家庭内例外（household exemption）を使えずMetaとの共同管理者になり得る点、外向きLEDだけでは透明性義務を満たさない点、アプリDB内に未稼働の顔認識関連テーブル構造が見つかった点を報告。（公式発表ニュース: https://datenschutz-hamburg.de/news/ray-ban-meta-ai-glasses-hmbbfdi-legt-technischen-und-datenschutzrechtlichen-pruefbericht-vor）'
    },
    {
      id: 'hmbbfdi-checklist',
      region: 'EU (Germany)',
      org: 'HmbBfDI',
      year: '2026-11',
      title: 'Checklist for Influencers: Data Protection When Using Meta Ray-Ban AI Glasses (EN PDF)',
      url: 'https://datenschutz-hamburg.de/fileadmin/user_upload/HmbBfDI/Datenschutz/Informationen/261113_Information_Checkliste_EN.pdf',
      summary: '2026年11月13日公表の10項目チェックリスト。AI学習のオプトアウト、処理目的の具体化、事前同意と撤回用連絡先の提示、LED以外の明示通知（腕章・ベスト・表示板・口頭通知）、トイレ・更衣室・病院・学校・介護施設・礼拝所での電源オフ、公開前の顔ぼかし、定期削除、記録義務を明記。'
    },
    {
      id: 'openai-dots',
      region: 'US / Global',
      org: 'OpenAI',
      year: '2026-09',
      title: 'Introducing dots (DevDay 2026 Official Announcement)',
      url: 'https://openai.com/index/introducing-dots/',
      summary: '2026年9月29日発表（11月3日更新）。GPT-6 Astra / GPT-6.1 Terra を搭載し専用クラウドPC上で24/7稼働する常駐エージェント「dots」。4,000超のアプリ連携（Slack・Teams・ChatGPT・音声通話）と、非操作時にも接続済みアプリを read-only で自動巡回する「proactive research」を搭載。権限・承認（Custom Rules / Activity View）はアカウント所有者側の制御として設計。（総括: https://openai.com/index/devday-2026-recap/）'
    },
    {
      id: 'meta-connect-2026',
      region: 'US / Global',
      org: 'Meta',
      year: '2026-09',
      title: 'The Biggest News From Connect 2026 (Muse & Muse Charm)',
      url: 'https://about.fb.com/news/2026/09/the-biggest-news-from-connect-2026/',
      summary: '2026年9月24日公開のMeta Connect 2026公式ニュース。パーソナルAI「Muse」の独自メールアドレス付与やWhatsApp・AIグラス展開に加え、ポケットに収まりリアルタイム音声で対話できる専用ウェアラブル「Muse Charm」を発表。（日本語版: https://about.fb.com/ja/news/2026/09/meta-connect-2026-everything-we-announced/）'
    },
    {
      id: 'plaud-policies',
      region: 'Global',
      org: 'Plaud',
      year: '2026',
      title: 'Plaud Privacy Policy & Terms of Service',
      url: 'https://www.plaud.ai/policies/privacy-policy',
      summary: 'ウェアラブル録音AI（Plaud Note / NotePin）の公式ポリシー。事前の明示的同意なくユーザー音声・テキストをAI学習に使用せず、LLMプロバイダにも学習禁止・限定保持を課すと明記。話者ラベル付けのための声紋特徴量生成やAPPI上の権利も記載。一方、Terms of Service（https://www.plaud.ai/policies/terms-of-service）およびサイト案内では、録音前の相手への通知・同意取得と現地法遵守を利用者側へ委ねている。'
    },
    {
      id: 'rcfp-us-recording',
      region: 'US (Federal / CA / IL)',
      org: 'RCFP / Cornell LII',
      year: '2026',
      title: 'Reporter’s Recording Guide — California (Cal. Penal Code § 632) & Federal/State Split',
      url: 'https://www.rcfp.org/reporters-recording-guide/california/',
      summary: '米国各州の録音同意法をまとめた一次法務ガイド。連邦法（18 U.S.C. § 2511: https://www.law.cornell.edu/uscode/text/18/2511）や多数州は当事者1人の同意で足りる One-party consent だが、カリフォルニア州刑法632条やイリノイ州（https://www.rcfp.org/reporters-recording-guide/illinois/）など一部州は All-party consent を要求し、公開の場等の除外を除き無断録音に刑事罰・民事賠償を科す。（全米一覧: https://www.rcfp.org/reporters-recording-guide/）'
    },
    {
      id: 'ppc-appi',
      region: 'Japan',
      org: '個人情報保護委員会 (PPC)',
      year: '2026',
      title: '個人情報の保護に関する法律についてのガイドライン（通則編）・個人情報保護法Q&A',
      url: 'https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/',
      summary: '日本の個人情報保護法（APPI）の公式ガイドライン。主な義務対象である「個人情報取扱事業者」は個人情報データベース等を「事業の用に供している者」と定義される（Q&A Q1-51等: https://www.ppc.go.jp/personalinfo/faq/APPI_QA/）。純粋な私的利用は同法の直接規制が届きにくく、無断撮影・録音や公開は民法上の肖像権・プライバシー権侵害や場のルール・社会的規範で問題化しやすい。'
    },
    {
      id: 'credit-mori-icon',
      region: 'Image Credit',
      org: 'GitHub @novelsavage',
      year: '2026',
      title: '発表者アイコンクレジット（assets/mori-icon.jpg）',
      url: 'https://github.com/novelsavage',
      summary: '本人ノード（Me / Moriumi）に使用している assets/mori-icon.jpg は、発表者本人（Moriumi Maeda / GitHub @novelsavage）のプロフィールアイコンです。実際のSlack/メール本文や第三者の実名・連絡先・顔写真などの機微情報は一切収録していません。'
    }
  ],

  notes: [
    {
      frame: 1,
      title: '“My Context” Includes You',
      time: '00:00–00:35',
      section: '導入',
      lang: 'EN',
      en: [
        'Good afternoon, everyone. Thanks for being here today.',
        'For the next 30 minutes, I want to talk about personal AI agents, wearables, and a quiet problem hiding inside them.',
        'Look at the title: “My Context” Includes You.',
        'Usually, when we talk about AI and privacy, we worry about our own data leaking to big tech companies.',
        'That matters, of course. But today I want to flip the question:',
        'What happens when *my* personal AI pulls *your* voice, *your* messages, and *your* face into *my* memory — without ever asking you?'
      ].join('\n'),
      ja: '通常のAIプライバシー議論は「自分のデータが企業に抜かれる怖さ」が中心。今日は視点を反転させ、「俺のパーソナルAIが、同意していないお前の声・メッセージ・顔を“俺の記憶”へ吸い込む問題」を30分で考える。',
      script: [
        '[English Script — Read aloud (~35 sec)]',
        'Good afternoon, everyone. Thanks for being here today.',
        'For the next 30 minutes, I want to talk about personal AI agents, wearables, and a quiet problem hiding inside them.',
        'Look at the title: “My Context” Includes You.',
        'Usually, when we talk about AI and privacy, we worry about our own data leaking to big tech companies.',
        'That matters, of course. But today I want to flip the question:',
        'What happens when *my* personal AI pulls *your* voice, *your* messages, and *your* face into *my* memory — without ever asking you?',
        '',
        '[日本語要旨]',
        '通常のAIプライバシー議論は「自分のデータが企業に抜かれる怖さ」が中心。今日は視点を反転させ、「俺のパーソナルAIが、同意していないお前の声・メッセージ・顔を“俺の記憶”へ吸い込む問題」を30分で考える。'
      ].join('\n'),
      cue: 'タイトル画面で一呼吸置いてから英語でゆっくり開始。「Includes You」でクラス4人の顔を見ながら問いを投げる。',
      cues: [
        '一呼吸置いてから英語でゆっくり開始（難しい語彙なし・はっきり発音）',
        '“my personal AI” と “your voice / messages / face” の対比を少し強めに読む'
      ],
      boundary: '導入の問題提起。冒頭3フレーム（約2分半）は英語で進行する。'
    },
    {
      frame: 2,
      title: 'First, a confession.',
      time: '00:35–01:40',
      section: '導入',
      lang: 'EN',
      en: [
        'First, a confession.',
        'I am not standing here to say, “AI is scary, so let’s ban it.”',
        'Honestly, I want to give my AI everything.',
        'I am probably the heaviest AI user in this room. I love building and running personal tools that track my classes, coding, notes, schedules, and messages.',
        'Once you get used to an AI that remembers everything for you, it feels amazing. You forget less and move faster.',
        'So I am not judging from the outside. I am talking as a user who keeps wanting to connect one more app, one more mic, one more camera.',
        'And that is why I stopped and felt uncomfortable.',
        'Every time I click “Allow” on my screen, I think I am only sharing my own life. Wait — is it really just my life?'
      ].join('\n'),
      ja: '先に白状すると、自分は「AI反対派」ではなく、むしろ自分のAIに生活のすべてを渡したいヘビーユーザー。便利さにハマっている当事者だからこそ、「Allow（許可）」を押すたびに感じた違和感から話を始める。',
      script: [
        '[English Script — Read aloud (~65 sec)]',
        'First, a confession.',
        'I am not standing here to say, “AI is scary, so let’s ban it.”',
        'Honestly, I want to give my AI everything.',
        'I am probably the heaviest AI user in this room. I love building and running personal tools that track my classes, coding, notes, schedules, and messages.',
        'Once you get used to an AI that remembers everything for you, it feels amazing. You forget less and move faster.',
        'So I am not judging from the outside. I am talking as a user who keeps wanting to connect one more app, one more mic, one more camera.',
        'And that is why I stopped and felt uncomfortable.',
        'Every time I click “Allow” on my screen, I think I am only sharing my own life. Wait — is it really just my life?',
        '',
        '[日本語要旨]',
        '先に白状すると、自分は「AI反対派」ではなく、むしろ自分のAIに生活のすべてを渡したいヘビーユーザー。便利さにハマっている当事者だからこそ、「Allow（許可）」を押すたびに感じた違和感から話を始める。'
      ].join('\n'),
      cue: '「I want to give my AI everything.」で画面中央の本人アイコンと文字に合わせ、説教ではなく当事者の告白トーンを作る。',
      cues: [
        '「I am probably the heaviest AI user in this room.」で少し笑みを交える',
        '最後の “is it really just my life?” で1秒間を取ってから次へ送る'
      ],
      boundary: '発表者自身の利用実感に基づく当事者視点の共有（個人の体験・見解）。'
    },
    {
      frame: 3,
      title: 'Step 1: 常駐AIエージェント層',
      time: '01:40–02:30',
      section: '導入',
      lang: 'EN',
      en: [
        'Let’s trace how this happens, step by step.',
        'In 2026, personal AI is no longer just a chat box you open once in a while.',
        'Here I am in the center, surrounded by always-on agents: tools like Muse, OpenAI’s Dots running 24/7 in its own cloud computer since September, my own local agent Hermes on my ThinkPad X270, and an external memory wiki.',
        'They stay awake while I sleep. They track my work and learn how I think.',
        'At this first layer, everything still looks completely personal — just me and my tools.',
        'Now, let me switch to Japanese and show you what happens when we add the next three layers.'
      ].join('\n'),
      ja: '2026年のパーソナルAIは24時間常駐するエージェント層（Muse、9月発表のOpenAI Dots、ThinkPad X270常駐のHermes、外部記憶LLM-Wiki）。第1段階だけなら完全に「自分だけの話」に見える。ここから日本語に切り替える。',
      script: [
        '[English Script — Read aloud (~50 sec)]',
        'Let’s trace how this happens, step by step.',
        'In 2026, personal AI is no longer just a chat box you open once in a while.',
        'Here I am in the center, surrounded by always-on agents: tools like Muse, OpenAI’s Dots running 24/7 in its own cloud computer since September, my own local agent Hermes on my ThinkPad X270, and an external memory wiki.',
        'They stay awake while I sleep. They track my work and learn how I think.',
        'At this first layer, everything still looks completely personal — just me and my tools.',
        'Now, let me switch to Japanese and show you what happens when we add the next three layers.',
        '',
        '[日本語要旨]',
        '2026年のパーソナルAIは24時間常駐するエージェント層（Muse、9月発表のOpenAI Dots、ThinkPad X270常駐のHermes、外部記憶LLM-Wiki）。第1段階だけなら完全に「自分だけの話」に見える。ここから日本語に切り替える。'
      ].join('\n'),
      cue: 'ここまで英語（約2分30秒）。「Now, let me switch to Japanese...」で自然に日本語へ移行してFrame 04へ。',
      cues: [
        '4つのAIノード（Muse / OpenAI Dots / Hermes / LLM-Wiki）を順番に指す',
        'この段階では「完全に自分だけの閉じたツール」に見えることを押さえる'
      ],
      boundary: '事実：OpenAI Dots は2026年9月29日発表（専用クラウドPCで24/7稼働）。Hermes / LLM-Wiki は発表者自身のローカル環境例。'
    },
    {
      frame: 4,
      title: 'Step 2: デジタル全連携（めちゃくちゃ便利）',
      time: '02:30–03:30',
      section: '導入',
      lang: 'JA/EN',
      ja: [
        'ここから日本語で進めます。第2段階、デジタル連携層です。',
        '常駐AIを本気で便利にしようとすると、俺は迷わず普段使っているサービスを全部つなぎたくなります。Slack、Gmail、Calendar、Google Drive、GitHub、それにMoney Forwardまで。',
        '事実として、OpenAIが2026年9月に発表した「dots」も4,000以上のアプリ連携に加えて、自分が操作していない間に接続済みアプリを read-only で自動巡回する「proactive research」を公式に打ち出しています。',
        'これだけでも、正直めちゃくちゃ便利です。過去の議論も予定も支出も全部つながって、「あの件どうなった？」と聞けば数秒で返ってくる。',
        'でも、ちょっとだけ引っかかるんですよね。SlackもGmailも共有Driveも、俺1人で書いているわけじゃない、という点です。'
      ].join('\n'),
      script: [
        'ここから日本語で進めます。第2段階、デジタル連携層です。',
        '常駐AIを本気で便利にしようとすると、俺は迷わず普段使っているサービスを全部つなぎたくなります。Slack、Gmail、Calendar、Google Drive、GitHub、それにMoney Forwardまで。',
        '事実として、OpenAIが2026年9月に発表した「dots」も4,000以上のアプリ連携に加えて、自分が操作していない間に接続済みアプリを read-only で自動巡回する「proactive research」を公式に打ち出しています。',
        'これだけでも、正直めちゃくちゃ便利です。過去の議論も予定も支出も全部つながって、「あの件どうなった？」と聞けば数秒で返ってくる。',
        'でも、ちょっとだけ引っかかるんですよね。SlackもGmailも共有Driveも、俺1人で書いているわけじゃない、という点です。'
      ].join('\n'),
      cue: '6つのデジタルサービスが左右へ広がるアニメーションを見届けてから話し始める。「めちゃくちゃ便利」という恩恵を正直に肯定する。',
      cues: [
        '英語→日本語への切替ポイント（約2:30経過）',
        'OpenAI Dots の「4,000超アプリ連携・proactive research」は公式一次発表の事実として触れる'
      ],
      boundary: '事実：OpenAI公式発表（2026-09-29）のアプリ連携および proactive research 仕様。実際のSlack・メール本文は一切画面に出さない。'
    },
    {
      frame: 5,
      title: 'Step 3: 物理ウェアラブル層（2026）',
      time: '03:30–04:30',
      section: '導入',
      lang: 'JA',
      ja: [
        'そして第3段階、2026年の今まさに起きているのが物理ウェアラブル層です。',
        'テキストやメールだけじゃ飽き足らず、「現実の会話も、視界も、全部AIに渡したくなる」。',
        'たとえば Plaud Note や NotePin は通話や対面会話を録音して文字起こしし、公式の Privacy Policy でも話者ラベル付けのために声紋特徴量を生成すると明記しています。',
        'Ray-Ban Meta AI Glasses は見た目ほぼ普通の眼鏡なのにカメラとマイクとAIが入っている。さらに Meta Connect 2026（9月24日発表）では、ポケットから出してリアルタイム音声でAI「Muse」と話せる「Muse Charm」も披露されました。',
        'つまり、スマホを取り出して「今から撮りますよ」と構える動作そのものが消えつつあるんです。'
      ].join('\n'),
      script: [
        'そして第3段階、2026年の今まさに起きているのが物理ウェアラブル層です。',
        'テキストやメールだけじゃ飽き足らず、「現実の会話も、視界も、全部AIに渡したくなる」。',
        'たとえば Plaud Note や NotePin は通話や対面会話を録音して文字起こしし、公式の Privacy Policy でも話者ラベル付けのために声紋特徴量を生成すると明記しています。',
        'Ray-Ban Meta AI Glasses は見た目ほぼ普通の眼鏡なのにカメラとマイクとAIが入っている。さらに Meta Connect 2026（9月24日発表）では、ポケットから出してリアルタイム音声でAI「Muse」と話せる「Muse Charm」も披露されました。',
        'つまり、スマホを取り出して「今から撮りますよ」と構える動作そのものが消えつつあるんです。'
      ].join('\n'),
      cue: '下側に3デバイス（Plaud / Ray-Ban Meta / Muse Charm）が出るのに合わせて1つずつ示す。2026年時点の実在製品・発表であることを押さえる。',
      cues: [
        'Plaud Privacy Policy の声紋特徴量（話者識別用）に簡潔に触れる',
        'Meta Connect 2026（9月24日）の Muse Charm 発表はSFではなく今秋の話だと強調'
      ],
      boundary: '事実：Plaud Privacy Policy、HmbBfDI 2026報告、Meta Connect 2026公式ニュースに基づく記載。'
    },
    {
      frame: 6,
      title: 'Step 4: 赤い反転 — 巻き込まれる他人',
      time: '04:30–05:30',
      section: '導入',
      lang: 'JA',
      ja: [
        'ここで最後、第4段階に進みます。赤い破線を見てください。',
        '真ん中の俺のアイコンの上には、緑色で「✓ I clicked “Allow”」と付いています。そう、連携の同意ボタンを押したのは確かに俺です。',
        'でも、その外側に一気に広がった8つの領域——ゼミ仲間や教員、今日この教室にいるクラス4人、就活先や取引先、友人や家族、目の前で弱音を話している友人、カフェの隣席、大学ですれ違う人、電車の乗客。',
        'この人たちは、俺のAIに自分の発言や声や顔が入ることに、一言も同意していません。',
        'しかも多くの場合、「入っていること自体」に気づいてすらいない。これが今日のタイトル、“My Context” Includes You の正体です。'
      ].join('\n'),
      script: [
        'ここで最後、第4段階に進みます。赤い破線を見てください。',
        '真ん中の俺のアイコンの上には、緑色で「✓ I clicked “Allow”」と付いています。そう、連携の同意ボタンを押したのは確かに俺です。',
        'でも、その外側に一気に広がった8つの領域——ゼミ仲間や教員、今日この教室にいるクラス4人、就活先や取引先、友人や家族、目の前で弱音を話している友人、カフェの隣席、大学ですれ違う人、電車の乗客。',
        'この人たちは、俺のAIに自分の発言や声や顔が入ることに、一言も同意していません。',
        'しかも多くの場合、「入っていること自体」に気づいてすらいない。これが今日のタイトル、“My Context” Includes You の正体です。'
      ].join('\n'),
      cue: '赤い破線と8つの「✕ NO CONSENT」が出切るまで1〜2秒しっかり間を取る。前半最大の視覚的クライマックス。',
      cues: [
        '「今日この教室にいるクラス4人」のノードで軽く教室を見渡す',
        '「俺は同意した。でも、関わる他人は一言も同意していない。」をハッキリ言い切る'
      ],
      boundary: '構造モデルによる可視化（8領域は一般的な日常接点の類型化であり、特定個人の実データではない）。'
    },
    {
      frame: 7,
      title: '「個人データ」は個人だけのものじゃない',
      time: '05:30–06:10',
      section: '導入',
      lang: 'JA',
      ja: [
        'ここで起きた構造変化を1枚に絞ると、こうなります。',
        'これまでのプライバシー設計は、「1人の同意＝1人のデータ」という前提でした。自分のアカウントのデータは自分のものだから、本人が「Allow」を押せば完結する。',
        'でもパーソナルAIの時代は違う。俺1人が「Allow」を1回押すだけで、Slackの相手も、メールの相手も、カフェの隣席も、周囲全員のデータが俺の外部記憶に吸い込まれます。',
        '実際、OpenAIのdotsの公式ページにも「You’re always in control」と書いてあります。ただ、その「You」はアカウント所有者なんです。所有者の管理画面がどれだけ立派になっても、巻き込まれる第三者には制御ボタンが存在しない。ここが今日一番見落とされている構造だと思います。'
      ].join('\n'),
      script: [
        'ここで起きた構造変化を1枚に絞ると、こうなります。',
        'これまでのプライバシー設計は、「1人の同意＝1人のデータ」という前提でした。自分のアカウントのデータは自分のものだから、本人が「Allow」を押せば完結する。',
        'でもパーソナルAIの時代は違う。俺1人が「Allow」を1回押すだけで、Slackの相手も、メールの相手も、カフェの隣席も、周囲全員のデータが俺の外部記憶に吸い込まれます。',
        '実際、OpenAIのdotsの公式ページにも「You’re always in control」と書いてあります。ただ、その「You」はアカウント所有者なんです。所有者の管理画面がどれだけ立派になっても、巻き込まれる第三者には制御ボタンが存在しない。ここが今日一番見落とされている構造だと思います。'
      ].join('\n'),
      cue: 'BEFORE / NOW の2行を対比して見せる。OpenAI公式の「You’re always in control」は事実、その“You”の非対称性の指摘は自分の分析として区別して話す。',
      cues: [
        '「1人の同意＝1人のデータ」が崩れたことを端的に伝える',
        '6:10までにグローバル比較の問い（Frame 08）へ進む'
      ],
      boundary: '事実：OpenAI dots の所有者向け制御機能（Custom Rules / Activity View）。分析：「You」に第三者が含まれない非対称性は発表者の構造解釈。'
    },
    {
      frame: 8,
      title: 'Who sets the rules—and who can appeal?',
      time: '06:10–06:35',
      section: '比較',
      lang: 'JA',
      ja: [
        'じゃあ、このルールは誰が決めて、巻き込まれた側は誰に・どう止められるのか？',
        '全く同じスマートグラスや録音AIを持って、同じように教室や街を歩いても、アメリカ・EU・日本では扱いがまったく違います。',
        'ここからは「どの国が優れていて、どの国が遅れている」という話ではなく、それぞれの社会がどんな背景と前提で責任の線を引いているのか、一次資料ベースで3地域を比べてみます。なお、これは授業用の構造比較であって法的助言ではありません。'
      ].join('\n'),
      script: [
        'じゃあ、このルールは誰が決めて、巻き込まれた側は誰に・どう止められるのか？',
        '全く同じスマートグラスや録音AIを持って、同じように教室や街を歩いても、アメリカ・EU・日本では扱いがまったく違います。',
        'ここからは「どの国が優れていて、どの国が遅れている」という話ではなく、それぞれの社会がどんな背景と前提で責任の線を引いているのか、一次資料ベースで3地域を比べてみます。なお、これは授業用の構造比較であって法的助言ではありません。'
      ].join('\n'),
      cue: '25秒でスパッと橋渡し。「優劣ではなく構造と背景の違い」「法的助言ではない」を一言で添える。',
      cues: [
        '英語見出し “Who sets the rules—and who can appeal?” を意識して「止められるか（Appeal）」に軸を置く',
        '優劣論にしない前置きを忘れずに入れる'
      ],
      boundary: '法比較は本授業での構造整理であり、個別事案に対する法的助言（Legal Advice）ではない。'
    },
    {
      frame: 9,
      title: 'US：製品を生む国のねじれ',
      time: '06:35–07:20',
      section: '比較',
      lang: 'JA',
      ja: [
        '1つ目、アメリカ。こうしたAI製品を生んでいる国ですが、実は国内で大きくねじれています。',
        'まず製品側の規約。たとえばPlaudのサイトや利用規約を見ると、AI学習禁止などの自社データ保護は丁寧に書く一方で、録音相手の事前同意と現地法遵守については「録音前に相手に知らせてOKをもらってね」とユーザー個人に委ねています。',
        'ところが法律を見ると、RCFPのRecording Guideにある通り、連邦法（18 U.S.C. § 2511）や多数州は会話当事者1人の同意で足りる「一方同意（One-party）」なのに、MetaやOpenAIの本拠地カリフォルニア州（刑法632条）やイリノイ州など一部州は「全当事者同意（All-party）」が必須で、公開の場等の例外を除き刑事罰や民事賠償の対象になります。',
        '背景にあるのは、まず製品・市場を止めずに走らせ、問題が起きたら州法や訴訟で事後調整する設計文化です。そのしわ寄せとして、州をまたぐ法的リスクが使う個人に乗っています。'
      ].join('\n'),
      script: [
        '1つ目、アメリカ。こうしたAI製品を生んでいる国ですが、実は国内で大きくねじれています。',
        'まず製品側の規約。たとえばPlaudのサイトや利用規約を見ると、AI学習禁止などの自社データ保護は丁寧に書く一方で、録音相手の事前同意と現地法遵守については「録音前に相手に知らせてOKをもらってね」とユーザー個人に委ねています。',
        'ところが法律を見ると、RCFPのRecording Guideにある通り、連邦法（18 U.S.C. § 2511）や多数州は会話当事者1人の同意で足りる「一方同意（One-party）」なのに、MetaやOpenAIの本拠地カリフォルニア州（刑法632条）やイリノイ州など一部州は「全当事者同意（All-party）」が必須で、公開の場等の例外を除き刑事罰や民事賠償の対象になります。',
        '背景にあるのは、まず製品・市場を止めずに走らせ、問題が起きたら州法や訴訟で事後調整する設計文化です。そのしわ寄せとして、州をまたぐ法的リスクが使う個人に乗っています。'
      ].join('\n'),
      cue: '「製品を生むカリフォルニア自体が全当事者同意州」というねじれをテンポよく伝える。',
      cues: [
        '出典：RCFP Reporter’s Recording Guide（CA Penal Code § 632 / IL）、18 U.S.C. § 2511、Plaud Privacy Policy & Terms of Service',
        '公開の場や聞かれ得る状況（CA § 632(c)）の例外にも軽く触れて過度な一般化を避ける'
      ],
      boundary: '事実：RCFPガイド、18 U.S.C. § 2511、CA Penal Code § 632、Plaud公式規約。背景解釈は一般的な制度比較の枠組み。'
    },
    {
      frame: 10,
      title: 'EU：権利で先に縛る（HmbBfDI 2026）',
      time: '07:20–08:10',
      section: '比較',
      lang: 'JA',
      ja: [
        '2つ目、EU。2026年秋に最も踏み込んだ一次検証を出したのが、ドイツ・ハンブルク州のデータ保護監督官（HmbBfDI）です。',
        '9月にRay-Ban Meta AI Glassesの分解・アプリ解析を含む最終報告書を出し、11月13日には個人・発信者向けの10項目チェックリストを公開しました。',
        '要点は3つです。①公共空間で無関係な第三者を映す日常利用は、GDPR上の法的根拠を満たすのが極めて難しい。②AI学習をオプトアウトしていなかったり、SNS公開したりすると、個人でも「家庭内例外（Household Exemption）」が使えず、Metaとの共同管理者・データ管理者になり得る。',
        'そして③が象徴的です。「眼鏡の小さな録画LEDだけでは、日光下や角度で見えないため第三者への通知として不十分」と明言し、腕章・ベスト・表示板や口頭通知、さらにトイレ・病院・学校・礼拝所での電源オフまで求めました。',
        '普及してから揉めるのではなく、基本的人権としてのデータ保護で「入口」から縛る発想です。'
      ].join('\n'),
      script: [
        '2つ目、EU。2026年秋に最も踏み込んだ一次検証を出したのが、ドイツ・ハンブルク州のデータ保護監督官（HmbBfDI）です。',
        '9月にRay-Ban Meta AI Glassesの分解・アプリ解析を含む最終報告書を出し、11月13日には個人・発信者向けの10項目チェックリストを公開しました。',
        '要点は3つです。①公共空間で無関係な第三者を映す日常利用は、GDPR上の法的根拠を満たすのが極めて難しい。②AI学習をオプトアウトしていなかったり、SNS公開したりすると、個人でも「家庭内例外（Household Exemption）」が使えず、Metaとの共同管理者・データ管理者になり得る。',
        'そして③が象徴的です。「眼鏡の小さな録画LEDだけでは、日光下や角度で見えないため第三者への通知として不十分」と明言し、腕章・ベスト・表示板や口頭通知、さらにトイレ・病院・学校・礼拝所での電源オフまで求めました。',
        '普及してから揉めるのではなく、基本的人権としてのデータ保護で「入口」から縛る発想です。'
      ].join('\n'),
      cue: '「LEDだけでは不十分（腕章やベストが必要）」で反応を見ながら少し間を取る。HmbBfDIの2026年9月・11月の最新一次資料であることを示す。',
      cues: [
        '3カラム（法的根拠 / 家庭内例外の消滅 / LED不足＋データ管理者責任）に沿って話す',
        '補足ネタ：アプリDBに未稼働ながら顔認識を示唆するテーブル構造も報告されている（質問が出たら触れる）'
      ],
      boundary: '事実：HmbBfDI 最終報告書（2026-09-10）およびチェックリスト（2026-11-13）の一次記載。'
    },
    {
      frame: 11,
      title: 'Japan：法は空白、「空気」が効かない',
      time: '08:10–08:50',
      section: '比較',
      lang: 'JA',
      ja: [
        '3つ目、日本です。個人情報保護委員会（PPC）の通則編ガイドラインとQ&A（Q1-51等）を見ると、日本の個人情報保護法（APPI）が義務を課すのは基本的に「個人情報データベース等を事業の用に供している者（個人情報取扱事業者）」です。',
        'そのため、個人が私的に他人の会話やチャットを自分のAIへ取り込む行為には、EUのような事前義務が直接届きにくい。会話当事者による録音も直ちに刑事罰になるわけではなく、問題化しても肖像権・プライバシー権侵害として事後の民事判断になりやすい構造です。',
        'ただ、日本がプライバシーに無頓着だったかというと逆ですよね。スマホの強制シャッター音に象徴されるように、これまで法の隙間を「周囲に配慮する空気・マナー・視線」という強い社会規範が埋めてきました。',
        'ところが、Slackの裏側での自動巡回や、音も視線も出ない眼鏡・キーホルダー型AIの前では、その「空気」のブレーキがまるごと空振りしてしまうんです。'
      ].join('\n'),
      script: [
        '3つ目、日本です。個人情報保護委員会（PPC）の通則編ガイドラインとQ&A（Q1-51等）を見ると、日本の個人情報保護法（APPI）が義務を課すのは基本的に「個人情報データベース等を事業の用に供している者（個人情報取扱事業者）」です。',
        'そのため、個人が私的に他人の会話やチャットを自分のAIへ取り込む行為には、EUのような事前義務が直接届きにくい。会話当事者による録音も直ちに刑事罰になるわけではなく、問題化しても肖像権・プライバシー権侵害として事後の民事判断になりやすい構造です。',
        'ただ、日本がプライバシーに無頓着だったかというと逆ですよね。スマホの強制シャッター音に象徴されるように、これまで法の隙間を「周囲に配慮する空気・マナー・視線」という強い社会規範が埋めてきました。',
        'ところが、Slackの裏側での自動巡回や、音も視線も出ない眼鏡・キーホルダー型AIの前では、その「空気」のブレーキがまるごと空振りしてしまうんです。'
      ].join('\n'),
      cue: '「強制シャッター音 vs 見えない記録」の対比が日本の文脈で一番直感に刺さるポイント。優劣ではなく構造の特性として語る。',
      cues: [
        'APPIが「事業の用に供している者」中心である点はPPCガイドライン・Q&A（Q1-51等）に基づく事実',
        '「日本はダメ」ではなく「強い社会規範が不可視のAI記録には効かない」という構造課題として整理'
      ],
      boundary: '事実：PPCガイドライン通則編・Q&Aにおける個人情報取扱事業者の定義。強制シャッター音規範と不可視AIの対比は発表者の分析。'
    },
    {
      frame: 12,
      title: '3地域比較マトリクス（US / EU / JP）',
      time: '08:50–09:20',
      section: '比較',
      lang: 'JA',
      ja: [
        '3地域を1枚に並べると、違いがくっきり出ます。',
        'アメリカは「市場優先＋規約で個人へ委譲＋州法と事後訴訟」。EUは「GDPRで入口から縛り、個人も管理者になり得る」。日本は「事業者中心の法＋空気とマナー任せ、ただし見えない記録で空振り」。',
        'そして下の赤い枠を見てください。仕組みはバラバラなのに、3地域すべてに共通する穴が1つあります。',
        'それは、どの国にいても、巻き込まれる第三者には現場で「気づく手段」も「異議申し立て（Appeal）」も、まだ設計されていないということです。'
      ].join('\n'),
      script: [
        '3地域を1枚に並べると、違いがくっきり出ます。',
        'アメリカは「市場優先＋規約で個人へ委譲＋州法と事後訴訟」。EUは「GDPRで入口から縛り、個人も管理者になり得る」。日本は「事業者中心の法＋空気とマナー任せ、ただし見えない記録で空振り」。',
        'そして下の赤い枠を見てください。仕組みはバラバラなのに、3地域すべてに共通する穴が1つあります。',
        'それは、どの国にいても、巻き込まれる第三者には現場で「気づく手段」も「異議申し立て（Appeal）」も、まだ設計されていないということです。'
      ].join('\n'),
      cue: '表は全部読み上げず30秒で要点を束ね、最下部の赤い「SHARED BLIND SPOT」へ視線を集める。',
      cues: [
        '9:20までに Frame 13（立場提示）へ進むペースを意識',
        '「気づく手段」と「Appeal（異議申し立て）」が次フレームへのキーワード'
      ],
      boundary: '3地域の比較整理および共通の設計上の穴の指摘は、一次資料を踏まえた発表者の構造整理。'
    },
    {
      frame: 13,
      title: 'トレードオフと俺の立場（Bystander-Centered）',
      time: '09:20–10:00',
      section: '立場',
      lang: 'JA',
      ja: [
        'そこで、前半の最後に俺自身の立場をはっきり置きます。',
        '左の Benefits を見てください。認知負荷を下げる便利さだけでなく、視覚・聴覚・記憶の障害支援として常時AIに切実な価値があることも確かです。実際、HmbBfDIの報告書でも視覚障害者の社会参加などは正当な利益になり得ると言及しています。',
        '一方で右の Overlooked。記録されずに雑談し、弱音や未完成の考えを口にできる自由。そして、巻き込まれる側が気づけず・断れない非対称さ。ここは明確なトレードオフです。',
        'だから俺は、全面禁止は非現実的だし、マナー任せも必ず破綻すると思っています。エンジニアとして必要なのは、User-Centered（使う人中心）から、Bystander-Centered（巻き込まれる隣人を中心に置いた設計）への転換です。',
        'ただしこれは俺1人の仮説です。ここからの15分は、この教室のみんなで実際の線引きと設計レバーを一緒に考えます。'
      ].join('\n'),
      script: [
        'そこで、前半の最後に俺自身の立場をはっきり置きます。',
        '左の Benefits を見てください。認知負荷を下げる便利さだけでなく、視覚・聴覚・記憶の障害支援として常時AIに切実な価値があることも確かです。実際、HmbBfDIの報告書でも視覚障害者の社会参加などは正当な利益になり得ると言及しています。',
        '一方で右の Overlooked。記録されずに雑談し、弱音や未完成の考えを口にできる自由。そして、巻き込まれる側が気づけず・断れない非対称さ。ここは明確なトレードオフです。',
        'だから俺は、全面禁止は非現実的だし、マナー任せも必ず破綻すると思っています。エンジニアとして必要なのは、User-Centered（使う人中心）から、Bystander-Centered（巻き込まれる隣人を中心に置いた設計）への転換です。',
        'ただしこれは俺1人の仮説です。ここからの15分は、この教室のみんなで実際の線引きと設計レバーを一緒に考えます。'
      ].join('\n'),
      cue: 'ここでちょうど10:00前後！障害支援の恩恵（HmbBfDI報告にも記載あり）に触れておくと、Frame 15 の S5（障害・生活支援）の議論が格段に深まる。',
      cues: [
        'User-Centered に取り消し線が入り Bystander-Centered へ移る画面に合わせて立場を明言',
        '10:00目安で導入を締め、体ごと参加者側へ向いてワーク開始'
      ],
      boundary: '事実：HmbBfDI報告書における視覚障害者の社会参加等の言及。立場：Bystander-Centered Design の提案は発表者の見解。'
    },
    {
      frame: 14,
      title: 'Where do YOU draw the line?（15分ワーク）',
      time: '10:00–11:00',
      section: 'ワーク',
      lang: 'JA',
      ja: [
        'ここからは15分の参加パートです。画面の通り、全員で「線」を引いていきます。',
        '前半8分は5つのリアルな仮想シナリオについて、せーので「○ OK（そのままOK）」「△ 条件つき（合図・同意・制限があれば）」「× NG（巻き込まれるのは嫌・禁止）」の3択で手を挙げてもらいます。正解はありません、直感でOKです。',
        '後半7分は、エンジニアとしてどんな設計レバーを1つ足すなら納得できるかを一緒に選びます。',
        'Renya、Kairu、Aoi、Shizuma、そしてYoh先生もぜひ一緒に挙手してください。じゃあさっそく1問目からいきます！'
      ].join('\n'),
      script: [
        'ここからは15分の参加パートです。画面の通り、全員で「線」を引いていきます。',
        '前半8分は5つのリアルな仮想シナリオについて、せーので「○ OK（そのままOK）」「△ 条件つき（合図・同意・制限があれば）」「× NG（巻き込まれるのは嫌・禁止）」の3択で手を挙げてもらいます。正解はありません、直感でOKです。',
        '後半7分は、エンジニアとしてどんな設計レバーを1つ足すなら納得できるかを一緒に選びます。',
        'Renya、Kairu、Aoi、Shizuma、そしてYoh先生もぜひ一緒に挙手してください。じゃあさっそく1問目からいきます！'
      ].join('\n'),
      cue: '1分以内で軽快に説明。ワーク用の仮想シナリオであることを軽く共有して、すぐ Frame 15 へ送る。',
      cues: [
        '3択バッジ（○ OK / △ 条件つき / × NG）を確認',
        '4名＋Yoh先生の名前を呼んで「全員参加」の空気を作る'
      ],
      boundary: 'ここからの5シナリオは授業議論のための仮想設定（特定の実在人物・実データではない）。'
    },
    {
      frame: 15,
      title: '投票ボード：5つのリアル場面',
      time: '11:00–18:00',
      section: 'ワーク',
      lang: 'JA',
      ja: [
        '【進行手順・目安7〜8分（18:00 ハードカット）】',
        '・5つの仮想場面（S1 Slack自動巡回 / S2 メール・DM自動記憶 / S3 カフェで録音ウェアラブル / S4 電車・キャンパスで眼鏡カメラ / S5 障害・生活支援の常時AI）を順に読み上げ、全員同時挙手→画面ボタンをクリックしてライブ集計。',
        '・全員一致した場面は15秒で確認して次へ。票が割れた2〜3場面（特に S1/S3/S5 が割れやすい）だけカードをクリックして拡大・深掘りする。',
        '',
        '【クラス4名＋先生への声かけ例（全員最低1回発言）】',
        '・Renya へ：「Renyaは S1（Slack自動巡回）を“△ 条件つき”にしたね。どんな条件が1つ入ればOKになる？」',
        '・Kairu へ：「Kairuは S3（カフェ録音）が“× NG”だったね。個人メモで絶対公開しないと言われてもやっぱりイヤ？」',
        '・Aoi へ：「Aoiは S4（電車・キャンパス眼鏡）と S5（障害・生活支援）で判断が変わったね。その境目って何だろう？」',
        '・Shizuma へ：「Shizumaは普段コード書く立場から見て、S1・S2のデジタル側とS3・S4の物理側、どっちのほうが怖いと感じる？」',
        '・Yoh先生 へ：「先生、学生たちの今の線引きを見て、海外のクラスや大学運営の感覚と比べてどう映りましたか？」',
        '',
        '【沈黙したときの切り返し質問】',
        '・「もし今この教室での雑談を、俺のノートPCと眼鏡が自動で要約してクラウドに溜めてたら、一番イヤな瞬間ってどこ？」',
        '・「『相手が友達ならOK／知らない人ならNG』と『テキストならOK／声や顔ならNG』、どっちの軸が自分の中で大きい？」',
        '',
        '【時間調整の安全策】',
        '・17:30に議論が盛り上がっていても「今出た『条件つき』をどう技術で実現するかへ進みます！」と区切り、18:00厳守で Frame 16 へ移る。'
      ].join('\n'),
      script: [
        '【進行手順・目安7〜8分（18:00 ハードカット）】',
        '・5つの仮想場面（S1 Slack自動巡回 / S2 メール・DM自動記憶 / S3 カフェで録音ウェアラブル / S4 電車・キャンパスで眼鏡カメラ / S5 障害・生活支援の常時AI）を順に読み上げ、全員同時挙手→画面ボタンをクリックしてライブ集計。',
        '・全員一致した場面は15秒で確認して次へ。票が割れた2〜3場面（特に S1/S3/S5 が割れやすい）だけカードをクリックして拡大・深掘りする。',
        '',
        '【クラス4名＋先生への声かけ例（全員最低1回発言）】',
        '・Renya へ：「Renyaは S1（Slack自動巡回）を“△ 条件つき”にしたね。どんな条件が1つ入ればOKになる？」',
        '・Kairu へ：「Kairuは S3（カフェ録音）が“× NG”だったね。個人メモで絶対公開しないと言われてもやっぱりイヤ？」',
        '・Aoi へ：「Aoiは S4（電車・キャンパス眼鏡）と S5（障害・生活支援）で判断が変わったね。その境目って何だろう？」',
        '・Shizuma へ：「Shizumaは普段コード書く立場から見て、S1・S2のデジタル側とS3・S4の物理側、どっちのほうが怖いと感じる？」',
        '・Yoh先生 へ：「先生、学生たちの今の線引きを見て、海外のクラスや大学運営の感覚と比べてどう映りましたか？」',
        '',
        '【沈黙したときの切り返し質問】',
        '・「もし今この教室での雑談を、俺のノートPCと眼鏡が自動で要約してクラウドに溜めてたら、一番イヤな瞬間ってどこ？」',
        '・「『相手が友達ならOK／知らない人ならNG』と『テキストならOK／声や顔ならNG』、どっちの軸が自分の中で大きい？」',
        '',
        '【時間調整の安全策】',
        '・17:30に議論が盛り上がっていても「今出た『条件つき』をどう技術で実現するかへ進みます！」と区切り、18:00厳守で Frame 16 へ移る。'
      ].join('\n'),
      cue: '画面の ○/△/× ボタンをライブクリックして集計（localStorageに自動保存）。S4→S5で票が動く瞬間が最大の学びになる。18:00で必ず次へ！',
      cues: [
        'S1〜S5 をテンポよく全員同時挙手 → 票が割れた2〜3問だけ深掘り',
        'Renya / Kairu / Aoi / Shizuma の4名全員に最低1回パスを回す',
        '18:00 ハードカットで Frame 16（設計レバー）へ移行'
      ],
      boundary: '5シナリオはワーク用の仮想ケース。投票結果は教室内での認識の違いを可視化するためのものであり、法的適否の断定ではない。'
    },
    {
      frame: 16,
      title: '設計ボード：エンジニアとして足す1つの歯止め',
      time: '18:00–25:00',
      section: 'ワーク',
      lang: 'JA',
      ja: [
        '【進行手順・目安7分（25:00 ハードカット）】',
        '・今出た「△ 条件つき」や「ここがイヤ」を、マナーではなく「エンジニアリングの設計レバー」へ落とすパート。',
        '・画面の4レバー（L1 見える合図 Notice / L2 ローカル最小化 Local Filter / L3 第三者 Opt-out Appeal / L4 法・組織ルール Governance）を30秒で紹介し、各自「一番ほしい歯止め」に投票＋画面でクリック集計。',
        '・出た具体案やトレードオフは、画面下部の「ライブメモ欄」にその場で短く打ち込んで全員で見える化する。',
        '',
        '【具体的な声かけ例】',
        '・全体へ：「全部入れられたら理想だけど、バッテリーも開発コストも使いやすさも落ちる。エンジニアとして“1つだけ必須にする”ならどれ？ 代わりにどの便利さを手放す？」',
        '・発言が少なかったメンバーへ：「（例：Kairu / Aoi へ）さっき『気づけないのがイヤ』って話が出たけど、L1の“見える合図”をSlackや眼鏡に足すとしたら、どんなUIなら無視されずに済むと思う？」',
        '・開発目線の質問：「（例：Shizuma / Renya へ）L2のローカル自動マスクやL3の第三者Opt-outって、実装しようとするとどこが一番むずかしい？」',
        '・Yoh先生 へ：「技術（L1〜L3）で担保すべきラインと、大学や社会のルール（L4）で決めるべきラインの分担について、先生はどうお考えですか？」',
        '',
        '【沈黙したときの切り返し質問】',
        '・「逆に“これは現実的じゃないから削る”としたら、4つのうちどれを最初に落とす？」',
        '・「もし麗澤大学のこの教室専用ルールを1行だけ書くなら、何て書く？」',
        '',
        '【時間調整の安全策】',
        '・23:30以降は新論点を増やさず、ライブメモ欄を読み上げながら「今日のクラスの最優先レバー1つ＋残ったトレードオフ1つ」をまとめて25:00で Frame 17 へ移る。'
      ].join('\n'),
      script: [
        '【進行手順・目安7分（25:00 ハードカット）】',
        '・今出た「△ 条件つき」や「ここがイヤ」を、マナーではなく「エンジニアリングの設計レバー」へ落とすパート。',
        '・画面の4レバー（L1 見える合図 Notice / L2 ローカル最小化 Local Filter / L3 第三者 Opt-out Appeal / L4 法・組織ルール Governance）を30秒で紹介し、各自「一番ほしい歯止め」に投票＋画面でクリック集計。',
        '・出た具体案やトレードオフは、画面下部の「ライブメモ欄」にその場で短く打ち込んで全員で見える化する。',
        '',
        '【具体的な声かけ例】',
        '・全体へ：「全部入れられたら理想だけど、バッテリーも開発コストも使いやすさも落ちる。エンジニアとして“1つだけ必須にする”ならどれ？ 代わりにどの便利さを手放す？」',
        '・発言が少なかったメンバーへ：「（例：Kairu / Aoi へ）さっき『気づけないのがイヤ』って話が出たけど、L1の“見える合図”をSlackや眼鏡に足すとしたら、どんなUIなら無視されずに済むと思う？」',
        '・開発目線の質問：「（例：Shizuma / Renya へ）L2のローカル自動マスクやL3の第三者Opt-outって、実装しようとするとどこが一番むずかしい？」',
        '・Yoh先生 へ：「技術（L1〜L3）で担保すべきラインと、大学や社会のルール（L4）で決めるべきラインの分担について、先生はどうお考えですか？」',
        '',
        '【沈黙したときの切り返し質問】',
        '・「逆に“これは現実的じゃないから削る”としたら、4つのうちどれを最初に落とす？」',
        '・「もし麗澤大学のこの教室専用ルールを1行だけ書くなら、何て書く？」',
        '',
        '【時間調整の安全策】',
        '・23:30以降は新論点を増やさず、ライブメモ欄を読み上げながら「今日のクラスの最優先レバー1つ＋残ったトレードオフ1つ」をまとめて25:00で Frame 17 へ移る。'
      ].join('\n'),
      cue: 'ライブメモ欄にクラスメイトの言葉をそのまま短く入力する（入力中はキーボードショートカット無効なので安心）。25:00厳守で振り返りへ！',
      cues: [
        '4つの設計レバー（L1 Notice / L2 Local Filter / L3 Appeal / L4 Governance）のトレードオフを聞く',
        '出たアイデアをライブメモ欄へリアルタイム記録（1〜3行でOK）',
        '25:00 ハードカットで Frame 17（振り返り）へ移行'
      ],
      boundary: '設計レバーは発表者が整理した議論の選択肢であり、クラス全員の合意やトレードオフを探るための枠組み。'
    },
    {
      frame: 17,
      title: '振り返り（5分）',
      time: '25:00–28:30',
      section: '振り返り',
      lang: 'JA',
      ja: [
        '残り5分、振り返りに入ります。画面に2つの問いを出しました。',
        '01「30分前と比べて、自分の『境界線』は動いた？」、02「使わない隣人を守る設計は、何から始められる？」',
        'どっちか答えやすいほう1つで大丈夫なので、1人20〜30秒ずつ一言聞かせてください。',
        '（Renya → Kairu → Aoi → Shizuma の順にテンポよく一言ずつ回収し、最後に Yoh 先生から一言コメントをいただく。）',
        'ありがとう。どの視点もすごく具体的でした。俺自身も、自分が普段動かしているAIエージェントの連携権限と、対面で人と話すときの録音の扱いを見直します。'
      ].join('\n'),
      script: [
        '残り5分、振り返りに入ります。画面に2つの問いを出しました。',
        '01「30分前と比べて、自分の『境界線』は動いた？」、02「使わない隣人を守る設計は、何から始められる？」',
        'どっちか答えやすいほう1つで大丈夫なので、1人20〜30秒ずつ一言聞かせてください。',
        '（Renya → Kairu → Aoi → Shizuma の順にテンポよく一言ずつ回収し、最後に Yoh 先生から一言コメントをいただく。）',
        'ありがとう。どの視点もすごく具体的でした。俺自身も、自分が普段動かしているAIエージェントの連携権限と、対面で人と話すときの録音の扱いを見直します。'
      ].join('\n'),
      cue: '4名＋Yoh先生で合計3分半以内。短くテンポよく回し、最後に必ず発表者自身の持ち帰りも一言返して28:30に Frame 18 へ。',
      cues: [
        '2問のうち答えやすい1問を選んでよいと伝えて負荷を下げる',
        '28:30までに最終フレーム（Frame 18）へ移る'
      ],
      boundary: '参加者それぞれの価値観と気づきの共有パート。'
    },
    {
      frame: 18,
      title: '結び ＆ 検証済み一次出典',
      time: '28:30–30:00',
      section: '振り返り',
      lang: 'JA/EN',
      ja: [
        '最後に、今日の議論を期末展示（Final Exhibition）へどうつなぐかだけ共有して終わります。',
        '今日みんなから出た「ここまでは条件つきならOK」「この歯止めなら欲しい」という生の感覚は、そのまま期末に向けた次の実装テーマになります。',
        '期末では、この「自分は同意していないのに誰かのAIコンテキストに巻き込まれる非対称な体験」と、それをどう気づき・断り・最小化できるかを、実際に触って体感できるインタラクティブ・インスタレーションとして形にしていくつもりです。',
        '画面に出ている検証済みの一次出典は、このスライドの「メモ（Nキー）」と提出した1ページ進行計画に全URLをまとめてあります。'
      ].join('\n'),
      en: [
        '“My Context” is never only mine.',
        'Before we build the smartest personal AI for ourselves, we need to design for the people standing right next to us.',
        'Thank you so much for joining the discussion today!'
      ].join('\n'),
      script: [
        '最後に、今日の議論を期末展示（Final Exhibition）へどうつなぐかだけ共有して終わります。',
        '今日みんなから出た「ここまでは条件つきならOK」「この歯止めなら欲しい」という生の感覚は、そのまま期末に向けた次の実装テーマになります。',
        '期末では、この「自分は同意していないのに誰かのAIコンテキストに巻き込まれる非対称な体験」と、それをどう気づき・断り・最小化できるかを、実際に触って体感できるインタラクティブ・インスタレーションとして形にしていくつもりです。',
        '画面に出ている検証済みの一次出典は、このスライドの「メモ（Nキー）」と提出した1ページ進行計画に全URLをまとめてあります。',
        '',
        '[English Closing (~15 sec)]',
        '“My Context” is never only mine.',
        'Before we build the smartest personal AI for ourselves, we need to design for the people standing right next to us.',
        'Thank you so much for joining the discussion today!'
      ].join('\n'),
      cue: '29:45までに英語の結びで綺麗に締める。出典カードはクリックで一次資料を開けるので、質問が出たらそのまま提示できる。',
      cues: [
        '期末展示（インタラクティブ・インスタレーション）への接続を1分で明確に伝える',
        '英語ワンフレーズで余韻を残して30:00ちょうどに終了'
      ],
      boundary: '画面下の出典カードはすべて2026年12月1日時点でHTTP 200を確認済みの一次資料。期末計画は現時点の構想。'
    }
  ]
};
